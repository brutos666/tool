import { Component, computed, ElementRef, input, model, signal, viewChild } from '@angular/core';
import { Focusable } from '../../directives/focusable.js';
import { Icon } from '../icon/icon';
import { Button } from '../action-button/button.js';
import { FocusableButton } from '../action-button/focusable-button';
import { PopupButton } from '../../directives/popover-toggle.js';
import { PopOverContainer } from '../../directives/popover-container';
import { NodeElement } from '../common/NodeElement.js';
import { HideButton } from '../../directives/hide-button';

@Component({
  imports: [Focusable, Icon, FocusableButton, PopupButton, PopOverContainer, HideButton],
  selector: 'select-option',
  standalone: true,
  styleUrl: './select-option.scss',
  templateUrl: './select-option.html',
  host: {
    role: 'menu',
    '[aria-label]': 'label()',
    '[attr.opened]': 'opened()',
  },
})
export class SelectOption extends NodeElement {
  opened = signal(false);
  label = input<string>('Sélectionner');
  options = input<{ id: string; label: string }[]>([]);
  selected = model<string>('');
  default = model<string>('');

  openButton = viewChild.required(PopupButton, {
    read: ElementRef<HTMLElement>,
  });

  openSelectButton = computed(() => new Button('selectButton', this.label(), this.label(), ''));

  defaultButton = new Button(
    'defaultButton',
    'Définir par défaut',
    'Permet de changer la valeur par défaut',
    '',
  );

  constructor() {
    super();
  }

  getSelectedLabel() {
    return this.options().find((option) => option.id === this.selected())?.label || '';
  }
  getSelectedIndex() {
    return this.options().findIndex((option) => option.id === this.selected()) * 2 || 0;
  }

  onClick(id: string) {
    this.selected.set(id);
  }
  onEnter(event: Event, id: string) {
    this.selected.set(id);
    this.opened.set(false);
    event.stopPropagation();
  }

  onClickDefault(event: MouseEvent, id: string) {
    this.default.set(this.default() === id ? '' : id);
    event.stopPropagation();
  }
}
