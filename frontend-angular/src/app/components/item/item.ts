import { Component, computed, inject, input, Signal } from '@angular/core';
import { ItemData } from '../../data/item-data.js';
import { TextInput } from '../text-input/text-input';
import { TreeData } from '../../data/tree-data.js';
import { Layout, View } from '../common/Types.js';
import { NodeElement } from '../common/NodeElement.js';
import { CheckBox } from '../check-box/check-box.js';
import { ModeService } from '../../services/mode-service.js';
import { ItemToolbar } from '../item-toolbar/item-toolbar';

@Component({
  imports: [TextInput, CheckBox, ItemToolbar],
  selector: 'item',
  styleUrl: './item.scss',
  templateUrl: './item.html',
})
export class Item extends NodeElement {
  name = 'Item';

  protected modeService = inject(ModeService);

  layoutData = input.required<Layout>();
  treeData = input.required<TreeData<ItemData>>();
  title = input<boolean>(false);

  // Crée un signal computed pour extraire la propriété
  itemData = computed(() => this.treeData().getContent());
  itemForm = computed(() => this.itemData().getItemForm());
  display = computed(() => this.itemForm().display());
  indeterminateState = false;

  placeHolderTitle: Signal<string> = computed(() => {
    if (!this.modeService.isWriteMode()) {
      return '';
    }
    const display = this.display();
    switch (display) {
      case View.Specification:
        return 'meta données';
      case View.List:
        return 'Règles/Liste';
      default:
        return 'Ex. Liste des courses';
    }
  });
  placeHolderText: Signal<string> = computed(() =>
    this.modeService.isWriteMode() ? 'Description' : '',
  );

  crudModeData = computed(() => this.itemData().getCRUDMode());

  constructor() {
    super();
  }

  hasDone(layout: Layout) {
    return this.modeService.isWorkMode() && [Layout.Todo].includes(layout);
  }

  /**
   * Retourne la classe CSS correspondant au statut
   * @param {'CREATE'|'UPDATE'|'DELETE'|'READ'} mode - Mode CRUD de l'item
   * @returns {string} - classe CSS à appliquer
   */
  getClassForCRUDMode(mode: 'CREATE' | 'UPDATE' | 'DELETE' | 'READ'): string {
    switch (mode) {
      case 'CREATE':
        return 'item--crud-created';
      case 'UPDATE':
        return 'item--crud-updated';
      case 'DELETE':
        return 'item--crud-deleted';
      case 'READ':
        return 'item--crud-read';
      default:
        return '';
    }
  }
  getClassForLayout(layout: Layout) {
    switch (layout) {
      case Layout.Todo:
        return 'item--todo';
      case Layout.Title:
        return 'item--title';
      default:
        return 'item--block';
    }
  }
}
