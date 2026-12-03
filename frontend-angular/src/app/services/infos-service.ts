import { HttpClient } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { NotificationMessage } from '../errors/notification-messages.js';
import { FileInfoData } from '../data/file-info-data.js';
import { RequestService } from './request-service.js';
import { FileData } from '../data/file-data.js';
import { AppInfoData } from '../data/app-info-data.js';

@Service()
export class InfosService {
  private requestService = inject(RequestService);

  files = signal<FileData[]>([]);
  currentFile = computed(() => this.files()[0]);
  currentFileName = computed(() => this.currentFile()?.getName());
  version = signal<string>('');

  private http = inject(HttpClient);
  private infosNotificationMessage = new NotificationMessage(
    '',
    'Une erreur est survenue lors de la récupération des informations sur les fichiers ouverts',
  );
  private registerNotificationMessage = new NotificationMessage(
    '',
    'Une erreur est survenue lors du stockage du fichier ouvert',
  );
  private appInfosNotificationMessage = new NotificationMessage(
    '',
    "Une erreur est survenue lors de la récupération des informations sur l'application",
  );

  constructor() {
    this.loadFileInfos();
  }

  public loadFileInfos() {
    const request = this.http.get<FileInfoData[]>(
      '/api/file/infos',
      this.requestService.getJsonOptions(this.infosNotificationMessage),
    );
    this.requestService
      .convertToFilesData(request)
      .then((files) => this.files.set(files))
      .catch(() => {
        /* Les erreurs doivent toutes avoir été interceptées et affichées */
      });
  }

  public registerFile(fileName: string) {
    const fileInfosData = new FileInfoData();
    fileInfosData.name = fileName;
    const request = this.http.post<FileInfoData>(
      '/api/file/register',
      fileInfosData,
      this.requestService.getJsonOptions(this.registerNotificationMessage),
    );
    this.requestService
      .convertToFileData(request)
      .then((file) => this.files.set([file, ...this.files()]))
      .catch(() => {
        /* Les erreurs doivent toutes avoir été interceptées et affichées */
      });
  }

  public registerLastSave() {
    const request = this.http.post<FileInfoData>(
      '/api/file/registerLastSaved',
      {},
      this.requestService.getJsonOptions(this.registerNotificationMessage),
    );
    this.requestService
      .convertToFileData(request)
      .then((file) => {
        this.files()[0] = file;
        this.files.set([...this.files()]);
      })
      .catch(() => {
        /* Les erreurs doivent toutes avoir été interceptées et affichées */
      });
  }

  public readVersion(): Promise<void> {
    const request = this.http.get<AppInfoData>(
      '/api/version',
      this.requestService.getJsonOptions(this.appInfosNotificationMessage),
    );
    return this.requestService.get(request).then((appInfos) => this.version.set(appInfos.version));
  }
}
