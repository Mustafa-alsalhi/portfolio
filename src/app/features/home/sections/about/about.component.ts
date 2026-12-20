import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, PLATFORM_ID, inject } from '@angular/core';
import { ABOUT_DATA } from '../../../../core/data/portfolio.data';
import { LanguageService } from '../../../../core/services/language.service';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';
import { SectionHeaderComponent } from '../../../../shared/components/section-header/section-header.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [SectionHeaderComponent, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="about" class="py-16 sm:py-24" aria-labelledby="about-heading">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <app-section-header
          [eyebrow]="about.eyebrow"
          [title]="about.title"
          [subtitle]="about.subtitle"
        />

        <div class="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          <!-- Narrative Card -->
          <div appRevealOnScroll class="flex lg:col-span-7">
            <div class="flex w-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] border-s-2 border-s-[var(--accent)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <div class="space-y-4">
                @for (paragraph of about.paragraphs; track $index) {
                  <p class="text-base leading-[1.85] text-[var(--text-secondary)] sm:text-lg">
                    {{ lang.t(paragraph) }}
                  </p>
                }
              </div>

              <!-- Core Stack Strip -->
              <div class="mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-5">
                @for (tech of coreStack; track tech) {
                  <span class="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-primary)]">
                    {{ tech }}
                  </span>
                }
              </div>
            </div>
          </div>

          <!-- Quick Info Card -->
          <div appRevealOnScroll [revealDelay]="80" class="flex lg:col-span-5">
            <div class="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7">
              <h3 class="text-base font-bold text-[var(--text-primary)]">
                {{ lang.t(about.quickInfoTitle) }}
              </h3>
              <dl class="mt-4 divide-y divide-[var(--border-subtle)]">
                @for (item of about.quickInfo; track $index; let last = $last) {
                  <div class="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                    <dt class="text-xs font-medium text-[var(--text-muted)]">
                      {{ lang.t(item.label) }}
                    </dt>
                    <dd class="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                      @if (last) {
                        <span class="h-2 w-2 shrink-0 rounded-full bg-emerald-400" aria-hidden="true"></span>
                      }
                      <span>{{ lang.t(item.value) }}</span>
                    </dd>
                  </div>
                }
              </dl>
            </div>
          </div>
        </div>

        <!-- 3 Value Pillars -->
        <div class="mt-8 grid gap-5 md:grid-cols-3 lg:mt-10">
          @for (pillar of about.pillars; track $index; let i = $index) {
            <article
              appRevealOnScroll
              [revealDelay]="i * 75"
              (pointermove)="onCardPointerMove($event)"
              class="spotlight-card rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
            >
              <div class="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--accent)]/25 bg-[var(--accent-soft)] text-[var(--accent)]">
                @switch (pillar.icon) {
                  @case ('angular') {
                    <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                      <polygon points="12 2 21 6 19.5 17.5 12 22 4.5 17.5 3 6 12 2" />
                      <path d="m8.5 16 3.5-8 3.5 8" />
                      <path d="M9.8 13.5h4.4" />
                    </svg>
                  }
                  @case ('architecture') {
                    <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                      <rect x="3" y="3" width="7" height="7" rx="1" />
                      <rect x="14" y="3" width="7" height="7" rx="1" />
                      <rect x="8.5" y="14" width="7" height="7" rx="1" />
                      <path d="M6.5 10v2h11v-2" />
                      <path d="M12 12v2" />
                    </svg>
                  }
                  @case ('layers') {
                    <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 12 12 17 22 12" />
                      <polyline points="2 17 12 22 22 17" />
                    </svg>
                  }
                }
              </div>

              <h3 class="mt-4 text-lg font-bold text-[var(--text-primary)]">
                {{ lang.t(pillar.title) }}
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {{ lang.t(pillar.description) }}
              </p>

              <div class="mt-4 flex flex-wrap gap-1.5">
                @for (tag of pillar.highlights; track tag) {
                  <span class="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)]">
                    {{ tag }}
                  </span>
                }
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class AboutComponent {
  private readonly platformId = inject(PLATFORM_ID);
  protected readonly lang = inject(LanguageService);
  protected readonly about = ABOUT_DATA;
  protected readonly coreStack = [
    'React',
    'ASP.NET Core',
    'Angular 18 / 21',
    'TypeScript',
    'Clean Architecture',
    'SQL Server',
    'Flutter',
  ] as const;

  protected onCardPointerMove(event: PointerEvent): void {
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
