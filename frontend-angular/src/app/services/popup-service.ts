import { Service, signal } from '@angular/core';

@Service()
export class PopupService {
  show = signal<boolean>(false);
  fileName = signal<string>('');
  // confirmation action (confirm) / saisie de valeur avant action (form)
  actionType: 'confirm' | 'form' = 'confirm';
  showFileName: boolean = false;
  action: Function = () => {};
  title: string = 'Confirmation';
  message: string = 'Vous êtes vraiment sûr de vouloir faire ce truc insensé ?';
  focusIndex = 0;
}
