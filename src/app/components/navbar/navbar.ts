import { DOCUMENT } from '@angular/common';
import { Component, HostListener, OnDestroy, afterNextRender, effect, inject, signal } from '@angular/core';

interface NavItem {
  id: string;
  label: string;
}

type Theme = 'light' | 'dark';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar implements OnDestroy {
  private readonly doc = inject(DOCUMENT);

  protected readonly navItems: NavItem[] = [
    { id: 'home', label: 'Home' },
    { id: 'skill', label: 'Skills' },
    { id: 'workflow', label: 'Workflow' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  protected readonly activeSection = signal<string>('home');
  protected readonly isMenuOpen = signal(false);
  protected readonly isScrolled = signal(false);
  protected readonly progress = signal(0);
  // Starts as the pre-rendered default; the saved theme is read once in the browser.
  protected readonly currentTheme = signal<Theme>('light');

  private observer?: IntersectionObserver;

  constructor() {
    effect(() => {
      this.doc.body.style.overflow = this.isMenuOpen() ? 'hidden' : '';
    });

    afterNextRender(() => {
      this.currentTheme.set((this.doc.documentElement.getAttribute('data-theme') as Theme) || 'light');
      this.observeSections();
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  private observeSections(): void {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.activeSection.set(entry.target.id);
          }
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );

    for (const item of this.navItems) {
      const el = document.getElementById(item.id);
      if (el) {
        this.observer.observe(el);
      }
    }
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.isScrolled.set(y > 24);
    this.progress.set(max > 0 ? Math.min(y / max, 1) : 0);
  }

  @HostListener('window:resize')
  onResize(): void {
    if (window.innerWidth > 1024 && this.isMenuOpen()) {
      this.isMenuOpen.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.isMenuOpen.set(false);
  }

  protected scrollToSection(id: string): void {
    this.activeSection.set(id);

    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  protected navigateAndClose(id: string): void {
    this.isMenuOpen.set(false);
    setTimeout(() => this.scrollToSection(id), 300);
  }

  protected toggleMenu(): void {
    this.isMenuOpen.update((v) => !v);
  }

  protected toggleTheme(): void {
    const next: Theme = this.currentTheme() === 'light' ? 'dark' : 'light';
    this.currentTheme.set(next);
    document.documentElement.setAttribute('data-theme', next);

    try {
      localStorage.setItem('portfolio-theme', next);
    } catch {
      // storage unavailable: the theme still applies for this visit
    }
  }
}
