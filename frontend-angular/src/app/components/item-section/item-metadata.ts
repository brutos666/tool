import { Component, input } from '@angular/core';
import { Layout } from '../common/Types.js';
import { TextInput } from '../text-input/text-input.js';
import { ItemToolbar } from '../item-toolbar/item-toolbar.js';
import { FocusableButton } from '../action-button/focusable-button.js';
import { Toolbar } from '../toolbar/toolbar.js';
import { ItemSection } from './item-section.js';

@Component({
  imports: [TextInput, ItemToolbar, FocusableButton, Toolbar],
  selector: 'item-metadata',
  styleUrl: './item-section.scss',
  templateUrl: './item-section.html',
})
export class ItemMetadata extends ItemSection {
  override layoutData = input(Layout.Metadata);
}
