import { Component, inject, OnInit } from '@angular/core';
import { Toolbar } from '../toolbar/toolbar';
import { Button } from '../action-button/button.js';
import { ItemService } from '../../services/item-service.js';
import { FILE_SERVICE } from '../../services/file-service.js';
import { PopupService } from '../../services/popup-service.js';
import { InfosService } from '../../services/infos-service.js';
import { environment } from '../../config/environment.js';

@Component({
  imports: [Toolbar],
  selector: 'workspace-main-toolbar',
  styleUrl: './workspace-main-toolbar.scss',
  templateUrl: './workspace-main-toolbar.html',
})
export class WorkspaceMainToolbar implements OnInit {
  private infosService = inject(InfosService);
  private itemService = inject(ItemService);
  private fileService = inject(FILE_SERVICE);
  private popupService = inject(PopupService);

  currentItem = this.itemService.currentItemSignal;

  // NOTE : je ne sais pas encore quel terme utilisé pour définir les tâches qui s'affichent à droite
  private mainView = 'la vue courante';

  mainButtons: Array<Button> = [];
  mainLabel: string = 'Menu des commandes de la vue';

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
    const currentItem = this.currentItem();
    if (!currentItem) {
      return;
    }
    this.popupService.fileName.set(this.itemService.proposeFileName(currentItem));

    this.popupService.showFileName = true;
    this.popupService.title = "Options pour l'export";
    this.popupService.message =
      'Veuillez renseigner le nom du fichier si celui proposé ne convient pas';
    this.popupService.actionType = 'form';
    this.popupService.action = this.exportCurrent.bind(this);
    this.popupService.focusIndex = 3;
    this.popupService.show.set(true);
  }
  async exportCurrent() {
    const currentItem = this.currentItem();
    if (!currentItem) {
      return;
    }
    const blob = await this.itemService.exportItem(currentItem, this.popupService.fileName());
    return this.fileService.saveAs(this.popupService.fileName(), blob);
  }
  async importCurrent() {
    const file = await this.fileService.pick('*.txt;*.csv');
    if (!file) return;

    this.itemService.importCurrentItem(file);
  }
}
