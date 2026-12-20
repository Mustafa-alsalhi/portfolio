import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  NgZone,
  OnInit,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { COMMON_UI, HERO_DATA, PROJECTS_DATA } from '../../../../core/data/portfolio.data';
import { SITE_CONFIG } from '../../../../core/data/site.config';
import { LanguageService } from '../../../../core/services/language.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="hero"
      class="relative isolate overflow-hidden pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pt-20"
      aria-labelledby="hero-title"
    >
      <!-- Geometric Grid & Ambient Glow -->
      <div class="hero-grid-bg pointer-events-none absolute inset-0 -z-20" aria-hidden="true"></div>
      <div
        class="hero-ambient-glow pointer-events-none absolute -top-28 start-1/2 -z-10 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full blur-3xl sm:h-[34rem] sm:w-[34rem]"
        aria-hidden="true"
      ></div>

      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <!-- Main Copy -->
          <div class="lg:col-span-7">
            <!-- Availability Badge -->
            <div
              class="hero-stagger inline-flex max-w-full items-start gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-medium leading-snug text-emerald-400 sm:items-center sm:rounded-full sm:py-1.5 sm:text-sm"
              style="--stagger-delay: 40ms"
            >
              <span class="relative mt-1 flex h-2 w-2 shrink-0 sm:mt-0" aria-hidden="true">
                <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
              </span>
              <span class="text-start">{{ lang.t(hero.availabilityBadge) }}</span>
            </div>

            <p
              class="hero-stagger mt-6 text-sm font-semibold uppercase tracking-wider text-[var(--accent)] sm:text-base"
              style="--stagger-delay: 110ms"
            >
              {{ lang.t(hero.greeting) }}
            </p>

            <h1
              id="hero-title"
              class="hero-stagger mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.15]"
              style="--stagger-delay: 180ms"
            >
              {{ lang.t(hero.name) }}
            </h1>

            <p
              class="hero-stagger mt-4 text-lg font-semibold text-[var(--text-primary)] sm:text-2xl"
              style="--stagger-delay: 250ms"
            >
              {{ lang.t(hero.rolePrefix) }}
              <span class="keyword-shimmer font-extrabold">{{ hero.roleKeyword }}</span>
              <span class="mt-1 block font-mono text-sm font-medium text-[var(--text-muted)] sm:inline sm:ms-2 sm:text-base">
                {{ lang.t(hero.roleSuffix) }}
              </span>
            </p>

            <p
              class="hero-stagger mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
              style="--stagger-delay: 320ms"
            >
              {{ lang.t(hero.valueStatement) }}
            </p>

            <!-- CTA Actions -->
            <div
              class="hero-stagger mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center"
              style="--stagger-delay: 390ms"
            >
              <a
                href="#projects"
                (click)="scrollTo($event, 'projects')"
                class="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-slate-950 shadow-sm transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <span>{{ lang.t(hero.primaryCta) }}</span>
                <svg
                  class="h-4 w-4 rtl-flip"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>

              <a
                href="#contact"
                (click)="scrollTo($event, 'contact')"
                class="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <span>{{ lang.t(hero.secondaryCta) }}</span>
              </a>

              <a
                [href]="siteConfig.githubUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--text-primary)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
                <span>{{ lang.t(common.githubLabel) }}</span>
              </a>
            </div>
          </div>

          <!-- Architecture Blueprint Card -->
          <div class="hero-stagger lg:col-span-5" style="--stagger-delay: 280ms">
            <div class="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 p-5 shadow-xl backdrop-blur-md sm:p-6">
              <div class="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                <div class="flex items-center gap-2">
                  <span class="h-2.5 w-2.5 rounded-full bg-rose-400/80" aria-hidden="true"></span>
                  <span class="h-2.5 w-2.5 rounded-full bg-amber-400/80" aria-hidden="true"></span>
                  <span class="h-2.5 w-2.5 rounded-full bg-emerald-400/80" aria-hidden="true"></span>
                </div>
                <span class="font-mono text-xs font-medium text-[var(--text-muted)]">
                  {{ lang.t(hero.archCardTitle) }}
                </span>
              </div>

              <div class="relative mt-5 flex flex-col gap-3">
                @for (layer of hero.archLayers; track layer.badge; let idx = $index; let last = $last) {
                  <div
                    class="relative rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 p-3.5 transition hover:border-[var(--accent)]/40"
                  >
                    <div class="flex items-center justify-between gap-3">
                      <div class="min-w-0">
                        <p class="font-mono text-xs font-semibold text-[var(--accent)]">
                          {{ layer.title }}
                        </p>
                        <p class="mt-0.5 text-xs text-[var(--text-secondary)]">
                          {{ lang.t(layer.subtitle) }}
                        </p>
                      </div>
                      <span
                        class="shrink-0 rounded-lg border border-[var(--accent)]/25 bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[11px] font-bold text-[var(--accent)]"
                      >
                        {{ layer.badge }}
                      </span>
                    </div>
                  </div>

                  @if (!last) {
                    <div class="flex justify-center" aria-hidden="true">
                      <svg class="h-5 w-6 text-[var(--accent)]" viewBox="0 0 24 20" fill="none">
                        <line
                          x1="12"
                          y1="0"
                          x2="12"
                          y2="20"
                          stroke="currentColor"
                          stroke-width="2"
                          class="arch-beam"
                        />
                      </svg>
                    </div>
                  }
                }
              </div>
            </div>
          </div>
        </div>

        <!-- 4 Hero Metric Cards -->
        <div
          class="hero-stagger mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
          style="--stagger-delay: 460ms"
        >
          @for (metric of hero.metrics; track $index) {
            <div
              class="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 p-5 backdrop-blur-sm transition hover:border-[var(--accent)]/40"
            >
              <p class="font-mono text-2xl font-bold text-[var(--accent)] sm:text-3xl">
                @if (metric.value !== undefined) {
                  {{ projectCount() }}
                } @else if (metric.displayValue) {
                  {{ lang.t(metric.displayValue) }}
                }
              </p>
              <p class="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
                {{ lang.t(metric.label) }}
              </p>
              <p class="mt-1 text-xs text-[var(--text-muted)]">
                {{ lang.t(metric.description) }}
              </p>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class HeroComponent implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly ngZone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly lang = inject(LanguageService);
  protected readonly hero = HERO_DATA;
  protected readonly common = COMMON_UI;
  protected readonly siteConfig = SITE_CONFIG;

  protected readonly projectCount = signal(0);

  ngOnInit(): void {
    const target = PROJECTS_DATA.length;

    if (!isPlatformBrowser(this.platformId)) {
      this.projectCount.set(target);
      return;
    }

    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      this.projectCount.set(target);
      return;
    }

    let rafId = 0;
    const duration = 800;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(eased * target);

      if (value !== this.projectCount()) {
        this.ngZone.run(() => this.projectCount.set(value));
      }

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    this.ngZone.runOutsideAngular(() => {
      rafId = window.requestAnimationFrame(step);
    });

    this.destroyRef.onDestroy(() => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    });
  }

  protected scrollTo(event: Event, id: string): void {
    event.preventDefault();
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
