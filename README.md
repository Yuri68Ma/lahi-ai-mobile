# LAHI AI Mobile — 0.4.1

Local Adaptive Hybrid Intelligence. Hicham Lachgar · Founder & Product Architect. Developed with AI assistance. © 2026 Hicham Lachgar pour ses contributions originales. Code sous licence MIT ; voir `LICENSE` et `NOTICE.md`.

## Installation

1. Déposer les sources à la racine du dépôt GitHub public, avec `.github/workflows/pages.yml`.
2. Dans Settings > Pages, choisir GitHub Actions. Dans Actions, exécuter « Build and deploy LAHI AI Mobile » sur `main` et vérifier le succès du déploiement.
3. Ouvrir l’adresse HTTPS publiée dans Safari (iOS 26+ compatible WebGPU) ou Chrome Android compatible. Ajouter à l’écran d’accueil et ouvrir depuis l’icône.
4. Charger un petit modèle compatible, tester la conversation, l’arrêt et la libération de la mémoire. Préparer les modèles supplémentaires avant utilisation hors ligne.
5. Fermer l’application, couper Wi-Fi et données mobiles, rouvrir et poser une nouvelle question. Le cache peut être évincé ; ne considérer le mode hors ligne comme validé qu’après ce test.

## Développement

```sh
npm ci
node --test tests/*.test.js
npm run build
```

Servir `dist` via HTTPS ou localhost. Le fichier `package-lock.json` fixe les versions transitives. Les dépendances directes sont fixées dans `package.json` ; les licences des dépendances et modèles tiers restent applicables.

| Fichier | Rôle |
|---|---|
| `src/app.js` | Interface, moteur WebLLM, historique, chargement |
| `src/router.js` | Classification, routage et consortium |
| `src/quick.js` | Réponses intégrées sans inférence |
| `src/adult.js` | Préférence adulte locale, révocable et autodéclarée |
| `public/` | Interface, ressources et service worker |
| `tests/` | Tests unitaires |

## Fonctionnement

AUTO sélectionne une ou plusieurs étapes par règles lexicales. RAPIDE, EXPERT, CONSORTIUM et MANUEL restent accessibles. Les modèles distincts sont chargés successivement ; le dernier reste en mémoire jusqu’au déchargement. Le consortium réduit ses étapes si nécessaire et le signale. Les modèles non préparés demandent confirmation. La charte privilégie les faits, la neutralité, la précision et l’aveu des incertitudes. Le mode adulte ne vérifie pas l’âge. Les réponses intégrées sont signalées comme telles.

## Limites et confidentialité

- WebLLM/WebGPU : premier téléchargement Internet requis ; poids MLC non inclus. Aucun serveur d’inférence ni clé API requis pour le moteur local. Les modèles GGUF de PocketPal et archives Kiwix ne sont pas directement intégrés.
- Aucun quota commercial de messages ; contexte et génération limités par le moteur et le matériel. L’arrêt peut attendre la fin d’un chargement. La rapidité, l’exactitude et la conservation du cache ne sont pas garanties.
- Historique et préférence adulte stockés localement ; effacer les données sur un appareil partagé. Ne pas publier les conversations, secrets ou données professionnelles.
- Les domaines sont des profils de génération, pas des expertises certifiées. Ne pas utiliser le prototype comme unique source en situation médicale, technique ou d’urgence.
- Projet source, pas un APK/IPA. Compilation complète, inférence réelle, persistance du cache et compatibilité iOS/Android à valider.

Sur iOS, ouvrir dans Safari puis Partager → Sur l’écran d’accueil. Sur Android, ouvrir dans Chrome puis Menu → Installer l’application ou Ajouter à l’écran d’accueil. Ouvrir ensuite l’icône et charger le modèle depuis cette session.

## Survival & Human Knowledge (expérimental)

Ouvrir « Bibliothèque et hors ligne » puis le module Survival. Catalogue des 14 sources, import local de documents et médias (100 Mio par fichier), transfert manuel d'un extrait vers le champ de conversation. Les archives ZIM restent externes et nécessitent Kiwix. Aucun téléchargement automatique des bibliothèques, aucune indexation RAG ou analyse multimodale. Les licences des contenus restent applicables. Tester la persistance du stockage et le mode avion sur l'appareil après déploiement.

## Knowledge expansion

La bibliothèque contient une recherche lexicale locale (`public/knowledge-search.js`) sur les 15 fiches et les fichiers TXT/MD/CSV importés. Sélectionner un résultat puis transférer l’extrait à la conversation. `public/knowledge-guide.html` fournit les liens d’acquisition, trois dessins cotés illustratifs et une procédure de validation. Ces deux ressources sont précachées. PDF, ZIM et médias ne sont pas indexés par la PWA ; aucun corpus complet n'est téléchargé automatiquement. Tester sur appareil en mode avion après déploiement.
