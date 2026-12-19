import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { COMMON_UI } from './core/data/portfolio.data';
import { LanguageService } from './core/services/language.service';
import { BackToTopComponent } from './shared/components/back-to-top/back-to-top.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { ToastComponent } from './shared/components/toast/toast.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    NavbarComponent,
    FooterComponent,
    ToastComponent,
    BackToTopComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a href="#main-content" class="skip-link">
      {{ lang.t(labels.skipToContent) }}
    </a>

    <div class="relative flex min-h-screen flex-col overflow-x-clip">
      <app-navbar />

      <main id="main-content" class="flex-1 pt-16" tabindex="-1">
        <router-outlet />
      </main>

      <app-footer />
    </div>

    <app-back-to-top />
    <app-toast />
  `,
})
export class AppComponent {
  protected readonly lang = inject(LanguageService);
  protected readonly labels = COMMON_UI;
}
