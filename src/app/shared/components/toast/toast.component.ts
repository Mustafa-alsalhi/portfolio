import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="pointer-events-none fixed bottom-5 inset-x-0 z-50 flex flex-col items-center gap-2 px-4"
      aria-live="polite"
      aria-atomic="true"
    >
      @for (item of toast.toasts(); track item.id) {
        <div
          role="status"
          class="toast-enter pointer-events-auto flex max-w-md items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium shadow-lg backdrop-blur-md"
          [class]="
            item.tone === 'success'
              ? 'border-emerald-500/35 bg-emerald-950/90 text-emerald-100'
              : item.tone === 'warning'
                ? 'border-amber-500/35 bg-amber-950/90 text-amber-100'
                : 'border-[var(--border-strong)] bg-[var(--bg-surface)]/95 text-[var(--text-primary)]'
          "
        >
          <span
            class="h-2 w-2 shrink-0 rounded-full"
            [class]="
              item.tone === 'success'
                ? 'bg-emerald-400'
                : item.tone === 'warning'
                  ? 'bg-amber-400'
                  : 'bg-[var(--accent)]'
            "
            aria-hidden="true"
          ></span>
          <span class="flex-1">{{ item.text }}</span>
          <button
            type="button"
            (click)="toast.dismiss(item.id)"
            class="rounded-lg p-1 opacity-75 transition hover:opacity-100 focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            aria-label="Dismiss notification"
          >
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>
      }
    </div>
  `,
})
export class ToastComponent {
  protected readonly toast = inject(ToastService);
}
