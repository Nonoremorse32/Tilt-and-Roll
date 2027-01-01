import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {applyUpdate,planUpdate,allowedPath} from './chat-update.mjs';
const root=fs.mkdtempSync(path.join(os.tmpdir(),'hug-chat-')),base='a'.repeat(40);
const req=(changes,b=base)=>({schema:1,base:b,title:'Self-test',changes});
const change=(p,find,replace)=>({op:'replace',path:p,find,replace});
try{
 fs.mkdirSync(path.join(root,'src'));fs.writeFileSync(path.join(root,'src/demo.mjs'),'const speed=9;\nconst prize=2;\n');
 const original=fs.readFileSync(path.join(root,'src/demo.mjs'),'utf8');
 assert.throws(()=>applyUpdate(root,req([change('src/demo.mjs','speed=9','speed=8'),change('src/demo.mjs','not present','x')]),base),/exact match/);
 assert.equal(fs.readFileSync(path.join(root,'src/demo.mjs'),'utf8'),original,'failed request must not partially edit');
 assert.throws(()=>planUpdate(root,req([change('src/demo.mjs','9','8')],'b'.repeat(40)),base),/Stale base/);
 assert.throws(()=>planUpdate(root,{...req([change('src/demo.mjs','9','8')]),publish:'true'},base),/publish must/);
 assert.equal(planUpdate(root,{...req([change('src/demo.mjs','9','8')]),publish:true},base).length,1);
 assert.throws(()=>planUpdate(root,req([change('src/demo.mjs','const','let')]),base),/exact match/);
 assert.throws(()=>planUpdate(root,req([{op:'create',path:'src/demo.mjs',content:'oops'}]),base),/already exists/);
 for(const p of ['../oops.js','.github/workflows/game.yml','src/check.mjs','src/package.json','dist/game.js','dist/daycare.js','src/../x.js','src\\escape.js','tools/chat-update.mjs'])assert.equal(allowedPath(p),false,p);
 fs.symlinkSync(path.join(root,'src/demo.mjs'),path.join(root,'src/link.mjs'));assert.throws(()=>planUpdate(root,req([change('src/link.mjs','9','8')]),base),/Symlinks/);
 const paths=applyUpdate(root,req([change('src/demo.mjs','speed=9','speed=8'),change('src/demo.mjs','prize=2','prize=3'),{op:'create',path:'docs/demo.txt',content:'Test\n'}]),base);
 assert.deepEqual(paths,['src/demo.mjs','docs/demo.txt']);
 assert.equal(fs.readFileSync(path.join(root,'src/demo.mjs'),'utf8'),'const speed=8;\nconst prize=3;\n');
 assert.equal(fs.readFileSync(path.join(root,'docs/demo.txt'),'utf8'),'Test\n');
 console.log('PASS: exact edits, new files, atomic validation, stale-base protection, ambiguity, protected paths and symlinks');
}finally{fs.rmSync(root,{recursive:true,force:true})}
