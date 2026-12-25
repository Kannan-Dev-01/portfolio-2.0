import { Component, HostListener, signal } from '@angular/core';

@Component({
  selector: 'app-back-to-top',
  standalone: true,
  templateUrl: './back-to-top.html',
  styleUrl: './back-to-top.scss',
})
export class BackToTop {
  protected readonly isVisible = signal(false);
  protected readonly progress = signal(0);

  @HostListener('window:scroll')
  onScroll(): void {
    const scrolled = window.scrollY;
    const viewport = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight - viewport;

    // Show button after the user has scrolled past the home section (~80vh).
    this.isVisible.set(scrolled > viewport * 0.8);

    // Progress 0 -> 1 across the entire page for the ring fill.
    this.progress.set(docHeight > 0 ? Math.min(scrolled / docHeight, 1) : 0);
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
