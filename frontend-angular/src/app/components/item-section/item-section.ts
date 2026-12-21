import { Component, computed, inject, input, signal } from '@angular/core';
import { Item } from '../item/item.js';
import { Layout } from '../common/Types.js';
import { TextInput } from '../text-input/text-input';
import { ItemToolbar } from '../item-toolbar/item-toolbar';
import { FocusableButton } from '../action-button/focusable-button';
import { Button } from '../action-button/button.js';
import { Toolbar } from '../toolbar/toolbar';
import { ItemService } from '../../services/item-service.js';

@Component({
  imports: [TextInput, ItemToolbar, FocusableButton, Toolbar],
  selector: 'item-section',
  styleUrl: './item-section.scss',
  templateUrl: './item-section.html',
})
export class ItemSection extends Item {
  private itemService = inject(ItemService);
  override layoutData = input(Layout.Section);
  textExpanded = signal<boolean>(true);
  showTextToolbar = computed(() => {
    const text = this.itemForm().text();
    if (text.length === 0 || this.modeService.isWriteMode()) {
      return false;
    }
    const lines = text.split('\n').length;
    return lines > 3;
  });
  itemId = this.itemService.giveUniqueId();

  reduceButton = new Button(
    `reduceText${this.itemId}`,
    'Voir moins',
    'Réduit le texte',
    '',
    this.toggleText.bind(this),
  );
  expandButton = new Button(
    `expandText${this.itemId}`,
    'Voir plus',
    'Agrandit le texte',
    '',
    this.toggleText.bind(this),
  );

  toggleText() {
    this.textExpanded.set(!this.textExpanded());
  }
}
