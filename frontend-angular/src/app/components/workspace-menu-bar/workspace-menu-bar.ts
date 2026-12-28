import { ChangeDetectorRef, Component, inject, OnInit, signal } from '@angular/core';
import { Button } from '../action-button/button.js';
import { MenuBar } from '../menu-bar/menu-bar.js';
import { environment } from '../../config/environment.js';
import { ItemService } from '../../services/item-service.js';
import { InfosService } from '../../services/infos-service.js';
import { FILE_SERVICE } from '../../services/file-service.js';
import { ActionDialog } from '../action-dialog/action-dialog';
import { PopOverContainer } from '../../directives/popover-container';
import { Field } from '../field/field';
import { NodeElement } from '../common/NodeElement.js';
import { Focusable } from '../../directives/focusable';
import { FileInfos } from '../file-infos/file-infos';
import { SelectButton } from '../select-button/select-button';
import { ModeService } from '../../services/mode-service.js';
import { Mode } from '../common/Types.js';
import { NotificationService } from '../../services/notification-service.js';
import { Notification } from '../common/NotificationMessage.js';

@Component({
  imports: [MenuBar, ActionDialog, PopOverContainer, Field, Focusable, FileInfos, SelectButton],
  selector: 'workspace-menu-bar',
  styleUrl: './workspace-menu-bar.scss',
  templateUrl: './workspace-menu-bar.html',
})
export class WorkspaceMenuBar extends NodeElement implements OnInit {
  private itemService = inject(ItemService);
  private infosService = inject(InfosService);
  private fileService = inject(FILE_SERVICE);
  private notificationService = inject(NotificationService);
  private changeDetectorRef = inject(ChangeDetectorRef);

  rootItem = this.itemService.rootItem;
  anchor = signal<HTMLElement>(this.getElement());
  show = signal<boolean>(false);
  fileName = signal<string>('');
  // confirmation action (confirm) / saisie de valeur avant action (form)
  actionType: 'confirm' | 'form' = 'confirm';
  showFileName: boolean = false;
  action: Function = () => {};
  title: string = 'Confirmation';
  message: string = 'Vous êtes vraiment sûr de vouloir faire ce truc insensé ?';
  focusIndex = 0;

  label: string = 'Menu des commandes';
  menuItems: Array<Button> = [];

  infoService = inject(InfosService);
  infosOpened = signal<boolean>(false);
  openVersionAnchor = signal<HTMLElement | undefined>(undefined);

  modeService = inject(ModeService);
  modeButtons: Array<Button> = [
    new Button(
      'workMode',
      'Réaliser/visualiser',
      "Mode permettant la saisie de l'avancement",
      'checkSquare',
    ),
    new Button(
      this.modeService.getModeString(Mode.write),
      'Écrire/Étude',
      'Mode permettant la saisie du travail à faire',
      'pencil',
    ),
    new Button('reorderMode', 'Réorganiser', 'Mode permettant de déplacer les éléments', 'move'),
  ];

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
    this.menuItems.push(
      new Button(
        'infosButton',
        'Informations',
        "Affiche la version de l'application",
        'info',
        this.searchAppInfos.bind(this),
      ),
    );
  }

  loadAll() {
    this.itemService.loadItems();
  }

  async askBeforeOpen() {
    if (!this.infosService.currentFile()?.mustBeExport()) {
      this.open();
      return;
    }
    const openButton = this.getElement().querySelector<HTMLElement>('#open');
    if (openButton) {
      this.anchor.set(openButton);
    }
    this.title = 'Confirmation ouverture';
    this.message = `<p>Les tâches ci-dessous seront perdues.</p><p>Êtes-vous sûr de vouloir ouvrir un nouveau fichier ?</p>`;
    this.action = this.open.bind(this);
    this.actionType = 'confirm';
    this.showFileName = false;
    this.focusIndex = 1;
    this.show.set(true);
  }
  async open() {
    const file = await this.fileService.pick('*.txt;*.csv');
    if (!file) return;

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
    const exportButton = this.getElement().querySelector<HTMLElement>('#exportAll');
    if (exportButton) {
      this.anchor.set(exportButton);
    }
    this.proposeFileName();
    this.showFileName = true;
    // Le fait d'afficher ou non le champ fichier impacte le nombre d'éléments focusables et provoque des erreurs.
    // Il faut donc que les éléments soient rendu visible avant le positionnement du focus
    this.changeDetectorRef.detectChanges();
    this.title = "Options pour l'export";
    this.message = 'Veuillez renseigner le nom du fichier si celui proposé ne convient pas';
    this.actionType = 'form';
    this.action = this.exportAll.bind(this);
    this.focusIndex = 3;
    this.show.set(true);
  }
  // Version desktop uniquement
  saveAs() {
    this.proposeFileName();
    this.exportAll();
  }

  async exportAll() {
    this.itemService
      .exportItem(this.rootItem(), this.fileName())
      .then((blob) => this.fileService.saveAs(this.fileName(), blob))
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

  searchAppInfos() {
    const openVersionButton = this.getElement().querySelector<HTMLElement>('#infosButton');
    if (openVersionButton) {
      this.openVersionAnchor.set(openVersionButton);
    }
    this.infoService.readVersion().then(() => this.infosOpened.set(true));
  }

  onModeChange(modeId: string) {
    this.notificationService.removeHelp('modeHelp');
    if (modeId === 'workMode') {
      this.modeService.changeMode(Mode.work);
    } else if (modeId === 'reorderMode') {
      this.modeService.changeMode(Mode.reorder);
      this.modeService.changeMode(Mode.reorder);
      this.notificationService.setHelp('modeHelp', Notification.REORDER_TITLE, Notification.TODO);
    } else if (modeId === 'writeMode') {
      this.modeService.changeMode(Mode.write);
    }
  }

  private proposeFileName() {
    this.fileName.set(
      this.infosService.currentFileName() || this.itemService.proposeFileName(this.rootItem()),
    );
  }
}
