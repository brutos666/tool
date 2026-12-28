# Release

Le script release.sh permet de mettre en production une version stable.

## Prérequis

gh installé et authentifié (gh auth login), go, mvn, npm dans le PATH.

## Commandes

```bash
# Lance les tests et affiche les commandes sans les lancer
./release.sh start --dry-run
# Tests, bump, changelog, branche release/x.y.z (propose la version en fonction des commits)
./release.sh start
```

Vérifier la branche release créée.
Tester manuellement tout ce qui suit puisqu'il manque énormément de tests unitaires et pas de tests fonctionnels dignes de ce nom !!!
NOTE : La partie java est pour le moment mise de côté. Le frontend vanilla JS est en cours de portage en Angular.
La partie frontend Angular est améliorée par rapport à Vanilla JS, le but étant de faire une application desktop avec Wails pour Windows et Linux. Au 03/12/2026, il reste l'example mapping et le drag&drop à porter.

```bash
# Se positionner sur la branch
git branch
git switch release/x.y.z

# Angular/Go/sqlserver
docker compose -f docker-compose-go-angular.prod.yaml build
docker compose -f docker-compose-go-angular.prod.yaml up
docker compose -f docker-compose-go-angular.prod.yaml down
# Supprimer la base de données et refaire les tests
rm ./database/postgresql/*.db

# Angular/Go/Sqlite
docker compose -f docker-compose-go-angular-sqlite.prod.yaml build
docker compose -f docker-compose-go-angular-sqlite.prod.yaml up
docker compose -f docker-compose-go-angular-sqlite.prod.yaml down
# Supprimer la base de données et refaire les tests
rm ./database/sqlite/*.db

# Vanilla/Go/Sqlite
docker compose -f docker-compose-go-vanilla-sqlite.prod.yaml build
docker compose -f docker-compose-go-vanilla-sqlite.prod.yaml up
docker compose -f docker-compose-go-vanilla-sqlite.prod.yaml down

# Wails
cd ./backend-go/cmd/desktop/
wails3 dev

```

Si tout est OK, on publie la branche

```bash
# Affiche les commandes sans les lancer
./release.sh publish x.y.z --dry-run
# merge --no-ff dans production, tag annoté, push, release GitHub, puis retour dans main.
./release.sh publish x.y.z
```

Si la version publiée s'avère être une grosse merdouille, on rollback

```bash
# Affiche les commandes sans les lancer
./release.sh rollback x.y.z --dry-run
# supprime tag et release GitHub, puis fait un git revert -m 1 du merge sur production. On n'utilise pas de force-push, donc l'historique reste propre.
./release.sh rollback x.y.z
```

