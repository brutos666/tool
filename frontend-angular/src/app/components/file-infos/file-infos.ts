import { Component, inject } from '@angular/core';
import { InfosService } from '../../services/infos-service.js';
import { ItemService } from '../../services/item-service.js';

@Component({
  imports: [],
  selector: 'file-infos',
  styleUrl: './file-infos.scss',
  templateUrl: './file-infos.html',
})
export class FileInfos {
  infosService = inject(InfosService);
  itemService = inject(ItemService);
}
