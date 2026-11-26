# Jaydee Kanban — étude de cas 
API interne pour une entreprise de suivi de production de pièces plastiques, réalisée en Node.js/TypeScript, Express et MongoDB. 
## Démarrage rapide
1. Installer Node 20, npm, Docker/Compose et Git.
2. Copier .env.example en .env, générer un secret aléatoire et renseigner MONGODB_URI.
3. Local : npm ci, puis npm run dev avec MongoDB accessible.
4. Tests : npm test. Compilation : npm run build. Exécution compilée : npm start.
5. Docker : docker compose up -d --build ; API sur http://localhost:3000.
Procédures complètes, vérifications et mises à jour : [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md).
## Structure et livrables
- src/ : app, démarrage, configuration, modèles, contrôleurs, routes et middlewares.
- tests/columns.test.ts : GET/POST, codes HTTP, JSON, tri et persistance, erreurs, 401 et Helmet ; suites existantes conservées.
- Dockerfile, docker-compose.yml, .dockerignore, .env.example, .gitignore.
- [ANALYSE_EXISTANT.md](ANALYSE_EXISTANT.md), [CI_CD_STRATEGIE.md](CI_CD_STRATEGIE.md), [NOTE_SECURITE.md](NOTE_SECURITE.md).
## Choix techniques
Tests d’intégration avec vraie instance MongoDB temporaire, sans mock de persistance. npm ci s’appuie sur le lockfile fourni, inchangé car aucune dépendance ajoutée. Build TypeScript limité à src ; Vitest transpile les tests séparément. Image multi-stage non-root. JWT préexistant conservé, Helmet et rate-limit activés, corps bornés et résultat Zod appliqué.
columns.test.ts est retenu conformément à l’instruction de création et à la découverte standard Vitest.
