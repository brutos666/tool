import { Directive, signal } from '@angular/core';
import { Navigable } from '../components/common/Navigable.js';
import { Navigate } from '../components/common/Navigate.js';
import { MoveNavigation } from './move-navigation.js';
import { Help } from '../components/common/HelpMessage.js';
import { WithPositionedTooltip } from '../components/common/WithPositionedTooltip.js';

@Directive({
  selector: '[table-navigation-directive]',
  providers: [
    { provide: Navigable, useExisting: TableNavigation },
    { provide: Navigate, useExisting: TableNavigation },
    { provide: WithPositionedTooltip, useExisting: TableNavigation },
  ],
})
export class TableNavigation extends MoveNavigation {
  override helpMessage = signal<string>(Help.TABLE_NAVIGATION);

  override interceptKeys() {
    return [...super.interceptKeys(), 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'];
  }

  override giveNext(index: number, direction: string, nbItems: number): number {
    const navigableTable = this.getNavigableTable();
    const navigable = this.navigables[index];
    let rowIndex = navigableTable.findIndex((row) => row.some((column) => column === navigable));
    let columnIndex = navigableTable[rowIndex].findIndex((column) => column === navigable);
    switch (direction) {
      case 'ArrowUp':
        rowIndex--;
        break;
      case 'ArrowDown':
        rowIndex++;
        break;
      case 'ArrowLeft':
        columnIndex--;
        break;
      case 'ArrowRight':
        columnIndex++;
        break;
    }
    const nextRow = navigableTable[rowIndex];
    if (!nextRow) {
      return -1;
    }
    const nextNavigable = nextRow[columnIndex];
    if (nextNavigable) {
      return this.getIndexNavigable(nextNavigable);
    }
    if (['ArrowUp', 'ArrowDown'].includes(direction)) {
      const lastNavigable = nextRow[nextRow.length - 1];
      return this.getIndexNavigable(lastNavigable);
    }

    // Remonter les lignes jusqu'à trouver un élément à la colonne demandé
    for (let row = rowIndex - 1; row >= 0; row--) {
      const nextNavigable = navigableTable[row][columnIndex];
      if (nextNavigable) {
        return this.getIndexNavigable(nextNavigable);
      }
    }
    return -1;
  }

  private getNavigableTable() {
    const table = this.getElement() as HTMLTableElement;
    const tableCells: Array<Navigable>[] = [];
    // Parcours de la table pour trouver la vrai position en dépit des colSpan et rowSpan
    const tableElement = table as HTMLTableElement;
    let rowIndex = 0;
    for (const row of tableElement.rows) {
      let colIndex = 0;
      for (const cell of row.cells) {
        const navigable = this.getNavigableInCell(cell);
        if (!navigable) {
          continue;
        }
        // L'élément peut occuper plusieurs cellules
        for (let row = 0; row < cell.rowSpan; row++) {
          tableCells[rowIndex + row] = tableCells[rowIndex + row] || [];
          for (let col = 0; col < cell.colSpan; col++) {
            tableCells[rowIndex + row][colIndex + col] = navigable;
          }
        }
        colIndex += cell.colSpan;
      }
      rowIndex++;
    }
    return tableCells;
  }

  private getNavigableInCell(cell: HTMLTableCellElement) {
    return this.navigables.find((navigable) => cell.contains(navigable.getElement()));
  }

  private getIndexNavigable(searchNavigable: Navigable) {
    return this.navigables.findIndex((navigable) => navigable === searchNavigable);
  }
}
