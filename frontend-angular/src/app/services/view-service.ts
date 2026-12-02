import { Service, signal } from '@angular/core';
import { getViews, View } from '../components/common/Types.js';

@Service()
export class ViewService {
  options = getViews();
  default = signal<View>(View.CheckList);
  selected = signal<View>(View.CheckList);
}
