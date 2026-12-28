import { Component, inject, input } from '@angular/core';
import { PlaceHolderService } from '../../services/place-holder-service.js';
import { ModeService } from '../../services/mode-service.js';
import { ItemService } from '../../services/item-service.js';
import { TreeData } from '../../data/tree-data.js';
import { ItemData } from '../../data/item-data.js';
import { Layout, View } from '../common/Types.js';
import { Button } from '../action-button/button.js';
import { Space } from '../space/space.js';
import { SpaceBody } from '../space/space-body.js';
import { DisplayPlaceHolder } from '../../directives/display-place-holder.js';
import { Tree } from '../tree/tree.js';
import { SpaceFooter } from '../space/space-footer.js';
import { FocusableButton } from '../action-button/focusable-button.js';

@Component({
  imports: [Space, SpaceBody, DisplayPlaceHolder, Tree, SpaceFooter, FocusableButton],
  selector: 'workspace-section',
  styleUrl: './workspace-section.scss',
  templateUrl: './workspace-section.html',
})
export class WorkspaceSection {
  placeHolderService = inject(PlaceHolderService);
  modeService = inject(ModeService);
  private itemService = inject(ItemService);

  treeData = input.required<TreeData<ItemData>>();
  sectionLayout: Layout = Layout.Section;
  sectionView = View.Section;

  mainAddButton: Button = new Button(
    'addNewSection',
    'Ajouter une section',
    'Ajoute une section à la vue courante',
    '',
    this.doAddItem.bind(this),
  );

  doAddItem() {
    const currentItem = this.treeData();
    if (currentItem) {
      this.itemService.addSection(currentItem);
    }
  }
}
