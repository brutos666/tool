import { Component, input } from '@angular/core';
import { Item } from '../item/item.js';
import { Layout, View } from '../common/Types.js';
import { TextInput } from '../text-input/text-input';
import { FocusableButton } from '../action-button/focusable-button';
import { Toolbar } from '../toolbar/toolbar';

@Component({
  imports: [TextInput, FocusableButton, Toolbar],
  selector: 'item-section',
  styleUrl: './item-section.scss',
  templateUrl: './item-section.html',
})
export class ItemSection extends Item {
  override layoutData = input(Layout.Section);
}
