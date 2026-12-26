# Accès et confidentialité

## Dépôt

Utiliser des données fictives dans les exemples, tests, captures et journaux. Ne publier aucun identifiant réel, mot de passe, lien interne, document métier ou export. Vérifier les changements proposés avant chaque envoi.

## Application à construire

- Le serveur contrôle les permissions pour chaque ressource, y compris les exports.
- Les objets de réponse contiennent uniquement les champs autorisés.
- L'interface masque les commandes indisponibles. Les tests appellent aussi l'API directement.
- Les opérations de migration et d'exécution utilisent des comptes PostgreSQL distincts, avec des droits adaptés.

## Premier test d'autorisation

Préparer deux comptes fictifs. Lorsqu'un compte demande une ressource privée de l'autre sans habilitation, vérifier que l'API refuse l'accès et qu'aucun champ privé ne figure dans sa réponse.
