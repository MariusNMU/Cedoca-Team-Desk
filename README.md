# Cedoca-Team-Desk

Projet TFE pour l'équipe du Cedoca.

L'application web doit permettre de planifier des activités et de suivre les productions d'une équipe. Le développement commence par la préparation du dépôt. Les applications Angular et Spring Boot restent à créer.

## Démarrer

1. Vérifier les [outils du poste](docs/deployment.md).
2. Depuis la racine du dépôt, exécuter `node scripts/verifier-depot.mjs` avec Git et Node.js disponibles.
3. Choisir une [issue](https://github.com/MariusNMU/Cedoca-Team-Desk/issues) et suivre le [guide de contribution](CONTRIBUTING.md).

Le contrôle vérifie les fichiers versionnés, les liens locaux du guide et les règles Git. Il ne lance pas l'application.

## Organisation

| Dossier | Rôle prévu |
| --- | --- |
| `frontend/` | Interface Angular et TypeScript |
| `backend/` | API REST Java et Spring Boot, règles métier et migrations |
| [database/](database/README.md) | Préparation et maintenance de PostgreSQL |
| `scripts/` | Vérification du dépôt et futurs outils de démonstration |
| `docs/diagrams/` et `docs/mockups/` | Sources Draw.io et maquettes |
| `.github/` | Modèles pour les issues et les pull requests |

## Documentation

- [Architecture](docs/architecture.md) et [modèle de données](docs/database.md)
- [Accès et confidentialité](docs/security.md)
- [Vérifications](docs/testing.md) et [environnement local](docs/deployment.md)
- [Décisions de conception](docs/decisions.md)

Utiliser uniquement des exemples fictifs dans le code, les issues, les tests et les captures. Garder les documents internes, les données réelles et les secrets hors du dépôt.

[Licence](LICENSE)
