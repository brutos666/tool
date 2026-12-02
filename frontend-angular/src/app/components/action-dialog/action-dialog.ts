import { Component, computed, input } from '@angular/core';
import { FocusableButton } from '../action-button/focusable-button';
import { Button } from '../action-button/button.js';
import { InfoTooltip } from '../../directives/info-tooltip';
import { Navigable } from '../common/Navigable.js';
import { PopupOverHide } from '../../directives/popover-hide';

@Component({
  imports: [FocusableButton, InfoTooltip, PopupOverHide],
  selector: 'action-dialog',
  styleUrl: './action-dialog.scss',
  templateUrl: './action-dialog.html',
  providers: [{ provide: Navigable, useExisting: ActionDialog }],
  host: {
    '[id]': 'id()',
    role: 'alertdialog',
    'aria-labelledby': 'dialog_label',
    'aria-describedby': 'dialog_desc',
    'aria-modal': 'true',
  },
})
export class ActionDialog {
  id = input.required<string>();
  title = input.required<string>();
  message = input.required<string>();
  actionType = input.required<'confirm' | 'form'>();
  doCallback = input<Function>();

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

  ok() {
    this.doCallback()?.call(this);
  }
}
