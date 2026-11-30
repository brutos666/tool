import {
  ChangeDetectorRef,
  Component,
  effect,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { Button } from '../action-button/button';
import { Menu } from '../menu/menu.js';
import { MenuOrientation } from '../../directives/menu-orientation.js';
import { Composite } from '../common/Composite.js';
import { ManualNavigation } from '../../directives/manual-navigation.js';
import { PopupButton } from '../../directives/popover-toggle';
import { PopOverContainer } from '../../directives/popover-container';
import { FocusableButton } from '../action-button/focusable-button';
import { FileInfos } from '../file-infos/file-infos';

@Component({
  imports: [Menu, PopupButton, PopOverContainer, FocusableButton, FileInfos],
  selector: 'menu-bar',
  styleUrl: './menu-bar.scss',
  templateUrl: './menu-bar.html',
  hostDirectives: [MenuOrientation, ManualNavigation],
  host: {
    '[aria-label]': 'label()',
  },
})
export class MenuBar extends Composite {
  changeDetectorRef = inject(ChangeDetectorRef);
  menuOrientation = inject(MenuOrientation);

  menuItems = input.required<Array<Button>>();
  label = input.required<string>();
  menuOpened = signal<boolean>(false);

  private openButton = viewChild(PopupButton, {
    read: ElementRef<HTMLElement>,
  });
  private menu = viewChild(PopOverContainer);

  burgerItemData!: Button;

  constructor() {
    super();
    this.burgerItemData = new Button('burgerButton', 'Ouvrir le menu', 'Affiche le menu', 'burger');
    effect(() => {
      if (this.menuOpened()) {
        this.setFocusIndex(1);
      }
      if (this.menuOrientation.orientation() === 'horizontal') {
        this.menuOpened.set(false);
      } else {
        this.menu()?.setAnchor(this.openButton()?.nativeElement);
      }
    });
  }
}
