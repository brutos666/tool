import { Directive, model } from '@angular/core';

@Directive({
  selector: '[hide-button-directive]',
  host: {
    '(click)': 'show.set(false)',
  },
})
export class HideButton {
  name = 'HideButton';
  show = model.required<boolean>();
}
