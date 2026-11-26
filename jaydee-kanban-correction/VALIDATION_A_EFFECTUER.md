# Validation avant remise
Aucune commande Node/npm/Docker n’a été exécutée pendant la préparation : outils absents.
- [ ] `npm ci` termine sans erreur.
- [ ] `npm test` : toutes les suites, y compris auth et OF d’origine, passent ; conserver la sortie console réelle.
- [ ] `npm run build` compile sans erreur.
- [ ] `npm run dev` démarre avec votre `.env` et MongoDB.
- [ ] `docker compose up -d --build` construit et démarre les services.
- [ ] Health 200, colonnes sans jeton 401, POST authentifié 201 puis GET retourne la colonne.
- [ ] Le limiteur auth renvoie 429 au-delà de son seuil ; en-tête nosniff présent.
- [ ] Aucun secret ou node_modules dans Git ; auteur renseigné.
Les corrections sont proposées à partir de l’analyse statique ; corriger les éventuelles erreurs révélées par ces commandes avant soumission.
