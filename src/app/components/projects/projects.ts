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
  /** What I did myself, in one line. */
  myPart: string;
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
  /** What I did myself, in one line (work projects only). */
  myPart?: string;
  /** Public source code and the latest signed APK (personal projects). */
  links?: { code: string; download: string };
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
  /** Line icons for the eight clinic apps (drawn here; the real app icons are not public). */
  protected readonly clinicTiles = [
    'clinic',
    'staff',
    'patients',
    'consult',
    'appointments',
    'billing',
    'pharmacy',
    'reports',
  ].map((key, i) => ({ key, i }));

  protected readonly viyu = {
    title: 'VIYU',
    logo: 'assets/images/logos/viyu.png',
    subtitle: 'Native App · macOS, iOS, Android, Windows',
    description:
      "Muoooum's flagship app, built natively for four platforms. Business apps such as Clinic install into it.",
    tech: ['iOS & macOS', 'Android', 'Windows', 'Claude Code'],
    bullets: [
      'One product on macOS, iOS, Android and Windows, built with Claude Code.',
      'Real-time chat and push notifications on every platform.',
      'Built-in app store for business apps.',
    ],
    myPart: 'I develop features and test the app on all four platforms. The native code is built with Claude Code.',
  };

  protected readonly clinic = {
    title: 'Clinic Domain',
    subtitle: 'Clinic Management · 8 Applications',
    description:
      "Eight connected apps for a clinic's daily operations, on one shared data model.",
    tech: ['Full-Stack', 'SQL', 'Real-Time Sync', 'Claude'],
    bullets: [
      'Database, server APIs and UI built and released together for each app.',
      'Live updates for every user, with request and approval flows.',
    ],
    myPart:
      'I hand-build the Angular screens and reusable components. The server and database are built with Claude Code, and I plan, review and test them.',
  };

  protected readonly personal: CaseStudy[] = [
    {
      title: 'Nenai',
      logo: 'assets/images/logos/nenai.png',
      subtitle: 'Eye-Drop and Medicine Reminder',
      description:
        'Built for eye-surgery recovery. Each medicine has its own schedule, and the alarm rings until answered, even in Do Not Disturb.',
      tech: ['React', 'TypeScript', 'Capacitor', 'Java'],
      bullets: [
        'Separate tapering schedule per medicine, with cap colours to find the right bottle.',
        'Native Java alarm that resets itself after every dose, edit and restart.',
        'Fully offline, with a large, easy-to-read font.',
      ],
      badge: 'Personal · Android',
      accent: 'cyan',
      metric: { value: '0', label: 'Network calls' },
      links: {
        code: 'https://github.com/Kannan-Dev-01/nenai',
        download: 'https://github.com/Kannan-Dev-01/nenai/releases/latest',
      },
    },
    {
      title: 'KanakX',
      logo: 'assets/images/logos/kanakx.png',
      subtitle: 'Track · Split · Balance',
      description:
        'Budget and expense tracker for phone and tablet that also splits bills with friends. Fully offline.',
      tech: ['Angular', 'Signals', 'Capacitor', 'SVG Charts'],
      bullets: [
        'Budgets, bill splits and settlements, in light and dark themes.',
        'Export to Excel, CSV, PDF and image, with AES-256 encrypted backups.',
        'Totals verified to the paisa across 116 test records.',
      ],
      badge: 'Personal · Android',
      accent: 'amber',
      metric: { value: '5', label: 'Export formats' },
      links: {
        code: 'https://github.com/Kannan-Dev-01/kanakx',
        download: 'https://github.com/Kannan-Dev-01/kanakx/releases/latest',
      },
    },
  ];

  protected readonly earlier: CaseStudy[] = [
    {
      title: 'Niral',
      logo: 'assets/images/logos/niral.png',
      subtitle: 'Enterprise Management Platform',
      description:
        'One Angular platform for managing users, content and applications, replacing several separate systems.',
      tech: ['Angular', 'TypeScript', 'REST APIs', 'HttpClient'],
      bullets: [
        'Role-based routing with lazy-loaded modules.',
        'Modules for users, content, API testing and application control.',
      ],
      badge: 'Internal Product',
      accent: 'blue',
      metric: { value: '4', label: 'Core modules' },
      myPart: 'I build Angular and TypeScript screens connected to REST APIs, with reusable components and responsive layouts.',
    },
    {
      title: 'UI Component Library',
      icon: 'blocks',
      subtitle: 'Reusable Component System',
      description:
        'In-house Angular library of form controls, file uploaders and other reusable components.',
      tech: ['Angular', 'TypeScript', 'SCSS'],
      bullets: [
        'Consistent APIs and theming across every component.',
        'Internal tool to test each component on its own.',
      ],
      badge: 'Library',
      accent: 'pink',
      metric: { value: '20+', label: 'Components' },
      myPart: 'I built the components by hand in Angular, TypeScript and SCSS.',
    },
    {
      title: 'Payslip & Leave Emails',
      icon: 'document',
      subtitle: 'Responsive HTML Emails',
      description:
        'Payslip and leave emails in a single HTML file that display correctly in every major email client.',
      tech: ['HTML5', 'CSS3', 'Table Layouts'],
      bullets: [
        'Consistent in Outlook, Gmail, Apple Mail and print.',
      ],
      badge: 'Email Template',
      accent: 'lime',
      metric: { value: '1', label: 'HTML file' },
      myPart: 'I hand-coded the HTML and CSS and checked it in each email client.',
    },
  ];

  protected readonly liveProjects: LiveProject[] = [
    {
      title: 'Triyom Software',
      category: 'Corporate',
      description:
        "Corporate site presenting Triyom's brand, services and engineering work.",
      image: 'assets/images/projects/software.webp',
      tech: ['Angular', 'TypeScript', 'SCSS'],
      year: '2025',
      link: 'https://triyomsoftware.com',
      myPart: 'Built by hand with Angular and SCSS.',
    },
    {
      title: 'Triyom Media',
      category: 'Media & Entertainment',
      description:
        "Responsive site for Triyom's media services, with smooth animations.",
      image: 'assets/images/projects/media.webp',
      tech: ['Angular', 'SCSS', 'Responsive'],
      year: '2025',
      link: 'https://triyommedia.com',
      myPart: 'Built by hand with Angular and SCSS.',
    },
    {
      title: 'Sara Preschool',
      category: 'Education',
      description:
        'Family-friendly preschool site with parent resources and a simple admission form.',
      image: 'assets/images/projects/sara-preschool.webp',
      tech: ['Angular', 'HTML5', 'CSS3'],
      year: '2025',
      link: 'https://sarapreschool.com',
      myPart: 'Built by hand with Angular and SCSS.',
    },
  ];
}
