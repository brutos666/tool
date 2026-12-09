import {
  AfterViewInit,
  Directive,
  ElementRef,
  inject,
  input,
  OnDestroy,
  output,
} from '@angular/core';

@Directive({
  selector: '[enough-space]',
})
export class EnoughSpace implements AfterViewInit, OnDestroy {
  name = 'EnoughSpace';

  elementRef = inject(ElementRef);
  enoughSpace = output<boolean>();
  minSpaceWidth = input<number>(800);

  private resizeObserver!: ResizeObserver;

  ngAfterViewInit() {
    this.resizeObserver = new ResizeObserver(this.sizeHasChanged.bind(this));
    this.resizeObserver.observe(this.elementRef.nativeElement, { box: 'content-box' });
  }

  ngOnDestroy() {
    this.resizeObserver?.disconnect();
  }

  sizeHasChanged(entries: Array<ResizeObserverEntry>) {
    for (const entry of entries) {
      if (!entry.contentBoxSize) {
        continue;
      }
      const boxSize = entry.contentBoxSize[0];
      if (boxSize.inlineSize > this.minSpaceWidth()) {
        this.enoughSpace.emit(true);
      } else {
        this.enoughSpace.emit(false);
      }
    }
  }
}
