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
import { PopupButton } from '../../directives/popover-toggle';
import { PopOverContainer } from '../../directives/popover-container';
import { FocusableButton } from '../action-button/focusable-button';
import { FileInfos } from '../file-infos/file-infos';
import { ShowPopupButton } from '../../directives/show-popup-button';
import { ShowButton } from '../../directives/show-button';

@Component({
  imports: [Menu, PopOverContainer, FocusableButton, FileInfos, ShowPopupButton, ShowButton],
  selector: 'menu-bar',
  styleUrl: './menu-bar.scss',
  templateUrl: './menu-bar.html',
  hostDirectives: [MenuOrientation],
  host: {
    '[aria-label]': 'label()',
  },
})
export class MenuBar {
  changeDetectorRef = inject(ChangeDetectorRef);
  menuOrientation = inject(MenuOrientation);

  menuItems = input.required<Array<Button>>();
  label = input.required<string>();
  menuOpened = signal<boolean>(false);

  burgerButton = viewChild(ShowPopupButton, {
    read: ElementRef<HTMLElement>,
  });

  burgerItemData!: Button;

  constructor() {
    this.burgerItemData = new Button('burgerButton', 'Ouvrir le menu', 'Affiche le menu', 'burger');
    effect(() => {
      if (this.menuOrientation.orientation() === 'horizontal') {
        this.menuOpened.set(false);
      }
    });
  }
}
