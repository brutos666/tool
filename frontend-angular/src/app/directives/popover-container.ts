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

@Directive({
  selector: '[popover-directive]',
  exportAs: 'popoverDirective',
  hostDirectives: [TrapNavigation],
  host: {
    '[attr.popover]': 'popover()',
    '(toggle)': 'showHide($event)',
  },
})
export class PopOverContainer implements AfterViewInit {
  name = 'PopOverContainer';

  show = model.required<boolean>();
  anchor = input<HTMLElement>();
  origin = input<string>();
  popover = input<'manual' | 'auto'>('auto');
  side = input<PopupSide>('bottom');
  focusIndex = input<number>(0);

  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  private renderer = inject(Renderer2);
  private trapNavigation = inject(TrapNavigation, { self: true });

  constructor() {
    effect(() => {
      const popup = this.el.nativeElement;
      if (!popup) {
        return;
      }
      const isOpen = popup.matches(':popover-open');
      const show = this.show();
      if (show && !isOpen) {
        popup.showPopover();
      } else if (!show && isOpen) {
        popup.hidePopover();
      }
    });
  }
  ngAfterViewInit(): void {
    this.el.nativeElement.classList.add('popup');
  }

  showHide(event: ToggleEvent) {
    const show = event.newState === 'open';
    this.show.set(show);
    if (show) {
      this.placePopup();
      this.trapNavigation.setFocusIndex(this.focusIndex());
      this.trapNavigation.giveFocus();
      setInert(this.el.nativeElement);
      return;
    }
    removeInert(this.el.nativeElement);
    this.anchor()?.focus();
  }

  placePopup() {
    const show = this.show();
    const anchor = this.anchor();
    if (!anchor || !show) return;

    const a = anchor.getBoundingClientRect();
    const popup = this.el.nativeElement;

    this.renderer.setStyle(popup, 'position', 'fixed');
    this.renderer.setStyle(popup, 'minWidth', `${a.width}px`);
    this.renderer.setStyle(popup, 'margin', 'var(--medium-margin) 0 0 0');

    popup.showPopover?.();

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
