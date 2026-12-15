import {
  AfterViewInit,
  Directive,
  effect,
  ElementRef,
  inject,
  input,
  model,
  Renderer2,
} from '@angular/core';
import { TrapNavigation } from './trap-navigation.js';

export type PopupSide = 'bottom' | 'top';

// Cette directive n'utilise plus le popover natif car les tooltips ne pouvaient pas s'afficher par dessus.
@Directive({
  selector: '[popover-directive]',
  exportAs: 'popoverDirective',
  hostDirectives: [TrapNavigation],
  host: {
    '[class.hidden]': '!show()',
    '[class.popup]': 'show()',
    '(keydown.escape)': 'onKeydownEscape($event)',
    '(body:click)': 'onBodyClick($event)',
  },
})
export class PopOverContainer {
  name = 'PopOverContainer';

  show = model.required<boolean>();
  anchor = input<HTMLElement>();
  origin = input<string>();
  side = input<PopupSide>('bottom');
  focusIndex = input<number>(0);

  private element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private renderer = inject(Renderer2);
  private trapNavigation = inject(TrapNavigation, { self: true });

  constructor() {
    effect(() => {
      const popup = this.element;
      if (!popup) {
        return;
      }
      const anchor = this.anchor();
      const show = this.show();
      if (show && popup.classList.contains('hidden')) {
        if (anchor) {
          this.placePopup(anchor);
        }
        // Afficher avant de donner le focus
        popup.classList.remove('hidden');
        this.trapNavigation.setFocusIndex(this.focusIndex());
        this.trapNavigation.giveFocus();
        setInert(popup);
        return;
      }
      if (!show) {
        removeInert(popup);
        anchor?.focus();
      }
    });
  }

  onKeydownEscape(event: Event) {
    this.show.set(false);
    event.preventDefault();
    event.stopPropagation();
  }

  onBodyClick(event: PointerEvent) {
    if (event.target && this.element.contains(event.target as Element)) {
      return;
    }
    this.show.set(false);
  }

  placePopup(anchor: HTMLElement) {
    const show = this.show();
    if (!show) return;

    const a = anchor.getBoundingClientRect();
    const popup = this.element;

    this.renderer.setStyle(popup, 'position', 'fixed');
    this.renderer.setStyle(popup, 'minWidth', `${a.width}px`);
    this.renderer.setStyle(popup, 'margin', 'var(--medium-margin) 0 0 0');

    const p = popup.getBoundingClientRect();
    const margin = 8;

    // Décalage horizontal si le popup dépasse à droite
    const left = Math.max(margin, Math.min(a.left, window.innerWidth - p.width - margin));

    // Positionnement vertical
    const spaceBelow = window.innerHeight - a.bottom;
    const openTop = this.side() === 'top' || (spaceBelow < p.height && a.top > p.height);

    this.renderer.setStyle(popup, 'left', `${left}px`);
    this.renderer.setStyle(popup, 'top', openTop ? `${a.top - p.height}px` : `${a.bottom}px`);
  }
}
function setInert(exclude: HTMLElement) {
  const parent = exclude.parentElement;
  if (!parent) {
    return;
  }
  Array.from(parent.children)
    .filter((child) => child !== exclude)
    .forEach((child) => child.setAttribute('inert', ''));
  setInert(parent);
}
function removeInert(element: HTMLElement) {
  element.removeAttribute('inert');
  Array.from(element.children).forEach((child) => child.removeAttribute('inert'));
  const parentElement = element.parentElement;
  if (parentElement) {
    removeInert(parentElement);
  }
}
