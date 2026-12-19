import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  NgZone,
  OnInit,
  PLATFORM_ID,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { COMMON_UI, NAV_ITEMS } from '../../../core/data/portfolio.data';
import { SITE_CONFIG, isConfiguredUrl } from '../../../core/data/site.config';
import { SectionId } from '../../../core/models/portfolio.models';
import { LanguageService } from '../../../core/services/language.service';
import { ScrollSpyService } from '../../../core/services/scroll-spy.service';
import { ThemeService } from '../../../core/services/theme.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header
      class="fixed inset-x-0 top-0 z-40 transition-all duration-300"
      [class]="
        isScrolled()
          ? 'border-b border-[var(--border-subtle)] bg-[var(--nav-glass)] shadow-sm backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      "
    >
      <!-- Reading Progress Bar (2px, GPU scaleX) -->
      <div
        class="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-start bg-gradient-to-r from-[var(--accent)] via-sky-400 to-[var(--accent-secondary)] transition-transform duration-75"
        [style.transform]="'scaleX(' + scrollProgress() + ')'"
        aria-hidden="true"
      ></div>

      <nav
        class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6 lg:px-8"
        [attr.aria-label]="lang.t(labels.brandTagline)"
      >
        <!-- Brand -->
        <a
          href="#hero"
          (click)="navigateTo($event, 'hero')"
          class="group flex min-w-0 items-center gap-2 rounded-xl px-1 py-1 text-start sm:gap-2.5 sm:px-1.5 focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <span
            class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-soft)] font-mono text-[11px] font-bold text-[var(--accent)] transition-transform duration-200 group-hover:scale-105 sm:h-9 sm:w-9 sm:text-xs"
            aria-hidden="true"
          >
            &lt;/&gt;
          </span>
          <span class="flex min-w-0 flex-col leading-tight">
            <span class="truncate text-xs font-bold tracking-tight text-[var(--text-primary)] sm:text-base">
              {{ siteConfig.displayName }}
              <span class="font-mono text-[var(--accent)]">| {{ siteConfig.brandName }}</span>
            </span>
            <span class="hidden truncate text-[11px] text-[var(--text-muted)] sm:inline">
              {{ lang.t(labels.brandTagline) }}
            </span>
          </span>
        </a>

        <!-- Desktop Navigation Links -->
        <ul class="hidden items-center gap-1 lg:flex">
          @for (item of navItems; track item.id) {
            <li>
              <a
                [href]="'#' + item.id"
                (click)="navigateTo($event, item.id)"
                [attr.aria-current]="scrollSpy.activeSection() === item.id ? 'location' : null"
                class="relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                [class]="
                  scrollSpy.activeSection() === item.id
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)]/70 hover:text-[var(--text-primary)]'
                "
              >
                {{ lang.t(item.label) }}
              </a>
            </li>
          }
        </ul>

        <!-- Action Controls -->
        <div class="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <!-- Language Toggle -->
          <button
            type="button"
            (click)="lang.toggleLanguage()"
            [attr.aria-label]="lang.t(labels.toggleLanguage)"
            class="inline-flex h-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-2.5 font-mono text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {{ lang.t(labels.languageCode) }}
          </button>

          <!-- Theme Toggle -->
          <button
            type="button"
            (click)="theme.toggleTheme()"
            [attr.aria-label]="
              theme.isDark() ? lang.t(labels.toggleThemeToLight) : lang.t(labels.toggleThemeToDark)
            "
            [attr.aria-pressed]="theme.isDark()"
            class="group inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 text-[var(--text-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-95 focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            @if (theme.isDark()) {
              <svg
                class="h-4 w-4 transition-transform duration-300 group-hover:rotate-45"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>
            } @else {
              <svg
                class="h-4 w-4 transition-transform duration-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            }
          </button>

          <!-- CV Button (Protected against placeholder) -->
          @if (hasCv()) {
            <a
              [href]="siteConfig.cvUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="hidden items-center gap-1.5 rounded-xl bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:inline-flex"
            >
              <span>{{ lang.t(labels.downloadCv) }}</span>
            </a>
          } @else {
            <button
              type="button"
              (click)="notifyCvUnavailable()"
              class="hidden items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent)]/50 hover:text-[var(--text-primary)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:inline-flex"
            >
              <span>{{ lang.t(labels.downloadCv) }}</span>
            </button>
          }

          <!-- Mobile Menu Button -->
          <button
            type="button"
            (click)="toggleMobileMenu()"
            [attr.aria-expanded]="mobileOpen()"
            aria-controls="mobile-nav-drawer"
            [attr.aria-label]="mobileOpen() ? lang.t(labels.closeMenu) : lang.t(labels.openMenu)"
            class="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 text-[var(--text-primary)] transition hover:border-[var(--accent)] lg:hidden focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            @if (mobileOpen()) {
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            } @else {
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            }
          </button>
        </div>
      </nav>

      <!-- Mobile Navigation Drawer -->
      @if (mobileOpen()) {
        <div
          id="mobile-nav-drawer"
          class="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 px-4 pb-5 pt-3 shadow-lg backdrop-blur-md lg:hidden"
        >
          <ul class="flex flex-col gap-1">
            @for (item of navItems; track item.id) {
              <li>
                <a
                  [href]="'#' + item.id"
                  (click)="navigateTo($event, item.id); closeMobileMenu()"
                  [attr.aria-current]="scrollSpy.activeSection() === item.id ? 'location' : null"
                  class="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  [class]="
                    scrollSpy.activeSection() === item.id
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]'
                  "
                >
                  <span>{{ lang.t(item.label) }}</span>
                </a>
              </li>
            }
          </ul>

          <div class="mt-3 border-t border-[var(--border-subtle)] pt-3 sm:hidden">
            @if (hasCv()) {
              <a
                [href]="siteConfig.cvUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="flex w-full items-center justify-center rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-slate-950"
              >
                {{ lang.t(labels.downloadCv) }}
              </a>
            } @else {
              <button
                type="button"
                (click)="notifyCvUnavailable(); closeMobileMenu()"
                class="flex w-full items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)]"
              >
                {{ lang.t(labels.downloadCv) }}
              </button>
            }
          </div>
        </div>
      }
    </header>
  `,
})
export class NavbarComponent implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly ngZone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  protected readonly lang = inject(LanguageService);
  protected readonly theme = inject(ThemeService);
  protected readonly scrollSpy = inject(ScrollSpyService);

  protected readonly navItems = NAV_ITEMS;
  protected readonly labels = COMMON_UI;
  protected readonly siteConfig = SITE_CONFIG;

  protected readonly isScrolled = signal(false);
  protected readonly scrollProgress = signal(0);
  protected readonly mobileOpen = signal(false);
  protected readonly hasCv = computed(() => isConfiguredUrl(SITE_CONFIG.cvUrl));

  private rafPending = false;

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const updateScroll = () => {
      this.rafPending = false;
      const y = window.scrollY;
      const docHeight =
        this.document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
      const scrolled = y > 20;

      if (scrolled !== this.isScrolled() || Math.abs(progress - this.scrollProgress()) > 0.004) {
        this.ngZone.run(() => {
          this.isScrolled.set(scrolled);
          this.scrollProgress.set(progress);
        });
      }
    };

    const onScroll = () => {
      if (!this.rafPending) {
        this.rafPending = true;
        window.requestAnimationFrame(updateScroll);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && this.mobileOpen()) {
        this.ngZone.run(() => this.closeMobileMenu());
      }
    };

    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('keydown', onKeyDown);
    });

    this.destroyRef.onDestroy(() => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
      this.setBodyScrollLock(false);
    });
  }

  protected navigateTo(event: Event, sectionId: SectionId): void {
    event.preventDefault();
    this.scrollSpy.setActiveSection(sectionId);

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const target = this.document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      void this.router.navigate(['/'], { fragment: sectionId });
    }
  }

  protected toggleMobileMenu(): void {
    const next = !this.mobileOpen();
    this.mobileOpen.set(next);
    this.setBodyScrollLock(next);
  }

  protected closeMobileMenu(): void {
    if (this.mobileOpen()) {
      this.mobileOpen.set(false);
      this.setBodyScrollLock(false);
    }
  }

  protected notifyCvUnavailable(): void {
    this.toast.show(this.lang.t(this.labels.cvUnavailable), 'info');
  }

  private setBodyScrollLock(locked: boolean): void {
    if (!isPlatformBrowser(this.platformId) || !this.document.body) {
      return;
    }
    this.document.body.style.overflow = locked ? 'hidden' : '';
  }
}
