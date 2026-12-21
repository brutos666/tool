import { Component, inject, input } from '@angular/core';
import { TreeData } from '../../data/tree-data.js';
import { ItemData } from '../../data/item-data.js';
import { Layout } from '../common/Types.js';
import { Item } from '../item/item';
import { ModeService } from '../../services/mode-service.js';
import { ItemPuce } from '../item-puce/item-puce';
import { CellItem } from '../cell/cell-item.js';

@Component({
  imports: [Item, ItemPuce, CellItem],
  selector: 'list-item',
  styleUrl: './list-item.scss',
  templateUrl: './list-item.html',
  host: {
    '[attr.over-id]': 'treeData().getTreeItemId()',
  },
})
export class ListItem {
  modeService = inject(ModeService);
  treeData = input.required<TreeData<ItemData>>();

  titleLayout = Layout.Title;
}
