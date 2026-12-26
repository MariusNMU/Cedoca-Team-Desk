# Premier modèle de données

Ce modèle de travail sert à préparer un diagramme entité-association. Aucune table n'est créée à ce stade.

| Relation | Contrainte à vérifier |
| --- | --- |
| Compte et rôle | Une table de liaison évite de répéter les données du compte. |
| Compte et activité | Chaque activité a un propriétaire et une date. |
| Activité et production | Une activité peut exister seule ou être rattachée à une production. Une production peut concerner plusieurs activités. |
| Production et contributeur | Une même paire compte–production ne doit apparaître qu'une fois. |

## Exemple à tester

Deux comptes fictifs participent à une production. Chaque compte déclare deux activités. Après clôture, la requête de bilan doit compter une production, deux participations et quatre activités.

Conserver des identifiants stables, expliciter les clés étrangères et versionner les changements de schéma. Les noms de tables seront définis avec la première migration.
