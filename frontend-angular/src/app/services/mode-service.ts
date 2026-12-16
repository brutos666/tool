import { Service, signal } from '@angular/core';
import { Mode } from '../components/common/Types.js';

@Service()
export class ModeService {
  private mode = signal<Mode>(Mode.write);

  getCurrentMode(): string {
    return this.getModeString(this.mode());
  }
  getModeString(mode: Mode) {
    switch (mode) {
      case Mode.write:
        return 'writeMode';
      case Mode.reorder:
        return 'reorderMode';
      case Mode.work:
        return 'workMode';
      default:
        break;
    }
    return '';
  }
  isWriteMode() {
    return this.mode() === Mode.write;
  }
  isReorderMode() {
    return this.mode() === Mode.reorder;
  }
  isWorkMode() {
    return this.mode() === Mode.work;
  }

  changeMode(mode: Mode) {
    this.mode.set(mode);
  }
}
