/* LAHI AI — © 2026 Hicham Lachgar. SPDX-License-Identifier: MIT */
import {test} from 'node:test';import assert from 'node:assert/strict';import {quickAnswer,loadingLabel} from '../src/quick.js';
test('salutations et français',()=>{for(const q of ['Salut !','Bonjour LAHI AI','Est ce que tu peux parler en français ?','Est-ce que tu parle français?','Merci beaucoup','Qui es-tu ?'])assert.ok(quickAnswer(q),q)});
test('pas de court-circuit sur question métier',()=>{for(const q of ['Bonjour, comment soigner une brûlure ?','Salut je suis blessé','Est-ce que tu peux parler en français de la mécanique ?','Calcul 2+2','Qui es tu et comment réparer mon moteur ?'])assert.equal(quickAnswer(q),null,q)});
test('libellés français',()=>{assert.equal(loadingLabel('Start to fetch params'),'Récupération des fichiers du modèle');assert.equal(loadingLabel('Compile shader'),'Préparation du moteur graphique')});
