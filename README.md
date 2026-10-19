[![CI](https://github.com/philipperackette/identifier-gal-polynome/actions/workflows/ci.yml/badge.svg)](https://github.com/philipperackette/identifier-gal-polynome/actions/workflows/ci.yml)

# Identifier Gal(P) pas à pas

Détermination du groupe de Galois d'un polynôme de degré 2, 3 ou 4 : discriminant, résolvante cubique, distinction C₄ / D₄.

**En ligne :** https://philipperackette.github.io/identifier-gal-polynome/

## Vérifications automatiques

À chaque push et pull request, GitHub Actions lance ESLint et HTMLHint, puis des tests Playwright dans Chromium, sur écran d'ordinateur et de téléphone. Ils vérifient que chaque page s'ouvre sans erreur JavaScript ni défilement horizontal. Tests propres à ce site : 15 polynômes dont le groupe de Galois est connu (C₂, A₃, S₃, C₄, V₄, D₄, A₄, S₄), les discriminants et la résolvante cubique.

Le site lui-même n'a aucune dépendance : `package.json` ne sert qu'à ces vérifications.

```bash
npm ci
npm run lint
npx playwright install chromium
npm test
```
