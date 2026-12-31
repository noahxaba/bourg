// node tools/heros-h2-build.cjs depuis la racine du dépôt.
// H2.1 : les poses proviennent de SPR. Aucun membre de synthèse.
const fs=require('node:fs');
const raw=fs.readFileSync('index.html','utf8').match(/^const SPR=(.*);$/m)[1];
const {fr:source,pal,seq}=JSON.parse(raw);
const fr={},cycles={};
// Les rangées sont comptées depuis les pieds (1 = semelle).
// Chaque reprise conserve tout le haut de la pose, manches et mains comprises.
// Pour le profil on redessine les derniers pixels du pas avec les teintes de la pose.
const profil={
 '1_9':[11,[
  'qruplkmonttoo',
  'ouuommnqttttuq',
  '.qpnmmqqtighq',
  '.pq88upqigiq',
  '.pub57uqhiq',
  '.pgghhsqqp',
  '..qqqqq']],
 '1_10':[10,[
  '.qkknoomuurq',
  '.qtllnottsiq',
  'op87tuppdgto',
  'qgbstupqgiq',
  'qgghiiqpqp',
  'qqqqqq']],
 '1_11':[7,[
  '.qhttnoqollmqpuq',
  '.qgttuoqollmptrq',
  '.poiiupoolmnqthq',
  '...oqqouo7uoqhsq',
  '......uuhs7uppq',
  '......qgghirq',
  '.......qqqqq']],
 '1_12':[9,[
  '..pnklmpqmmu7qo',
  '.ooulmoqnlt7shq',
  'qsttumpopuutgsp',
  'qfhttoqqopsggq',
  'pihhrtqqqthhq',
  '.pqqqo...oqq']],
 '2_9':[11,[
  '..pqkkmq',
  '.qtlllq',
  '.q7668q',
  'otgrutq',
  'pgghiiq',
  '.qqqqq']],
 '2_10':[8,[
  '..qpotkklloo',
  '..qbsttlmqp',
  '.qhit7uo',
  '.qihs7uq',
  '..oshio',
  '...oqq']],
 '2_11':[9,[
  '..pllmonllkt7bu',
  '.outlmqpntutrhq',
  '.qt7uuqqopurhsp',
  'psgu7uq..oshhp',
  '.qhhhiuq...qop',
  '.oqqqqu']],
 '2_12':[8,[
  '...qtllmoqqmllm87ihtq',
  '.pottlmmp..qutopuiitq',
  'pibttuup.....qqqouqo',
  'pggsuuuq',
  'ptiisp',
  '..pqqq']]
};
function frame(k){
 const [w,h,ax,p]=source[k];
 return {w,h,ax,rows:p.match(new RegExp('.{'+w+'}','g'))};
}
function save(id,f,bob=0){
 const {w,h,ax,rows}=f;
 if(rows.length!==h||rows.some(r=>r.length!==w||/[^.0-9a-u]/.test(r)))throw Error(id);
 fr[id]=[w,h,ax,rows.join(''),bob];return id;
}
function reprise(f,key){
 const [x,lines]=profil[key];
 lines.forEach((s,i)=>f.rows[f.h-1-lines.length+i]=('.'.repeat(x)+s).padEnd(f.w,'.'));
}
// Déplacer la chaussure avec son liseré et conserver le pli au genou.
function lever(f,x,end,top,n){
 const orig=f.rows.slice();
 for(let y=f.h-top-1;y<f.h;y++){
  const r=orig[y],part=(orig[y+n]||'.'.repeat(f.w)).slice(x,end);
  f.rows[y]=r.slice(0,x)+part+r.slice(end);
 }
}
function inverse(f,centre,lignes){
 for(let y=f.h-lignes-1;y<f.h;y++){
  const r=f.rows[y];
  f.rows[y]=Array.from(r,(_,x)=>r[centre-x]||'.').join('');
 }
}
// Amorce du balancement : faire rentrer la main d'un pixel dans le sens
// du geste suivant, en conservant la bordure extérieure de la manche.
// [première ligne, dernière ligne, limite intérieure, côté]
const poignets={
 '1_9': [[12,10,19,1]], '1_11':[[12,10,18,1]], '1_12':[[11,9,10,-1]],
 '2_9':[[11,8,11,-1]], '2_10':[[13,10,21,1]], '2_12':[[12,10,19,1]],
 '1_0':[[13,11,10,-1]], '1_1':[[11,9,10,-1]],
 '2_0':[[12,10,19,1]], '2_1':[[12,10,10,-1]],
 '1_7':[[11,9,19,1]], '2_8':[[14,12,19,1]], '2_7':[[13,11,21,1]]
};
function balancer(f,k){
 for(const [haut,bas,x,cote] of poignets[k]||[]){
  for(let n=haut;n>=bas;n--){
   const y=f.h-1-n,r=f.rows[y];
   f.rows[y]=cote>0?r.slice(0,x-1)+r.slice(x)+'.':'.'+r.slice(0,x+1)+r.slice(x+2);
  }
 }
}
const pas={
 leftwalk:['1_9','1_10','1_11','1_12'],
 leftrun:['2_9','2_10','2_11','2_12'],
 downwalk:['1_0','1_1','1_0','1_1'],
 downrun:['2_0','2_1','2_0','2_1'],
 upwalk:['1_7','1_8','1_7','1_8'],
 uprun:['2_8','2_7','2_8','2_7']
};
for(const dir of ['down','left','up'])for(const action of ['walk','run']){
 const run=action==='run',name=dir+action,keys=seq[dir][action],pair=cycles[name]=[[],[]];
 for(let i=0;i<8;i++){
  const j=i>>1,old=keys.length===2?(i<4?keys[0]:'0_7'):keys[keys.length===3?[0,1,2,1][j]:j];
  pair[0].push(save(old+'_'+i,frame(old),Math.round(Math.abs(Math.sin(i*Math.PI/4))*(run?2:1))));
  const k=pas[name][j],f=frame(k);
  if(k==='1_1')f.ax--;
  if(i%2)balancer(f,k);
  if(dir==='left'){
   if(i%2)reprise(f,k);
   if(k==='2_9')f.ax--;
  }else if(dir==='down'){
   if(i%2){
    if(k==='1_0')lever(f,7,14,7,1);
    if(k==='1_1')lever(f,6,13,7,2);
    if(k==='2_0')lever(f,10,20,5,1);
    if(k==='2_1')lever(f,15,24,7,1);
   }
   if(i>=4)inverse(f,k==='1_1'?27:28,run?13:14);
  }else if(!run){
   const lift=[0,1,2,1][i%4];
   if(lift)lever(f,8,14,6,lift);
   if(i>=4)inverse(f,k==='1_7'?28:27,12);
  }else{
   if(i%2)lever(f,k==='2_8'?8:9,k==='2_8'?14:19,5,1);
   if(i>=4)inverse(f,26,k==='2_8'?16:15);
  }
  pair[1].push(save(name+i,f,run?[0,0,1,1][i%4]:0));
 }
}
// Le salut réutilise les deux gestes de joie du héros. Le bras se lève
// dans le dessin complet, sans combinaison de morceaux de poses différentes.
function cligne(f){
 for(const x of [9,18])for(const [y,s] of [[21,'aaa'],[22,'888'],[23,'aaa']]){
  const r=f.rows[y];f.rows[y]=r.slice(0,x)+s+r.slice(x+3);
 }
}
for(const dir of ['down','left','up']){
 const q=seq[dir],base=q.idle[0];
 for(const action of ['rest','wave','pick']){
  if(action==='wave'&&dir!=='down'||action==='pick'&&dir==='up')continue;
  const name=dir+action,pair=cycles[name]=[[],[]];
  for(let i=0;i<8;i++){
   const ref=action==='pick'?q.act[i>>1]:base;
   pair[0].push(save(ref,frame(ref)));
   const key=action==='wave'?['6_4','6_4','6_2','6_2','6_4','6_2','6_2','6_4'][i]:
    action==='pick'?q.act[[1,1,0,0,0,2,3,1][i]]:base;
   const f=frame(key);
   if(action==='rest'&&i>=2&&i<=4||action==='pick'&&i>=2&&i<=4){
    // Le buste descend d'un pixel, les semelles restent au sol.
    f.rows.splice(f.h-(action==='rest'?9:8),1);
    f.rows.unshift('.'.repeat(f.w));
   }
   if(action==='rest'&&dir==='down'&&i===3)cligne(f);
   pair[1].push(save(name+i,f,0));
  }
 }
}

for(const [name,[before,after]] of Object.entries(cycles)){
 if(before.length!==8||after.length!==8)throw Error(name);
 if(/walk|run/.test(name)&&new Set(after.map(id=>fr[id][3])).size!==8)throw Error(name);
 for(const id of after){
  const [w,h,ax,p,b]=fr[id];
  const pixels=new Set();
  for(let n=0;n<p.length;n++)if(p[n]!=='.'){
   const x=n%w-ax,y=48-h-b+Math.floor(n/w);
   if(Math.abs(x)>23||y<0||y>=51)throw Error(id);
   pixels.add(n);
  }
  // Aucun fragment isolé du personnage.
  const queue=[pixels.values().next().value];
  pixels.delete(queue[0]);
  for(const n of queue)for(const d of [1,-1,w,-w,w+1,w-1,-w+1,-w-1]){
   if(pixels.delete(n+d))queue.push(n+d);
  }
  if(pixels.size)throw Error('Pixels isolés : '+id);
 }
}
fs.writeFileSync('tools/heros-h2.js','// Généré par heros-h2-build.cjs depuis SPR.\nconst H2='+JSON.stringify({fr,pal,cycles})+';\n');
