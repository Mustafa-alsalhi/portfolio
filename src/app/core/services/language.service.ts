import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Direction, Language, LocalizedText } from '../models/portfolio.models';

const STORAGE_KEY = 'codemsa_lang';

interface SeoMetadata {
  title: LocalizedText;
  description: LocalizedText;
  ogLocale: LocalizedText;
}

const DEFAULT_SEO: SeoMetadata = {
  title: {
    ar: 'مصطفى محمد ياسين صالح | CodeMSA — مطور برمجيات متكامل | Full Stack React & .NET Developer',
    en: 'Mustafa Alsalhi | CodeMSA — Full Stack React & .NET Developer',
  },
  description: {
    ar: 'الموقع الشخصي لمطور البرمجيات المتكامل مصطفى محمد ياسين صالح (Mustafa Alsalhi | CodeMSA) — Full Stack React & .NET Developer لبناء أنظمة إنتاجية متكاملة بـ ASP.NET Core وReact وAngular وFlutter وSQL Server.',
    en: 'Portfolio of Mustafa Mohammed Yaseen Saleh (Mustafa Alsalhi | CodeMSA) — Full Stack React & .NET Developer building end-to-end production systems with ASP.NET Core, React, Angular, Flutter, and SQL Server.',
  },
  ogLocale: {
    ar: 'ar_YE',
    en: 'en_US',
  },
};

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  private readonly _lang = signal<Language>(this.readInitialLanguage());
  private readonly _seo = signal<SeoMetadata>(DEFAULT_SEO);

  readonly lang = this._lang.asReadonly();
  readonly dir = computed<Direction>(() => (this._lang() === 'ar' ? 'rtl' : 'ltr'));
  readonly isRtl = computed<boolean>(() => this._lang() === 'ar');

  constructor() {
    effect(() => {
      const currentLang = this._lang();
      const currentDir = this.dir();
      const seo = this._seo();

      const root = this.document.documentElement;
      if (root) {
        root.setAttribute('lang', currentLang);
        root.setAttribute('dir', currentDir);
      }

      const pageTitle = seo.title[currentLang];
      const pageDescription = seo.description[currentLang];
      const locale = seo.ogLocale[currentLang];

      this.title.setTitle(pageTitle);
      this.meta.updateTag({ name: 'description', content: pageDescription });
      this.meta.updateTag({ property: 'og:title', content: pageTitle });
      this.meta.updateTag({ property: 'og:description', content: pageDescription });
      this.meta.updateTag({ property: 'og:locale', content: locale });
      this.meta.updateTag({ name: 'twitter:title', content: pageTitle });
      this.meta.updateTag({ name: 'twitter:description', content: pageDescription });

      if (isPlatformBrowser(this.platformId)) {
        try {
          window.localStorage.setItem(STORAGE_KEY, currentLang);
        } catch {
          // Ignore storage errors in restricted environments
        }
      }
    });
  }

  setLanguage(lang: Language): void {
    if (this._lang() !== lang) {
      this._lang.set(lang);
    }
  }

  toggleLanguage(): void {
    this._lang.update((current) => (current === 'ar' ? 'en' : 'ar'));
  }

  setSeoMetadata(title: LocalizedText, description: LocalizedText): void {
    this._seo.set({
      title,
      description,
      ogLocale: DEFAULT_SEO.ogLocale,
    });
  }

  t(text: LocalizedText): string {
    return text[this._lang()];
  }

  private readInitialLanguage(): Language {
    if (!isPlatformBrowser(this.platformId)) {
      return 'ar';
    }
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'ar' || saved === 'en') {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
    return 'ar';
  }
}
