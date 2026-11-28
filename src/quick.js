/* LAHI AI — © 2026 Hicham Lachgar. SPDX-License-Identifier: MIT */
export function quickAnswer(q) {
  const n=q.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/[’'–-]/g,' ').replace(/[!?.,;:]+/g,' ').replace(/\s+/g,' ').trim();
  if (/^(bonjour|salut|bonsoir|coucou|hello|hi)( lahi( ai)?)?$/.test(n)) return 'Bonjour ! Je suis LAHI AI. Comment puis-je t’aider ?';
  if (/^(est ce que tu (peux parler|parles|parle) (en )?francais|tu (peux parler|parles|parle) (en )?francais|parles tu (en )?francais|peux tu parler (en )?francais|parle (moi )?en francais|reponds( moi)? en francais)$/.test(n)) return 'Oui, je peux te répondre en français. Pose-moi ta question.';
  if (/^(merci|merci beaucoup|merci lahi|merci lahi ai)$/.test(n)) return 'Avec plaisir !';
  if (/^(qui es tu|presente toi|quel est ton nom)$/.test(n)) return 'Je suis LAHI AI, une interface locale open source. Je peux utiliser un modèle embarqué pour répondre à tes questions lorsqu’il est chargé.';
  return null;
}
export function loadingLabel(text='') {
  if (/fetch|download|param|cache/i.test(text)) return 'Récupération des fichiers du modèle';
  if (/compil|shader|pipeline/i.test(text)) return 'Préparation du moteur graphique';
  if (/load|initializ|loading/i.test(text)) return 'Chargement du modèle en mémoire';
  return 'Initialisation du moteur IA';
}
