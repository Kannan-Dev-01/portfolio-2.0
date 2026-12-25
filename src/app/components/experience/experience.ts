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
      'Building complete products end to end — database, server, web and native apps for iOS, Android, macOS and Windows — with AI as my everyday development partner.',
  };

  protected readonly milestones: Milestone[] = [
    {
      date: 'Mar 2025',
      title: 'Frontend',
      text: 'Joined as a Software Engineer building Angular applications and a reusable UI component library.',
    },
    {
      date: 'Mar 2026',
      title: 'Full-Stack + Native, AI-First',
      text: 'Moved to full-stack and native development: the VIYU app on four platforms and an eight-app Clinic domain, all built with Claude.',
    },
    {
      date: 'Today',
      title: 'Complete Apps with AI',
      text: 'Take an idea to a complete, responsive full-stack app on my own — database, server, web and native — with AI as my development partner.',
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
      text: 'Build complete full-stack apps AI-first with Claude — from concept questions and planning to code, tests and review.',
      icon: 'ai',
      accent: 'pink',
    },
    {
      text: 'Ship the VIYU native app on macOS, iOS, Android and Windows, keeping behaviour the same on every platform.',
      icon: 'devices',
      accent: 'blue',
    },
    {
      text: 'Develop a complete Clinic domain of eight connected applications, with the database, server and UI delivered together.',
      icon: 'clinic',
      accent: 'lime',
    },
    {
      text: 'Design database schemas and migrations, write server APIs, and keep data in sync between users in real time.',
      icon: 'database',
      accent: 'cyan',
    },
    {
      text: 'Built a shared UI component library and the Niral enterprise platform for managing users, content and applications.',
      icon: 'blocks',
      accent: 'blue',
    },
    {
      text: 'Work with product owners and testers in an Agile team, from first concept questions through release.',
      icon: 'team',
      accent: 'amber',
    },
  ];
}
