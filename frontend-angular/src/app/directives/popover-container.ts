import {
  AfterViewInit,
  Directive,
  ElementRef,
  inject,
  input,
  model,
  Renderer2,
} from '@angular/core';

export type PopupSide = 'bottom' | 'top';

@Directive({
  selector: '[popover-directive]',
  exportAs: 'popoverDirective',
  host: {
    '[attr.popover]': 'popover()',
    '(toggle)': 'showHide()',
  },
})
export class PopOverContainer implements AfterViewInit {
  name = 'PopOverContainer';

  show = model.required<boolean>();
  popover = input<'manual' | 'auto'>('auto');
  side = input<PopupSide>('bottom');

  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  private renderer = inject(Renderer2);

  private anchor?: HTMLElement;

  ngAfterViewInit(): void {
    this.el.nativeElement.classList.add('popup');
  }

  setAnchor(anchor: HTMLElement) {
    this.anchor = anchor;
  }

  showHide() {
    this.show.set(!this.show());

    const show = this.show();
    if (!this.anchor || !show) return;
    const a = this.anchor.getBoundingClientRect();
    const popup = this.el.nativeElement;

    this.renderer.setStyle(popup, 'position', 'fixed');
    this.renderer.setStyle(popup, 'left', `${a.left}px`);
    this.renderer.setStyle(popup, 'minWidth', `${a.width}px`);
    this.renderer.setStyle(popup, 'margin-top', 'var(--medium-margin)');

    // Mesure après affichage pour connaître la hauteur réelle
    popup.showPopover?.();
    const p = popup.getBoundingClientRect();
    const spaceBelow = window.innerHeight - a.bottom;
    const openTop = this.side() === 'top' || (spaceBelow < p.height && a.top > p.height);

    this.renderer.setStyle(popup, 'top', openTop ? `${a.top - p.height}px` : `${a.bottom}px`);
  }
}
