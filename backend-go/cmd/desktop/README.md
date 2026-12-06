# Installer Wails 3

Suivre le guide "get Started" de Wails : https://wails.io/quick-start/installation/

# Déploiement

Compiler angular (NOTE: Les parenthèses permettent de lancer la commande dans un sous-shell. Comme cela on ne perd pas le chemin courant)

```bash
# Démarrer en mode déveoppement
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

