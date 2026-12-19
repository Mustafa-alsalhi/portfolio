import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NOT_FOUND_DATA } from '../../core/data/portfolio.data';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      class="relative flex min-h-[75vh] items-center justify-center px-4 py-20 sm:px-6 lg:px-8"
      aria-labelledby="not-found-title"
    >
      <div
        class="mx-auto max-w-xl rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center shadow-sm sm:p-12"
      >
        <p
          class="font-mono text-5xl font-bold tracking-tight text-[var(--accent)] sm:text-6xl"
        >
          {{ data.code }}
        </p>
        <h1
          id="not-found-title"
          class="mt-4 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
        >
          {{ lang.t(data.title) }}
        </h1>
        <p class="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
          {{ lang.t(data.description) }}
        </p>
        <div class="mt-8 flex justify-center">
          <a
            routerLink="/"
            class="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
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
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            <span>{{ lang.t(data.backHome) }}</span>
          </a>
        </div>
      </div>
    </section>
  `,
})
export class NotFoundComponent {
  protected readonly lang = inject(LanguageService);
  protected readonly data = NOT_FOUND_DATA;
}
