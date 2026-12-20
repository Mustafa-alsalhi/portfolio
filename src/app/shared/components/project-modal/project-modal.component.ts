import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { COMMON_UI, PROJECT_MODAL_LABELS } from '../../../core/data/portfolio.data';
import { isConfiguredUrl } from '../../../core/data/site.config';
import { ProjectItem } from '../../../core/models/portfolio.models';
import { LanguageService } from '../../../core/services/language.service';
import { ProjectPreviewComponent } from '../project-preview/project-preview.component';

@Component({
  selector: 'app-project-modal',
  standalone: true,
  imports: [ProjectPreviewComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (project(); as item) {
      <div
        class="modal-backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-sm sm:p-6"
        role="dialog"
        aria-modal="true"
        [attr.aria-labelledby]="'modal-title-' + item.slug"
        (click)="onBackdropClick($event)"
      >
        <div
          #modalPanel
          tabindex="-1"
          class="modal-panel-enter relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 shadow-2xl sm:max-h-[90vh] sm:p-8"
        >
          <!-- Header -->
          <div class="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="rounded-lg bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent)]">
                  {{ lang.t(item.categoryLabel) }}
                </span>
                @if (item.date; as date) {
                  <span class="font-mono text-xs text-[var(--text-muted)]">
                    {{ lang.t(date) }}
                  </span>
                }
              </div>
              <h3
                [id]="'modal-title-' + item.slug"
                class="mt-2.5 text-xl font-bold text-[var(--text-primary)] sm:text-2xl"
              >
                {{ lang.t(item.title) }}
              </h3>
              <p class="mt-1 text-sm text-[var(--text-secondary)]">
                {{ lang.t(item.subtitle) }}
              </p>
            </div>

            <button
              type="button"
              (click)="closeModal()"
              [attr.aria-label]="lang.t(common.closeModal)"
              class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--text-primary)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>

          <!-- Preview -->
          <div class="mt-6">
            <app-project-preview [project]="item" />
          </div>

          <!-- Optional Metrics (e.g., HotelPro 9 roles, 50+ permissions) -->
          @if (item.caseStudy.metrics?.length) {
            <div class="mt-5 grid grid-cols-2 gap-3">
              @for (metric of item.caseStudy.metrics; track $index; let idx = $index) {
                <div class="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 text-center">
                  <p class="font-mono text-2xl font-bold text-[var(--accent)]">
                    {{ animatedMetrics().at(idx) ?? metric.value }}{{ metric.suffix ?? '' }}
                  </p>
                  <p class="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                    {{ lang.t(metric.label) }}
                  </p>
                </div>
              }
            </div>
          }

          <!-- Case Study Details -->
          <div class="mt-6 space-y-6">
            <div>
              <h4 class="text-sm font-bold uppercase tracking-wider text-[var(--accent)]">
                {{ lang.t(labels.objective) }}
              </h4>
              <p class="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {{ lang.t(item.caseStudy.objective) }}
              </p>
            </div>

            <div class="rounded-xl border border-[var(--accent)]/20 bg-[var(--accent-soft)] p-4">
              <h4 class="text-sm font-bold text-[var(--text-primary)]">
                {{ lang.t(labels.angularRole) }}
              </h4>
              <p class="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {{ lang.t(item.caseStudy.angularRole) }}
              </p>
            </div>

            <div>
              <h4 class="text-sm font-bold uppercase tracking-wider text-[var(--accent)]">
                {{ lang.t(labels.features) }}
              </h4>
              <ul class="mt-3 space-y-2">
                @for (feature of item.caseStudy.features; track $index) {
                  <li class="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                    <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true"></span>
                    <span>{{ lang.t(feature) }}</span>
                  </li>
                }
              </ul>
            </div>

            <div>
              <h4 class="text-sm font-bold uppercase tracking-wider text-[var(--accent)]">
                {{ lang.t(labels.techStack) }}
              </h4>
              <div class="mt-3 flex flex-wrap gap-2">
                @for (tech of item.allTech; track tech) {
                  <span class="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-xs font-medium text-[var(--text-primary)]">
                    {{ tech }}
                  </span>
                }
              </div>
            </div>
          </div>

          <!-- Footer Actions -->
          <div class="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
            @if (!hasGithub() && item.privateNote) {
              <p class="text-xs text-amber-400/90">
                {{ lang.t(item.privateNote) }}
              </p>
            } @else if (!hasLiveDemo()) {
              <p class="text-xs text-[var(--text-muted)]">
                {{ lang.t(labels.noLiveDemo) }}
              </p>
            }
            <div class="flex w-full flex-wrap items-center gap-3 sm:ms-auto sm:w-auto">
              @if (hasLiveDemo()) {
                <a
                  [href]="item.liveDemoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] sm:flex-initial"
                >
                  {{ lang.t(common.liveDemoLabel) }}
                </a>
              }
              @if (hasGithub()) {
                <a
                  [href]="item.githubUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-xs font-semibold text-slate-950 transition hover:opacity-90 sm:flex-initial"
                >
                  {{ lang.t(common.githubLabel) }}
                </a>
              } @else {
                <span class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs font-semibold text-amber-400 sm:flex-initial">
                  <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <span>{{ lang.isRtl() ? 'مستودع خاص' : 'Private Repo' }}</span>
                </span>
              }
            </div>
          </div>
        </div>
      </div>
    }
  `,
})
export class ProjectModalComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly ngZone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly lang = inject(LanguageService);
  protected readonly labels = PROJECT_MODAL_LABELS;
  protected readonly common = COMMON_UI;

  readonly project = input<ProjectItem | null>(null);
  readonly closed = output<void>();

  private readonly modalPanel = viewChild<ElementRef<HTMLElement>>('modalPanel');
  protected readonly animatedMetrics = signal<number[]>([]);

  protected readonly hasGithub = computed(() => {
    const p = this.project();
    return p ? isConfiguredUrl(p.githubUrl) : false;
  });

  protected readonly hasLiveDemo = computed(() => {
    const p = this.project();
    return p ? isConfiguredUrl(p.liveDemoUrl) : false;
  });

  constructor() {
    let keyListener: ((e: KeyboardEvent) => void) | null = null;
    let metricsRafId = 0;

    effect(() => {
      const current = this.project();
      if (metricsRafId && isPlatformBrowser(this.platformId)) {
        window.cancelAnimationFrame(metricsRafId);
        metricsRafId = 0;
      }

      if (!isPlatformBrowser(this.platformId)) {
        this.animatedMetrics.set(current?.caseStudy.metrics?.map((m) => m.value) ?? []);
        return;
      }

      if (current) {
        const targets = current.caseStudy.metrics?.map((m) => m.value) ?? [];
        const reducedMotion =
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (targets.length === 0 || reducedMotion) {
          this.animatedMetrics.set(targets);
        } else {
          this.animatedMetrics.set(targets.map(() => 0));
          const duration = 750;
          const start = performance.now();

          const animate = (now: number) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            const nextValues = targets.map((t) => Math.round(eased * t));
            this.ngZone.run(() => this.animatedMetrics.set(nextValues));
            if (progress < 1) {
              metricsRafId = window.requestAnimationFrame(animate);
            }
          };

          this.ngZone.runOutsideAngular(() => {
            metricsRafId = window.requestAnimationFrame(animate);
          });
        }

        this.document.body.style.overflow = 'hidden';
        setTimeout(() => {
          this.modalPanel()?.nativeElement.focus();
        }, 0);

        if (!keyListener) {
          keyListener = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
              this.ngZone.run(() => this.closeModal());
            }
          };
          this.ngZone.runOutsideAngular(() => {
            window.addEventListener('keydown', keyListener!);
          });
        }
      } else {
        this.document.body.style.overflow = '';
        if (keyListener) {
          window.removeEventListener('keydown', keyListener);
          keyListener = null;
        }
      }
    });

    this.destroyRef.onDestroy(() => {
      if (isPlatformBrowser(this.platformId)) {
        if (metricsRafId) {
          window.cancelAnimationFrame(metricsRafId);
        }
        this.document.body.style.overflow = '';
        if (keyListener) {
          window.removeEventListener('keydown', keyListener);
        }
      }
    });
  }

  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeModal();
    }
  }

  protected closeModal(): void {
    this.closed.emit();
  }
}
