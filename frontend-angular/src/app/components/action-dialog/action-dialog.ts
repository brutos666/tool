import { Component, computed, input } from '@angular/core';
import { FocusableButton } from '../action-button/focusable-button';
import { Button } from '../action-button/button.js';
import { Popup } from '../common/Popup.js';
import { ShowButton } from '../../directives/show-button';
import { InfoTooltip } from '../../directives/info-tooltip';
import { Navigable } from '../common/Navigable.js';

@Component({
  imports: [FocusableButton, ShowButton, InfoTooltip],
  selector: 'action-dialog',
  styleUrl: './action-dialog.scss',
  templateUrl: './action-dialog.html',
  providers: [{ provide: Navigable, useExisting: ActionDialog }],
  host: {
    '(keydown.escape)': 'this.show.set(false)',
  },
})
export class ActionDialog extends Popup {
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
