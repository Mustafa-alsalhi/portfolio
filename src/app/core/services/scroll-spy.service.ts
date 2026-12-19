import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, NgZone, OnDestroy, PLATFORM_ID, inject, signal } from '@angular/core';
import { SectionId } from '../models/portfolio.models';

@Injectable({ providedIn: 'root' })
export class ScrollSpyService implements OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly ngZone = inject(NgZone);

  private readonly _activeSection = signal<SectionId>('hero');
  readonly activeSection = this._activeSection.asReadonly();

  private observer: IntersectionObserver | null = null;
  private readonly visibleRatios = new Map<SectionId, number>();

  observeSections(sectionIds: readonly SectionId[]): void {
    this.disconnect();

    if (!isPlatformBrowser(this.platformId) || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const elements: { id: SectionId; el: HTMLElement }[] = [];
    for (const id of sectionIds) {
      const el = this.document.getElementById(id);
      if (el) {
        elements.push({ id, el });
      }
    }

    if (elements.length === 0) {
      return;
    }

    this.ngZone.runOutsideAngular(() => {
      this.observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const id = entry.target.id as SectionId;
            if (entry.isIntersecting) {
              this.visibleRatios.set(id, entry.intersectionRatio);
            } else {
              this.visibleRatios.delete(id);
            }
          }

          let bestId: SectionId | null = null;
          let bestRatio = -1;

          for (const id of sectionIds) {
            const ratio = this.visibleRatios.get(id);
            if (ratio !== undefined && ratio > bestRatio) {
              bestRatio = ratio;
              bestId = id;
            }
          }

          if (bestId && bestId !== this._activeSection()) {
            this.ngZone.run(() => {
              this._activeSection.set(bestId);
            });
          }
        },
        {
          rootMargin: '-20% 0px -55% 0px',
          threshold: [0, 0.15, 0.35, 0.6, 1],
        },
      );

      for (const item of elements) {
        this.observer.observe(item.el);
      }
    });
  }

  setActiveSection(id: SectionId): void {
    if (this._activeSection() !== id) {
      this._activeSection.set(id);
    }
  }

  disconnect(): void {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
    this.visibleRatios.clear();
  }

  ngOnDestroy(): void {
    this.disconnect();
  }
}
