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
      tags: ['Angular', 'React', 'TypeScript', 'RxJS & Signals', 'HTML5 / SCSS', 'Responsive Design'],
    },
    {
      title: 'Full-Stack & Data',
      subtitle: 'APIs, data and real-time sync',
      icon: 'server',
      accent: 'cyan',
      tags: ['REST API Integration', 'SQL (Basics)', 'PostgreSQL', 'Real-Time Sync'],
    },
    {
      title: 'Native & Mobile',
      subtitle: 'One product on every platform, built with Claude Code',
      icon: 'mobile',
      accent: 'pink',
      tags: ['iOS & macOS', 'Android', 'Windows', 'Capacitor', 'Java (Basics)'],
    },
    {
      title: 'Architecture & Practices',
      subtitle: 'How I structure products',
      icon: 'architecture',
      accent: 'amber',
      tags: ['Component-Based Design', 'Offline-First Apps', 'Git', 'Agile / Scrum'],
    },
  ];

  protected readonly aiTags = [
    'Claude Code',
    'End-to-End Delivery',
    'AI Pair Programming',
    'AI Code Review',
  ];

  protected readonly aiFlow = ['Idea', 'Database', 'API', 'UI', 'Tests', 'Release'];
}
