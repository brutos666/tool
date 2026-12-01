import { Navigable } from './Navigable.js';

export abstract class Navigate {
  abstract registerChild(navigable: Navigable): void;
  abstract unregisterChild(navigable: Navigable): void;
  abstract openPopup(navigable: Navigable): void;
  abstract removePopup(): void;
  /** Modifie l'élément courant sans perdre le focus */
  abstract setFocusIndex(focusIndex: number): void;
  abstract startNavigation(): void;
  abstract stopNavigation(): void;
}
