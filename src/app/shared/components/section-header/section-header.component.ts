import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { LocalizedText } from '../../../core/models/portfolio.models';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-section-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mb-10 max-w-3xl sm:mb-12">
      <div class="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/25 bg-[var(--accent-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--accent)]">
        <span class="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true"></span>
        <span>{{ lang.t(eyebrow()) }}</span>
      </div>
      <h2 class="mt-3 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl lg:text-4xl">
        {{ lang.t(title()) }}
      </h2>
      @if (subtitle(); as sub) {
        <p class="mt-3 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          {{ lang.t(sub) }}
        </p>
      }
    </div>
  `,
})
export class SectionHeaderComponent {
  protected readonly lang = inject(LanguageService);

  readonly eyebrow = input.required<LocalizedText>();
  readonly title = input.required<LocalizedText>();
  readonly subtitle = input<LocalizedText | null>(null);
}
