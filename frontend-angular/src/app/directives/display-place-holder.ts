import {
  ApplicationRef,
  ComponentRef,
  createComponent,
  Directive,
  effect,
  ElementRef,
  EnvironmentInjector,
  inject,
  input,
  OnDestroy,
} from '@angular/core';
import { PlaceHolder } from '../components/place-holder/place-holder.js';
import { PlaceHolderPosition, PlaceHolderService } from '../services/place-holder-service.js';

@Directive({
  selector: '[display-place-holder-directive]',
  host: {},
})
/** Cette directive sert à afficher un indicateur de position dans une liste <li>. Elle va être utiliser lors du drag&drop mais aussi lors du survol ou la prise de focus d'un bouton qui va insérer un nouvel élément */
export class DisplayPlaceHolder implements OnDestroy {
  name = 'ListPlaceHolder';
  private element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  private placeHolderService = inject(PlaceHolderService);

  // Indique à côté de quel élément doit être placer le placeholder
  overId = input.required<string>();
  position = input.required<PlaceHolderPosition>();

  private appRef = inject(ApplicationRef);
  private envInjector = inject(EnvironmentInjector);
  private ref: ComponentRef<PlaceHolder> | null = null;
  private overElement: Element | null = null;
  private adjacentElement: Element | null = null;

  constructor() {
    effect(() => {
      this.hide();
      const overId = this.placeHolderService.overId();
      const targetId = this.placeHolderService.targetId();
      if (overId.length) {
        const containsTarget = this.element.querySelector(`#${targetId}`);
        if (containsTarget) {
          this.show();
        }
      }
    });
  }

  ngOnDestroy(): void {
    this.hide();
  }

  private show() {
    const overId = this.overId();
    let position = 'after';
    // Recherche de l'élément associé
    const overElement = this.element.querySelector(`[over-id="${overId}"]`);
    if (!overElement) {
      return;
    }
    this.overElement = overElement;
    this.overElement.classList.add('drag-over-parent');

    const beforeId = this.placeHolderService.beforeId();
    const afterId = this.placeHolderService.afterId();
    if (beforeId.length) {
      position = 'before';
      const beforeElement = this.element.querySelector(`[over-id="${beforeId}"]`);
      this.adjacentElement = beforeElement;
    } else if (afterId.length) {
      position = 'after';
      const afterElement = this.element.querySelector(`[over-id="${afterId}"]`);
      this.adjacentElement = afterElement;
    }
    if (!this.adjacentElement) {
      return;
    }

    this.ref = createComponent(PlaceHolder, { environmentInjector: this.envInjector });
    this.ref.setInput('overId', overId);
    this.ref.setInput('position', position);
    this.ref.setInput('direction', this.getOrientation() === 'vertical' ? 'column' : 'row');

    this.appRef.attachView(this.ref.hostView);
    if (position === 'before') {
      this.adjacentElement.insertAdjacentElement('beforebegin', this.ref.location.nativeElement);
    } else if (position === 'after') {
      this.adjacentElement.insertAdjacentElement('afterend', this.ref.location.nativeElement);
    }
    this.ref.changeDetectorRef.detectChanges();
  }

  private hide() {
    this.overElement?.classList.remove('drag-over-parent');
    this.overElement = null;
    this.adjacentElement = null;
    if (!this.ref) return;

    this.appRef.detachView(this.ref.hostView);
    this.ref.destroy();
    this.ref = null;
  }

  private getOrientation(): 'horizontal' | 'vertical' {
    const elementWithOrientation = this.adjacentElement?.closest('[orientation]');
    if (!elementWithOrientation) {
      return 'horizontal';
    }
    return elementWithOrientation.getAttribute('orientation') as 'horizontal' | 'vertical';
  }
}
