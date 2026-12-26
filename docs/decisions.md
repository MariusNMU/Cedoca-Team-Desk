# Décisions de conception

| État | Choix | Conséquence |
| --- | --- | --- |
| Retenu | Un dépôt avec une branche par fonctionnalité | Relier la demande, le code et les vérifications dans une pull request. |
| Retenu | Angular, API REST Spring Boot et PostgreSQL | Centraliser les règles métier dans le backend et conserver le SQL côté serveur. |
| Retenu | Développement progressif | Livrer un parcours vérifiable à chaque étape et conserver une branche principale stable. |
| À préciser | Versions des outils et des dépendances | Vérifier la compatibilité avec le poste de développement avant la génération des applications. |
| Proposé | Liste de langues comme premier essai | Vérifier le trajet complet de PostgreSQL à Angular sur des données fictives. |

À chaque grande version, noter la décision modifiée, sa raison et le lien vers l'issue concernée.
