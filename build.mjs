/* LAHI AI — © 2026 Hicham Lachgar. SPDX-License-Identifier: MIT */
import {build} from 'esbuild';
import {cp,mkdir,rm} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true}); await mkdir('dist'); await cp('public','dist',{recursive:true});
await build({entryPoints:['src/app.js'],outfile:'dist/app.js',bundle:true,platform:'browser',format:'esm',target:'es2022',minify:true});
