import { Component, OnDestroy, afterNextRender, signal } from '@angular/core';

interface TerminalLine {
  kind: 'cmd' | 'ok' | 'done';
  text: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnDestroy {
  protected readonly years = (() => {
    // Started: 10 March 2025 (month is 0-indexed in JS Date)
    const start = new Date(2025, 2, 10).getTime();
    const diffYears = (Date.now() - start) / (1000 * 60 * 60 * 24 * 365.25);
    return diffYears.toFixed(1) + '+';
  })();

  protected readonly resumeUrl = 'assets/document/Gokulakannan_A_Software_Engineer_Resume.pdf';
  protected readonly resumeFileName = 'Gokulakannan_A_Software_Engineer_Resume.pdf';

  protected readonly words = ['full-stack apps', 'native apps', 'responsive UIs', 'real products'];
  protected readonly wordIndex = signal(0);

  protected readonly terminal: TerminalLine[] = [
    { kind: 'cmd', text: 'claude "build a clinic booking app"' },
    { kind: 'ok', text: 'Requirements clarified' },
    { kind: 'ok', text: 'Database schema + migrations' },
    { kind: 'ok', text: 'REST APIs + real-time sync' },
    { kind: 'ok', text: 'Responsive UI · 360 → 1440 px' },
    { kind: 'ok', text: 'Tests passed' },
    { kind: 'done', text: 'Ready to ship' },
  ];
  protected readonly shown = signal(0);

  protected readonly stack = [
    'Angular',
    'TypeScript',
    'Claude Code',
    'PostgreSQL',
    'React',
    'JavaScript',
    'Angular Signals',
    'HTML5',
    'RxJS',
    'Capacitor',
    'REST APIs',
    'SCSS',
    'Git',
  ];

  protected readonly stats = [
    { value: this.years, label: 'Years experience' },
    { value: '4', label: 'Native platforms' },
    { value: '8', label: 'Clinic apps' },
    { value: 'B.E.', label: 'ECE graduate' },
  ];

  private wordTimer?: ReturnType<typeof setInterval>;
  private termTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    // Browser only, after the pre-rendered page is in place, so the first render matches it.
    afterNextRender(() => this.startAnimations());
  }

  private startAnimations(): void {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      this.shown.set(this.terminal.length);
      return;
    }

    this.wordTimer = setInterval(
      () => this.wordIndex.update((i) => (i + 1) % this.words.length),
      2600,
    );

    this.runTerminal();
  }

  ngOnDestroy(): void {
    clearInterval(this.wordTimer);
    clearTimeout(this.termTimer);
  }

  private runTerminal(): void {
    const next = this.shown() + 1;

    if (next > this.terminal.length) {
      // Hold the finished build on screen, then start over.
      this.termTimer = setTimeout(() => {
        this.shown.set(0);
        this.termTimer = setTimeout(() => this.runTerminal(), 500);
      }, 3200);
      return;
    }

    this.shown.set(next);
    this.termTimer = setTimeout(() => this.runTerminal(), next === 1 ? 1100 : 650);
  }

  protected scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
