import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  PLATFORM_ID,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import {
  PROJECTS_DATA,
  PROJECT_CATEGORIES,
  SECTION_HEADERS,
} from '../../../../core/data/portfolio.data';
import { ProjectCategoryId, ProjectItem } from '../../../../core/models/portfolio.models';
import { LanguageService } from '../../../../core/services/language.service';
import { ProjectCardComponent } from '../../../../shared/components/project-card/project-card.component';
import { ProjectModalComponent } from '../../../../shared/components/project-modal/project-modal.component';
import { SectionHeaderComponent } from '../../../../shared/components/section-header/section-header.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    SectionHeaderComponent,
    ProjectCardComponent,
    ProjectModalComponent,
    RevealOnScrollDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="projects"
      class="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45 py-16 sm:py-24"
      aria-labelledby="projects-heading"
    >
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <app-section-header
          [eyebrow]="headers.eyebrow"
          [title]="headers.title"
          [subtitle]="headers.subtitle"
        />

        <!-- Filter Pills with Counts -->
        <div
          class="mb-8 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Project categories"
        >
          @for (cat of categories; track cat.id) {
            <button
              type="button"
              (click)="selectCategory(cat.id)"
              [attr.aria-pressed]="activeCategory() === cat.id"
              class="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition sm:text-sm focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              [class]="
                activeCategory() === cat.id
                  ? 'border-[var(--accent)] bg-[var(--accent)] text-slate-950 shadow-sm'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent)]/50 hover:text-[var(--text-primary)]'
              "
            >
              <span>{{ lang.t(cat.label) }}</span>
              <span
                class="rounded-md px-1.5 py-0.5 font-mono text-[11px]"
                [class]="
                  activeCategory() === cat.id
                    ? 'bg-slate-950/15 text-slate-950'
                    : 'bg-[var(--bg-secondary)] text-[var(--text-muted)]'
                "
              >
                {{ categoryCounts()[cat.id] }}
              </span>
            </button>
          }
        </div>

        <!-- Projects Grid -->
        <div class="grid gap-6 md:grid-cols-2">
          @for (project of filteredProjects(); track project.slug; let i = $index) {
            <div appRevealOnScroll [revealDelay]="i * 70" class="h-full">
              <app-project-card
                [project]="project"
                (selectProject)="openCaseStudy($event)"
              />
            </div>
          }
        </div>
      </div>

      <app-project-modal
        [project]="selectedProject()"
        (closed)="closeCaseStudy()"
      />
    </section>
  `,
})
export class ProjectsComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly lang = inject(LanguageService);
  protected readonly headers = SECTION_HEADERS.projects;
  protected readonly categories = PROJECT_CATEGORIES;
  protected readonly allProjects = PROJECTS_DATA;

  readonly activeCategory = signal<ProjectCategoryId>('all');
  readonly selectedProject = signal<ProjectItem | null>(null);

  private lastTriggerEl: HTMLElement | null = null;

  readonly categoryCounts = computed<Record<ProjectCategoryId, number>>(() => {
    const counts: Record<ProjectCategoryId, number> = {
      all: this.allProjects.length,
      erp: 0,
      'web-mobile': 0,
      hospitality: 0,
    };
    for (const project of this.allProjects) {
      counts[project.category] += 1;
    }
    return counts;
  });

  readonly filteredProjects = computed<readonly ProjectItem[]>(() => {
    const cat = this.activeCategory();
    if (cat === 'all') {
      return this.allProjects;
    }
    return this.allProjects.filter((p) => p.category === cat);
  });

  constructor() {
    this.route.queryParamMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((params) => {
        const slug = params.get('project');
        if (!slug) {
          this.selectedProject.set(null);
          return;
        }
        const match = this.allProjects.find((p) => p.slug === slug) ?? null;
        this.selectedProject.set(match);
      });
  }

  selectCategory(category: ProjectCategoryId): void {
    this.activeCategory.set(category);
  }

  protected openCaseStudy(payload: {
    project: ProjectItem;
    triggerEl: HTMLElement | null;
  }): void {
    this.lastTriggerEl = payload.triggerEl;
    this.selectedProject.set(payload.project);
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { project: payload.project.slug },
      queryParamsHandling: 'merge',
    });
  }

  protected closeCaseStudy(): void {
    this.selectedProject.set(null);
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { project: null },
      queryParamsHandling: 'merge',
    });

    if (isPlatformBrowser(this.platformId) && this.lastTriggerEl) {
      const el = this.lastTriggerEl;
      this.lastTriggerEl = null;
      setTimeout(() => el.focus(), 0);
    }
  }
}
