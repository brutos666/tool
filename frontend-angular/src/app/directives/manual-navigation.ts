import {
  afterRenderEffect,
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
    '[attr.tooltip]': 'helpMessage()',
    '(mousedown)': 'onMouseDown($event)',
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

  showTooltip = signal<boolean>(false);
  tooltip: string = '';
  tooltipPosition: TooltipPosition = 'right';

  elementRef = inject(ElementRef);

  navigables: Navigable[] = [];
  popup: Navigable | undefined;
  navigableToFocus: Navigable | null = null;
  needSort: boolean = false;
  // Il s'agit juste d'un boolean qui va indiquer que quelque chose a changé
  toggleForReload = signal<boolean>(false);

  #selectedIndex = 0;

  constructor() {
    super();
    effect(() => {
      const show = this.tooltipService.showNavigateHelp();
      if (!this.containFocus) {
        return;
      }
      this.tooltip =
        this.helpMessage() + (this.selectable() && this.isFocused() ? Help.SELECT_NAVIGATION : '');
      this.showTooltip.set(show);
    });
    afterRenderEffect({
      // Déclencher à la mise à jour d'un signal après mise à jour du DOM
      // Comme on veut modifier des attributs html tabindex, on le fait sur la phase write
      write: () => {
        this.toggleForReload();
        if (!this.needSort) {
          return;
        }
        this.sortNavigables(this.navigables);
        if (this.navigableToFocus) {
          this.changeCurrentIndex(this.navigables.indexOf(this.navigableToFocus));
          this.navigableToFocus = null;
          this.accessible = true;
        }
        this.needSort = false;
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
    this.popup = undefined;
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
    if (this.popup) {
      return this.navigables.indexOf(this.popup);
    }
    return this.#selectedIndex;
  }

  registerChild(navigable: Navigable) {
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
    if (navigables.length <= 1) {
      return navigables;
    }
    return navigables.sort((a, b) => {
      const pos = a.getElement().compareDocumentPosition(b.getElement());
      if (pos & Node.DOCUMENT_POSITION_FOLLOWING || pos & Node.DOCUMENT_POSITION_CONTAINS) {
        // Si b suit a alors -1 indique que a est avant b
        return -1;
      }
      return 1;
    });
  }

  openPopup(navigable: Navigable) {
    // Les popups prennent le focus
    this.popup = navigable;
    setInert(this.elementRef.nativeElement, this.popup.getElement());
    this.giveFocus();
  }
  removePopup() {
    removeInert(this.elementRef.nativeElement);
    this.popup = undefined;
    this.giveFocus();
  }

  onMouseDown(event: MouseEvent) {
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
    } else {
      this.giveFocusIndex(this.getNavigableWithElement(event.target));
      event.preventDefault();
    }
  }
  private getNavigableIndex(element: Element): number {
    return this.navigables.findIndex((navigable) => navigable.getElement().contains(element));
  }
  private getNavigableWithElement(element: Element): number {
    return this.navigables.findIndex((navigable) => element.contains(navigable.getElement()));
  }

  /** Modifie l'élément courant, le rend accessible via la touche Tab et lui donne le focus */
  giveFocusIndex(index: number): void {
    if (!(index >= 0 && index < this.navigables.length)) {
      return;
    }
    this.changeCurrentIndex(index);
    this.navigables[index].changeTabAccess(true);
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
    if (this.getFocusIndex() !== index) {
      this.navigables[this.getFocusIndex()]?.changeTabAccess(false);
      this.setCurrentIndex(index);
    }
  }
  /** Positionne l'élément courant */
  setCurrentIndex(index: number) {
    this.#selectedIndex = index;
  }

  /** Rend l'élément courant accessible via la touche Tab */
  override applyTabAccess() {
    if (this.popup) {
      this.navigables.forEach((navigable) => navigable.changeTabAccess(navigable === this.popup));
      return;
    }
    const components = this.navigables;
    if (components.length) {
      components[this.getFocusIndex()].changeTabAccess(this.accessible);
    }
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

function setInert(element: HTMLElement, exclude: HTMLElement) {
  Array.from(element.children)
    .filter((child) => child !== exclude)
    .forEach((child) => child.setAttribute('inert', ''));
  const parentElement = element.parentElement;
  if (parentElement) {
    setInert(parentElement, element);
  }
}
function removeInert(element: HTMLElement) {
  element.removeAttribute('inert');
  Array.from(element.children).forEach((child) => child.removeAttribute('inert'));
  const parentElement = element.parentElement;
  if (parentElement) {
    removeInert(parentElement);
  }
}
