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
  eq(tiers.map(a=>achRw(a).x).join(','),'5,15,30,60,120','barème');
  delete S.xpLog;S.ach={};S.post={items:[],queue:[],wait:0};
  [20,12,6,3,1].forEach((n,j)=>ACHL.slice(0,n).forEach(l=>S.ach[l.T[j][0]]=1));
  const pending=ACHL[1].T[4];S.ach[pending[0]]=2;
  const letters=window.LETTRES;window.LETTRES=null;xpInit();
  eq(total(),760,'42 succès');eq(S.lv,9,'niveau atteint');eq(S.slots,3,'troisième emplacement');
  eq(S.lvrc,9,'récompenses de niveau');eq(S.xpLog.note.count,42,'attente du courrier');
  window.LETTRES=letters;xpMail();eq(S.post.items.length,1,'lettre livrée');eq(postText(S.post.items[0]).includes('Noah'),true,'prénom');
  eq(S.post.items[0].body.includes('760'),true,'montant du courrier');
  eq(save(),true,'sauvegarde');S=loadSave();xpInit();eq(total(),760,'reconnexion');eq(S.post.items.length,1,'pas de doublon');
  rwGive(rwAdd(achTake(pending)));eq(total(),880,'palier en attente');eq(achTake(pending).length,0,'seconde réclamation');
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
  S.ach[tiers[2][0]]=2;xpInit();eq(total()-base,30,'migration V2 palier acquis');
  eq(S.ach[tiers[3][0]],2,'migration V2 palier non réclamé');
  delete S.xpLog;S.achV=3;S.ach={};S.post.items=[];S.hab.plot.test=[3,4];
  S.home.lv=3;xpInit();t=total();xpWelcome('h_test');xpHouse();eq(total(),t,'pas de bonus sur les installations existantes');
  const all=ACHL.flatMap(l=>l.T);for(const a of all)S.ach[a[0]]=2;
  const r=rwAdd(all.flatMap(achTake));rwGive(r);
  eq(total()-t,ACHL.length*230,'réclamation groupée');
  eq(r.c,ACHL.length*117000,'pièces inchangées');
  eq(r.d,ACHL.length*113,'diamants inchangés');
  xpInit();eq(total()-t,ACHL.length*230,'pas de rattrapage des paliers futurs');
  document.body.dataset.test='OK '+tests.length+' '+tests.join(' | ');
 }catch(e){document.body.dataset.test='ECHEC '+tests.join(',')+' '+e.stack}
};
const start="S=freshState('france');P={x:22,z:14};vils=[];decos=[];S.hab={on:[],plot:{},got:{}};S.home={lv:1};S.wx='Soleil';";
vm.runInContext(code.slice(0,code.lastIndexOf('}'))+start+'('+run+')();}',ctx,{timeout:10000});
console.log(doc.body.dataset.test);if(!doc.body.dataset.test?.startsWith('OK'))process.exitCode=1;