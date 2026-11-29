import { convertToDelayDate, parseDate } from '../components/common/DateUtilities.js';

export class FileData {
  constructor(
    private name: string,
    private platform: string,
    // Format DD/MM/YYYY HH:MM
    private openedAt: string,
    private savedAt: string = '',
  ) {}

  getName(): string {
    return this.name;
  }

  getLastUpdate(): string {
    return convertToDelayDate(this.savedAt);
  }

  /** Indique si le fichier doit être exporté pour garder une sauvegarde des modifications sur disque
   * En mode desktop, comme le fichier est sauvegardé en même temps que la base, on ne renseigne jamais savedAt.
   */
  mustBeExport() {
    if (this.savedAt.length === 0) {
      return false;
    }
    return parseDate(this.savedAt) > parseDate(this.openedAt);
  }
}
