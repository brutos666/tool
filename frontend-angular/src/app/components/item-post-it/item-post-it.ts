import { Component, computed } from '@angular/core';
import { Item } from '../item/item.js';
import { CheckBox } from '../check-box/check-box';
import { TextInput } from '../text-input/text-input';
import { Layout } from '../common/Types.js';
import { ItemToolbar } from '../item-toolbar/item-toolbar';

@Component({
  imports: [CheckBox, TextInput, ItemToolbar],
  selector: 'item-post-it',
  styleUrl: './item-post-it.scss',
  templateUrl: './item-post-it.html',
})
export class ItemPostIt extends Item {
  override hasDone(layout: Layout) {
    return this.modeService.isWorkMode();
  }
  /**
   * Retourne la classe CSS pour la couleur d'un post-it
   * @param {Layout} layout - Vue demandée
   * @returns {string} - Classe CSS correspondante
   */
  getClassColorForViewChoice(layout: Layout) {
    switch (layout) {
      case Layout.Story:
        return 'story--color';
      case Layout.Rules:
        return 'rules--color';
      case Layout.Sample:
        return 'sample--color';
      case Layout.Question:
        return 'question--color';
      default:
        return '';
    }
  }
}
