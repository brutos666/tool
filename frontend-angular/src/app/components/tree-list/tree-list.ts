import { Component, computed, inject, input } from '@angular/core';
import { TreeData } from '../../data/tree-data.js';
import { Tree } from '../tree/tree.js';
import { TreeListNavigation } from '../../directives/tree-list-navigation.js';
import { NodeElement } from '../common/NodeElement.js';
import { ItemData } from '../../data/item-data.js';
import { View } from '../common/Types.js';
import { ItemService } from '../../services/item-service.js';
import { Help } from '../common/HelpMessage.js';
import { ListItem } from '../list-item/list-item';

@Component({
  imports: [Tree, ListItem],
  selector: 'tree-list',
  styleUrl: './tree-list.scss',
  templateUrl: './tree-list.html',
  hostDirectives: [TreeListNavigation],
  host: {
    '[attr.orientation]': 'orientation()',
  },
})
export class TreeList extends NodeElement {
  name = 'TreeList';

  itemService = inject(ItemService);

  dataList = input.required<Array<TreeData<ItemData>>>();
  view = input.required<View>();
  emptyMessage = input<string>(Help.NO_CHILD);
  orientation = input<'horizontal' | 'vertical'>('vertical');
  canBeSelected = input<boolean>(false);
  isSpecView = computed(() => this.view() === View.Specification);
}
