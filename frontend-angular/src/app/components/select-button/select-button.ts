import { Component, ElementRef, input, model, signal, viewChild } from '@angular/core';
import { Focusable } from '../../directives/focusable.js';
import { Button } from '../action-button/button.js';
import { FocusableButton } from '../action-button/focusable-button.js';
import { PopupButton } from '../../directives/popover-toggle.js';
import { PopOverContainer } from '../../directives/popover-container.js';
import { NodeElement } from '../common/NodeElement.js';
import { Icon } from '../icon/icon';
import { HideButton } from '../../directives/hide-button';
import { InfoTooltip } from '../../directives/info-tooltip';

@Component({
  imports: [
    Focusable,
    FocusableButton,
    PopupButton,
    PopOverContainer,
    Icon,
    HideButton,
    InfoTooltip,
  ],
  selector: 'select-button',
  standalone: true,
  styleUrl: './select-button.scss',
  templateUrl: './select-button.html',
  host: {
    '[aria-label]': 'label()',
    '[attr.opened]': 'opened()',
  },
})
export class SelectButton extends NodeElement {
  opened = signal(false);
  label = input<string>('Sélectionner');
  buttons = input<Button[]>([]);
  selected = model<string>('');
  hideLabels = input<boolean>(false);

  openButton = viewChild.required(PopupButton, {
    read: ElementRef<HTMLElement>,
  });

  constructor() {
    super();
  }

  getSelectedButton() {
    const openSelectButton = new Button('selectButton', this.label(), this.label(), '');
    const selectedButton = this.buttons()[this.getSelectedIndex()];
    openSelectButton.icon = selectedButton.icon;
    openSelectButton.label = selectedButton.label;
    return openSelectButton;
  }
  getSelectedIndex() {
    return this.buttons().findIndex((button) => button.id === this.selected()) || 0;
  }

  onClick(id: string) {
    this.selectedChange(id);
  }
  onEnter(event: Event, id: string) {
    this.selectedChange(id);
    this.opened.set(false);
    event.stopPropagation();
  }

  selectedChange(id: string) {
    this.selected.set(id);
  }
}
