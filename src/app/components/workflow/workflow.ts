import { Component, ElementRef, HostListener, viewChild, signal } from '@angular/core';

import { RevealDirective } from '../../shared/reveal.directive';
import { SpotlightDirective } from '../../shared/spotlight.directive';

interface WorkflowStep {
  title: string;
  text: string;
  output: string;
}

interface Deliverable {
  label: string;
  value: string;
}

@Component({
  selector: 'app-workflow',
  standalone: true,
  imports: [RevealDirective, SpotlightDirective],
  templateUrl: './workflow.html',
  styleUrl: './workflow.scss',
})
export class Workflow {
  protected readonly steps: WorkflowStep[] = [
    {
      title: 'Understand',
      text: 'Read the concept and ask every open question as a real scenario before any code is written.',
      output: 'Clear requirements',
    },
    {
      title: 'Plan',
      text: 'Split the work into database, server and UI, and agree the plan before building.',
      output: 'Reviewed plan',
    },
    {
      title: 'Build with AI',
      text: 'Build the schema and migrations, server APIs and the UI together, with Claude Code as my development partner.',
      output: 'Working full-stack app',
    },
    {
      title: 'Responsive',
      text: 'Check every screen on phone, tablet, laptop and desktop, in light and dark, with no layout breaks.',
      output: '360 px to 1440 px',
    },
    {
      title: 'Test',
      text: 'Run database, server and full-flow tests, including two users changing data at the same time.',
      output: 'Passing test runs',
    },
    {
      title: 'Ship',
      text: 'Open a reviewed pull request, fix the comments and release it to the users.',
      output: 'Released app',
    },
  ];

  protected readonly deliverables: Deliverable[] = [
    { value: 'DB', label: 'Schema, migrations & data' },
    { value: 'API', label: 'Server endpoints & real-time sync' },
    { value: 'UI', label: 'Responsive web & native screens' },
    { value: 'QA', label: 'Tests before every release' },
  ];

  /** 0 → 1 as the step list scrolls past the middle of the screen. */
  protected readonly fill = signal(0);

  private readonly list = viewChild<ElementRef<HTMLElement>>('list');

  @HostListener('window:scroll')
  @HostListener('window:resize')
  onScroll(): void {
    const el = this.list()?.nativeElement;
    if (!el) {
      return;
    }

    const rect = el.getBoundingClientRect();
    const mid = window.innerHeight * 0.55;
    const value = (mid - rect.top) / rect.height;
    this.fill.set(Math.max(0, Math.min(1, value)));
  }
}
