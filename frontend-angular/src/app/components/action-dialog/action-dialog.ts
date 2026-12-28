import { Component, computed, input, model } from '@angular/core';
import { FocusableButton } from '../action-button/focusable-button';
import { Button } from '../action-button/button.js';
import { InfoTooltip } from '../../directives/info-tooltip';
import { Navigable } from '../common/Navigable.js';
import { Icon } from '../icon/icon';
import { HideButton } from '../../directives/hide-button';

@Component({
  imports: [FocusableButton, InfoTooltip, Icon, HideButton],
  selector: 'action-dialog',
  styleUrl: './action-dialog.scss',
  templateUrl: './action-dialog.html',
  providers: [{ provide: Navigable, useExisting: ActionDialog }],
  host: {
    '[id]': 'id()',
    '[attr.role]': "actionType() ==='confirm' ? 'alertdialog' : 'dialog'",
    '[aria-labelledby]': "id() + 'dialog_label'",
    '[aria-describedby]': "id() + 'dialog_desc'",
    'aria-modal': 'true',
  },
})
export class ActionDialog {
  id = input.required<string>();
  title = input.required<string>();
  message = input.required<string>();
  show = model.required<boolean>();

  actionType = input.required<'confirm' | 'form' | 'infos'>();
  doCallback = input<Function>();

  okButton = computed(() => {
    switch (this.actionType()) {
      case 'confirm':
        return new Button(
          'dialogConfirmButton',
          'Confirmer',
          "Effectue l'action",
          '',
          this.ok.bind(this),
        );
      case 'form':
        return new Button(
          'dialogOkButton',
          'Valider',
          "Valide puis effectue l'action",
          '',
          this.ok.bind(this),
        );
      default:
        return new Button('dialogCloseButton', 'Fermer', 'Ferme la fenêtre', '');
    }
  });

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
