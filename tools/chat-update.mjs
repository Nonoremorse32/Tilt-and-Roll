/**
 * Compact, deterministic Chat updates. No shell evaluation, downloads, fuzzy
 * edits, or code execution. Run inside a clean checkout of the declared base.
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';

const MAX_REQUEST=350_000, MAX_FILE=500_000, MAX_OPS=60;
export function allowedPath(p){
 if(typeof p!=='string'||p.length>180||p.includes('..')||p.includes('\\')||p.includes('//'))return false;
 if(!/^(?:src\/[A-Za-z0-9_-]+\.(?:mjs|js|json)|dist\/[A-Za-z0-9_-]+\.(?:html|css|js|json)|docs\/[A-Za-z0-9_-]+\.(?:md|txt|json))$/.test(p))return false;
 return !new Set(['src/check.mjs','src/package.json','src/package-lock.json','dist/game.js','dist/daycare.js','dist/release.json']).has(p);
}
const fail=msg=>{throw new Error(msg)};
const isObj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
function inspectPath(root,p){
 if(!allowedPath(p))fail('Path not permitted: '+p);
 let full=root;
 for(const component of p.split('/')){
  full=path.join(full,component);
  if(fs.existsSync(full)&&fs.lstatSync(full).isSymbolicLink())fail('Symlinks not permitted: '+p);
 }
 return full;
}
function keys(o,allowed){for(const k of Object.keys(o))if(!allowed.includes(k))fail('Unknown property: '+k)}
function text(s,name){if(typeof s!=='string'||s.includes('\0'))fail(name+' must be UTF-8 text');return s}
export function planUpdate(root,req,base){
 if(!isObj(req))fail('Request must be an object');
 keys(req,['schema','base','title','publish','changes']);
 if(req.publish!==undefined&&typeof req.publish!=='boolean')fail('publish must be true or false');
 if(req.schema!==1)fail('Expected schema: 1');
 if(!/^[0-9a-f]{40}$/.test(req.base||'')||req.base!==base)fail('Stale base: request '+req.base+'; main is '+base+'. Read the current source and resubmit.');
 if(typeof req.title!=='string'||!req.title.trim()||req.title.length>120||/[\r\n\0]/.test(req.title))fail('Give a short one-line title');
 if(!Array.isArray(req.changes)||!req.changes.length||req.changes.length>MAX_OPS)fail('Expected 1–60 changes');
 const pending=new Map(),original=new Map();
 for(const [i,op] of req.changes.entries()){
  if(!isObj(op))fail('Change '+(i+1)+' must be an object');
  const p=op.path,full=inspectPath(root,p);let old=pending.get(p);
  if(!pending.has(p)){
   if(fs.existsSync(full)){
    if(!fs.statSync(full).isFile())fail('Not a regular file: '+p);
    if(fs.statSync(full).size>MAX_FILE)fail('File too large: '+p);
    const buf=fs.readFileSync(full);old=text(new TextDecoder('utf-8',{fatal:true}).decode(buf),'Existing file');
   }else old=undefined;
   original.set(p,old);
  }
  if(op.op==='replace'){
   keys(op,['op','path','find','replace','count']);
   if(old===undefined)fail('Missing file: '+p);
   const find=text(op.find,'find'),replacement=text(op.replace,'replace');
   if(!find||find===replacement)fail('Empty or unchanged replacement in '+p);
   const count=op.count??1;if(!Number.isInteger(count)||count<1||count>20)fail('count must be 1–20');
   const actual=old.split(find).length-1;
   if(actual!==count)fail('Change '+(i+1)+' in '+p+': expected '+count+' exact match(es), found '+actual+'. Fetch this file and revise the anchor.');
   pending.set(p,old.split(find).join(replacement));
  }else if(op.op==='create'){
   keys(op,['op','path','content']);
   if(old!==undefined)fail('File already exists: '+p);
   const content=text(op.content,'content');if(!content.trim())fail('Refusing empty file: '+p);
   pending.set(p,content);
  }else fail('Unsupported operation: '+op.op);
  if(Buffer.byteLength(pending.get(p),'utf8')>MAX_FILE)fail('Result exceeds file size limit: '+p);
 }
 const results=[...pending].filter(([p,v])=>v!==original.get(p));
 if(!results.length)fail('No actual changes');
 return results;
}
export function applyUpdate(root,req,base){
 // Every operation is validated before any file is written.
 const plan=planUpdate(root,req,base);
 for(const [p,v] of plan){const full=inspectPath(root,p);fs.mkdirSync(path.dirname(full),{recursive:true});fs.writeFileSync(full,v,'utf8')}
 return plan.map(([p])=>p);
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const [request,rootArg]=process.argv.slice(2);if(!request||!rootArg)fail('Usage: node tools/chat-update.mjs REQUEST CHECKOUT');
  const root=path.resolve(rootArg);
  const git=(...args)=>execFileSync('git',['-C',root,...args],{encoding:'utf8'}).trim();
  if(git('status','--porcelain'))fail('Checkout must be clean');
  if(fs.statSync(request).size>MAX_REQUEST)fail('Request exceeds 350 KB');
  const req=JSON.parse(fs.readFileSync(request,'utf8')),base=git('rev-parse','HEAD');
  const result=applyUpdate(root,req,base);console.log('Applied '+req.title+' to '+base+'\n'+result.map(p=>'  '+p).join('\n'));
 }catch(e){console.error('CHAT UPDATE REJECTED: '+e.message);process.exitCode=1}
}
