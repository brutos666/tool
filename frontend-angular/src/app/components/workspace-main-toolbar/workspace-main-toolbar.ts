import { AfterViewInit, Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { Toolbar } from '../toolbar/toolbar';
import { Button } from '../action-button/button.js';
import { ItemService } from '../../services/item-service.js';
import { FILE_SERVICE } from '../../services/file-service.js';
import { InfosService } from '../../services/infos-service.js';
import { environment } from '../../config/environment.js';
import { SelectOption } from '../select-option/select-option';
import { ViewService } from '../../services/view-service.js';
import { ActionDialog } from '../action-dialog/action-dialog';
import { Field } from '../field/field';
import { NodeElement } from '../common/NodeElement.js';
import { PopOverContainer } from '../../directives/popover-container';
import { TreeData } from '../../data/tree-data.js';
import { ItemData } from '../../data/item-data.js';
import { LayoutService } from '../../services/layout-service.js';

@Component({
  imports: [Toolbar, SelectOption, ActionDialog, Field, PopOverContainer],
  selector: 'workspace-main-toolbar',
  styleUrl: './workspace-main-toolbar.scss',
  templateUrl: './workspace-main-toolbar.html',
})
export class WorkspaceMainToolbar extends NodeElement implements OnInit, AfterViewInit {
  private infosService = inject(InfosService);
  private itemService = inject(ItemService);
  private layoutService = inject(LayoutService);
  private fileService = inject(FILE_SERVICE);
  viewService = inject(ViewService);

  treeData = input.required<TreeData<ItemData>>();
  itemForm = computed(() => this.treeData().getContent().getItemForm());

  anchor = signal<HTMLElement | undefined>(undefined);
  show = signal<boolean>(false);
  fileName = signal<string>('');
  // confirmation action (confirm) / saisie de valeur avant action (form)
  actionType: 'confirm' | 'form' = 'form';
  showFileName: boolean = true;
  action: Function = () => {};
  title: string = "Options pour l'export";
  message: string = 'Veuillez renseigner le nom du fichier si celui proposé ne convient pas';
  focusIndex = 3;

  // NOTE : je ne sais pas encore quel terme utilisé pour définir les tâches qui s'affichent à droite
  private mainView = 'la vue courante';

  mainButtons: Array<Button> = [];
  mainLabel: string = 'Menu des commandes de la vue';
  layoutButtons: Array<Button> = [
    new Button(
      'layout1',
      'Menu en haut - Panneau latéral à gauche',
      'Affiche le menu en haut et le panneau latéral à gauche',
      'layout1',
      this.displayLayout.bind(this, '1'),
    ),
    new Button(
      'layout2',
      'Menu en haut - Panneau latéral à droite',
      'Affiche le menu en haut et le panneau latéral à droite',
      'layout2',
      this.displayLayout.bind(this, '2'),
    ),
    new Button(
      'layout3',
      'Menu en haut',
      'Affiche le menu en haut et cache le panneau latéral',
      'layout3',
      this.displayLayout.bind(this, '3'),
    ),
    new Button(
      'layout4',
      'Menu en bas',
      'Affiche le menu en bas et cache le panneau latéral',
      'layout4',
      this.displayLayout.bind(this, '4'),
    ),
    new Button(
      'layout5',
      'Panneau latéral à gauche',
      'Cache le menu et affiche le panneau latéral à gauche',
      'layout5',
      this.displayLayout.bind(this, '5'),
    ),
    new Button(
      'layout6',
      'Panneau latéral à droite',
      'Cache le menu et affiche le panneau latéral à droite',
      'layout6',
      this.displayLayout.bind(this, '6'),
    ),
    new Button(
      'layout7',
      'Plein écran',
      'Cache le menu et le panneau latéral',
      'layout7',
      this.displayLayout.bind(this, '7'),
    ),
  ];

  ngOnInit(): void {
    this.mainButtons.push(
      new Button(
        'saveCurrent',
        `Sauvegarder ${this.mainView}`,
        `Sauvegarde ${this.mainView}`,
        'save',
        this.saveCurrent.bind(this),
      ),
    );
    this.mainButtons.push(
      new Button(
        'uploadCurrent',
        `Exporter ${this.mainView}`,
        `Sauvegarde ${this.mainView} dans un fichier`,
        'upload',
        this.askBeforeExport.bind(this),
      ),
    );
    this.mainButtons.push(
      new Button(
        'importCurrent',
        `Importer dans ${this.mainView}`,
        `Charge ${this.mainView} à partir d'un fichier`,
        'download',
        this.importCurrent.bind(this),
      ),
    );
    this.mainButtons.push(
      new Button(
        'reloadCurrent',
        `Actualiser ${this.mainView}`,
        `Recharge ${this.mainView}`,
        'refresh',
        this.loadCurrent.bind(this),
      ),
    );
  }
  ngAfterViewInit(): void {
    const currentLayout = this.layoutService.getLayout();
    this.getElement()
      .querySelector(`#layout${currentLayout}`)
      ?.setAttribute('aria-pressed', 'true');
  }

  loadCurrent() {
    this.itemService.loadCurrentItem();
  }
  saveCurrent() {
    const currentFileName = this.infosService.currentFileName();
    if (environment.desktop && currentFileName.length) {
      this.itemService
        .saveCurrentItem()
        .then(() => this.itemService.exportItem(this.itemService.rootItem(), currentFileName))
        .then((blob) => this.fileService.save(currentFileName, blob))
        .catch(() => {
          /* Les erreurs doivent toutes avoir été interceptées et affichées */
        });
    } else {
      this.itemService
        .saveCurrentItem()
        .then(() => this.infosService.registerLastSave())
        .catch(() => {
          /* Les erreurs doivent toutes avoir été interceptées et affichées */
        });
    }
  }
  askBeforeExport() {
    const currentItem = this.treeData();
    if (!currentItem) {
      return;
    }
    const exportButton = this.getElement().querySelector<HTMLElement>('#uploadCurrent');
    if (exportButton) {
      this.anchor.set(exportButton);
    }
    this.fileName.set(this.itemService.proposeFileName(currentItem));
    this.action = this.exportCurrent.bind(this);
    this.show.set(true);
  }
  async exportCurrent() {
    const currentItem = this.treeData();
    if (!currentItem) {
      return;
    }
    const blob = await this.itemService.exportItem(currentItem, this.fileName());
    return this.fileService.saveAs(this.fileName(), blob);
  }
  async importCurrent() {
    const file = await this.fileService.pick('*.txt;*.csv');
    if (!file) return;

    this.itemService.importCurrentItem(file);
  }

  displayLayout(layout: string) {
    const workingSpace = this.getElement().closest('.working-space');
    if (!workingSpace) {
      return;
    }
    const oldLayout = workingSpace.getAttribute('layout');
    if (oldLayout) {
      this.getElement().querySelector(`#layout${oldLayout}`)?.setAttribute('aria-pressed', 'false');
    }
    this.getElement().querySelector(`#layout${layout}`)?.setAttribute('aria-pressed', 'true');
    this.layoutService.setLayout(layout);
  }
}
