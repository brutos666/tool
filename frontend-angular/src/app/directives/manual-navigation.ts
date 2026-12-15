import {
  afterRenderEffect,
  computed,
  Directive,
  effect,
  ElementRef,
  inject,
  input,
  model,
  OnDestroy,
  Signal,
  signal,
} from '@angular/core';
import { Navigable } from '../components/common/Navigable.js';
import { Navigate } from '../components/common/Navigate.js';
import { Focusable } from './focusable.js';
import { Help } from '../components/common/HelpMessage.js';
import { HelpTooltip } from './help-tooltip.js';
import {
  TooltipPosition,
  WithPositionedTooltip,
} from '../components/common/WithPositionedTooltip.js';
import { TooltipService } from '../services/tooltip-service.js';

/** Cette classe gère la navigation manuelle d'un composant focusable à un autre */
@Directive({
  selector: '[basic-navigation-directive]',
  hostDirectives: [HelpTooltip],
  providers: [
    { provide: Navigable, useExisting: ManualNavigation },
    { provide: Navigate, useExisting: ManualNavigation },
    { provide: WithPositionedTooltip, useExisting: ManualNavigation },
  ],
  host: {
    '[attr.index-focus]': 'getFocusIndex()',
    '[attr.tooltip]': 'helpTip()',
    '(click)': 'onClick($event)',
  },
})
export class ManualNavigation
  extends Focusable
  implements OnDestroy, Navigate, WithPositionedTooltip
{
  override name = 'ManualNavigation';
  selected = model<boolean>(false);
  selectable = input<boolean>(false);

  protected tooltipService = inject(TooltipService);

  protected helpMessage: Signal<string> = signal<string>('');
  private helpTip = computed(
    () => this.helpMessage() + (this.selectable() ? Help.SELECT_NAVIGATION : ''),
  );

  showTooltip = signal<boolean>(false);
  tooltip: string = '';
  tooltipPosition: TooltipPosition = 'right';

  elementRef = inject(ElementRef);

  navigables: Navigable[] = [];
  navigableToFocus: Navigable | null = null;
  needSort: boolean = false;
  // Il s'agit juste d'un boolean qui va indiquer que quelque chose a changé
  toggleForReload = signal<boolean>(false);

  #selectedIndex = 0;

  constructor() {
    super();
    effect(() => {
      this.tooltip = this.helpTip();
      const needHelp = this.tooltipService.showNavigateHelp();
      if (!needHelp || !this.isFocused() || !this.tooltip.length) {
        this.showTooltip.set(false);
        return;
      }
      this.showTooltip.set(true);
    });
    afterRenderEffect({
      // Déclencher à la mise à jour d'un signal après mise à jour du DOM
      // Comme on veut modifier des attributs html tabindex, on le fait sur la phase write
      write: () => {
        this.toggleForReload();
        if (!this.needSort) {
          return;
        }
        this.applyTabAccess();
        if (this.mustGiveFocus) {
          this.giveFocus();
          this.mustGiveFocus = false;
        }
      },
    });
  }
  ngOnDestroy(): void {
    this.navigables = [];
    this.navigableToFocus = null;
  }

  startNavigation() {}
  stopNavigation() {}

  override focusChanged(focused: boolean) {
    const wasFocused = this.containFocus;
    super.focusChanged(focused);
    if (wasFocused) {
      this.showTooltip.set(false);
    } else {
      this.showTooltip.set(this.tooltipService.showNavigateHelp());
    }
  }

  getFocusIndex(): number {
    return this.#selectedIndex;
  }

  registerChild(navigable: Navigable) {
    if (navigable.getElement().hasAttribute('popover-directive')) {
      return;
    }
    this.mustGiveFocus = this.containFocus;
    this.navigables = this.navigables.concat(navigable);
    this.needSort = true;
    this.forceReload();
  }

  unregisterChild(navigable: Navigable) {
    const indexToRemove = this.navigables.indexOf(navigable);
    if (indexToRemove === -1) {
      return;
    }
    if (this.#selectedIndex === indexToRemove) {
      this.mustGiveFocus = this.containFocus;
    }
    this.#selectedIndex = this.getIndexAfterRemove(indexToRemove);
    this.navigables = this.navigables.filter((component) => component !== navigable);
    this.needSort = true;
    this.forceReload();
  }
  private forceReload() {
    this.toggleForReload.set(!this.toggleForReload());
  }
  private sortNavigables(navigables: Navigable[]) {
    this.needSort = false;
    if (navigables.length <= 1) {
      return navigables;
    }
    // Avant le tri, le 1er navigable a pu être rendu accessible alors qu'après le tri, ce n'est plus le même qui doit l'être
    return navigables.sort((a, b) => {
      const pos = a.getElement().compareDocumentPosition(b.getElement());
      if (pos & Node.DOCUMENT_POSITION_FOLLOWING || pos & Node.DOCUMENT_POSITION_CONTAINS) {
        // Si b suit a alors -1 indique que a est avant b
        return -1;
      }
      return 1;
    });
  }

  onClick(event: MouseEvent) {
    if (!event.target || !(event.target instanceof Element)) {
      return;
    }
    // Exclure les boutons notamment l'ouverture des noeuds
    if (event.defaultPrevented) {
      event.stopPropagation();
      return;
    }
    const index = this.getNavigableIndex(event.target);
    if (index > -1) {
      this.changeCurrentIndex(index);
      return;
    }
    let navigableIndex = this.getNavigableWithElement(event.target);
    if (navigableIndex === -1) {
      // Recherche du plus proche
      navigableIndex = this.getNavigableNearElement(event.target);
    }
    this.giveFocusIndex(navigableIndex);
  }

  private getNavigableIndex(element: Element): number {
    return this.navigables.findIndex(
      (navigable) => navigable.getElement().contains(element) || navigable.getElement() === element,
    );
  }
  private getNavigableWithElement(element: Element): number {
    return this.navigables.findIndex((navigable) =>
      element.contains(navigable.getElement() || navigable.getElement() === element),
    );
  }
  private getNavigableNearElement(element: Element): number {
    let prev = element.previousElementSibling;
    while (prev) {
      const index = this.getNavigableWithElement(prev);
      if (index !== -1) {
        return index;
      }
      prev = prev.previousElementSibling;
    }
    let next = element.nextElementSibling;
    while (next) {
      const index = this.getNavigableWithElement(next);
      if (index !== -1) {
        return index;
      }
      next = next.nextElementSibling;
    }
    // Rechercher pour le parent
    const parent = element.parentElement;
    if (parent) {
      return this.getNavigableNearElement(parent);
    }
    return -1;
  }

  /** Modifie l'élément courant, le rend accessible via la touche Tab et lui donne le focus */
  giveFocusIndex(index: number): void {
    if (!(index >= 0 && index < this.navigables.length)) {
      return;
    }
    this.changeCurrentIndex(index);
    this.giveFocus();
  }
  /** Modifie l'élément courant sans perdre le focus */
  setFocusIndex(index: number): void {
    const wasFocused = this.isFocused();
    if (wasFocused) {
      this.giveFocusIndex(index);
    } else {
      this.changeCurrentIndex(index);
    }
  }
  /** Désactive l'élément accessible via la touche Tab et modifie l'élément courant (sans donner le focus) */
  changeCurrentIndex(index: number): void {
    if (this.getFocusIndex() === index) {
      return;
    }
    if (this.needSort) {
      this.sortNavigables(this.navigables);
    }
    this.navigables[this.getFocusIndex()]?.changeTabAccess(false);
    this.navigables[index].changeTabAccess(true);
    this.setCurrentIndex(index);
  }
  /** Positionne l'élément courant */
  setCurrentIndex(index: number) {
    this.#selectedIndex = index;
  }

  /** Rend l'élément courant accessible via la touche Tab */
  override applyTabAccess() {
    if (this.needSort) {
      this.sortNavigables(this.navigables);
    }
    if (this.navigableToFocus) {
      this.changeCurrentIndex(this.navigables.indexOf(this.navigableToFocus));
      this.navigableToFocus = null;
      this.accessible = true;
    }
    this.navigables[this.getFocusIndex()]?.changeTabAccess(this.accessible);
  }

  override isFocusable(): boolean {
    const components = this.navigables;
    if (components.length) {
      return components[this.getFocusIndex()].isFocusable();
    }
    return false;
  }

  /** Donne le focus */
  override giveFocus() {
    this.focusChanged(true);
    const components = this.navigables;
    if (components.length) {
      components[this.getFocusIndex()].giveFocus();
    }
  }

  override isFocused(): boolean {
    const components = this.navigables;
    return !!components.find((focusable) => focusable.isFocused());
  }

  private getIndexAfterRemove(indexToRemove: number): number {
    const nbLeft = this.navigables.length - 1;
    if (nbLeft === 0) {
      return 0;
    }
    return this.#selectedIndex > indexToRemove || this.#selectedIndex === nbLeft
      ? this.#selectedIndex - 1
      : this.#selectedIndex;
  }
}
