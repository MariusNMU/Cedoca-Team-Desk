# Architecture cible

Le navigateur communique uniquement avec une API REST. Le serveur lit et modifie les données dans PostgreSQL.

```mermaid
flowchart TD
    ui["Interface Angular"] --> facade["Façades et client HTTP"]
    facade -->|HTTP et JSON| api["Spring Security et contrôleurs REST"]
    api --> services["Services métier et transactions"]
    services --> repo["Repositories JPA"]
    repo --> db[("PostgreSQL")]
```

| Couche | Responsabilité |
| --- | --- |
| Angular | Afficher les données autorisées, valider la saisie et gérer les erreurs |
| Contrôleurs et DTO | Valider le contrat HTTP et limiter les champs de réponse |
| Services | Vérifier les droits sur la ressource et appliquer les règles métier |
| Repositories | Exécuter les requêtes de persistance |
| PostgreSQL | Garantir les relations et contraintes d'intégrité |

## Premier essai proposé

Charger une liste de langues depuis la base via l'API. Une modification dans la base de test doit être visible après actualisation, sans modifier le code Angular. Prévoir un message utilisable si l'API ne répond pas.

Cette vue est préparatoire. Les modèles Draw.io seront conservés dans `docs/diagrams/`.
