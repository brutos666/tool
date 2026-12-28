import { Component } from '@angular/core';
import { EnterTabNavigation } from '../../directives/enter-tab-navigation.js';
import { NodeElement } from '../common/NodeElement.js';

@Component({
  imports: [],
  selector: 'cell-item',
  styleUrl: './cell.scss',
  templateUrl: './cell.html',
  hostDirectives: [EnterTabNavigation],
})
export class CellItem extends NodeElement {}
