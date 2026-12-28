import {
  ApplicationRef,
  ComponentRef,
  createComponent,
  Directive,
  effect,
  ElementRef,
  EnvironmentInjector,
  inject,
  OnDestroy,
} from '@angular/core';
import { Tooltip } from '../components/tooltip/tooltip.js';
import { TooltipRef, TooltipService } from '../services/tooltip-service.js';
import {
  TooltipPosition,
  WithPositionedTooltip,
} from '../components/common/WithPositionedTooltip.js';

@Directive({
  selector: '[help-tooltip]',
})
export class HelpTooltip implements OnDestroy {
  private element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private tooltipProperties = inject(WithPositionedTooltip, { self: true, optional: true });
  private tooltipService = inject(TooltipService);

  private appRef = inject(ApplicationRef);
  private envInjector = inject(EnvironmentInjector);
  private ref: ComponentRef<Tooltip> | null = null;
  private tooltipRef: TooltipRef | undefined;

  constructor() {
    effect(() => {
      this.hideTooltip();
      if (this.tooltipProperties?.showTooltip() && this.tooltipProperties.tooltip) {
        this.showTooltip(this.tooltipProperties.tooltipPosition, this.tooltipProperties.tooltip);
      }
    });
  }
  ngOnDestroy(): void {
    this.hideTooltip();
  }

  private onViewportChange = () => {
    if (this.tooltipRef) {
      this.tooltipService.place(this.tooltipRef);
    }
  };

  private showTooltip(tooltipPosition: TooltipPosition, tooltip: string) {
    window.addEventListener('resize', this.onViewportChange);
    window.addEventListener('scroll', this.onViewportChange, true);

    this.ref = createComponent(Tooltip, { environmentInjector: this.envInjector });
    this.ref.setInput('text', tooltip);
    this.ref.setInput('position', tooltipPosition);
    this.tooltipRef = {
      parent: this.element,
      element: this.ref.location.nativeElement,
      position: tooltipPosition,
    };

    this.appRef.attachView(this.ref.hostView);
    document.body.appendChild(this.ref.location.nativeElement);
    this.ref.changeDetectorRef.detectChanges();

    this.tooltipService.add(this.tooltipRef);
    this.element.setAttribute('has-help-tip', '');
  }

  private hideTooltip() {
    if (!this.ref) return;

    if (this.tooltipRef) {
      this.tooltipService.remove(this.tooltipRef);
      this.tooltipRef = undefined;
    }

    window.removeEventListener('resize', this.onViewportChange);
    window.removeEventListener('scroll', this.onViewportChange, true);

    this.appRef.detachView(this.ref.hostView);
    this.ref.destroy();
    this.ref = null;
    this.element.removeAttribute('has-help-tip');
  }
}
