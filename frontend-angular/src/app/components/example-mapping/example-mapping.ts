import { Component, computed, inject, input } from '@angular/core';
import { NodeElement } from '../common/NodeElement.js';
import { TreeData } from '../../data/tree-data.js';
import { ItemData } from '../../data/item-data.js';
import { Layout } from '../common/Types.js';
import { ItemPostIt } from '../item-post-it/item-post-it';
import { Button } from '../action-button/button.js';
import { ItemService } from '../../services/item-service.js';
import { FocusableButton } from '../action-button/focusable-button';
import { DisplayPlaceHolder } from '../../directives/display-place-holder';
import { PlaceHolderService } from '../../services/place-holder-service.js';
import { TableNavigation } from '../../directives/table-navigation';
import { CellItem } from '../cell/cell-item.js';
import { Cell } from '../cell/cell';
import { ModeService } from '../../services/mode-service.js';

@Component({
  imports: [ItemPostIt, FocusableButton, DisplayPlaceHolder, TableNavigation, CellItem, Cell],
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
  modeService = inject(ModeService);

  treeData = input.required<TreeData<ItemData>>();
  storyLayout = Layout.Story;
  ruleLayout = Layout.Rules;
  sampleLayout = Layout.Sample;

  maxSamplesLines = computed(() => {
    let nbRows = 0;
    for (const rule of this.treeData().getChildren()) {
      const nbSamples = rule.getChildren().length;
      if (nbSamples > nbRows) {
        nbRows = nbSamples;
      }
    }
    return nbRows;
  });
  samples = computed(() => {
    const rows = this.maxSamplesLines() + 1;
    const cols = this.treeData().getChildren().length + 1;
    const grid = Array.from({ length: rows }, () => new Array(cols).fill(0));

    let column = 0;
    for (const rule of this.treeData().getChildren()) {
      let row = 0;
      for (const sample of rule.getChildren()) {
        grid[row][column] = sample;
        row++;
      }
      grid[row][column] = 'sampleButton';
      column++;
    }
    return grid;
  });

  addRuleButton = new Button(
    'addRule',
    'Ajouter une règle',
    'Ajoute une règle',
    '',
    this.doAddItem.bind(this),
  );

  getSampleButton(column: number) {
    return new Button(
      `addSample${column}`,
      'Ajouter une example',
      'Ajoute une exemple',
      '',
      this.doAddSample.bind(this, column),
    );
  }

  doAddItem() {
    const currentItem = this.treeData();
    if (currentItem) {
      this.itemService.addChildItem(currentItem);
    }
  }
  doAddSample(column: number) {
    const rule = this.treeData().getChildren()[column];
    if (rule) {
      this.itemService.addChildItem(rule);
    }
  }
}
