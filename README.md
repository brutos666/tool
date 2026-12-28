# BrutosTaskTool

Cet outil permet d'organiser le travail à faire ou d'établir une liste de choses à vérifier.

Pour l'instant, 2 visualisations existent :

- check-list
- example mapping

## Documentation

- [Utilisation](docs/utilisation.md) : interface, navigation, drag&drop, commandes, import/export
- [Démarrage avec Docker](docs/docker.md) : installation, environnements dev et prod, debug avec delve
- [Développement](docs/developpement.md) : lancer sans Docker, tests
- [Déploiement](docs/deploiement.md) : publication des images Docker Hub, hébergement sur Render
- [Release](docs/release.md) : script `release.sh`, publication et rollback
- [Démarche du projet](docs/demarche.md) : objectifs d'apprentissage et technologies explorées

## Démarrage rapide

```shell
git clone https://github.com/brutos666/tool
cd tool/backend-go/cmd/desktop
wails3 dev

Voir [Démarrage avec Docker](docs/docker.md) pour les autres configurations.

```

