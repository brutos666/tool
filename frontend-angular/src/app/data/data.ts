import { Signal, signal } from '@angular/core';

export class Data {
  constructor(public id: string) {}

  modified: Signal<boolean> = signal(false);

  getData(): Object {
    return { id: this.id };
  }

  getId(): string {
    return this.id;
  }

  clone(): Data {
    return new Data(this.id);
  }
}
