import { computed, Directive } from '@angular/core';
import { Navigate } from '../components/common/Navigate.js';
import { Navigable } from '../components/common/Navigable.js';
import { MoveNavigation } from './move-navigation.js';
import { Help } from '../components/common/HelpMessage.js';
import { WithPositionedTooltip } from '../components/common/WithPositionedTooltip.js';

@Directive({
  selector: '[arrow-navigation-directive]',
  providers: [
    { provide: Navigable, useExisting: ArrowNavigation },
    { provide: Navigate, useExisting: ArrowNavigation },
    { provide: WithPositionedTooltip, useExisting: ArrowNavigation },
  ],
})
export class ArrowNavigation extends MoveNavigation {
  override name = 'ArrowNavigation';

  override helpMessage = computed(() => {
    if (this.navEnabled()) {
      const orientation = this.getOrientation();
      this.tooltipPosition = orientation === 'horizontal' ? 'right' : 'bottom';
      return orientation === 'horizontal'
        ? Help.ARROW_NAVIGATION_HORIZONTAL
        : Help.ARROW_NAVIGATION_VERTICAL;
    }
    return '';
  });

  override interceptKeys() {
    const keys = [...super.interceptKeys()];
    const orientation = this.getOrientation();
    if (orientation === 'vertical') {
      keys.push('ArrowUp');
      keys.push('ArrowDown');
    } else {
      keys.push('ArrowLeft');
      keys.push('ArrowRight');
    }
    return keys;
  }
  override moveToDirection(key: string): boolean {
    switch (key) {
      case 'ArrowRight':
      case 'ArrowDown':
        return super.moveToDirection('Next');
      case 'ArrowUp':
      case 'ArrowLeft':
        return super.moveToDirection('Previous');
      default:
        return super.moveToDirection(key);
    }
  }
}
