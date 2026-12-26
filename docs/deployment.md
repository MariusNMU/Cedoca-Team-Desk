# Vérifier le poste de développement

Dans PowerShell, exécuter ces commandes une par une. Elles affichent les versions accessibles depuis ce terminal.

```powershell
git --version
java -version
javac -version
node --version
npm.cmd --version
psql --version
```

Si une commande est inconnue, vérifier l'installation et le chemin de l'outil. Un outil installé peut manquer dans le PATH. Pour Java, vérifier que le compilateur `javac` est également disponible.

Si les outils sont déjà installés, relever aussi les versions de Maven avec `mvn -version`, du CLI Angular avec `ng.cmd version` et de Docker avec `docker --version`. Docker reste facultatif. Le choix des versions du projet sera consigné dans [les décisions](decisions.md).

## Premier contrôle

Dans le dossier contenant le README principal, lancer la commande suivante avec Node.js et Git.

```powershell
node scripts/verifier-depot.mjs
```

Le contrôle lit l'index Git et les fichiers locaux. Ajouter les nouveaux fichiers à l'index pour les vérifier avant un commit. Il ne modifie aucun fichier et ne contacte aucun service distant.

## Démonstration prévue

Préparer les dépendances avant la démonstration. Démarrer PostgreSQL, puis l'API et l'interface sur le portable. Le scénario de démonstration devra fonctionner hors ligne sur des données fictives. Les commandes de démarrage et de restauration seront documentées après leur vérification.
