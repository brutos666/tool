import { Component, inject, input } from '@angular/core';
import { TreeData } from '../../data/tree-data.js';
import { ItemData } from '../../data/item-data.js';
import { Layout } from '../common/Types.js';
import { Space } from '../space/space';
import { SpaceHeader } from '../space/space-header';
import { SpaceBody } from '../space/space-body';
import { SpaceFooter } from '../space/space-footer';
import { FocusableButton } from '../action-button/focusable-button';
import { Button } from '../action-button/button.js';
import { ItemService } from '../../services/item-service.js';
import { ListItem } from '../list-item/list-item';
import { ModeService } from '../../services/mode-service.js';

@Component({
  imports: [Space, SpaceBody, SpaceFooter, FocusableButton, ListItem],
  selector: 'workspace-list',
  styleUrl: './workspace-list.scss',
  templateUrl: './workspace-list.html',
  host: {
    orientation: 'horizontal',
  },
})
export class WorkspaceList {
  private itemService = inject(ItemService);
  modeService = inject(ModeService);
  treeData = input.required<TreeData<ItemData>>();
  titleLayout = Layout.Title;

  addButton: Button = new Button(
    'addNewRule',
    'Ajouter une règle',
    'Ajoute une règle ou un élément à la liste',
    '',
    this.doAddItem.bind(this),
  );

  doAddItem() {
    const currentItem = this.treeData();
    if (currentItem) {
      this.itemService.addChildItem(currentItem);
    }
  }
}
