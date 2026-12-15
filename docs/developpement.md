# Lancer le projet sans docker

## Backend Go

```bash
# Lancer le serveur back Go
go run ./cmd/server/
# Avec un fichier de config différent de ./config.properties
go run ./cmd/server/ -config ./config.dev.properties

# Pour créer un exécutable
go build ./cmd/server/
```

## Frontend Angular

```bash
# Dev
ng serve

# Prod (pour tester en local)
ng serve -c production
```

Lancer l'url http://localhost:4200

## Frontend Vanilla JS

Pour fonctionner avec le back sans soucis de cross-domain, il faut un reverse-proxy quelque soit la technologie utilisée pour servir le front.

```bash
# Pour un back qui écoute le port 8090
npx local-web-server --rewrite '/api/(.*) -> http://localhost:8090/api/$1'
```

Lancer l'url http://localhost:8000

## Backend Java (abandonné)

Lancer la partie back

```shell
cd backend-tool
mvn spring-boot:run
```

ou

```shell
npm run start
```

# Lancer les tests

## Backend

```shell
cd backend-tool
mvn test
```

```shell
cd backend-go
go tool gotest ./...
```

## Frontend

```shell
cd frontend-vanilla-tool
npm test
```

```shell
cd frontend-angular
ng test
```

