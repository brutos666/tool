import { Component, input } from '@angular/core';
import { NodeElement } from '../../common/NodeElement.js';
import { TreeData } from '../../../data/tree-data.js';
import { ItemData } from '../../../data/item-data.js';
import { Layout } from '../../common/Types.js';
import { ItemPostIt } from '../../item-post-it/item-post-it';
import { Samples } from '../samples/samples';

@Component({
  imports: [ItemPostIt, Samples],
  selector: 'rule',
  styleUrl: './rule.scss',
  templateUrl: './rule.html',
})
// Rule contient une règle et la liste des examples ou questions
export class Rule extends NodeElement {
  treeData = input.required<TreeData<ItemData>>();
  ruleLayout = Layout.Rules;
}
