import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { COMMON_UI, NAV_ITEMS } from '../../../core/data/portfolio.data';
import { SITE_CONFIG, isConfiguredUrl } from '../../../core/data/site.config';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 py-10">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p class="text-base font-bold text-[var(--text-primary)]">
              {{ siteConfig.displayName }}
              <span class="font-mono text-[var(--accent)]">| {{ siteConfig.brandName }}</span>
            </p>
            <p class="mt-1 text-sm text-[var(--text-secondary)]">
              {{ lang.t(labels.rightsReserved) }}
            </p>
            <p class="mt-1 text-xs text-[var(--text-muted)]">
              {{ lang.t(labels.builtWith) }}
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-4 text-sm">
            @for (item of quickLinks; track item.id) {
              <a
                [href]="'#' + item.id"
                class="text-[var(--text-secondary)] transition hover:text-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-md px-1 py-0.5"
              >
                {{ lang.t(item.label) }}
              </a>
            }

            <a
              [href]="siteConfig.githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>{{ lang.t(labels.githubLabel) }}</span>
            </a>

            @if (hasLinkedIn()) {
              <a
                [href]="siteConfig.linkedinUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>{{ lang.t(labels.linkedinLabel) }}</span>
              </a>
            }
          </div>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  protected readonly lang = inject(LanguageService);
  protected readonly labels = COMMON_UI;
  protected readonly siteConfig = SITE_CONFIG;
  protected readonly quickLinks = NAV_ITEMS.slice(0, 5);
  protected readonly hasLinkedIn = computed(() => isConfiguredUrl(SITE_CONFIG.linkedinUrl));
}
