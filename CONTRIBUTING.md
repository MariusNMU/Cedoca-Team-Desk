# Réaliser une fonctionnalité

1. Ouvrir une issue avec un besoin et un résultat observable. Reprendre une issue existante pour le même besoin.
2. Choisir la cible `V1-TFE` ou `V2-Future`. Pour la V1, utiliser P1 pour les fondations, P2 pour les compléments importants et P3 pour les compléments suivants.
3. Passer l'issue de « À faire » à « En cours ». Partir de la branche `main` à jour et créer une branche dédiée, par exemple `feature/choix-langue`.
4. Tester les changements et vérifier les fichiers avec `git diff --cached`. Ouvrir une pull request en indiquant `Closes #N` avec le numéro de l'issue. Placer l'issue dans « À tester ».
5. Contrôler les résultats avant la fusion dans `main`. Vérifier ensuite la clôture de l'issue et son passage dans « Terminé ».

Les colonnes indiquent le suivi prévu. Vérifier les automatisations du tableau avant de s'y fier. Conserver les critères et les résultats dans l'issue ou la pull request pour éviter la double saisie.

## Avant de publier

- Utiliser des exemples inventés, y compris dans les captures et les rapports d'erreur.
- Relire les fichiers suivis et les changements proposés. Les exclusions Git ne retirent pas les données déjà publiées.
- Mettre à jour la documentation concernée à chaque grande version.
