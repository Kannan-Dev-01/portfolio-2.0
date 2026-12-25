import { Component } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

import { RevealDirective } from '../../shared/reveal.directive';
import { SpotlightDirective } from '../../shared/spotlight.directive';

interface LiveProject {
  title: string;
  category: string;
  description: string;
  image: string;
  tech: string[];
  year: string;
  link: string;
}

type CaseIcon = 'enterprise' | 'blocks' | 'document' | 'eye' | 'wallet';

interface CaseStudy {
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  bullets: string[];
  badge: string;
  accent: string;
  metric: { value: string; label: string };
  logo?: string;
  icon?: CaseIcon;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [NgTemplateOutlet, RevealDirective, SpotlightDirective],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly platforms = ['macOS', 'iOS', 'Android', 'Windows'];
  protected readonly clinicTiles = Array.from({ length: 8 }, (_, i) => i);

  protected readonly viyu = {
    title: 'VIYU',
    logo: 'assets/images/logos/viyu.png',
    subtitle: 'Native App · macOS, iOS, Android, Windows',
    description:
      "Muoooum's flagship app, built natively for four platforms with real-time chat and push notifications — and the home that business apps such as Clinic install into.",
    tech: ['Swift', 'Kotlin', 'C#', 'Real-Time Chat'],
    bullets: [
      'Native apps for macOS and iOS (Swift), Android (Kotlin) and Windows (C#), designed as one product.',
      'Real-time messaging and push notifications that behave the same on every platform.',
      "Hosts Muoooum's business apps, installed from its built-in app store.",
    ],
  };

  protected readonly clinic = {
    title: 'Clinic Domain',
    subtitle: 'Complete Clinic Management · 8 Applications',
    description:
      'A complete clinic management domain of eight connected applications, each delivered with its database, server and interface together.',
    tech: ['Full-Stack', 'SQL', 'Real-Time Sync', 'Claude'],
    bullets: [
      "Eight applications covering the clinic's day-to-day work on one shared data model.",
      'Database migrations, server APIs and UI built and released together for every app.',
      'Changes appear instantly for every user, with request and approval flows.',
    ],
  };

  protected readonly personal: CaseStudy[] = [
    {
      title: 'Nenai',
      logo: 'assets/images/logos/nenai.png',
      subtitle: 'நினை · Eye-Drop & Routine Tracker',
      description:
        'Built for recovering from eye surgery: every medicine gets its own schedule and taper, and the dose alarm keeps ringing until it is answered — even in Do Not Disturb.',
      tech: ['React', 'TypeScript', 'Capacitor', 'Java'],
      bullets: [
        'One schedule per medicine, each tapering on its own clock, with cap colours to pick the right bottle.',
        "A native Java alarm on Android's alarm stream that re-arms itself on every dose, edit and reboot.",
        'Fully offline with no internet permission, dark by default, in a large low-vision font.',
      ],
      badge: 'Personal · Android',
      accent: 'cyan',
      metric: { value: '0', label: 'Network calls' },
    },
    {
      title: 'KanakX',
      logo: 'assets/images/logos/kanakx.png',
      subtitle: 'Track · Split · Balance',
      description:
        'A budget and expense app for phone and tablet that also splits bills with friends and keeps track of who owes whom — fully offline.',
      tech: ['Angular', 'Signals', 'Capacitor', 'SVG Charts'],
      bullets: [
        'Six screens with budgets on three scopes, friend splits and settlements, in light and dark themes.',
        'Exports to Excel, CSV, PDF and image, plus AES-256 encrypted backups that restore with a preview and undo.',
        'Every figure verified against a reference build — a CSV round-trip keeps ₹98,685.34 exact across 116 records.',
      ],
      badge: 'Personal · Android',
      accent: 'amber',
      metric: { value: '5', label: 'Export formats' },
    },
  ];

  protected readonly earlier: CaseStudy[] = [
    {
      title: 'Niral',
      logo: 'assets/images/logos/niral.png',
      subtitle: 'Centralized Enterprise Management Platform',
      description:
        'A centralized Angular platform for managing users, content and applications — consolidating several siloed systems into one interface.',
      tech: ['Angular', 'TypeScript', 'REST APIs', 'HttpClient'],
      bullets: [
        'Core Angular shell with role-based routing and lazy-loaded feature modules.',
        'User Management, Content Management, API Tester and Application Control modules.',
      ],
      badge: 'Internal Product',
      accent: 'blue',
      metric: { value: '4', label: 'Core modules' },
    },
    {
      title: 'UI Component Library',
      icon: 'blocks',
      subtitle: 'Reusable Component System',
      description:
        'An in-house Angular component library — form controls, file and image uploaders and dynamic UI primitives — with no third-party bloat.',
      tech: ['Angular', 'TypeScript', 'SCSS'],
      bullets: [
        'Consistent APIs and predictable theming across every component.',
        'An internal testing tool to check each component in isolation.',
      ],
      badge: 'Library',
      accent: 'pink',
      metric: { value: '20+', label: 'Components' },
    },
    {
      title: 'Payslip & Leave Emails',
      icon: 'document',
      subtitle: 'Single-File Responsive HTML Emails',
      description:
        'A print-friendly payslip and gender-aware leave-tracking emails in one HTML file, built to render reliably in every major email client.',
      tech: ['HTML5', 'CSS3', 'Table Layouts'],
      bullets: [
        'Table-based layouts for cross-client compatibility.',
        'Pixel-stable in Outlook, Gmail and Apple Mail, and in print.',
      ],
      badge: 'Email Template',
      accent: 'lime',
      metric: { value: '1', label: 'HTML file' },
    },
  ];

  protected readonly liveProjects: LiveProject[] = [
    {
      title: 'Triyom Software',
      category: 'Corporate',
      description:
        "Flagship corporate site representing Triyom's brand, services and engineering capabilities, with polished motion and a structured layout.",
      image: 'assets/images/projects/software.webp',
      tech: ['Angular', 'TypeScript', 'SCSS'],
      year: '2025',
      link: 'https://triyomsoftware.com',
    },
    {
      title: 'Triyom Media',
      category: 'Media & Entertainment',
      description:
        "A modern, responsive site showcasing Triyom's media services with smooth animations and a clean component architecture.",
      image: 'assets/images/projects/media.webp',
      tech: ['Angular', 'SCSS', 'Responsive'],
      year: '2025',
      link: 'https://triyommedia.com',
    },
    {
      title: 'Sara Preschool',
      category: 'Education',
      description:
        'A cheerful, family-friendly preschool site with playful typography, parent resources and a simple admission flow.',
      image: 'assets/images/projects/sara-preschool.webp',
      tech: ['Angular', 'HTML5', 'CSS3'],
      year: '2025',
      link: 'https://sarapreschool.com',
    },
  ];
}
