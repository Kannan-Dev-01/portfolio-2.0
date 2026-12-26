import { Component } from '@angular/core';

import { RevealDirective } from '../../shared/reveal.directive';
import { SpotlightDirective } from '../../shared/spotlight.directive';

type ContributionIcon = 'ai' | 'devices' | 'database' | 'clinic' | 'blocks' | 'team';

interface Contribution {
  text: string;
  icon: ContributionIcon;
  accent: string;
}

interface Milestone {
  date: string;
  title: string;
  text: string;
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [RevealDirective, SpotlightDirective],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  protected readonly role = {
    company: 'Muoooum Software',
    companyNote: 'formerly Triyom Software',
    position: 'Software Engineer',
    location: 'Chennai, India',
    duration: 'March 2025 — Present',
    type: 'Full-Time',
    summary:
      'I build Angular and TypeScript apps by hand, and deliver full-stack and native apps for iOS, Android, macOS and Windows with Claude Code.',
  };

  protected readonly milestones: Milestone[] = [
    {
      date: 'Mar 2025',
      title: 'Frontend',
      text: 'Built Angular applications and a reusable UI component library.',
    },
    {
      date: 'Mar 2026',
      title: 'Full-Stack & Native',
      text: 'Building VIYU on four platforms and an eight-app Clinic domain, end to end.',
    },
  ];

  protected readonly education = {
    degree: 'Bachelor of Engineering (B.E.)',
    branch: 'Electronics and Communication Engineering',
    college: 'University College of Engineering, Ramanathapuram',
    university: 'Anna University',
    years: '2020 — 2024',
    score: '7.77',
  };

  protected readonly contributions: Contribution[] = [
    {
      text: 'Use Claude Code across the full cycle: requirements, planning, code, tests and review.',
      icon: 'ai',
      accent: 'pink',
    },
    {
      text: 'Ship VIYU on macOS, iOS, Android and Windows with Claude Code, with the same behaviour everywhere.',
      icon: 'devices',
      accent: 'blue',
    },
    {
      text: 'Develop eight connected Clinic apps, delivering database, server and UI together.',
      icon: 'clinic',
      accent: 'lime',
    },
    {
      text: 'Design schemas and migrations, build REST APIs, and sync data in real time.',
      icon: 'database',
      accent: 'cyan',
    },
    {
      text: 'Built the Niral enterprise platform and a shared Angular component library.',
      icon: 'blocks',
      accent: 'blue',
    },
    {
      text: 'Work with product owners and testers in an Agile team, from requirements to release.',
      icon: 'team',
      accent: 'amber',
    },
  ];
}
