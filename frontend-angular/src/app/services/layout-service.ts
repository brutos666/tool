import { Service, signal } from '@angular/core';

@Service()
export class LayoutService {
  panelOpened = signal<boolean>(true);
  popupNavigation = signal<boolean>(false);
  layout = signal<string>('1');

  isPopupNavigation() {
    return this.popupNavigation();
  }
  setPopupNavigation() {
    this.popupNavigation.set(true);
  }
  setLayoutNavigation() {
    this.popupNavigation.set(false);
  }
  setLayout(layout: string) {
    this.layout.set(layout);
  }
  getLayout() {
    return this.layout();
  }
  isPanelNavigationOpen() {
    return this.panelOpened();
  }
  toggleNavigation() {
    this.panelOpened.set(!this.panelOpened());
  }
  showNavigation() {
    this.panelOpened.set(true);
  }
  hideNavigation() {
    this.panelOpened.set(false);
  }
}
