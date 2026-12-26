# Vérifications

## Contrôle du dépôt

Exécuter `node scripts/verifier-depot.mjs` depuis la racine d'une copie Git avec Node.js. Le script vérifie les fichiers attendus, les liens locaux de la documentation et des exemples d'exclusions Git. Le code de sortie vaut zéro en cas de réussite. Ce contrôle ne détecte pas les secrets contenus dans le texte des fichiers.

## Tests à développer

| Niveau | Premier résultat attendu |
| --- | --- |
| Repository | Une requête PostgreSQL renvoie les valeurs de test attendues. |
| Service | La règle métier produit le résultat attendu, avec des données isolées. |
| Contrôleur | Le statut HTTP et les champs renvoyés respectent le contrat. |
| Angular | Le composant affiche la réponse de l'API et gère une erreur. |
| Cypress | Une personne peut choisir sa langue et retrouver ce choix. |

Pour chaque cas, séparer la préparation, l'action et la vérification. Publier les commandes et les résultats dans la pull request concernée. Les tests applicatifs seront ajoutés à mesure que le code sera disponible.
