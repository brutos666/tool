import {
  Component,
  computed,
  ElementRef,
  inject,
  OnDestroy,
  signal,
  ViewChild,
} from '@angular/core';
import { ItemService } from '../../services/item-service.js';
import { RootNavigation } from '../../directives/root-navigation.js';
import { NodeElement } from '../common/NodeElement.js';
import { NotificationCenter } from '../notification-center/notification-center';
import { Help } from '../common/HelpMessage.js';
import { PlaceHolderService } from '../../services/place-holder-service.js';
import { WorkspaceMenuBar } from '../workspace-menu-bar/workspace-menu-bar';
import { WorkspaceMainToolbar } from '../workspace-main-toolbar/workspace-main-toolbar';
import { WorkspaceNav } from '../workspace-nav/workspace-nav';
import { WorkspaceTodoList } from '../workspace-todo-list/workspace-todo-list';
import { ViewService } from '../../services/view-service.js';
import { WorkspaceExampleMapping } from '../workspace-example-mapping/workspace-example-mapping';
import { FocusableButton } from '../action-button/focusable-button';
import { Button } from '../action-button/button.js';
import { LayoutService } from '../../services/layout-service.js';
import { EnoughSpace } from '../../directives/enough-space';
import { PopupButton } from '../../directives/popover-toggle';
import { HideButton } from '../../directives/hide-button';
import { WorkingSpecifications } from '../working-specifications/working-specifications';
import { WorkspaceSection } from '../workspace-section/workspace-section';

@Component({
  imports: [
    NotificationCenter,
    WorkspaceMenuBar,
    WorkspaceMainToolbar,
    WorkspaceNav,
    WorkspaceTodoList,
    WorkspaceExampleMapping,
    FocusableButton,
    PopupButton,
    HideButton,
    WorkingSpecifications,
    WorkspaceSection,
  ],
  standalone: true,
  selector: 'working-space',
  styleUrl: './working-space.scss',
  templateUrl: './working-space.html',
  hostDirectives: [
    RootNavigation,
    {
      directive: EnoughSpace,
      inputs: ['minSpaceWidth'],
      outputs: ['enoughSpace'],
    },
  ],
  host: {
    class: 'working-space',
    '[attr.layout]':
      "layoutService.isPopupNavigation() ? (layoutService.isPanelNavigationOpen() ? 'navFront':'navHide'): layoutService.getLayout()",
    'aria-label': 'Espace de travail',
    '(enoughSpace)': 'onEnoughSpaceChange($event)',
  },
})
export class WorkingSpace extends NodeElement implements OnDestroy {
  name = 'WorkingSpace';

  placeHolderService = inject(PlaceHolderService);
  viewService = inject(ViewService);
  layoutService = inject(LayoutService);
  private itemService = inject(ItemService);

  navWidth: number | undefined = undefined;

  navHidden = computed(() => ['3', '4', '7'].includes(this.layoutService.getLayout()));
  menuHidden = computed(() => ['5', '6', '7'].includes(this.layoutService.getLayout()));

  orderedZones = computed(() => {
    const popupNavigation = this.layoutService.isPopupNavigation();
    if (popupNavigation) {
      return ['menu', 'nav', 'main'];
    }
    // Pour des raisons de performance, tous les espaces sont conservés. Ils seront juste déplacés ici et rendus non visibles par l'ajout de la classe hidden
    const layout = this.layoutService.getLayout();
    switch (layout) {
      case '1':
        return ['menu', 'nav', 'splitter', 'main'];
      case '2':
        return ['menu', 'main', 'splitter', 'nav'];
      case '3':
        return ['menu', 'main', /** non visible */ 'nav'];
      case '4':
        return ['main', 'menu', /** non visible */ 'nav'];
      case '5':
        return ['nav', 'splitter', 'main', /** non visible */ 'menu'];
      case '6':
        return ['main', 'splitter', 'nav', /** non visible */ 'menu'];
      case '7':
        return ['main', /** non visible */ 'nav', 'menu'];
      default:
        break;
    }
    return [];
  });

  minSpaceWidth = signal<number>(900);

  buttonHideNav = new Button(
    'closeNavPopup',
    'Fermer la navigation',
    'Ferme le bandeau de navigation',
    'cross',
  );
  buttonShowNav = new Button(
    'openNavPopup',
    'Affiche la navigation',
    'Ouvre le bandeau de navigation',
    'layout5',
  );

  currentItem = this.itemService.currentItemSignal;

  emptyStateMain = Help.NO_TREE_SELECTED;

  @ViewChild('splitter') splitterRef!: ElementRef;
  @ViewChild('navSpace', { read: ElementRef }) navSpaceRef!: ElementRef;
  @ViewChild('mainSpace', { read: ElementRef }) mainSpaceRef!: ElementRef;

  private onPointerMoveEvent: Function = this.onPointerMove.bind(this);
  private onPointerUpEvent: Function = this.onPointerUp.bind(this);

  constructor() {
    super();
  }

  ngOnDestroy() {
    const splitter = this.splitterRef.nativeElement;
    splitter.removeEventListener('pointermove', this.onPointerMoveEvent);
    splitter.removeEventListener('pointerup', this.onPointerUpEvent, { once: true });
  }
  onEnoughSpaceChange(enoughSpace: boolean) {
    if (enoughSpace) {
      this.layoutService.setLayoutNavigation();
    } else {
      this.layoutService.setPopupNavigation();
    }
  }

  onPointerDown(event: PointerEvent) {
    event.preventDefault();
    const splitter = this.splitterRef.nativeElement;
    splitter.setPointerCapture(event.pointerId);
    splitter.addEventListener('pointermove', this.onPointerMoveEvent);
    splitter.addEventListener('pointerup', this.onPointerUpEvent, { once: true });
  }
  onPointerMove(event: PointerEvent) {
    const workingSpace = this.getElement();
    const navSpace = this.navSpaceRef.nativeElement;
    const layout = this.layoutService.getLayout();
    // Nav est à droite : largeur nav = largeur totale - position souris
    // Nav est à gauche : largeur nav = position souris
    this.navWidth = ['2', '6'].includes(layout)
      ? workingSpace.getBoundingClientRect().width - event.clientX
      : event.clientX - workingSpace.getBoundingClientRect().left;
    navSpace.style.width = `${this.navWidth}px`;
  }
  onPointerUp() {
    const splitter = this.splitterRef.nativeElement;
    splitter.removeEventListener('pointermove', this.onPointerMoveEvent);
  }
}
