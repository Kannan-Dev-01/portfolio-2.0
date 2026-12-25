import { Component, signal } from '@angular/core';

import { Navbar } from './components/navbar/navbar';
import { Home } from './components/home/home';
import { Skill } from './components/skill/skill';
import { Workflow } from './components/workflow/workflow';
import { Experience } from './components/experience/experience';
import { Projects } from './components/projects/projects';
import { Contact } from './components/contact/contact';
import { BackToTop } from './components/back-to-top/back-to-top';
import { MiniMe } from './components/mini-me/mini-me';

@Component({
  selector: 'app-root',
  imports: [
    Navbar,
    Home,
    Skill,
    Workflow,
    Experience,
    Projects,
    Contact,
    BackToTop,
    MiniMe,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('portfolio-2.0');
}
