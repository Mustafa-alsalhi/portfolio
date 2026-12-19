import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { ProjectItem } from '../../../core/models/portfolio.models';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-project-preview',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
    >
      @if (showRealImage()) {
        <img
          [src]="project().previewImage"
          [alt]="lang.t(project().title)"
          loading="lazy"
          decoding="async"
          (error)="onImageError()"
          class="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      } @else {
        <!-- Architectural UI Mockup Fallback -->
        <div
          class="flex h-full w-full flex-col justify-between p-4 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          [style.background]="
            'radial-gradient(circle at 85% 15%, ' + project().accentColor + '22, transparent 58%)'
          "
        >
          <!-- Window Top Bar -->
          <div class="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
            <div class="flex items-center gap-1.5" aria-hidden="true">
              <span class="h-2 w-2 rounded-full bg-rose-400/70"></span>
              <span class="h-2 w-2 rounded-full bg-amber-400/70"></span>
              <span class="h-2 w-2 rounded-full bg-emerald-400/70"></span>
            </div>
            <span class="font-mono text-[10px] font-medium text-[var(--text-muted)]">
              {{ project().slug }}
            </span>
          </div>

          <!-- Center Blueprint -->
          <div class="my-auto py-2">
            <span
              class="inline-block rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold"
              [style.backgroundColor]="project().accentColor + '1F'"
              [style.color]="project().accentColor"
            >
              {{ lang.t(project().categoryLabel) }}
            </span>
            <p class="mt-2 line-clamp-1 text-sm font-bold text-[var(--text-primary)] sm:text-base">
              {{ lang.t(project().title) }}
            </p>
            <p class="mt-0.5 line-clamp-1 text-xs text-[var(--text-secondary)]">
              {{ lang.t(project().subtitle) }}
            </p>
          </div>

          <!-- Bottom Tech Strip -->
          <div class="flex flex-wrap items-center gap-1.5 pt-2">
            @for (tech of project().topTech; track tech) {
              <span
                class="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--text-secondary)]"
              >
                {{ tech }}
              </span>
            }
          </div>
        </div>
      }
    </div>
  `,
})
export class ProjectPreviewComponent {
  protected readonly lang = inject(LanguageService);

  readonly project = input.required<ProjectItem>();
  private readonly imageFailed = signal(false);

  protected readonly showRealImage = computed(
    () => Boolean(this.project().previewImage?.trim()) && !this.imageFailed(),
  );

  protected onImageError(): void {
    this.imageFailed.set(true);
  }
}
