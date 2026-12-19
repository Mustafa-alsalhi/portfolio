import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, PLATFORM_ID, inject } from '@angular/core';
import { SECTION_HEADERS, SERVICES_DATA } from '../../../../core/data/portfolio.data';
import { LanguageService } from '../../../../core/services/language.service';
import { SectionHeaderComponent } from '../../../../shared/components/section-header/section-header.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [SectionHeaderComponent, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="services"
      class="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45 py-16 sm:py-24"
      aria-labelledby="services-heading"
    >
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <app-section-header
          [eyebrow]="headers.eyebrow"
          [title]="headers.title"
          [subtitle]="headers.subtitle"
        />

        <div class="grid gap-6 md:grid-cols-3">
          @for (service of services; track service.id; let i = $index) {
            <article
              appRevealOnScroll
              [revealDelay]="i * 75"
              (pointermove)="onPointerMove($event)"
              class="spotlight-card flex h-full flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
            >
              <div class="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--accent)]/25 bg-[var(--accent-soft)] text-[var(--accent)]">
                @switch (service.icon) {
                  @case ('angular') {
                    <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                      <polygon points="12 2 21 6 19.5 17.5 12 22 4.5 17.5 3 6 12 2" />
                      <path d="m8.5 16 3.5-8 3.5 8" />
                      <path d="M9.8 13.5h4.4" />
                    </svg>
                  }
                  @case ('erp') {
                    <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                      <rect x="3" y="3" width="8" height="8" rx="1.5" />
                      <rect x="13" y="3" width="8" height="8" rx="1.5" />
                      <rect x="3" y="13" width="8" height="8" rx="1.5" />
                      <path d="M17 13v8" />
                      <path d="M13 17h8" />
                    </svg>
                  }
                  @case ('mobile') {
                    <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                      <rect width="12" height="20" x="6" y="2" rx="2" />
                      <path d="M12 18h.01" />
                    </svg>
                  }
                }
              </div>

              <h3 class="mt-5 text-lg font-bold text-[var(--text-primary)]">
                {{ lang.t(service.title) }}
              </h3>

              <p class="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {{ lang.t(service.description) }}
              </p>

              <ul class="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                @for (item of service.deliverables; track $index) {
                  <li class="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                    <svg class="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{{ lang.t(item) }}</span>
                  </li>
                }
              </ul>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class ServicesComponent {
  private readonly platformId = inject(PLATFORM_ID);
  protected readonly lang = inject(LanguageService);
  protected readonly headers = SECTION_HEADERS.services;
  protected readonly services = SERVICES_DATA;

  protected onPointerMove(event: PointerEvent): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const target = event.currentTarget as HTMLElement | null;
    if (!target) {
      return;
    }
    const rect = target.getBoundingClientRect();
    target.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    target.style.setProperty('--my', `${event.clientY - rect.top}px`);
  }
}
