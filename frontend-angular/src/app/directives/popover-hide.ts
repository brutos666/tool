import { Directive, input } from '@angular/core';

@Directive({
  selector: '[popup-over-hide-directive]',
  host: {
    '[aria-controls]': 'target()',
    'aria-haspopup': 'true',
    popovertargetaction: 'hide',
    '[attr.popovertarget]': 'target()',
    '(click)': 'popoverHide()',
  },
})
export class PopupOverHide {
  name = 'PopupOverHide';
  target = input.required<string>();

  popoverHide() {
    const targetPopOver = document.querySelector(`#${this.target()}`) as HTMLElement;
    targetPopOver?.hidePopover();
  }
}
