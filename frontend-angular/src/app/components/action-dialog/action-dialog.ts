import { Component, computed, effect, inject, input, model } from '@angular/core';
import { FocusableButton } from '../action-button/focusable-button';
import { Button } from '../action-button/button.js';
import { InfoTooltip } from '../../directives/info-tooltip';
import { Navigable } from '../common/Navigable.js';
import { PopupOverHide } from '../../directives/popover-hide';
import { PopOverContainer } from '../../directives/popover-container.js';

@Component({
  imports: [FocusableButton, InfoTooltip, PopupOverHide],
  selector: 'action-dialog',
  styleUrl: './action-dialog.scss',
  templateUrl: './action-dialog.html',
  hostDirectives: [
    { directive: PopOverContainer, inputs: ['show', 'focusIndex'], outputs: ['showChange'] },
  ],
  providers: [{ provide: Navigable, useExisting: ActionDialog }],
  host: {
    id: 'actionDialog',
    role: 'alertdialog',
    'aria-labelledby': 'dialog_label',
    'aria-describedby': 'dialog_desc',
    'aria-modal': 'true',
  },
})
export class ActionDialog {
  private popoverDirective = inject(PopOverContainer, { self: true });
  title = input.required<string>();
  message = input.required<string>();
  actionType = input.required<'confirm' | 'form'>();
  doCallback = input<Function>();
  target = 'actionDialog';
  show = model.required<boolean>();

  okButton = computed(() =>
    this.actionType() === 'confirm'
      ? new Button('dialogConfirmButton', 'Confirmer', "Effectue l'action", '', this.ok.bind(this))
      : new Button(
          'dialogOkButton',
          'Valider',
          "Valide puis effectue l'action",
          '',
          this.ok.bind(this),
        ),
  );

  cancelButton: Button = new Button(
    'dialogCancelButton',
    'Annuler',
    "Ferme sans faire l'action",
    '',
  );
  closeButton: Button = new Button(
    'dialogCloseButton',
    'Fermer',
    "Ferme sans faire l'action",
    'cross',
  );

  constructor() {
    effect(() => {
      if (this.show()) {
        this.popoverDirective.showPopup();
      }
    });
  }

  ok() {
    this.doCallback()?.call(this);
  }
}
