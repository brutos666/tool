import { Component, computed, effect, inject, input, Signal, signal } from '@angular/core';
import { ItemData } from '../../data/item-data.js';
import { TextInput } from '../text-input/text-input';
import { ItemService } from '../../services/item-service.js';
import { Toolbar } from '../toolbar/toolbar.js';
import { Button } from '../action-button/button.js';
import { TreeData } from '../../data/tree-data.js';
import { Layout, Right, View } from '../common/Types.js';
import { NodeElement } from '../common/NodeElement.js';
import { CheckBox } from '../check-box/check-box.js';
import { FocusableButton } from '../action-button/focusable-button';
import { PlaceHolderService } from '../../services/place-holder-service.js';
import { ModeService } from '../../services/mode-service.js';

@Component({
  imports: [TextInput, Toolbar, CheckBox, FocusableButton],
  selector: 'item',
  styleUrl: './item.scss',
  templateUrl: './item.html',
})
export class Item extends NodeElement {
  name = 'Item';

  private itemService = inject(ItemService);
  protected modeService = inject(ModeService);
  private placeHolderService = inject(PlaceHolderService);

  layoutData = input.required<Layout>();
  treeData = input.required<TreeData<ItemData>>();
  title = input<boolean>(false);

  showAddInto = signal<boolean>(false);
  showAddUnder = signal<boolean>(false);
  showDelete = signal<boolean>(false);
  showUndoDelete = signal<boolean>(false);

  // Crée un signal computed pour extraire la propriété
  itemData = computed(() => this.treeData().getContent());
  itemForm = computed(() => this.itemData().getItemForm());
  itemId = this.itemService.giveUniqueId();
  deleted = computed(() => this.itemForm().deleted());
  display = computed(() => this.itemForm().display());
  readOnly = computed(() => this.itemForm().readOnly());
  leaf = computed(() => this.treeData().getChildren().length === 0);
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

  addIntoAction = new Button(
    `addInto${this.itemId}`,
    'Ajouter',
    "Ajout d'une sous-tâche à la tâche courante",
    'plus',
    this.doAddInto.bind(this),
  );
  addUnderAction = new Button(
    `addAfter${this.itemId}`,
    'Ajouter au même niveau',
    "Ajout d'une tâche au même niveau que la tâche courante",
    'arrowDownPlus',
    this.doAddUnder.bind(this),
  );
  deleteAction = new Button(
    `delete${this.itemId}`,
    'Marquer à supprimer',
    'Marque la tâche comme supprimée. La suppression définitive est effectuée lors de la sauvegarde',
    'cross',
    this.markToDelete.bind(this),
  );
  undoToDeleteAction = new Button(
    `undoDelete${this.itemId}`,
    'Annuler la suppression',
    'Annule le marquage comme supprimée',
    'undo',
    this.undoToDelete.bind(this),
  );

  constructor() {
    super();
    effect(() => {
      if (!this.modeService.isWriteMode()) {
        this.showAddInto.set(false);
        this.showAddUnder.set(false);
        this.showDelete.set(false);
        this.showUndoDelete.set(false);
        return;
      }
      const deleted = this.deleted();
      const readOnly = this.readOnly();
      const leaf = this.leaf();
      const rights = this.getRights(this.layoutData());
      if (rights.includes(Right.create)) {
        this.showAddInto.set(!deleted && leaf);
        this.showAddUnder.set(!readOnly);
      }
      if (rights.includes(Right.delete)) {
        this.showDelete.set(!deleted && !readOnly);
        this.showUndoDelete.set(deleted && !readOnly);
      }
    });
  }

  doAddInto() {
    const treeData = this.treeData();
    this.itemService.addChildItem(treeData);
  }
  doAddUnder() {
    const treeData = this.treeData();
    this.itemService.addAfterItem(treeData);
  }
  markToDelete() {
    const treeData = this.treeData();
    this.itemService.markToDelete(treeData);
  }
  undoToDelete() {
    const treeData = this.treeData();
    this.itemService.undoToDelete(treeData);
  }

  hasDone(layout: Layout) {
    return this.modeService.isWorkMode() && [Layout.Todo].includes(layout);
  }
  hasFooterToolbar(layout: Layout) {
    return layout === Layout.Title || layout === Layout.Todo;
  }
  getRights(layout: Layout): Right[] {
    if (this.title()) {
      return [Right.update];
    }
    if (layout === Layout.Story) {
      return [Right.update, Right.delete];
    }
    return [Right.create, Right.update, Right.delete];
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
