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
  nbChildren = computed(() => this.treeData().getChildren().length);
  leaf = computed(() => this.nbChildren() === 0);
  treeId = computed(() => this.treeData().getTreeItemId());
  firstChildTreeId = computed(() =>
    this.leaf() ? '' : this.treeData().getChildren().at(0)?.getTreeItemId(),
  );
  lastChildTreeId = computed(() =>
    this.leaf()
      ? ''
      : this.treeData()
          .getChildren()
          .at(this.nbChildren() - 1)
          ?.getTreeItemId(),
  );

  showAddInto = signal<boolean>(false);
  showAddSectionInto = signal<boolean>(false);
  showAddUnder = signal<boolean>(false);
  showDelete = signal<boolean>(false);
  showUndoDelete = signal<boolean>(false);

  // Crée un signal computed pour extraire la propriété
  itemData = computed(() => this.treeData().getContent());
  itemForm = computed(() => this.itemData().getItemForm());
  intoLayout = computed(() => this.itemLayoutService.getIntoLayout(this.layoutData()));
  labelInto = computed(
    () => `Ajoute ${this.itemLayoutService.getLayoutAnLabel(this.intoLayout())} à l'intérieur`,
  );
  intoIcon = computed(() => (this.intoLayout() === Layout.Puce ? 'list' : 'plus'));
  underIcon = computed(() =>
    this.layoutData() === Layout.Puce ? 'listItemArrowDown' : 'arrowDownPlus',
  );
  labelUnder = computed(
    () => `Insert ${this.itemLayoutService.getLayoutAnLabel(this.layoutData())} après`,
  );

  addIntoAction = computed(
    () =>
      new Button(
        `addInto${this.treeData().getTreeItemId()}`,
        'Ajouter',
        this.labelInto(),
        this.intoIcon(),
        this.doAddInto.bind(this),
      ),
  );
  addSectionIntoAction = computed(
    () =>
      new Button(
        `addSectionInto${this.treeData().getTreeItemId()}`,
        'Ajouter une section',
        `Ajoute une section à l'intérieur`,
        'plus',
        this.doAddSectionInto.bind(this),
      ),
  );
  addUnderAction = computed(
    () =>
      new Button(
        `addAfter${this.treeData().getTreeItemId()}`,
        'Insérer',
        this.labelUnder(),
        this.underIcon(),
        this.doAddUnder.bind(this),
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
        this.showAddSectionInto.set(false);
        this.showAddUnder.set(false);
        this.showDelete.set(false);
        this.showUndoDelete.set(false);
        return;
      }
      const deleted = this.deleted();
      const readOnly = this.readOnly();
      const leaf = this.leaf();
      const children = this.treeData().getChildren();
      const noSection =
        leaf || !children.some((treeData) => treeData.getContent().getDisplay() === View.Section);
      const noList =
        leaf || !children.some((treeData) => treeData.getContent().getDisplay() !== View.Section);
      const layout = this.layoutData();
      const rights = this.getRights(layout);
      if (rights.includes(Right.create)) {
        this.showAddInto.set(!deleted && (leaf || noList));
        this.showAddSectionInto.set(layout === Layout.Section && !deleted && noSection);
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
    if (this.layoutData() === Layout.Section) {
      this.itemService.addListToSection(treeData);
    } else {
      this.itemService.addChildItem(treeData);
    }
  }
  doAddSectionInto() {
    const treeData = this.treeData();
    this.itemService.addSection(treeData);
  }
  doAddUnder() {
    const treeData = this.treeData();
    const layout = this.layoutData();
    if (layout === Layout.Section) {
      this.itemService.addSectionAfter(treeData);
    } else {
      this.itemService.addAfterItem(treeData);
    }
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
