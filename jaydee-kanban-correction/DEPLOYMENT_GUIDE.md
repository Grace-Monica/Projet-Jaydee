# Guide de déploiement
## Prérequis
Node 20, npm, Git, Docker CLI + Compose ou Docker Desktop. MongoDB 7 en local ou via Docker. Connexion réseau nécessaire pour npm, images Docker et premier téléchargement du binaire MongoDB des tests. Node 20 est le choix demandé par l’énoncé ; vérifier sa maintenance et planifier une LTS supportée avant production.
## Installation locale
Depuis la racine du projet, dans un terminal POSIX :
```sh
cp .env.example .env
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```
Reporter la valeur générée dans `JWT_SECRET` du `.env`, sans la committer. Vérifier `MONGODB_URI`, `PORT` et `CORS_ORIGIN`. Le nom utilisé est MONGODB_URI, non MONGO_URI. Pour un Mongo local jetable lié à la boucle locale :
```sh
docker run -d --name jaydee-mongo -p 127.0.0.1:27017:27017 mongo:7.0.14
npm ci
npm run dev
```
Dans un autre terminal : `curl -i http://localhost:3000/health`. Résultat attendu : 200 JSON. Arrêter le mode dev avant de lancer `npm run build && npm start`.
## Tests
```sh
npm test
npm test -- tests/columns.test.ts
npm run build
```
`npm run test:watch` fournit le mode interactif. Les tests utilisent une instance MongoDB temporaire par suite, nettoyée entre cas, et des secrets fictifs fournis par Vitest. Le premier lancement télécharge MongoDB 7.0.14 ; prévoir accès réseau, espace disque et bibliothèques système compatibles. Pas de base de production. Les résultats valides restent à obtenir sur un poste équipé ; aucun résultat console n’est fabriqué dans cette livraison.
## Docker local
Après configuration du `.env` :
```sh
docker compose up -d --build
docker compose ps
curl -i http://localhost:3000/health
curl -i http://localhost:3000/api/columns
docker compose logs --tail=100 api
```
Attendus : health 200 et colonnes 401 sans authentification. Image multi-stage, dépendances runtime seules, utilisateur non-root, démarrage `npm start`. Compose utilise `mongo` comme hôte interne, attend son healthcheck et conserve les données dans un volume. L’API n’est exposée que sur 127.0.0.1. `/health` vérifie HTTP, pas la disponibilité de MongoDB après démarrage.
Pour construire uniquement : `docker build -t jaydee-kanban:1.0.0 .`. Pour un `docker run --env-file .env`, modifier MONGODB_URI vers une base accessible depuis le conteneur : localhost y désigne le conteneur lui-même. Utiliser Compose pour éviter cette ambiguïté.
## Vérifier les routes authentifiées
POST `/api/auth/register` avec un JSON email/password crée un compte et retourne `data.token` ; POST `/api/auth/login` retourne aussi ce jeton. Envoyer `Authorization: Bearer <token>` sur GET/POST `/api/columns`. POST attend `{"name":"À faire"}` et renvoie 201 avec `data._id`. Ne pas laisser l’inscription libre en production. Les tests automatisent ces contrôles sans secrets réels.
## Mise à jour et retour arrière
Sauvegarder MongoDB avec les outils adaptés, vérifier la restauration et conserver le commit/image précédent. Après récupération du nouveau code : `npm ci && npm test && npm run build`, puis `docker compose up -d --build`. Vérifier les logs, health et opérations authentifiées. En cas d’échec, revenir au commit précédent et reconstruire ; en production, préférer redéployer le digest précédent. Ne pas restaurer aveuglément une base : vérifier compatibilité et perte de données possible.
`docker compose down` arrête sans supprimer le volume. **Ne pas utiliser `down -v` si les données doivent être conservées.** En production : HTTPS, secrets gérés, Mongo authentifié, sauvegardes, supervision et validation humaine requis.
