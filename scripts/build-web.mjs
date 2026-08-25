// Régénère docs/ (la version jouable dans un navigateur, publiée via GitHub Pages)
// à partir des sources de l'application (index.html + src/), qui restent la seule
// source de vérité utilisée aussi bien par la version bureau (Electron) que web.
import { cpSync, rmSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const docsDir = path.join(root, 'docs');

rmSync(docsDir, { recursive: true, force: true });
mkdirSync(docsDir, { recursive: true });

cpSync(path.join(root, 'index.html'), path.join(docsDir, 'index.html'));
cpSync(path.join(root, 'src'), path.join(docsDir, 'src'), { recursive: true });

console.log('docs/ régénéré à partir de index.html et src/.');
