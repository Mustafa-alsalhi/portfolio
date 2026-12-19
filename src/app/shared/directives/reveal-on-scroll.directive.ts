import { isPlatformBrowser } from '@angular/common';
import {
  DestroyRef,
  Directive,
  ElementRef,
  NgZone,
  OnInit,
  PLATFORM_ID,
  inject,
  input,
} from '@angular/core';

@Directive({
  selector: '[appRevealOnScroll]',
  standalone: true,
})
export class RevealOnScrollDirective implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly ngZone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  readonly revealDelay = input<number>(0);

  ngOnInit(): void {
    const node = this.el.nativeElement;
    node.classList.add('reveal-item');
    node.style.setProperty('--reveal-delay', `${this.revealDelay()}ms`);

    if (!isPlatformBrowser(this.platformId)) {
      node.classList.add('is-revealed');
      return;
    }

    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      node.classList.add('is-revealed');
      return;
    }

    let observer: IntersectionObserver | null = null;

    this.ngZone.runOutsideAngular(() => {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              node.classList.add('is-revealed');
              observer?.disconnect();
              observer = null;
              break;
            }
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
      );

      observer.observe(node);
    });

    this.destroyRef.onDestroy(() => {
      observer?.disconnect();
      observer = null;
    });
  }
}
