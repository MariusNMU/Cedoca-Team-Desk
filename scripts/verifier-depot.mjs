// Exécuter depuis la racine du dépôt, sans installation de paquets npm.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { posix } from 'node:path';

function git(...args) {
  return execFileSync('git', args, { encoding: 'utf8' });
}

const fichiers = new Set(git('ls-files', '-z').split('\0').filter(Boolean));
const erreurs = [];
const requis = [
  'README.md', 'CONTRIBUTING.md', 'LICENSE', '.gitignore',
  '.github/ISSUE_TEMPLATE/fonctionnalite.md', '.github/pull_request_template.md',
  'docs/architecture.md', 'docs/database.md', 'docs/security.md',
  'docs/testing.md', 'docs/deployment.md', 'docs/decisions.md',
];

for (const fichier of requis) {
  if (!fichiers.has(fichier)) erreurs.push('Fichier absent de Git : ' + fichier);
}
for (const dossier of ['frontend', 'backend', 'database', 'scripts', 'docs/diagrams', 'docs/mockups']) {
  if (![...fichiers].some(f => f.startsWith(dossier + '/'))) {
    erreurs.push('Dossier sans fichier suivi : ' + dossier);
  }
}

// Contrôler les liens Markdown relatifs simples sur les fichiers suivis.
for (const fichier of fichiers) {
  if (!fichier.endsWith('.md')) continue;
  const contenu = readFileSync(fichier, 'utf8').replace(/^```[^\n]*\n[\s\S]*?^```\s*$/gm, '');
  for (const [, lien] of contenu.matchAll(/\]\(([^\s)]+)\)/g)) {
    if (/^(?:[a-z]+:|#|\/)/i.test(lien)) continue;
    const cible = posix.join(posix.dirname(fichier), decodeURIComponent(lien.split(/[?#]/)[0]));
    if (!fichiers.has(cible) && ![...fichiers].some(f => f.startsWith(cible.replace(/\/$/, '') + '/'))) {
      erreurs.push(fichier + ' → cible introuvable : ' + cible);
    }
  }
}

// Ces chemins sont fictifs. Aucune donnée ni configuration réelle n'est lue.
const exclus = [
  '.env', 'frontend/.env.local', 'backend/src/main/resources/application-local.yml',
  'database/private-data/exemple.txt', 'database/essai.dump', 'exemple.xlsx',
  'frontend/node_modules/test/index.js', 'backend/target/essai.class',
];
const autorises = ['.env.example', 'backend/src/main/resources/db/migration/V1__init.sql'];
const ignores = new Set(
  git('check-ignore', '--no-index', '--', ...exclus, ...autorises).split(/\r?\n/)
);
for (const nom of exclus) {
  if (!ignores.has(nom)) erreurs.push('Exclusion manquante : ' + nom);
}
for (const nom of autorises) {
  if (ignores.has(nom)) erreurs.push('Exclusion trop large : ' + nom);
}
for (const nom of git('ls-files', '-ci', '--exclude-per-directory=.gitignore', '-z').split('\0').filter(Boolean)) {
  erreurs.push('Fichier suivi malgré une exclusion du dépôt : ' + nom);
}

if (erreurs.length) {
  for (const erreur of erreurs) console.error(erreur);
  process.exitCode = 1;
} else {
  console.log('Structure, liens relatifs et règles Git vérifiés.');
}
