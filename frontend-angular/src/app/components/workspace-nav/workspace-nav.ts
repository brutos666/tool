import { Component, inject, signal } from '@angular/core';
import { PlaceHolderService } from '../../services/place-holder-service.js';
import { Space } from '../space/space';
import { SpaceHeader } from '../space/space-header';
import { SpaceBody } from '../space/space-body';
import { TreeList } from '../tree-list/tree-list';
import { SpaceFooter } from '../space/space-footer';
import { DisplayPlaceHolder } from '../../directives/display-place-holder';
import { Button } from '../action-button/button.js';
import { View } from '../common/Types.js';
import { Help } from '../common/HelpMessage.js';
import { ItemService } from '../../services/item-service.js';
import { FocusableButton } from '../action-button/focusable-button';
import { ModeService } from '../../services/mode-service.js';

@Component({
  imports: [
    Space,
    SpaceHeader,
    SpaceBody,
    TreeList,
    SpaceFooter,
    DisplayPlaceHolder,
    FocusableButton,
  ],
  selector: 'workspace-nav',
  styleUrl: './workspace-nav.scss',
  templateUrl: './workspace-nav.html',
})
export class WorkspaceNav {
  placeHolderService = inject(PlaceHolderService);
  modeService = inject(ModeService);
  private itemService = inject(ItemService);

  showNav = signal<boolean>(true);

  rootItem = this.itemService.rootItem;

  navView = View.Navigation;
  emptyStateNav = Help.NO_TREE;

  navAddButton: Button = new Button(
    'addNewSpace',
    'Ajouter un élément',
    'Ajoute un espace',
    '',
    this.doAddSpace.bind(this),
  );

  doAddSpace() {
    this.itemService.addRootItem();
  }
}
