# C'est quoi ce repo ?

Le but du projet est de mettre en pratique les connaissances apprises ou en cours d'apprentissage.
Voici la liste non exhaustive :

- Java :
  - spring boot : travail pour limiter les dépendances. Difficulté à savoir qui sert à quoi
- Go
  - DDD : Mise en place d'une architecture Domain Driven Design. Le but était de bien séparer les règles métiers (domain, application), les données (infrastructure) et le traitement des requêtes (interface).
  - généricité :
    - pour la centralisation des lectures des paramètres des requêtes et du renvoi de la réponse à transformer en objet
    - arbres
  - authentification
  - modules
    - tokens et mot de passe pour l'authentification
    - requêtes base de données
    - arbre : conversions arbre en liste plate et inversement
  - Limitations des connexions à la base de données : utilisation de jetons pour n'autoriser qu'un nombre limité d'accès à la base de données en même temps
  - Limitation du nombre de requêtes : dans le projet cartographie middleware.go
  - test avec "Go - Test Suites" qui permet une meilleure organisation des tests (ressemble à Mocha)
- vanilla JS (pas besoin de node.js)
  - framework from scratch en essayant de rendre atomique chaque composant, de séparer la vue de la logique du composant
  - décorateurs : pour ajouter des fonctionnalités et/ou décorer la vue
  - isolation :
    - commandes
    - composants (TODO: les managers qui s'occupent du focus n'ont pas leurs places ici !!!!)
    - vues
    - décorateurs
    - données
    - requêtes http
  - navigation
  - drag&drop
  - un peu d'accessibilité
  - tests unitaires avec mocha
  - barre de menu vertical si plus la place en horizontal (la navigation avec les flèches changent)
  - CSS :
    - séparation des styles en calques (grace aux tutos de Grafikart !!)
    - utilisation de variables
    - application d'un zoom, utilisation de container, modification du contenu quand il est trop petit
- Angular 22
  - RxJS : sujet, observable
  - signaux
  - directives : gestion de la navigation et de l'affichage des tooltips via des directives
  - services
  - intercepteur pour afficher les messages de succès ou d'erreur
  - formulaire avec signaux (dans le repo cartographie) (https://angular.dev/essentials/signal-forms)
- Docker
  - Modifications pour externaliser ce qui doit l'être (configs, sql, port, listen, ...)
  - création des fichiers DockerFile et docker-compose
  - Pouvoir modifier les sources et debugger dans un environnement lancé via docker compose
- Wails
  - Permet de faire tourner l'application en local sans navigateur

## Evolution

Les évolutions ne porteront que sur la partie Angular/Go.
La connexion/authentification existante en Go/Vanilla JS est abandonnée (car pas de notion utilisateur pour le moment).
Le Drag&drop va être porté.

Des idées du moment sont :

- séparer la saisie de l'élaboration des tâches
- pouvoir interrompre la saisie et retrouver où on en était
- pouvoir commencer des tâches et retrouver les tâches commencées
- nouvelle visualisation permettant de saisir du détail
- menu Aide avec un exemple de todo-list et d'example mapping
- l'example mapping sur écran réduit
- indicateur visuel du type de visualisation par défaut dans la navigation (check list ou example mapping)
