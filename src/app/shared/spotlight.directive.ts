import { Directive, ElementRef, inject } from '@angular/core';

/** Tracks the pointer inside a card so CSS can draw a spotlight glow (--mx / --my). */
@Directive({
  selector: '[spotlight]',
  standalone: true,
  host: {
    '(pointermove)': 'onMove($event)',
  },
})
export class SpotlightDirective {
  private readonly el = inject(ElementRef<HTMLElement>);

  onMove(event: PointerEvent): void {
    if (event.pointerType !== 'mouse') {
      return;
    }

    const node = this.el.nativeElement as HTMLElement;
    const rect = node.getBoundingClientRect();
    node.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    node.style.setProperty('--my', `${event.clientY - rect.top}px`);
  }
}
