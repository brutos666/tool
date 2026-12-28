import {
  AfterContentInit,
  AfterViewInit,
  Component,
  computed,
  inject,
  input,
  model,
  signal,
} from '@angular/core';
import { TreeData } from '../../data/tree-data.js';
import { Item } from '../item/item.js';
import { Layout, View } from '../common/Types.js';
import { ItemData } from '../../data/item-data.js';
import { EnterTabNavigation } from '../../directives/enter-tab-navigation.js';
import { ItemSection } from '../item-section/item-section';
import { ItemPuce } from '../item-puce/item-puce';
import { NodeElement } from '../common/NodeElement.js';
import { ItemService } from '../../services/item-service.js';

@Component({
  imports: [Item, ItemSection, ItemPuce],
  selector: 'tree-content',
  styleUrl: './tree-content.scss',
  templateUrl: './tree-content.html',
  hostDirectives: [
    {
      directive: EnterTabNavigation,
      inputs: ['selected', 'selectable'],
      outputs: ['selectedChange'],
    },
  ],
})
export class TreeContent extends NodeElement implements AfterContentInit {
  private itemService = inject(ItemService);
  treeData = input.required<TreeData<ItemData>>();
  view = input.required<View>();
  selectable = input<boolean>(false);
  selected = model<boolean>(false);

  layoutData = computed(() => {
    return this.view() === View.CheckList ? Layout.Todo : Layout.Title;
  });

  section = signal<boolean>(true);
  list = signal<boolean>(false);

  ngAfterContentInit(): void {
    const section = this.isSection();
    this.section.set(section);
    this.list.set(!section && [View.Section, View.Specification].includes(this.view()));
  }

  isSection() {
    const treeData = this.treeData();
    const display = treeData.getContent().getDisplay();
    if (display === View.Section) {
      return true;
    }
    if (![View.Section, View.Specification].includes(this.view())) {
      return false;
    }
    const parentWithDisplay = this.itemService.findParentWithDisplay(treeData);
    const parentDisplay = parentWithDisplay?.getContent().getDisplay();
    if (!parentWithDisplay || parentDisplay !== View.ExampleMapping) {
      return treeData.getChildren().length > 0;
    }
    const depth = this.itemService.findDepth(parentWithDisplay.getTreeItemId(), treeData);
    return depth < 2;
  }
}
