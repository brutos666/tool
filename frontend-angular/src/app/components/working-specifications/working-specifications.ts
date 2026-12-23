import { Component, inject, input } from '@angular/core';
import { TreeData } from '../../data/tree-data.js';
import { ItemData } from '../../data/item-data.js';
import { Layout, View } from '../common/Types.js';
import { Button } from '../action-button/button.js';
import { ItemService } from '../../services/item-service.js';
import { Space } from '../space/space';
import { DisplayPlaceHolder } from '../../directives/display-place-holder';
import { SpaceFooter } from '../space/space-footer';
import { SpaceBody } from '../space/space-body';
import { FocusableButton } from '../action-button/focusable-button';
import { PlaceHolderService } from '../../services/place-holder-service.js';
import { SpaceHeader } from '../space/space-header';
import { TreeList } from '../tree-list/tree-list';
import { CellItem } from '../cell/cell-item';
import { ItemMetadata } from '../item-section/item-metadata';
import { ModeService } from '../../services/mode-service.js';

@Component({
  imports: [
    Space,
    DisplayPlaceHolder,
    SpaceFooter,
    SpaceBody,
    FocusableButton,
    SpaceHeader,
    TreeList,
    CellItem,
    ItemMetadata,
  ],
  selector: 'working-specifications',
  styleUrl: './working-specifications.scss',
  templateUrl: './working-specifications.html',
})
export class WorkingSpecifications {
  placeHolderService = inject(PlaceHolderService);
  modeService = inject(ModeService);
  private itemService = inject(ItemService);

  treeData = input.required<TreeData<ItemData>>();
  sectionLayout: Layout = Layout.Section;
  specView = View.Specification;

  mainAddButton: Button = new Button(
    'addNewSection',
    'Ajouter une section',
    'Ajoute une sections à la vue courante',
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
