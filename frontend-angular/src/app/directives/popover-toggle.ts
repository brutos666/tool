import { Directive, input, model } from '@angular/core';

@Directive({
  selector: '[popover-toggle-directive]',
  host: {
    '[aria-expanded]': 'opened()',
    '[aria-controls]': 'target()',
    '[aria-haspopup]': 'popupRole()',
    '(click)': 'opened.set(!opened())',
  },
})
export class PopupButton {
  name = 'PopupButton';

  target = input.required<string>();
  opened = model.required<boolean>();
  popupRole = input<'listbox' | 'tree' | 'dialog' | 'menu' | 'true'>('true');
}
