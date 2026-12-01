// Adapte le chemin à ce que wails3 génère réellement dans bindings/
import { inject } from '@angular/core';
import * as FS from '../../../bindings/goTool/cmd/desktop/services/fileservice';
import { FileService } from './file-service.js';
import { NotificationService } from './notification-service.js';

export class DesktopFileService implements FileService {
  private notificationService = inject(NotificationService);

  async pick(accept = '*'): Promise<File | null> {
    const r = await FS.Pick(accept);
    if (!r) return null;
    const bytes = Uint8Array.from(atob(r.content as unknown as string), (c) => c.charCodeAt(0));
    return new File([bytes], r.name);
  }

  async saveAs(name: string, blob: Blob) {
    return FS.SaveAs(name, await blob.text()).catch((errorMessage) => {
      this.notificationService.addNotification(
        `La sauvegarde sous un fichier a échoué. <p>${errorMessage}</p>`,
        'error',
      );
      return Promise.reject(errorMessage);
    });
  }

  async save(name: string, blob: Blob) {
    return FS.Save(name, await blob.text()).catch(() => {
      this.notificationService.addNotification(
        `La sauvegarde du fichier ${name} a échoué`,
        'error',
      );
      return Promise.reject();
    });
  }
}
