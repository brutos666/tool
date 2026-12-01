import { Component, inject, OnInit } from '@angular/core';
import { Button } from '../action-button/button.js';
import { MenuBar } from '../menu-bar/menu-bar.js';
import { environment } from '../../config/environment.js';
import { ItemService } from '../../services/item-service.js';
import { InfosService } from '../../services/infos-service.js';
import { FILE_SERVICE } from '../../services/file-service.js';
import { PopupService } from '../../services/popup-service.js';

@Component({
  imports: [MenuBar],
  selector: 'workspace-menu-bar',
  templateUrl: './workspace-menu-bar.html',
})
export class WorkspaceMenuBar implements OnInit {
  private itemService = inject(ItemService);
  private infosService = inject(InfosService);
  private popupService = inject(PopupService);
  private fileService = inject(FILE_SERVICE);

  rootItem = this.itemService.rootItem;

  label: string = 'Menu des commandes';
  menuItems: Array<Button> = [];
  ngOnInit(): void {
    this.menuItems.push(
      new Button(
        'open',
        'Ouvrir',
        "Charge les tâches à partir d'un fichier",
        'folder',
        this.askBeforeOpen.bind(this),
      ),
    );
    this.menuItems.push(
      new Button(
        'saveAll',
        'Sauvegarder',
        environment.desktop
          ? 'Sauvegarde les tâches'
          : 'Sauvegarde les tâches dans la base de données',
        'save',
        this.saveAll.bind(this),
      ),
    );
    if (environment.desktop) {
      this.menuItems.push(
        new Button(
          'saveAllAs',
          'Enregistrer sous',
          'Sauvegarde les tâches dans un nouveau fichier',
          'saveAs',
          this.saveAs.bind(this),
        ),
      );
    } else {
      this.menuItems.push(
        new Button(
          'exportAll',
          'Télécharger',
          'Télécharge les tâches',
          'upload',
          this.askBeforeExport.bind(this),
        ),
      );
    }
    this.menuItems.push(
      new Button(
        'importAll',
        'Importer',
        'Ajoute les tâches depuis un fichier',
        'download',
        this.importAll.bind(this),
      ),
    );
    this.menuItems.push(
      new Button(
        'reload',
        'Actualiser',
        'Recharger les tâches',
        'refresh',
        this.loadAll.bind(this),
      ),
    );
  }

  loadAll() {
    this.itemService.loadItems();
  }

  async askBeforeOpen() {
    const file = await this.fileService.pick('*.txt;*.csv');
    if (!file) return;

    if (!this.infosService.currentFile().mustBeExport()) {
      this.open(file);
      return;
    }

    this.popupService.title = 'Confirmation ouverture';
    this.popupService.message = `<p>Les tâches ci-dessous seront perdues.</p><p>Êtes-vous sûr de vouloir ouvrir le fichier "${file.name}"?</p>`;
    this.popupService.action = this.open.bind(this, file);
    this.popupService.actionType = 'confirm';
    this.popupService.showFileName = false;
    this.popupService.focusIndex = 1;
    this.popupService.show.set(true);
  }
  open(file: File) {
    this.itemService
      .openFile(file)
      .then(() => this.infosService.registerFile(file.name))
      .catch(() => {
        /* Les erreurs doivent toutes avoir été interceptées et affichées */
      });
  }

  saveAll() {
    const currentFileName = this.infosService.currentFileName();
    if (environment.desktop && currentFileName.length) {
      // Sauvegarde de la base de données, puis sauvegarde dans le dernier fichier ouvert
      this.itemService
        .saveAllItems()
        .then(() => this.itemService.exportItem(this.rootItem(), currentFileName))
        .then((blob) => this.fileService.save(currentFileName, blob))
        .catch(() => {
          /* Les erreurs doivent toutes avoir été interceptées et affichées */
        });
    } else {
      this.itemService
        .saveAllItems()
        .then(() => this.infosService.registerLastSave())
        .catch(() => {
          /* Les erreurs doivent toutes avoir été interceptées et affichées */
        });
    }
  }

  askBeforeExport() {
    this.proposeFileName();
    this.popupService.showFileName = true;
    this.popupService.title = "Options pour l'export";
    this.popupService.message =
      'Veuillez renseigner le nom du fichier si celui proposé ne convient pas';
    this.popupService.actionType = 'form';
    this.popupService.action = this.exportAll.bind(this);
    this.popupService.focusIndex = 3;
    this.popupService.show.set(true);
  }
  // Version desktop uniquement
  saveAs() {
    this.proposeFileName();
    this.exportAll();
  }

  async exportAll() {
    this.itemService
      .exportItem(this.rootItem(), this.popupService.fileName())
      .then((blob) => this.fileService.saveAs(this.popupService.fileName(), blob))
      .then((fileName) => this.infosService.registerFile(fileName))
      .catch(() => {
        /* Les erreurs doivent toutes avoir été interceptées et affichées */
      });
  }

  async importAll() {
    const file = await this.fileService.pick('*.txt;*.csv');
    if (!file) return;

    this.itemService.importAllItems(file);
  }

  private proposeFileName() {
    this.popupService.fileName.set(
      this.infosService.currentFileName() || this.itemService.proposeFileName(this.rootItem()),
    );
  }
}
