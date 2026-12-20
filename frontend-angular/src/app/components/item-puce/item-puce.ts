import { Component, input } from '@angular/core';
import { TextInput } from '../text-input/text-input';
import { Item } from '../item/item.js';
import { Layout } from '../common/Types.js';

@Component({
  imports: [TextInput],
  selector: 'item-puce',
  styleUrl: './item-puce.scss',
  templateUrl: './item-puce.html',
})
export class ItemPuce extends Item {
  override layoutData = input(Layout.Puce);
}
