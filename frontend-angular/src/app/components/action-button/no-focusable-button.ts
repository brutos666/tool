import { Component, input } from '@angular/core';
import { Icon } from '../icon/icon.js';
import { NoFocusable } from '../../directives/no-focusable.js';
import { ActionButton } from './action-button.js';
import { LabelInput } from '../label-input/label-input.js';
import { InfoTooltip } from '../../directives/info-tooltip.js';

@Component({
  imports: [Icon, LabelInput],
  selector: 'button[noFocusable]',
  styleUrl: './action-button.scss',
  templateUrl: './action-button.html',
  standalone: true,
  hostDirectives: [NoFocusable, { directive: InfoTooltip, inputs: ['tooltip'] }],
  host: {
    '(mousedown)': 'onMouseDown($event)',
  },
})
export class NoFocusableButton extends ActionButton {
  tooltip = input.required();
  onMouseDown(event: MouseEvent) {
    if (this.buttonType() === 'icon') {
      // Certains boutons ne doivent pas faire perdre le focus courant car ils peuvent agir sur l'élément qui a le focus.
      event.preventDefault();
    }
  }

  override onClick(event: MouseEvent): void {
    super.onClick(event);
    if (this.buttonType() === 'icon') {
      // Certains boutons ne doivent pas faire perdre le focus courant car ils peuvent agir sur l'élément qui a le focus.
      event.preventDefault();
    }
  }
}
