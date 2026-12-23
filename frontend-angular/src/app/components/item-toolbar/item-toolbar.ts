import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { FocusableButton } from '../action-button/focusable-button';
import { PlaceHolderService } from '../../services/place-holder-service.js';
import { TreeData } from '../../data/tree-data.js';
import { ItemData } from '../../data/item-data.js';
import { Toolbar } from '../toolbar/toolbar';
import { Button } from '../action-button/button.js';
import { ModeService } from '../../services/mode-service.js';
import { Layout, Right, View } from '../common/Types.js';
import { NodeElement } from '../common/NodeElement.js';
import { ItemService } from '../../services/item-service.js';
import { ItemLayoutService } from '../../services/item-layout-service.js';

@Component({
  imports: [FocusableButton, Toolbar],
  selector: 'item-toolbar',
  styleUrl: './item-toolbar.scss',
  templateUrl: './item-toolbar.html',
})
export class ItemToolbar extends NodeElement {
  protected placeHolderService = inject(PlaceHolderService);
  private modeService = inject(ModeService);
  private itemService = inject(ItemService);
  private itemLayoutService = inject(ItemLayoutService);
  itemId = this.itemService.giveUniqueId();

  treeData = input.required<TreeData<ItemData>>();
  layoutData = input.required<Layout>();
  title = input<boolean>(false);

  deleted = computed(() => this.itemForm().deleted());
  display = computed(() => this.itemForm().display());
  readOnly = computed(() => this.itemForm().readOnly());
  leaf = computed(() => this.treeData().getChildren().length === 0);

  showAddInto = signal<boolean>(false);
  showAddUnder = signal<boolean>(false);
  showDelete = signal<boolean>(false);
  showUndoDelete = signal<boolean>(false);
  showListUnder = signal<boolean>(false);
  showConvertToSection = signal<boolean>(false);

  // Crée un signal computed pour extraire la propriété
  itemData = computed(() => this.treeData().getContent());
  itemForm = computed(() => this.itemData().getItemForm());
  intoLayout = computed(() => this.itemLayoutService.getIntoLayout(this.layoutData()));
  labelInto = computed(() => this.itemLayoutService.getLayoutAction(this.intoLayout(), 'Ajout'));
  labelUnder = computed(() =>
    this.itemLayoutService.getLayoutAction(this.layoutData(), 'Insertion'),
  );

  addIntoAction = computed(
    () =>
      new Button(
        `addInto${this.treeData().getTreeItemId()}`,
        'Ajouter',
        this.labelInto(),
        'plus',
        this.doAddInto.bind(this),
      ),
  );
  addUnderAction = computed(
    () =>
      new Button(
        `addAfter${this.treeData().getTreeItemId()}`,
        'Insérer',
        this.labelUnder(),
        'arrowDownPlus',
        this.doAddUnder.bind(this),
      ),
  );
  addListUnderAction = computed(
    () =>
      new Button(
        `addListUnder${this.treeData().getTreeItemId()}`,
        'Insérer une liste',
        'Insère une liste',
        'listArrowDown',
        this.doAddListUnder.bind(this),
      ),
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
        this.showListUnder.set(false);
        return;
      }
      const deleted = this.deleted();
      const readOnly = this.readOnly();
      const leaf = this.leaf();
      const rights = this.getRights(this.layoutData());
      if (rights.includes(Right.create)) {
        this.showAddInto.set(!deleted && leaf);
        this.showAddUnder.set(!readOnly);
        this.showListUnder.set(this.layoutData() === Layout.Section);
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
    this.itemService.addAfterItem(treeData, View.None);
  }
  doAddListUnder() {
    const treeData = this.treeData();
    this.itemService.addAfterItem(treeData, View.List);
  }
  markToDelete() {
    const treeData = this.treeData();
    this.itemService.markToDelete(treeData);
  }
  undoToDelete() {
    const treeData = this.treeData();
    this.itemService.undoToDelete(treeData);
  }

  getRights(layout: Layout): Right[] {
    if (this.title()) {
      return [Right.update];
    }
    if (layout === Layout.Story) {
      return [Right.update, Right.delete];
    }
    if (layout === Layout.Metadata) {
      return [Right.update, Right.delete];
    }
    return [Right.create, Right.update, Right.delete];
  }
}
