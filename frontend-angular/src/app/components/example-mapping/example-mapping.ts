import { Component, inject, input } from '@angular/core';
import { NodeElement } from '../common/NodeElement.js';
import { TreeData } from '../../data/tree-data.js';
import { ItemData } from '../../data/item-data.js';
import { Layout } from '../common/Types.js';
import { ItemPostIt } from '../item-post-it/item-post-it';
import { Button } from '../action-button/button.js';
import { ItemService } from '../../services/item-service.js';
import { FocusableButton } from '../action-button/focusable-button';
import { Samples } from './samples/samples';
import { Cell } from './cell/cell';
import { DisplayPlaceHolder } from '../../directives/display-place-holder';
import { PlaceHolderService } from '../../services/place-holder-service.js';

@Component({
  imports: [ItemPostIt, FocusableButton, Samples, Cell, DisplayPlaceHolder],
  selector: 'example-mapping',
  styleUrl: './example-mapping.scss',
  templateUrl: './example-mapping.html',
  host: {
    '[style.--number-of-columns]': 'treeData().getChildren().length + 1',
  },
})
export class ExampleMapping extends NodeElement {
  private itemService = inject(ItemService);
  placeHolderService = inject(PlaceHolderService);

  treeData = input.required<TreeData<ItemData>>();
  storyLayout = Layout.Story;
  ruleLayout = Layout.Rules;

  addRuleButton = new Button(
    'addRule',
    'Ajouter une règle',
    'Ajoute une règle',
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
