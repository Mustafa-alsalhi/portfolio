import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { SectionId } from '../../core/models/portfolio.models';
import { ScrollSpyService } from '../../core/services/scroll-spy.service';
import { AboutComponent } from './sections/about/about.component';
import { ContactComponent } from './sections/contact/contact.component';
import { EducationComponent } from './sections/education/education.component';
import { ExperienceComponent } from './sections/experience/experience.component';
import { HeroComponent } from './sections/hero/hero.component';
import { ProjectsComponent } from './sections/projects/projects.component';
import { ServicesComponent } from './sections/services/services.component';
import { SkillsComponent } from './sections/skills/skills.component';

const SECTION_IDS: readonly SectionId[] = [
  'hero',
  'about',
  'projects',
  'skills',
  'services',
  'experience',
  'education',
  'contact',
];

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    AboutComponent,
    ProjectsComponent,
    SkillsComponent,
    ServicesComponent,
    ExperienceComponent,
    EducationComponent,
    ContactComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero />
    <app-about />
    <app-projects />
    <app-skills />
    <app-services />
    <app-experience />
    <app-education />
    <app-contact />
  `,
})
export class HomeComponent implements OnInit {
  private readonly scrollSpy = inject(ScrollSpyService);

  ngOnInit(): void {
    this.scrollSpy.observeSections(SECTION_IDS);
  }
}
