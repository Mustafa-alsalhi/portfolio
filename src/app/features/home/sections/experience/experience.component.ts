import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { EXPERIENCE_DATA, SECTION_HEADERS } from '../../../../core/data/portfolio.data';
import { LanguageService } from '../../../../core/services/language.service';
import { SectionHeaderComponent } from '../../../../shared/components/section-header/section-header.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [SectionHeaderComponent, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="experience" class="py-16 sm:py-24" aria-labelledby="experience-heading">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <app-section-header
          [eyebrow]="headers.eyebrow"
          [title]="headers.title"
          [subtitle]="headers.subtitle"
        />

        <div class="relative ps-7 sm:ps-9">
          <!-- Timeline vertical line -->
          <div
            appRevealOnScroll
            class="timeline-line absolute bottom-2 start-2.5 top-2 w-px bg-[var(--border-strong)] sm:start-3"
            aria-hidden="true"
          ></div>

          <div class="space-y-6">
            @for (exp of experiences; track exp.id; let i = $index) {
              <article
                appRevealOnScroll
                [revealDelay]="i * 90"
                class="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition hover:border-[var(--accent)]/40"
              >
                <!-- Timeline Node -->
                <span
                  class="absolute -start-[1.625rem] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--bg-primary)] sm:-start-[2.05rem]"
                  aria-hidden="true"
                ></span>

                <div class="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span class="inline-block rounded-lg bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent)]">
                      {{ lang.t(exp.type) }}
                    </span>
                    <h3 class="mt-2.5 text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                      {{ lang.t(exp.role) }}
                    </h3>
                    <p class="mt-0.5 text-sm font-semibold text-[var(--text-secondary)]">
                      {{ lang.t(exp.organization) }}
                    </p>
                  </div>

                  <span class="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)]">
                    {{ lang.t(exp.period) }}
                  </span>
                </div>

                <p class="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {{ lang.t(exp.summary) }}
                </p>

                <ul class="mt-4 space-y-1.5 border-t border-[var(--border-subtle)] pt-4">
                  @for (resp of exp.responsibilities; track $index) {
                    <li class="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                      <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true"></span>
                      <span>{{ lang.t(resp) }}</span>
                    </li>
                  }
                </ul>
              </article>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ExperienceComponent {
  protected readonly lang = inject(LanguageService);
  protected readonly headers = SECTION_HEADERS.experience;
  protected readonly experiences = EXPERIENCE_DATA;
}
