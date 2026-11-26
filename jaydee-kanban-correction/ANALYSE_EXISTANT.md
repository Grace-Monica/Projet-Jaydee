## Anomalies constatées et corrections proposées
- tests/columns.test.ts ne contient qu’une consigne ; les tests auth, OF et health existent. Ajout des tests colonnes, persistance et 401.
- npm test lance le mode interactif : remplacement par vitest run.
- tsconfig inclut les tests hors de rootDir=src : restriction du build à src.
- Environnement de test non initialisé : variables dédiées ajoutées dans Vitest.
- Setup MongoDB : options de création incompatibles avec l’API attendue retirées ; binaire fixé à 7.0.14, délais étendus et index initialisés.
- Le middleware valide sans appliquer le résultat Zod : application du corps validé afin d’éliminer les champs inconnus ; nom de colonne borné et nettoyé.
- Pas de Dockerfile ni de configuration d’environnement fournis : ajout.
## Priorités avant production
Exécuter installation, build et toute la suite ; vérifier Docker ; sécuriser inscriptions et autorisations (tout compte peut accéder au tableau) ; HTTPS, secrets, restriction CORS, sauvegarde MongoDB et restauration testée. Risque de positions identiques en créations concurrentes. /health n’est pas une readiness MongoDB. L’arrêt actuel ne ferme pas explicitement Mongoose. 
