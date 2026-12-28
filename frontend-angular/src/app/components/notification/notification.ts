import { AfterViewInit, Component, computed, inject, input, signal } from '@angular/core';
import { NotificationData } from '../../data/notification-data.js';
import { NodeElement } from '../common/NodeElement.js';
import { NotificationService } from '../../services/notification-service.js';
import { FocusableButton } from '../action-button/focusable-button.js';
import { Button } from '../action-button/button.js';

@Component({
  imports: [FocusableButton],
  selector: 'notification',
  styleUrl: './notification.scss',
  templateUrl: './notification.html',
  host: {
    '[class]': 'data().getType()',
    '[class.show]': 'show()',
    '[class.hide]': 'hide()',
    'aria-label': 'Notification',
    '[attr.role]': 'role()',
  },
})
export class Notification extends NodeElement implements AfterViewInit {
  private notificationService = inject(NotificationService);

  data = input.required<NotificationData>();

  show = computed(() => this.data().isShortLived());
  role = computed(() => (this.data().getType() === 'error' ? 'alert' : 'status'));
  hide = signal<boolean>(false);

  trashButton: Button = new Button(
    'notificationTrashButton',
    'Supprimer la notification',
    'Supprime la notification',
    'trash',
    this.remove.bind(this),
  );

  ngAfterViewInit(): void {
    if (this.data().isShortLived()) {
      setTimeout(() => {
        this.hide.set(true);
      }, 3_000);
    }
  }

  remove(): void {
    this.notificationService.deleteNotification(this.data().getId());
  }
}
