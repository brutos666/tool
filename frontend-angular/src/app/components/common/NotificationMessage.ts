export class Notification {
  static WRITE_TITLE = 'Écriture';
  static WORK_TITLE = 'Réaliser';
  static REORDER_TITLE = 'Réorganiser';

  static WRITE_MODE = 'Décrire le travail à faire ou les points à vérifier';
  static WORK_MODE = `Cocher les cases au fur et à mesure de l'avancée`;
  static REORDER_MODE = String.raw`<ul>
    <li><strong>Avec la souris :</strong>Attraper l'élément et relâcher-le à la position indiquée lors du survol</li>
    <li><strong>Au clavier :</strong>Entrée pour attraper. Tab/Flèches pour situer. Entrée pour relâcher. Échap pour annuler. </li>
  </ul>`;
  static TODO = 'Fonctionnalité à venir';
}
