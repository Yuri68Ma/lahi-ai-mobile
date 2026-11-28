# LAHI AI Mobile — audit et essais du 28 novembre 2026

Source officielle jointe, 23 entrées ZIP, contrôle CRC réussi. Logo et trois icônes identiques octet pour octet. Les fichiers originaux ont servi de base aux modifications.

| Contrôle | Résultat local |
|---|---|
| Routage, consortium, préférences, réponses intégrées | 23 tests Node réussis, dont deux nouveaux tests de régression |
| Installation et compilation | npm ci depuis le cache puis esbuild réussi |
| Interface compilée, Chromium Linux via Playwright | Salutation, historique après rechargement, export JSON et effacement réussis |
| Mode hors ligne du navigateur | Réouverture de l’interface et nouvelle réponse intégrée réussies |
| Dépendances | Versions et intégrités verrouillées. npm audit indique zéro avis connu pour cet arbre au moment du contrôle |
| Attribution | Mentions du créateur et de l’assistance IA explicites. Notices tierces incluses |
| Secrets et confidentialité | Revue des sources et recherche de motifs usuels. Aucun identifiant privé ni donnée métier détectés. Historique local et export volontaire |
| Matériel et modèles | Inférence, consortium réel, poids en cache et installation sur téléphones physiques restent à valider |

Corrections apportées : le routeur respecte le refus de téléchargement automatique même avec un cache vierge. Le domaine Informatique sélectionne le profil code. L’historique en mémoire suit la limite de 40 messages du stockage. Le service worker prépare une seule fois la liste des fichiers et renouvelle le cache. Le workflow exécute les tests avant compilation et utilise le verrou npm. Les poids des modèles ne sont pas redistribués. Leurs licences dépendent du modèle sélectionné.
