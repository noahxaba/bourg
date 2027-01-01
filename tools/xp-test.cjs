// Exécuter avec node tools/xp-test.cjs à la racine du dépôt (Node 22+).
// Le jeu et les sauvegardes sont réels dans un contexte isolé. Interface, stockage et horloge simulés.
const fs=require('node:fs'),vm=require('node:vm');
const store=new Map(),storage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)};
function stub(props={}){
 const o=Object.assign(function(){return stub()}, {isConnected:true,offsetWidth:82,style:{setProperty(){}},dataset:{},getBoundingClientRect:()=>({width:82,height:32,top:15,left:20,bottom:47}),querySelectorAll:()=>[],classList:{add(){},toggle(){},remove(){},contains(){return false}},...props});
 return new Proxy(o,{get:(t,k)=>k in t?t[k]:k===Symbol.iterator?[][Symbol.iterator].bind([]):k===Symbol.toPrimitive?()=>0:stub()})
}
const nodes={},doc=stub({hidden:false,getElementById:id=>nodes[id]??=stub(),createElement:()=>stub(),body:stub(),documentElement:stub()});
const ctx={visualViewport:null,fetch:()=>new Promise(()=>{}),document:doc,navigator:{},location:{search:'',href:'http://localhost/',protocol:'http:'},screen:{},history:stub(),URL,URLSearchParams,localStorage:storage,sessionStorage:storage,console,performance,Image:stub(),innerWidth:390,innerHeight:844,devicePixelRatio:2,matchMedia:()=>stub({matches:false}),requestAnimationFrame:()=>1,cancelAnimationFrame(){},setTimeout:()=>1,clearTimeout(){},setInterval:()=>1,clearInterval(){},addEventListener(){},getComputedStyle:()=>stub(),ResizeObserver:stub(),crypto,TextEncoder,TextDecoder};
ctx.window=ctx;vm.createContext(ctx);
const html=fs.readFileSync('index.html','utf8');
const code=html.split('<script>').pop().split('</script>')[0].replace('splash();requestAnimationFrame(loop);','');
vm.runInContext(fs.readFileSync('lettres.js','utf8'),ctx);
const run=()=>{
 const tests=[],eq=(value,want,label)=>{if(value!==want)throw Error(label+' : '+value+' attendu '+want);tests.push(label)};
 const total=()=>S.xp+20*(S.lv-1)+9*(S.lv-1)*(S.lv-2);
 try{
  mode='play';TFRESH=false;S.intro=true;S.name='Noah';S.tuto=9;
  $('load').hidden=true;$('hud').hidden=false;S.hab.on=[];S.hab.plot={};
  S.ach={};S.xp=0;S.lv=1;S.lvrc=1;S.achV=3;delete S.xpLog;
  achInit();xpInit();eq(total(),0,'partie neuve');eq(!!S.xpLog,true,'initialisation');
  const tiers=ACHL[0].T;
  eq(tiers.map(a=>achRw(a).x).join(','),'15,50,150,450,1000','barème');
  delete S.xpLog;S.ach={};S.post={items:[],queue:[],wait:0};
  [20,12,6,3,1].forEach((n,j)=>ACHL.slice(0,n).forEach(l=>S.ach[l.T[j][0]]=1));
  const pending=ACHL[1].T[4];S.ach[pending[0]]=2;
  const letters=window.LETTRES;window.LETTRES=null;xpInit();
  eq(total(),4150,'42 succès');eq(S.lv,21,'niveau atteint');eq(S.slots,3,'troisième emplacement');
  eq(S.lvrc,21,'récompenses de niveau');eq(S.xpLog.note.count,42,'attente du courrier');
  window.LETTRES=letters;xpMail();eq(S.post.items.length,1,'lettre livrée');eq(postText(S.post.items[0]).includes('Noah'),true,'prénom');
  eq(S.post.items[0].body.replace(/\s/g,'').includes('4150'),true,'montant du courrier');
  eq(save(),true,'sauvegarde');S=loadSave();xpInit();eq(total(),4150,'reconnexion');eq(S.post.items.length,1,'pas de doublon');
  rwGive(rwAdd(achTake(pending)));eq(total(),5150,'palier en attente');eq(achTake(pending).length,0,'seconde réclamation');
  eq(dayChestRw().x,10,'coffre du jour');eq(semChestRw().x,30,'coffre de la semaine');
  const v={id:'h_essai'};let t=total();
  xpFriend(v,1,3);xpFriend(v,1,3);eq(total()-t,20,'amitié deux paliers sans doublon');
  xpWelcome(v.id);xpWelcome(v.id);eq(total()-t,40,'installation unique');
  S.home.lv=S.xpLog.house+1;xpHouse();xpHouse();eq(total()-t,70,'travaux uniques');
  const rare=FISH.find(a=>a[5]===4);S.dex={};dexAdd('f',rare,23);dexAdd('f',rare,24);eq(total()-t,90,'découverte légendaire unique');
  dexAdd('b',BUGS.find(a=>a[5]===1));eq(total()-t,95,'nouvel insecte');
  eq(!!xpNext(),true,'récompense suivante');
  xpFx.end=0;addXP(1);addXP(2);eq(xpFx.sum,3,'série de récoltes');
  eq(lvQ.to>lvQ.from+1,true,'plusieurs niveaux');
  const data=JSON.parse(JSON.stringify(S));eq(mendVillage(data,null).length,0,'validation');
  delete data.xpLog;eq(mendVillage(data,null).length,0,'ancienne partie saine');
  const base=total();delete S.xpLog;S.ach={};S.post.items=[];S.achV=2;
  S.ach[tiers[2][0]]=2;xpInit();eq(total()-base,150,'migration V2 palier acquis');
  eq(S.ach[tiers[3][0]],2,'migration V2 palier non réclamé');
  delete S.xpLog;S.achV=3;S.ach={};S.post.items=[];S.hab.plot.test=[3,4];
  S.home.lv=3;xpInit();t=total();xpWelcome('h_test');xpHouse();eq(total(),t,'pas de bonus sur les installations existantes');
  const all=ACHL.flatMap(l=>l.T);for(const a of all)S.ach[a[0]]=2;
  const preview=rwAdd(all.map(achRw));
  const r=rwAdd(all.flatMap(achTake));eq(r.x,preview.x,'aperçu du lot');rwGive(r);
  eq(total()-t,r.x,'réclamation groupée');
  eq(r.c,ACHL.length*117000,'pièces inchangées');
  eq(r.d,ACHL.length*113,'diamants inchangés');
  xpInit();eq(total()-t,r.x,'pas de rattrapage des paliers futurs');
  const reset=(lv,xp=0)=>{S.lv=lv;S.lvrc=lv;S.xp=xp;S.ach={};S.post.items=[];S.xpLog={homes:{},friends:{},house:S.home.lv};lvQ=null};
  reset(4);eq(xpNeed(4)+xpNeed(5),166,'coût du niveau 4 au 6');
  S.ach[tiers[4][0]]=2;xpInit();eq(S.lv,4,'aucun rattrapage pour un palier en attente');
  rwGive(rwAdd(achTake(tiers[4])));eq(S.lv,11,'Ultra au niveau 4');eq(S.xp,104,'reliquat au niveau 11');
  for(const lv of [30,40,75,100,200]){
   reset(lv,35);
   const ultra=achRw(tiers[4]);
   eq(ultra.x,xpNeed(lv)+xpNeed(lv+1),'Ultra au niveau '+lv);
   rwGive(rwAdd([ultra]));eq(S.lv,lv+2,'deux niveaux depuis '+lv);eq(S.xp,35,'jauge préservée '+lv);
  }
  reset(40,100);const batch=rwAdd([achRw(tiers[4]),achRw(tiers[4])]);
  eq(batch.x,2996,'deux Ultra en lot');rwGive(batch);eq(S.lv,44,'quatre niveaux');eq(S.xp,100,'reste du lot');
  eq(rwAdd([batch,{x:10}]).x,3006,'reçus cumulés');
  reset(9,96);S.post.items=[{id:'bilan_xp',body:'760 XP'}];
  [20,12,6,3,1].forEach((n,j)=>ACHL.slice(0,n).forEach(l=>S.ach[l.T[j][0]]=1));
  xpInit();eq(total(),4150,'v313 complément de 3390');eq(S.post.items.length,2,'courrier de complément');
  eq(S.post.items[0].body.replace(/\s/g,'').includes('3390'),true,'lettre du complément');
  const after=S.coins;eq(save(),true,'sauvegarde v314');S=loadSave();xpInit();
  eq(total(),4150,'complément unique');eq(S.coins,after,'aucun double versement');eq(S.post.items.length,2,'lettre unique');
  reset(40);S.ach[tiers[4][0]]=1;S.xpLog.note={count:1,x:120};t=total();xpInit();
  eq(total()-t,1342,'Ultra déjà encaissé');eq(S.post.items[0].body.replace(/\s/g,'').includes('1462'),true,'lettre différée fusionnée');
  document.body.dataset.test='OK '+tests.length+' '+tests.join(' | ');
 }catch(e){document.body.dataset.test='ECHEC '+tests.join(',')+' '+e.stack}
};
const start="S=freshState('france');P={x:22,z:14};vils=[];decos=[];S.hab={on:[],plot:{},got:{}};S.home={lv:1};S.wx='Soleil';";
vm.runInContext(code.slice(0,code.lastIndexOf('}'))+start+'('+run+')();}',ctx,{timeout:10000});
console.log(doc.body.dataset.test);if(!doc.body.dataset.test?.startsWith('OK'))process.exitCode=1;