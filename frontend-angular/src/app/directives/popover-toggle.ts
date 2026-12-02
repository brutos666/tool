import { Directive, input, model } from '@angular/core';

@Directive({
  selector: '[popover-toggle-directive]',
  host: {
    '[aria-expanded]': 'opened()',
    '[aria-pressed]': 'opened()',
    '[aria-controls]': 'target()',
    'aria-haspopup': 'true',
    '(click)': 'opened.set(!opened())',
  },
})
export class PopupButton {
  name = 'PopupButton';

  target = input.required<string>();
  opened = model.required<boolean>();
}
