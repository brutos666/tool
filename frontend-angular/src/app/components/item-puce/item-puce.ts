import { Component, input } from '@angular/core';
import { TextInput } from '../text-input/text-input';
import { Item } from '../item/item.js';
import { Layout } from '../common/Types.js';
import { ItemToolbar } from '../item-toolbar/item-toolbar';

@Component({
  imports: [TextInput, ItemToolbar],
  selector: 'item-puce',
  styleUrl: './item-puce.scss',
  templateUrl: './item-puce.html',
  host: {
    '[class]': 'getClassForCRUDMode(crudModeData())',
  },
})
export class ItemPuce extends Item {
  override layoutData = input(Layout.Puce);
}
