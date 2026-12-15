import { Directive } from '@angular/core';
import { ShowButton } from './show-button.js';

@Directive({
  selector: '[hide-button-directive]',
  host: {
    '(click)': 'show.set(false)',
  },
})
export class HideButton extends ShowButton {
  override name = 'HideButton';
}
