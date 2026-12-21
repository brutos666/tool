import { Component, computed, inject, input } from '@angular/core';
import { Layout } from '../../common/Types.js';
import { ItemPostIt } from '../../item-post-it/item-post-it';
import { TreeData } from '../../../data/tree-data.js';
import { ItemData } from '../../../data/item-data.js';
import { NodeElement } from '../../common/NodeElement.js';
import { FocusableButton } from '../../action-button/focusable-button';
import { Button } from '../../action-button/button.js';
import { ItemService } from '../../../services/item-service.js';
import { CellItem } from '../../cell/cell-item';

@Component({
  imports: [ItemPostIt, FocusableButton, CellItem],
  selector: 'samples',
  styleUrl: './samples.scss',
  templateUrl: './samples.html',
  host: {
    orientation: 'vertical',
  },
})
// Rule contient une règle et la liste des examples ou questions
export class Samples extends NodeElement {
  private itemService = inject(ItemService);

  treeData = input.required<TreeData<ItemData>>();
  treeDataSamples = computed(() => this.treeData().getChildren());
  sampleLayout = Layout.Sample;

  addSampleButton = new Button(
    'addSample',
    'Ajouter une example',
    'Ajoute une exemple',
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
