import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SECTION_HEADERS, SKILLS_DATA } from '../../../../core/data/portfolio.data';
import { LanguageService } from '../../../../core/services/language.service';
import { SectionHeaderComponent } from '../../../../shared/components/section-header/section-header.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [SectionHeaderComponent, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="skills" class="py-16 sm:py-24" aria-labelledby="skills-heading">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <app-section-header
          [eyebrow]="headers.eyebrow"
          [title]="headers.title"
          [subtitle]="headers.subtitle"
        />

        <div class="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          @for (category of skills; track category.id; let i = $index) {
            <article
              appRevealOnScroll
              [revealDelay]="i * 60"
              class="flex flex-col rounded-2xl border p-6 transition"
              [class]="
                category.featured
                  ? 'border-[var(--accent)]/40 bg-[var(--bg-surface)] shadow-sm md:col-span-2 lg:col-span-2'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
              "
            >
              <div class="flex items-start justify-between gap-3">
                <div>
                  <h3 class="text-lg font-bold text-[var(--text-primary)]">
                    {{ lang.t(category.title) }}
                  </h3>
                  <p class="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {{ lang.t(category.subtitle) }}
                  </p>
                </div>
                <span
                  class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--accent)]/25 bg-[var(--accent-soft)] text-[var(--accent)]"
                  aria-hidden="true"
                >
                  @switch (category.icon) {
                    @case ('frontend') {
                      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="16 18 22 12 16 6" />
                        <polyline points="8 6 2 12 8 18" />
                      </svg>
                    }
                    @case ('backend') {
                      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect width="20" height="8" x="2" y="2" rx="2" />
                        <rect width="20" height="8" x="2" y="14" rx="2" />
                      </svg>
                    }
                    @case ('code') {
                      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M4 17l6-6-6-6" />
                        <path d="M12 19h8" />
                      </svg>
                    }
                    @case ('database') {
                      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <ellipse cx="12" cy="5" rx="9" ry="3" />
                        <path d="M3 5v14a9 3 0 0 0 18 0V5" />
                        <path d="M3 12a9 3 0 0 0 18 0" />
                      </svg>
                    }
                    @case ('tools') {
                      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                      </svg>
                    }
                    @case ('system') {
                      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect width="20" height="14" x="2" y="3" rx="2" />
                        <line x1="8" x2="16" y1="21" y2="21" />
                        <line x1="12" x2="12" y1="17" y2="21" />
                      </svg>
                    }
                  }
                </span>
              </div>

              <div class="mt-5 flex flex-wrap gap-2">
                @for (skill of category.skills; track skill.name) {
                  <span
                    class="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition"
                    [class]="
                      skill.featured
                        ? 'border-[var(--accent)]/40 bg-[var(--accent-soft)] font-semibold text-[var(--accent)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)]'
                    "
                  >
                    <span class="font-mono">{{ skill.name }}</span>
                    @if (skill.note; as note) {
                      <span class="rounded bg-[var(--bg-surface)]/80 px-1.5 py-0.5 text-[10px] font-normal text-[var(--text-secondary)]">
                        {{ lang.t(note) }}
                      </span>
                    }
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
export class SkillsComponent {
  protected readonly lang = inject(LanguageService);
  protected readonly headers = SECTION_HEADERS.skills;
  protected readonly skills = SKILLS_DATA;
}
