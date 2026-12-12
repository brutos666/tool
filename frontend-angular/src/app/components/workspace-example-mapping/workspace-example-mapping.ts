import { Component, input } from '@angular/core';
import { Space } from '../space/space';
import { SpaceHeader } from '../space/space-header';
import { SpaceBody } from '../space/space-body';
import { SpaceFooter } from '../space/space-footer';
import { Layout } from '../common/Types.js';
import { TreeData } from '../../data/tree-data.js';
import { ItemData } from '../../data/item-data.js';
import { ExampleMapping } from '../example-mapping/example-mapping';

@Component({
  imports: [Space, SpaceHeader, SpaceBody, SpaceFooter, ExampleMapping],
  selector: 'workspace-example-mapping',
  styleUrl: './workspace-example-mapping.scss',
  templateUrl: './workspace-example-mapping.html',
})
export class WorkspaceExampleMapping {
  treeData = input.required<TreeData<ItemData>>();

  storyLayout: Layout = Layout.Story;
  rulesLayout: Layout = Layout.Rules;
}
