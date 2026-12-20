import { Component, computed } from '@angular/core';
import { Item } from '../item/item.js';
import { CheckBox } from '../check-box/check-box';
import { TextInput } from '../text-input/text-input';
import { Layout } from '../common/Types.js';
import { Toolbar } from '../toolbar/toolbar';
import { FocusableButton } from '../action-button/focusable-button';

@Component({
  imports: [CheckBox, TextInput, Toolbar, FocusableButton],
  selector: 'item-post-it',
  styleUrl: './item-post-it.scss',
  templateUrl: './item-post-it.html',
})
export class ItemPostIt extends Item {
  override placeHolderTitle = computed(() => {
    if (!this.modeService.isWriteMode()) {
      return '';
    }
    const layout = this.layoutData();
    switch (layout) {
      case Layout.Story:
        return 'Titre story';
      case Layout.Rules:
        return 'Titre règle';
      case Layout.Question:
        return 'Titre question';
      default:
        return 'Titre example';
    }
  });
  override placeHolderText = computed(() => {
    if (!this.modeService.isWriteMode()) {
      return '';
    }
    const layout = this.layoutData();
    switch (layout) {
      case Layout.Story:
        return 'Story';
      case Layout.Rules:
        return 'Règle';
      case Layout.Question:
        return 'Question';
      default:
        return 'Example';
    }
  });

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
