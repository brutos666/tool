# BrutosTaskTool : Outil de gestion de tâches à faire

# TODO : capture d'écrans, idées évolutions

L'outil doit permettre de saisir le travail à faire sous différentes formes :

- todo liste : s'affiche sous forme d'arbre
- sample mapping : story/rules/samples (table)
- futur : epic, feature, item...

## Affichage

L'interface comprend :

- une page de travail avec :
  - une barre de commande en haut
  - un espace de navigation à gauche qui affiche des arbres de tâches
  - un espace de visualisation à droite qui affiche ce qui est sélectionner à gauche, sous la forme choisie
    - Check-list
    - Example mapping

## Navigation

La navigation au clavier permet de naviguer dans le menu, dans les arbres et dans l'example'mapping. On peut rentrer dans un item avec la touche Enter et en sortir avec la touche Echap.

## Drag&Drop

Il est possible de déplacer des arbres à la souris ou au clavier.

## Commandes

Création, modification, suppression et déplacement sont validés lors de la sauvegarde de la vue courante ou la sauvegarde générale (utile si on a fait des modifications dans un autre arbre que celui visualisé à droite).
Il est possible d'exporter les données dans un fichier et d'importer à partir d'un fichier.

