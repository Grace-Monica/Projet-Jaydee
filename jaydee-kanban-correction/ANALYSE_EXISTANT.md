# Analyse de l’existant — Jaydee Kanban
## Périmètre et structure
Analyse statique du ZIP fourni (visiplus.zip). Aucun lancement initial réalisé : Node, npm et Docker sont absents de l’environnement d’analyse. Ne pas présenter ce document comme un audit dynamique.
API TypeScript / ESM : `src/main.ts` démarre `server.ts`; `app.ts` configure Express. `config/` valide l’environnement (Zod), connecte MongoDB et configure Pino. `routes/`, `controllers/`, `models/` organisent les comptes, colonnes et ordres de fabrication. `middlewares/` contient JWT, validation et erreurs.
Dépendances : Express 5, Mongoose 8, Zod 4, bcryptjs, jsonwebtoken, cors, dotenv, Pino. Helmet et express-rate-limit sont déjà installés, mais initialement inactifs. Vitest 4, Supertest et mongodb-memory-server sont présents.
Variables réelles : `NODE_ENV`, `PORT`, **MONGODB_URI** (pas MONGO_URI), `JWT_SECRET` (minimum 32 caractères), `JWT_EXPIRES_IN`, `CORS_ORIGIN`.
## Anomalies constatées et corrections proposées
- `tests/columns.test.ts` ne contient qu’une consigne ; les tests auth, OF et health existent. Ajout des tests colonnes, persistance et 401.
- `npm test` lance le mode interactif : remplacement par `vitest run`.
- `tsconfig` inclut les tests hors de `rootDir=src` : restriction du build à src.
- Environnement de test non initialisé : variables dédiées ajoutées dans Vitest.
- Setup MongoDB : options de création incompatibles avec l’API attendue retirées ; binaire fixé à 7.0.14, délais étendus et index initialisés.
- Le middleware valide sans appliquer le résultat Zod : application du corps validé afin d’éliminer les champs inconnus ; nom de colonne borné et nettoyé.
- Pas de Dockerfile ni de configuration d’environnement fournis : ajout.
## Priorités avant production
Exécuter installation, build et toute la suite ; vérifier Docker ; sécuriser inscriptions et autorisations (tout compte peut accéder au tableau) ; HTTPS, secrets, restriction CORS, sauvegarde MongoDB et restauration testée. Risque de positions identiques en créations concurrentes. `/health` n’est pas une readiness MongoDB. L’arrêt actuel ne ferme pas explicitement Mongoose. Évaluer une LTS Node encore maintenue avant production : Node 20 est conservé pour respecter l’énoncé, sans présumer qu’il reste supporté à la date de livraison.
