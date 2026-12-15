## Base de données

La base de données est paramétrée pour atterrir dans le répertoire /database, les droits d'accès doivent être partagés entre le développeur et l'utilisateur du conteneur (UID=65532, GID=66666 en prod).
On va donc créer le groupe dbaccess avec le numéro 66666, s'octroyer ce groupe et donner les droits au répertoire database

```bash
sudo groupadd -r -g 66666 dbaccess
sudo usermod -aG dbaccess $USER    # toi
sudo chown -R :dbaccess ./database
sudo chmod -R g+rwX ./database
```

## Pour développer et debugger dans l'environnement du conteneur

Récupérer le projet par un clone du repo GitHub

```shell
git clone https://github.com/brutos666/tool
```

### Lancer docker en mode développement

Exemple pour un back en Go, un front en Angular et une Base de données postgresql

```shell
# Exemple pour un back en Go, un front en Angular et une Base de données postgresql
docker compose -f docker-compose-go-angular.dev.yaml build
docker compose -f docker-compose-go-angular.dev.yaml up --watch
# Lancer l'url indiquée pour "Network"

# Exemple pour un back en Go, un front en Vanilla Js et une Base de données sqlite
docker compose -f docker-compose-go-vanilla-sqlite.dev.yaml build
docker compose -f docker-compose-go-vanilla-sqlite.dev.yaml up --watch
# Lancer l'url http://localhost:8081
```

Pour les arrêter :

```shell
docker compose -f docker-compose-go-angular.dev.yaml down
docker compose -f docker-compose-go-vanilla-sqlite.dev.yaml down
```

### Attacher le debugger Go via delve

Les fichiers DockerFile et docker-compose-dev.yaml sont écrit pour pouvoir mettre en place le debug du back
Pour cela, ajouter la configuration suivante dans le fichier :
.vscode/launch.json

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Attach Go (Docker)",
      "type": "go",
      "request": "attach",
      "mode": "remote",
      "host": "127.0.0.1",
      "port": 2345,
      "substitutePath": [{ "from": "${workspaceFolder}/go/main", "to": "/src" }]
    }
  ]
}
```

### Docker en mode production

Exemple pour un back en Go, un front en Angular et une Base de données postgresql

```shell
# Compiler
docker compose -f docker-compose-go-angular.prod.yaml build
# Démarrer
docker compose -f docker-compose-go-angular.prod.yaml up
# Arrêter
docker compose -f docker-compose-go-angular.prod.yaml down
```

Exemple pour un back en Go, un front en Angular et une Base de données sqlite

```shell
# Compiler
docker compose -f docker-compose-go-angular-sqlite.prod.yaml build
# Démarrer
docker compose -f docker-compose-go-angular-sqlite.prod.yaml up
# Arrêter
docker compose -f docker-compose-go-angular-sqlite.prod.yaml down
```

