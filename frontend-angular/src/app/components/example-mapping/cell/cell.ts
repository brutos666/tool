import { Component } from '@angular/core';
import { EnterTabNavigation } from '../../../directives/enter-tab-navigation.js';

@Component({
  imports: [],
  selector: 'cell',
  styleUrl: './cell.scss',
  templateUrl: './cell.html',
  hostDirectives: [EnterTabNavigation],
})
export class Cell {}
