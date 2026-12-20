import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, PLATFORM_ID, computed, inject, input, output } from '@angular/core';
import { COMMON_UI } from '../../../core/data/portfolio.data';
import { isConfiguredUrl } from '../../../core/data/site.config';
import { ProjectItem } from '../../../core/models/portfolio.models';
import { LanguageService } from '../../../core/services/language.service';
import { ProjectPreviewComponent } from '../project-preview/project-preview.component';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [ProjectPreviewComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article
      (pointermove)="onPointerMove($event)"
      class="spotlight-card group flex h-full flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
    >
      <app-project-preview [project]="project()" />

      <div class="mt-4 flex items-center justify-between gap-2">
        <span class="rounded-lg bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent)]">
          {{ lang.t(project().categoryLabel) }}
        </span>
        @if (project().date; as date) {
          <span class="font-mono text-xs text-[var(--text-muted)]">
            {{ lang.t(date) }}
          </span>
        }
      </div>

      <h3 class="mt-3 text-lg font-bold leading-snug text-[var(--text-primary)] sm:text-xl">
        {{ lang.t(project().title) }}
      </h3>

      <p class="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
        {{ lang.t(project().summary) }}
      </p>

      <div class="mt-4 flex flex-wrap gap-1.5">
        @for (tech of project().allTech.slice(0, 5); track tech) {
          <span class="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
            {{ tech }}
          </span>
        }
        @if (project().allTech.length > 5) {
          <span class="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
            +{{ project().allTech.length - 5 }}
          </span>
        }
      </div>

      <div class="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-subtle)] pt-4">
        <button
          type="button"
          (click)="onOpenDetails($event)"
          class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-slate-950 transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <span>{{ lang.t(labels.viewDetails) }}</span>
          <svg class="h-3.5 w-3.5 rtl-flip" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>

        @if (hasGithub()) {
          <a
            [href]="project().githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <span>{{ lang.t(labels.githubLabel) }}</span>
          </a>
        } @else {
          <span
            class="inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2.5 text-xs font-semibold text-amber-400"
            [title]="project().privateNote ? lang.t(project().privateNote!) : ''"
          >
            <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span>{{ lang.isRtl() ? 'مستودع خاص' : 'Private' }}</span>
          </span>
        }

        @if (hasLiveDemo()) {
          <a
            [href]="project().liveDemoUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {{ lang.t(labels.liveDemoLabel) }}
          </a>
        }
      </div>
    </article>
  `,
})
export class ProjectCardComponent {
  private readonly platformId = inject(PLATFORM_ID);
  protected readonly lang = inject(LanguageService);
  protected readonly labels = COMMON_UI;

  readonly project = input.required<ProjectItem>();
  readonly selectProject = output<{ project: ProjectItem; triggerEl: HTMLElement | null }>();

  protected readonly hasGithub = computed(() =>
    isConfiguredUrl(this.project().githubUrl),
  );

  protected readonly hasLiveDemo = computed(() =>
    isConfiguredUrl(this.project().liveDemoUrl),
  );

  protected onOpenDetails(event: Event): void {
    const triggerEl = event.currentTarget as HTMLElement | null;
    this.selectProject.emit({ project: this.project(), triggerEl });
  }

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
