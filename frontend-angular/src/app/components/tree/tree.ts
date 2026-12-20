import {
  AfterViewInit,
  Component,
  computed,
  effect,
  inject,
  input,
  OnInit,
  ViewChild,
} from '@angular/core';
import { Button } from '../action-button/button.js';
import { TreeData } from '../../data/tree-data.js';
import { NodeElement } from '../common/NodeElement.js';
import { NoFocusableButton } from '../action-button/no-focusable-button.js';
import { TreeContent } from '../tree-content/tree-content';
import { TreeNavigation } from '../../directives/tree-navigation.js';
import { ItemData } from '../../data/item-data.js';
import { Layout, View } from '../common/Types.js';
import { ItemService } from '../../services/item-service.js';
import { ViewService } from '../../services/view-service.js';
import { LayoutService } from '../../services/layout-service.js';
import { ListItem } from '../list-item/list-item.js';

@Component({
  imports: [NoFocusableButton, TreeContent, ListItem],
  selector: 'tree',
  styleUrl: './tree.scss',
  templateUrl: './tree.html',
  hostDirectives: [TreeNavigation],
  host: {
    '[attr.item-id]': 'treeData().getItemId()',
    '[attr.tree-item-id]': 'treeData().getTreeItemId()',
    '[class.child--modified]': 'treeData().childModified()',
    '[class.tree--node]': 'treeData().getChildren().length > 0',
    '[class.tree--leaf]': 'isLeaf()',
    '[class.tree--root]': 'isRoot()',
    role: 'treeitem',
    '[aria-label]': 'treeData().getContent().getTitle()',
    '[aria-selected]': 'itemService.isCurrentItem(treeData())',
    '[aria-expanded]': 'isLeaf() ? null : this.treeNavigation.openState()',
  },
})
export class Tree extends NodeElement implements OnInit, AfterViewInit {
  treeNavigation = inject(TreeNavigation);
  itemService = inject(ItemService);
  private layoutService = inject(LayoutService);
  private viewService = inject(ViewService);

  toggleIcon!: Button;
  treeData = input.required<TreeData<ItemData>>();
  view = input.required<View>();
  isRoot = input<boolean>(false);
  isLeaf = computed(() => this.treeData().getChildren().length === 0);
  display = computed(() => this.treeData().getContent().getDisplay());
  isSpecView = computed(() => this.view() === View.Specification);
  isCheckListView = computed(() => this.view() === View.CheckList);
  selectable = input<boolean>(false);
  puceLayout = Layout.Rules;

  @ViewChild('toggle') toggleComponent!: NoFocusableButton;

  constructor() {
    super();
    effect(() => this.doOpenClose(this.treeNavigation.openState()));
  }

  ngOnInit(): void {
    this.toggleIcon = new Button(
      `toggle${this.treeData().getTreeItemId()}`,
      'Ouvrir/Fermer le noeud',
      "Ouvre ou ferme le noeud de l'arbre des tâches",
      'node',
      this.onOpenClose.bind(this),
    );
  }
  ngAfterViewInit(): void {
    // Pour les TODO liste, on ouvre directement tous les arbres pour un niveau
    if (this.isSpecView() || (this.isRoot() && this.isCheckListView())) {
      this.onOpenClose();
    }
  }

  onOpenClose() {
    this.treeNavigation.changeOpenState(!this.treeNavigation.openState());
  }

  doOpenClose(open: boolean) {
    const element = this.getElement();
    const treeList = element.querySelector('.tree__list');
    if (!treeList) {
      return;
    }
    if (open) {
      treeList.classList.remove('hidden');
    } else {
      treeList.classList.add('hidden');
    }
    this.toggleComponent?.rotate90(open);
  }

  onSelected() {
    this.itemService.setCurrentItem(this.treeData());
    const display = this.treeData().getContent().getDisplay();
    this.viewService.setSelected(display.length ? display : (View.CheckList as string));
    this.layoutService.hideNavigation();
  }
}
