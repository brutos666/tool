# Wails

Wails permet de produire une application bureau sur différentes plateforme.
La version Linux et Windows est prête.
La version MacOs n'a pas pu être testée.

# Installer Wails 3

Suivre le guide "get Started" de Wails : https://wails.io/quick-start/installation/

# Déploiement

Le résultat des package de retrouve dans le répertoire : tool/backend-go/cmd/desktop/bin

```bash
cd tool/backend-go/cmd/desktop

# Démarrer en mode développement
wails3 dev
# Compilation pour la production
wails3 build
# Construction du paquet linux si on est sur une distribution Linux
wails3 package

# Construction paquet autre que le système de distribution
wails3 task setup:docker
# Puis construction du paquet Windows
# Prérequis Linux pour packager Windows
sudo apt install nsis
# Packaging Windows
wails3 package GOOS=windows

# Construction du paquet Mac
wails3 package GOOS=darwin


## Compilation rapide partie Go (embarque le front et le fichier SQL)
go build -o wails-tool .

```

