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
      text: 'Clarify every requirement before writing any code.',
      output: 'Clear requirements',
    },
    {
      title: 'Plan',
      text: 'Split the work into database, server and UI, and agree the plan.',
      output: 'Reviewed plan',
    },
    {
      title: 'Build with AI',
      text: 'Build the schema, APIs and UI together with Claude Code.',
      output: 'Working full-stack app',
    },
    {
      title: 'Responsive',
      text: 'Check every screen on phone, tablet and desktop, in light and dark mode.',
      output: '360 px to 1440 px',
    },
    {
      title: 'Test',
      text: 'Run database, API and end-to-end tests, including multiple users at once.',
      output: 'Passing test runs',
    },
    {
      title: 'Ship',
      text: 'Merge a reviewed pull request and release to users.',
      output: 'Released app',
    },
  ];

  protected readonly deliverables: Deliverable[] = [
    { value: 'DB', label: 'Schema and migrations' },
    { value: 'API', label: 'Endpoints and real-time sync' },
    { value: 'UI', label: 'Responsive web and native screens' },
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
