import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, expect, it, beforeEach } from 'vitest';
import { LanguageService } from './core/services/language.service';
import { ThemeService } from './core/services/theme.service';
import { ContactComponent } from './features/home/sections/contact/contact.component';
import { ProjectsComponent } from './features/home/sections/projects/projects.component';

describe('CodeMSA Portfolio Core & Features', () => {
  beforeEach(() => {
    if (typeof window.localStorage?.clear === 'function') {
      window.localStorage.clear();
    } else if (typeof window.localStorage?.removeItem === 'function') {
      window.localStorage.removeItem('codemsa_lang');
      window.localStorage.removeItem('codemsa_theme');
    }
  });

  it('LanguageService defaults to ar/rtl and toggles to en/ltr', () => {
    TestBed.configureTestingModule({});
    const service = TestBed.inject(LanguageService);

    expect(service.lang()).toBe('ar');
    expect(service.dir()).toBe('rtl');
    expect(service.isRtl()).toBe(true);

    service.toggleLanguage();
    TestBed.flushEffects();

    expect(service.lang()).toBe('en');
    expect(service.dir()).toBe('ltr');
    expect(service.isRtl()).toBe(false);
    expect(document.documentElement.getAttribute('dir')).toBe('ltr');
  });

  it('ThemeService defaults to dark and toggles to light', () => {
    TestBed.configureTestingModule({});
    const service = TestBed.inject(ThemeService);

    expect(service.theme()).toBe('dark');
    expect(service.isDark()).toBe(true);

    service.toggleTheme();
    TestBed.flushEffects();

    expect(service.theme()).toBe('light');
    expect(service.isDark()).toBe(false);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('ProjectsComponent filters projects accurately with computed() signals', () => {
    TestBed.configureTestingModule({
      imports: [ProjectsComponent],
      providers: [provideRouter([])],
    });

    const fixture = TestBed.createComponent(ProjectsComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    expect(component.filteredProjects().length).toBe(4);
    expect(component.categoryCounts()).toEqual({
      all: 4,
      erp: 2,
      'web-mobile': 1,
      hospitality: 1,
    });

    component.selectCategory('erp');
    expect(component.filteredProjects().length).toBe(2);
    expect(component.filteredProjects().every((p) => p.category === 'erp')).toBe(true);

    component.selectCategory('hospitality');
    expect(component.filteredProjects().length).toBe(1);
    expect(component.filteredProjects()[0].slug).toBe('hotelpro');
  });

  it('ContactComponent validates required fields and minimum lengths', () => {
    TestBed.configureTestingModule({
      imports: [ContactComponent],
      providers: [provideHttpClient()],
    });

    const fixture = TestBed.createComponent(ContactComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    expect(component.form.invalid).toBe(true);

    component.form.controls.name.setValue('A');
    expect(component.form.controls.name.hasError('minlength')).toBe(true);

    component.form.controls.name.setValue('Mustafa Alsalhi');
    component.form.controls.email.setValue('invalid-email');
    expect(component.form.controls.email.hasError('email')).toBe(true);

    component.form.controls.email.setValue('mustafa@example.com');
    component.form.controls.message.setValue('Short');
    expect(component.form.controls.message.hasError('minlength')).toBe(true);

    component.form.controls.message.setValue('Interested in discussing an Angular frontend opportunity.');
    expect(component.form.valid).toBe(true);
  });
});
