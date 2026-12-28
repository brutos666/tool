import { Service, signal } from '@angular/core';

export type PlaceHolderPosition = 'before' | 'after' | 'into';

@Service()
export class PlaceHolderService {
  overId = signal<string>('');
  position = signal<PlaceHolderPosition>('after');
  targetId = signal<string>('');
  beforeId = signal<string>('');
  afterId = signal<string>('');

  setPlaceHolder(overId: string, position: PlaceHolderPosition, targetId: string) {
    this.overId.set(overId);
    this.position.set(position);
    this.targetId.set(targetId);
  }
  setPlaceHolderBefore(overId: string, targetId: string, beforeId: string = '') {
    this.overId.set(overId);
    this.position.set('before');
    this.targetId.set(targetId);
    this.beforeId.set(beforeId);
  }
  setPlaceHolderAfter(overId: string, targetId: string, afterId: string = '') {
    this.overId.set(overId);
    this.position.set('after');
    this.targetId.set(targetId);
    this.afterId.set(afterId);
  }
  removePlaceHolder() {
    this.overId.set('');
    this.targetId.set('');
    this.beforeId.set('');
    this.afterId.set('');
  }
}
