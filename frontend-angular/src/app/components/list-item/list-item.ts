import { Component, computed, inject, input } from '@angular/core';
import { TreeData } from '../../data/tree-data.js';
import { ItemData } from '../../data/item-data.js';
import { ItemPostIt } from '../item-post-it/item-post-it';
import { Layout } from '../common/Types.js';
import { Cell } from '../example-mapping/cell/cell';
import { ItemService } from '../../services/item-service.js';
import { ArrowNavigation } from '../../directives/arrow-navigation';
import { Item } from '../item/item';
import { ModeService } from '../../services/mode-service.js';

@Component({
  imports: [ItemPostIt, Cell, ArrowNavigation, Item],
  selector: 'list-item',
  styleUrl: './list-item.scss',
  templateUrl: './list-item.html',
  host: {
    '[attr.over-id]': 'treeData().getTreeItemId()',
  },
})
export class ListItem {
  private itemService = inject(ItemService);
  modeService = inject(ModeService);

  treeData = input.required<TreeData<ItemData>>();

  titleLayout = Layout.Title;
  puceLayout = Layout.Rules;
  itemData = computed(() => this.treeData().getContent());
  itemForm = computed(() => this.itemData().getItemForm());
  itemId = this.itemService.giveUniqueId();
}
