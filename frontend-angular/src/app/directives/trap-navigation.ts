import { Directive, model } from '@angular/core';
import { Navigable } from '../components/common/Navigable.js';
import { Navigate } from '../components/common/Navigate.js';
import { MoveNavigation } from './move-navigation.js';

@Directive({
  selector: '[trap-navigation-directive]',
  providers: [
    { provide: Navigable, useExisting: TrapNavigation },
    { provide: Navigate, useExisting: TrapNavigation },
  ],
})
export class TrapNavigation extends MoveNavigation {
  override name = 'TrapNavigation';
  override navEnabled = model<boolean>(true);

  override interceptKeys(): String[] {
    return [
      ...super.interceptKeys(),
      'Tab',
      'Shift+Tab',
      'ArrowUp',
      'ArrowDown',
      'ArrowLeft',
      'ArrowRight',
    ];
  }

  override moveToDirection(key: string): boolean {
    switch (key) {
      case 'Tab':
      case 'ArrowDown':
      case 'ArrowRight':
        return super.moveToDirection('Next');
      case 'Shift+Tab':
      case 'ArrowUp':
      case 'ArrowLeft':
        return super.moveToDirection('Previous');

      default:
        return super.moveToDirection(key);
    }
  }

  override giveNext(index: number, direction: string, nbItems: number): number {
    // Contrairement à la navigation avec les flèches, la navigation avec les tabulation revient au départ
    if (direction === 'Next' && index === nbItems - 1) {
      return 0;
    }
    if (direction === 'Previous' && index === 0) {
      return nbItems - 1;
    }
    return super.giveNext(index, direction, nbItems);
  }

  override onMouseDown(event: MouseEvent): void {
    super.onMouseDown(event);
    event.stopPropagation();
  }
}
