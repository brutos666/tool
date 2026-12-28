import { Component, input } from '@angular/core';
import { Space } from '../space/space';
import { SpaceBody } from '../space/space-body';
import { SpaceFooter } from '../space/space-footer';
import { TreeData } from '../../data/tree-data.js';
import { ItemData } from '../../data/item-data.js';
import { ExampleMapping } from '../example-mapping/example-mapping';

@Component({
  imports: [Space, SpaceBody, SpaceFooter, ExampleMapping],
  selector: 'workspace-example-mapping',
  styleUrl: './workspace-example-mapping.scss',
  templateUrl: './workspace-example-mapping.html',
})
export class WorkspaceExampleMapping {
  treeData = input.required<TreeData<ItemData>>();
}
