import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CONTACT_DATA, SECTION_HEADERS } from '../../../../core/data/portfolio.data';
import {
  SITE_CONFIG,
  buildMailtoUrl,
  buildWhatsAppUrl,
  isConfiguredUrl,
  isConfiguredValue,
} from '../../../../core/data/site.config';
import { ContactMessageType, ContactSubmitStatus } from '../../../../core/models/portfolio.models';
import { ContactService } from '../../../../core/services/contact.service';
import { LanguageService } from '../../../../core/services/language.service';
import { ToastService } from '../../../../core/services/toast.service';
import { SectionHeaderComponent } from '../../../../shared/components/section-header/section-header.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, SectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="contact" class="py-16 sm:py-24" aria-labelledby="contact-heading">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <app-section-header
          [eyebrow]="headers.eyebrow"
          [title]="headers.title"
          [subtitle]="headers.subtitle"
        />

        <div class="grid gap-8 lg:grid-cols-12">
          <!-- Direct Channels -->
          <div class="space-y-4 lg:col-span-5">
            <div class="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
              <h3 class="text-lg font-bold text-[var(--text-primary)]">
                {{ lang.t(contact.directTitle) }}
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {{ lang.t(contact.directSubtitle) }}
              </p>

              <div class="mt-6 space-y-3">
                <a
                  [href]="siteConfig.githubUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <span>{{ lang.t(contact.githubCta) }}</span>
                  <span class="font-mono text-xs text-[var(--text-muted)]">Mustafa-alsalhi</span>
                </a>

                @if (hasEmail()) {
                  <button
                    type="button"
                    (click)="copyEmail()"
                    class="flex w-full flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-start text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    <span>{{ lang.t(contact.copyEmail) }}</span>
                    <span class="break-all font-mono text-xs text-[var(--text-muted)]">{{ siteConfig.email }}</span>
                  </button>
                }

                @if (whatsappDirectUrl(); as waUrl) {
                  <a
                    [href]="waUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-400 transition hover:bg-emerald-500/15"
                  >
                    <span>{{ lang.t(contact.whatsappCta) }}</span>
                    <span class="font-mono text-xs">WhatsApp</span>
                  </a>
                }

                @if (hasLinkedIn()) {
                  <a
                    [href]="siteConfig.linkedinUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <span>LinkedIn</span>
                    <span class="font-mono text-xs text-[var(--text-muted)]">Profile</span>
                  </a>
                }
              </div>
            </div>
          </div>

          <!-- Contact Form -->
          <div class="lg:col-span-7">
            <form
              [formGroup]="form"
              (ngSubmit)="onSubmit()"
              novalidate
              class="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8"
            >
              <!-- Honeypot Field (hidden from real users) -->
              <div class="hidden" aria-hidden="true">
                <label for="contact-website">Website</label>
                <input id="contact-website" type="text" formControlName="website" tabindex="-1" autocomplete="off" />
              </div>

              <div class="grid gap-5 sm:grid-cols-2">
                <!-- Name -->
                <div>
                  <label for="contact-name" class="block text-xs font-semibold text-[var(--text-primary)] sm:text-sm">
                    {{ lang.t(contact.form.nameLabel) }}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    formControlName="name"
                    [placeholder]="lang.t(contact.form.namePlaceholder)"
                    class="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                  @if (showError('name')) {
                    <p class="mt-1.5 text-xs text-rose-400" role="alert">
                      @if (form.controls.name.hasError('required')) {
                        {{ lang.t(contact.validation.nameRequired) }}
                      } @else if (form.controls.name.hasError('minlength')) {
                        {{ lang.t(contact.validation.nameMin) }}
                      }
                    </p>
                  }
                </div>

                <!-- Email -->
                <div>
                  <label for="contact-email" class="block text-xs font-semibold text-[var(--text-primary)] sm:text-sm">
                    {{ lang.t(contact.form.emailLabel) }}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    formControlName="email"
                    [placeholder]="lang.t(contact.form.emailPlaceholder)"
                    class="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                  @if (showError('email')) {
                    <p class="mt-1.5 text-xs text-rose-400" role="alert">
                      @if (form.controls.email.hasError('required')) {
                        {{ lang.t(contact.validation.emailRequired) }}
                      } @else if (form.controls.email.hasError('email')) {
                        {{ lang.t(contact.validation.emailInvalid) }}
                      }
                    </p>
                  }
                </div>
              </div>

              <!-- Inquiry Type -->
              <div class="mt-5">
                <label for="contact-type" class="block text-xs font-semibold text-[var(--text-primary)] sm:text-sm">
                  {{ lang.t(contact.form.typeLabel) }}
                </label>
                <select
                  id="contact-type"
                  formControlName="type"
                  class="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                >
                  @for (opt of contact.inquiryTypes; track opt.value) {
                    <option [value]="opt.value">{{ lang.t(opt.label) }}</option>
                  }
                </select>
              </div>

              <!-- Message -->
              <div class="mt-5">
                <label for="contact-message" class="block text-xs font-semibold text-[var(--text-primary)] sm:text-sm">
                  {{ lang.t(contact.form.messageLabel) }}
                </label>
                <textarea
                  id="contact-message"
                  rows="4"
                  formControlName="message"
                  [placeholder]="lang.t(contact.form.messagePlaceholder)"
                  class="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                ></textarea>
                @if (showError('message')) {
                  <p class="mt-1.5 text-xs text-rose-400" role="alert">
                    @if (form.controls.message.hasError('required')) {
                      {{ lang.t(contact.validation.messageRequired) }}
                    } @else if (form.controls.message.hasError('minlength')) {
                      {{ lang.t(contact.validation.messageMin) }}
                    }
                  </p>
                }
              </div>

              <!-- Status Banner -->
              @if (submitStatus() === 'success') {
                <div class="mt-5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-emerald-300" role="status">
                  {{ lang.t(contact.feedback.sentSuccess) }}
                </div>
              } @else if (submitStatus() === 'fallback') {
                <div class="mt-5 space-y-3 rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-soft)] p-4 text-sm text-[var(--text-primary)]" role="status">
                  <p>{{ lang.t(contact.feedback.fallbackNotice) }}</p>
                  <div class="flex flex-wrap gap-2.5">
                    @if (composedMailtoUrl(); as mailUrl) {
                      <a
                        [href]="mailUrl"
                        class="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-slate-950"
                      >
                        {{ lang.t(contact.mailtoCta) }}
                      </a>
                    }
                    @if (composedWhatsAppUrl(); as waUrl) {
                      <a
                        [href]="waUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-300"
                      >
                        {{ lang.t(contact.whatsappCta) }}
                      </a>
                    }
                  </div>
                </div>
              } @else if (submitStatus() === 'error') {
                <div class="mt-5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-4 text-sm text-rose-300" role="alert">
                  {{ lang.t(contact.feedback.sentError) }}
                </div>
              }

              <div class="mt-6 flex justify-end">
                <button
                  type="submit"
                  [disabled]="submitStatus() === 'submitting'"
                  class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  @if (submitStatus() === 'submitting') {
                    <span>{{ lang.t(contact.form.submitting) }}</span>
                  } @else {
                    <span>{{ lang.t(contact.form.submit) }}</span>
                  }
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly fb = inject(FormBuilder);
  private readonly contactService = inject(ContactService);
  private readonly toast = inject(ToastService);

  protected readonly lang = inject(LanguageService);
  protected readonly headers = SECTION_HEADERS.contact;
  protected readonly contact = CONTACT_DATA;
  protected readonly siteConfig = SITE_CONFIG;

  readonly submitStatus = signal<ContactSubmitStatus>('idle');
  readonly submitted = signal(false);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    type: ['job' as ContactMessageType, [Validators.required]],
    message: ['', [Validators.required, Validators.minLength(15)]],
    website: [''],
  });

  protected readonly hasEmail = computed(() => isConfiguredValue(SITE_CONFIG.email));
  protected readonly hasLinkedIn = computed(() => isConfiguredUrl(SITE_CONFIG.linkedinUrl));
  protected readonly whatsappDirectUrl = computed(() => buildWhatsAppUrl());

  protected readonly composedMailtoUrl = computed(() => {
    const val = this.form.getRawValue();
    const subject = `[CodeMSA] ${val.type.toUpperCase()} - ${val.name}`;
    const body = `${val.message}\n\nFrom: ${val.name} (${val.email})`;
    return buildMailtoUrl(subject, body);
  });

  protected readonly composedWhatsAppUrl = computed(() => {
    const val = this.form.getRawValue();
    const text = `CodeMSA (${val.type}) - ${val.name} (${val.email}):\n${val.message}`;
    return buildWhatsAppUrl(text);
  });

  protected showError(controlName: 'name' | 'email' | 'message'): boolean {
    const ctrl = this.form.controls[controlName];
    return ctrl.invalid && (ctrl.touched || this.submitted());
  }

  protected async copyEmail(): Promise<void> {
    if (!this.hasEmail()) {
      this.toast.show(this.lang.t(this.contact.emailUnavailable), 'warning');
      return;
    }
    if (isPlatformBrowser(this.platformId) && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(SITE_CONFIG.email);
        this.toast.show(this.lang.t(this.contact.emailCopied), 'success');
      } catch {
        this.toast.show(SITE_CONFIG.email, 'info');
      }
    }
  }

  protected async onSubmit(): Promise<void> {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitStatus.set('submitting');
    const result = await this.contactService.submit(this.form.getRawValue());
    this.submitStatus.set(result.status);

    if (result.status === 'success') {
      this.toast.show(this.lang.t(this.contact.feedback.sentSuccess), 'success');
      this.form.reset({ name: '', email: '', type: 'job', message: '', website: '' });
      this.submitted.set(false);
    }
  }
}
