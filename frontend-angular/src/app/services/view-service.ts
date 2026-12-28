import { Service, signal } from '@angular/core';
import { getViews, View } from '../components/common/Types.js';

@Service()
export class ViewService {
  options = getViews();
  selected = signal<View>(View.CheckList);

  setSelected(display: string) {
    this.selected.set(display as View);
  }
  isSpecification() {
    return this.selected() === View.Specification;
  }
}
