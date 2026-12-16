import { Component, computed, input } from '@angular/core';
import { NodeElement } from '../common/NodeElement.js';
import { Icon } from '../icon/icon.js';
import { LabelInput } from '../label-input/label-input.js';
import { Button } from './button.js';
import { ButtonRole, ButtonType } from '../common/Types.js';

@Component({
  imports: [Icon, LabelInput],
  selector: 'button[actionButton]',
  styleUrl: './action-button.scss',
  templateUrl: './action-button.html',
  standalone: true,
  host: {
    '[id]': 'data().id',
    class: 'clickable',
    '[class]': "buttonType() + '-button' + (data().isVisible() ? '': ' hidden')",
    '[attr.aria-labelledby]': "data().id + '-label'",
    '[aria-label]': 'data().label',
    '[aria-description]': 'data().description',
    '[attr.role]': 'role()',
    '(click)': 'onClick($event)',
  },
})
export class ActionButton extends NodeElement {
  data = input.required<Button>();
  buttonType = input.required<ButtonType>();
  role = input<ButtonRole>('button');
  hideLabel = input<boolean>(false);

  labelButton = computed(() => !this.hideLabel() && this.buttonType() !== 'icon');

  constructor() {
    super();
  }

  rotate90(rotate: boolean) {
    if (rotate) {
      this.getElement().classList.add('rotate90');
    } else {
      this.getElement().classList.remove('rotate90');
    }
  }

  onClick(event: MouseEvent) {
    this.data().onClick(event);
  }
}
