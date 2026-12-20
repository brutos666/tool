import { Component, computed, input, model } from '@angular/core';
import { TreeData } from '../../data/tree-data.js';
import { Item } from '../item/item.js';
import { Layout, View } from '../common/Types.js';
import { ItemData } from '../../data/item-data.js';
import { EnterTabNavigation } from '../../directives/enter-tab-navigation.js';
import { ItemSection } from '../item-section/item-section';

@Component({
  imports: [Item, ItemSection],
  selector: 'tree-content',
  styleUrl: './tree-content.scss',
  templateUrl: './tree-content.html',
  hostDirectives: [
    {
      directive: EnterTabNavigation,
      inputs: ['selected', 'selectable'],
      outputs: ['selectedChange'],
    },
  ],
})
export class TreeContent {
  treeData = input.required<TreeData<ItemData>>();
  view = input.required<View>();
  selectable = input<boolean>(false);
  selected = model<boolean>(false);

  isSpecView = computed(() => this.view() === View.Specification);
  isCheckListView = computed(() => this.view() === View.CheckList);

  layoutData = computed(() => {
    return this.isCheckListView() ? Layout.Todo : Layout.Title;
  });

  section = computed(() => {
    const display = this.treeData().getContent().getDisplay();
    return display === View.List || this.isSpecView();
  });
}
