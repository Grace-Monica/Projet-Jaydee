# Stratégie CI/CD
Objectifs : automatiser les vérifications, bloquer les régressions, produire une image traçable et permettre un retour arrière.
Déclencheurs : push et pull request pour la CI ; tag de version/release approuvé pour livraison. Installation verrouillée (`npm ci`), tests d’intégration, compilation TypeScript et construction Docker. Ajouter audit des dépendances et scan d’image avec politique explicite de blocage des vulnérabilités critiques.
Extrait GitHub Actions simplifié (CI uniquement, 13 lignes) :
```yaml
name: CI
on: [push, pull_request]
jobs:
  verify:
    runs-on: ubuntu-22.04
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm test && npm run build
      - run: docker build -t jaydee-kanban:${{ github.sha }} .
```
Ce fragment est documentaire, pas un pipeline de déploiement implémenté. Épingler les actions à des SHA vérifiés dans le pipeline final. Le runner doit pouvoir télécharger le binaire MongoDB de tests.
Livraison : pousser l’image au registre avec tag commit immuable, déployer en préproduction, vérifier `/health`, 401 sans jeton et CRUD avec un compte de test. Après validation humaine dans un environnement protégé, déployer le même digest en production. Conserver l’ancien digest pour rollback, sauvegarder la base avant migrations, traiter les migrations séparément et tester leur compatibilité.
Secrets : coffre/environnements protégés (JWT, URI Mongo authentifiée, registre), jamais Git, image, journaux ou pipeline de PR externe. Séparer test/préproduction/production ; moindre privilège, rotation et durée courte des jetons. Aucune donnée de production dans les tests. Ne publier la release qu’après CI verte, scans acceptés et validation de la restauration.
