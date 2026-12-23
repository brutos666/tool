import { Component, inject, input } from '@angular/core';
import { Space } from '../space/space';
import { SpaceHeader } from '../space/space-header';
import { EnterTabNavigation } from '../../directives/enter-tab-navigation';
import { Item } from '../item/item';
import { SpaceBody } from '../space/space-body';
import { TreeList } from '../tree-list/tree-list';
import { DisplayPlaceHolder } from '../../directives/display-place-holder';
import { SpaceFooter } from '../space/space-footer';
import { FocusableButton } from '../action-button/focusable-button';
import { Layout, View } from '../common/Types.js';
import { Button } from '../action-button/button.js';
import { ItemService } from '../../services/item-service.js';
import { PlaceHolderService } from '../../services/place-holder-service.js';
import { TreeData } from '../../data/tree-data.js';
import { ItemData } from '../../data/item-data.js';
import { ModeService } from '../../services/mode-service.js';

@Component({
  imports: [
    Space,
    SpaceHeader,
    EnterTabNavigation,
    Item,
    SpaceBody,
    TreeList,
    DisplayPlaceHolder,
    SpaceFooter,
    FocusableButton,
  ],
  selector: 'workspace-todo-list',
  styleUrl: './workspace-todo-list.scss',
  templateUrl: './workspace-todo-list.html',
})
export class WorkspaceTodoList {
  placeHolderService = inject(PlaceHolderService);
  modeService = inject(ModeService);
  private itemService = inject(ItemService);

  treeData = input.required<TreeData<ItemData>>();

  todoLayout: Layout = Layout.Todo;
  checkListView = View.CheckList;

  mainAddButton: Button = new Button(
    'addNewItem',
    'Ajouter un élément',
    'Ajoute une tâche à la vue courante',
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
