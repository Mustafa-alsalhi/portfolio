import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import {
  EDUCATION_ENTRIES,
  EDUCATION_TABS,
  PROFESSIONAL_CERTIFICATIONS,
  SECTION_HEADERS,
  TECH_CERTIFICATIONS,
} from '../../../../core/data/portfolio.data';
import { EducationTabId } from '../../../../core/models/portfolio.models';
import { LanguageService } from '../../../../core/services/language.service';
import { SectionHeaderComponent } from '../../../../shared/components/section-header/section-header.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [SectionHeaderComponent, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="education"
      class="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45 py-16 sm:py-24"
      aria-labelledby="education-heading"
    >
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <app-section-header
          [eyebrow]="headers.eyebrow"
          [title]="headers.title"
          [subtitle]="headers.subtitle"
        />

        <!-- Tabs -->
        <div
          role="tablist"
          [attr.aria-label]="lang.t(headers.title)"
          class="mb-8 flex w-full flex-wrap gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 sm:inline-flex sm:w-auto sm:gap-2"
        >
          @for (tab of tabs; track tab.id; let idx = $index) {
            <button
              type="button"
              role="tab"
              [id]="'tab-' + tab.id"
              [attr.aria-selected]="activeTab() === tab.id"
              [attr.aria-controls]="'panel-' + tab.id"
              [tabindex]="activeTab() === tab.id ? 0 : -1"
              (click)="selectTab(tab.id)"
              (keydown)="onTabKeyDown($event, idx)"
              class="flex-1 rounded-xl px-3 py-2.5 text-center text-xs font-semibold transition sm:flex-initial sm:px-4 sm:text-sm focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              [class]="
                activeTab() === tab.id
                  ? 'bg-[var(--accent)] text-slate-950 shadow-sm'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              "
            >
              {{ lang.t(tab.label) }}
            </button>
          }
        </div>

        <!-- Tab Panels -->
        @switch (activeTab()) {
          @case ('education') {
            <div
              id="panel-education"
              role="tabpanel"
              aria-labelledby="tab-education"
              class="grid gap-5 md:grid-cols-3"
            >
              @for (edu of educationEntries; track edu.id; let i = $index) {
                <article
                  appRevealOnScroll
                  [revealDelay]="i * 60"
                  class="flex flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
                >
                  <span class="self-start rounded-lg bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--accent)]">
                    {{ lang.t(edu.period) }}
                  </span>
                  <h3 class="mt-4 text-lg font-bold text-[var(--text-primary)]">
                    {{ lang.t(edu.degree) }}
                  </h3>
                  <p class="mt-1.5 text-sm font-medium text-[var(--text-secondary)]">
                    {{ lang.t(edu.institution) }}
                  </p>
                  @if (edu.highlight; as highlight) {
                    <p class="mt-3 border-t border-[var(--border-subtle)] pt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                      {{ lang.t(highlight) }}
                    </p>
                  }
                </article>
              }
            </div>
          }

          @case ('tech-certs') {
            <div
              id="panel-tech-certs"
              role="tabpanel"
              aria-labelledby="tab-tech-certs"
              class="grid gap-5 md:grid-cols-2"
            >
              @for (group of techCerts; track group.id; let i = $index) {
                <article
                  appRevealOnScroll
                  [revealDelay]="i * 60"
                  class="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
                >
                  <h3 class="text-lg font-bold text-[var(--text-primary)]">
                    {{ lang.t(group.issuer) }}
                  </h3>
                  @if (group.program; as program) {
                    <p class="mt-1 text-xs font-medium text-[var(--accent)]">
                      {{ lang.t(program) }}
                    </p>
                  }
                  <ul class="mt-4 space-y-2">
                    @for (item of group.items; track $index) {
                      <li class="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                        <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true"></span>
                        <span>{{ lang.t(item) }}</span>
                      </li>
                    }
                  </ul>
                </article>
              }
            </div>
          }

          @case ('professional') {
            <div
              id="panel-professional"
              role="tabpanel"
              aria-labelledby="tab-professional"
              class="grid gap-5"
            >
              @for (group of professionalCerts; track group.id) {
                <article
                  appRevealOnScroll
                  class="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8"
                >
                  <h3 class="text-lg font-bold text-[var(--text-primary)]">
                    {{ lang.t(group.issuer) }}
                  </h3>
                  @if (group.program; as program) {
                    <p class="mt-1 text-sm font-medium text-[var(--accent)]">
                      {{ lang.t(program) }}
                    </p>
                  }
                  <div class="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    @for (item of group.items; track $index) {
                      <div class="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-xs font-medium text-[var(--text-primary)] sm:text-sm">
                        <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true"></span>
                        <span>{{ lang.t(item) }}</span>
                      </div>
                    }
                  </div>
                </article>
              }
            </div>
          }
        }
      </div>
    </section>
  `,
})
export class EducationComponent {
  protected readonly lang = inject(LanguageService);
  protected readonly headers = SECTION_HEADERS.education;
  protected readonly tabs = EDUCATION_TABS;
  protected readonly educationEntries = EDUCATION_ENTRIES;
  protected readonly techCerts = TECH_CERTIFICATIONS;
  protected readonly professionalCerts = PROFESSIONAL_CERTIFICATIONS;

  readonly activeTab = signal<EducationTabId>('education');

  selectTab(id: EducationTabId): void {
    this.activeTab.set(id);
  }

  protected onTabKeyDown(event: KeyboardEvent, index: number): void {
    const total = this.tabs.length;
    const isRtl = this.lang.isRtl();
    let nextIndex = index;

    if (event.key === 'ArrowRight') {
      nextIndex = isRtl ? (index - 1 + total) % total : (index + 1) % total;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = isRtl ? (index + 1) % total : (index - 1 + total) % total;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = total - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nextTab = this.tabs[nextIndex];
    this.selectTab(nextTab.id);

    const nextEl = (event.currentTarget as HTMLElement | null)
      ?.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
      .item(nextIndex);
    nextEl?.focus();
  }
}
