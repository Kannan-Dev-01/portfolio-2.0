import { Component } from '@angular/core';

import { RevealDirective } from '../../shared/reveal.directive';
import { SpotlightDirective } from '../../shared/spotlight.directive';

type SkillIcon = 'frontend' | 'server' | 'mobile' | 'architecture';

interface SkillCategory {
  title: string;
  subtitle: string;
  icon: SkillIcon;
  accent: string;
  tags: string[];
}

@Component({
  selector: 'app-skill',
  standalone: true,
  imports: [RevealDirective, SpotlightDirective],
  templateUrl: './skill.html',
  styleUrl: './skill.scss',
})
export class Skill {
  protected readonly years = (() => {
    const start = new Date(2025, 2, 10).getTime();
    const diffYears = (Date.now() - start) / (1000 * 60 * 60 * 24 * 365.25);
    return diffYears.toFixed(1) + '+';
  })();

  protected readonly categories: SkillCategory[] = [
    {
      title: 'Frontend & Web',
      subtitle: 'Fast, responsive interfaces',
      icon: 'frontend',
      accent: 'blue',
      tags: ['Angular', 'React', 'TypeScript', 'RxJS & Signals', 'HTML5 / SCSS', 'Responsive Design', 'Mobile-First UI'],
    },
    {
      title: 'Full-Stack & Data',
      subtitle: 'Server, database and sync',
      icon: 'server',
      accent: 'cyan',
      tags: ['REST APIs', 'Python Server Development', 'SQL & Migrations', 'Real-Time Sync', 'Cloud Releases'],
    },
    {
      title: 'Native & Mobile',
      subtitle: 'One product on every device',
      icon: 'mobile',
      accent: 'pink',
      tags: ['Android (Kotlin / Java)', 'iOS & macOS (Swift)', 'Windows (C#)', 'Capacitor', 'Signed App Releases'],
    },
    {
      title: 'Architecture & Practices',
      subtitle: 'How I structure products',
      icon: 'architecture',
      accent: 'amber',
      tags: ['Component-Driven Design', 'Multi-App Domains', 'Offline-First Apps', 'Git', 'Agile / Scrum'],
    },
  ];

  protected readonly aiTags = [
    'Claude',
    'Claude Code',
    'Complete Apps End to End',
    'AI Pair Programming',
    'Agentic Workflows',
    'AI Code Review',
    'Spec-Driven Prompts',
  ];

  protected readonly aiFlow = ['Idea', 'Database', 'API', 'UI', 'Tests', 'Release'];
}
