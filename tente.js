/* ===== Installation de la tente : la scène du premier jour =====
   Que du dessin et du rythme ici. Le jeu marche sans ce fichier : la tente apparaît alors d'un coup, comme avant.
   Dans index.html, section « Installation de la tente » : tentShow(fin) joue la scène devant la tente déjà posée, puis appelle fin().
   Rien n'est sauvegardé, aucune règle du jeu n'est ici (ni S.tuto, ni S.vr, ni récompense).

   Le tissu est la vraie tente du jeu : chaque colonne de son dessin est pliée, soulevée puis tendue. À la fin, il ne reste que ce dessin, au pixel près.
   Ordre : le rouleau tombe, se déroule, la poutre glisse sous la toile, quatre piquets, on tire sur la corde et le faîte monte,
   la toile claque, les pans de devant se ferment, la tente s'assoit, le personnage se retourne, content.
   Repères du dessin : 1 case = 32 px de large, 21 px de profondeur, 24 px de haut ; (OX, OY) = le milieu de la tente au sol. */
window.TENTE=(()=>{
const W=128,H=124,OX=62,OY=74,ZB=18,RH=38;/* demi-profondeur de la toile et montée du bord au faîte, en pixels */
/* le rythme, en secondes */
const T={land:.24,roll:.3,flat:.68,beam:.68,beam1:.92,peg:[.8,.88,.96,1.04],pull:1.08,up:1.52,snap:1.54,shut:1.84,turn:1.7,still:2.16,end:2.36},SOFT=.5;
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,seg=(t,a,b)=>cl((t-a)/(b-a)),io=u=>u*u*(3-2*u),out=u=>1-(1-u)**3;
const rnd=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v)};
const VI=[58,44,92],CR=[255,244,214],mixc=(c,k)=>{const q=k<0?VI:CR,a=Math.abs(k);return[c[0]+(q[0]-c[0])*a,c[1]+(q[1]-c[1])*a,c[2]+(q[2]-c[2])*a]};
const WOOD=['#c89a62','#9a7048','#5a3a28'].map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))),DARK=[58,36,56],ROPE=[255,236,196],ROPE_D=[138,98,72];
const cnv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
/* met le dessin d'une tente dans le cadre de la scène */
function grab(s){const[c,g]=cnv(W,H);g.drawImage(s.c,Math.round(OX-s.ax),Math.round(OY-s.ay));return g.getImageData(0,0,W,H).data}

/* s = la tente du jeu, bare = la même sans neige */
function make(s,bare){
 const B=grab(bare),F=grab(s),top=new Int16Array(W).fill(-1),bot=new Int16Array(W).fill(-1),edge=new Int16Array(W),h0=new Float32Array(W);let x0=W,x1=0;
 for(let x=0;x<W;x++){for(let y=0;y<H;y++)if(B[(y*W+x)*4+3]){if(top[x]<0)top[x]=y;bot[x]=y}
  if(top[x]<0)continue;if(bot[x]-top[x]<16){/* le petit piquet, à côté de la toile */continue}
  x0=Math.min(x0,x);x1=Math.max(x1,x)}
 const mid=(x0+x1)/2,hw=(x1-x0)/2;
 for(let x=x0;x<=x1;x++){const u=cl((Math.abs(x-mid)-3)/(hw-3));h0[x]=5+RH*(1-u);edge[x]=Math.min(bot[x],Math.round(OY+17+1-h0[x]+4))}
 /* couleur moyenne de la toile, pour le rouleau */
 let r=0,gg=0,b=0,n=0;for(let x=x0+4;x<mid-6;x++)for(let y=top[x]+3;y<edge[x]-5;y++){const k=(y*W+x)*4;r+=B[k];gg+=B[k+1];b+=B[k+2];n++}
 const cloth=[r/n,gg/n,b/n],[c,g]=cnv(W,H),im=g.createImageData(W,H),D=im.data,[sc,sg]=cnv(W+30,H),sim=sg.createImageData(W+30,H),SD=sim.data,hs=new Float32Array(W*40);
 const put=(x,y,q)=>{x|=0;y|=0;if(x<0||y<0||x>=W||y>=H)return;const k=(y*W+x)*4;D[k]=q[0];D[k+1]=q[1];D[k+2]=q[2];D[k+3]=255};
 const hgt=(x,q,v)=>{if(x>=0&&x<W&&q>=0&&q<40&&hs[q*W+x]<v)hs[q*W+x]=v};
 const spr={c,w:W,h:H,ax:OX,ay:OY,sh:{c:sc,ax:OX,ay:OY}};
 const line=(ax,ay,bx,by,sag,q,q2)=>{const m=Math.max(1,Math.abs(bx-ax),Math.abs(by-ay)+sag);for(let i=0;i<=m;i++){const u=i/m,x=ax+(bx-ax)*u,y=ay+(by-ay)*u+sag*4*u*(1-u);put(x,y+1,q2);put(x,y,q)}};

 /* la toile à l'instant t : hauteur (px) d'un point ; u = 0 au faîte, 1 au bord ; q = 0 au fond, 1 devant */
 function shape(t){
  const lift=(a,b)=>{const u=seg(t,a,b);return u<1?io(u)**.8*1.05:1+.05*Math.exp(-(t-b)*9)*Math.cos((t-b)*24)},
   mf=t<T.pull?0:lift(T.pull,T.up),mb=t<T.pull+.09?0:lift(T.pull+.09,T.up+.05),tight=out(seg(t,T.snap,T.snap+.14)),
   ring=t>T.snap?Math.exp(-(t-T.snap)*6.5)*(t<T.still-.06?1:0):0,beam=2.6*(1-seg(t,T.pull,T.up));
  return{mf,mb,tight,ring,beam,bq:io(seg(t,T.beam,T.beam1)),y(x,q){
   const d=(x-mid)/hw,u=Math.abs(d),m=mb+(mf-mb)*q,sl=1-Math.hypot(.766,1.22*Math.min(1,m))/1.44,k=sl*(1-tight);
   let y=1+(h0[x]-1)*m;
   y-=(k*26*Math.sqrt(cl(m))+(1-tight)*2.2*cl(m*1.4))*4*u*(1-u);/* le tissu pend entre le faîte et le bord */
   y+=k*(6.2*Math.max(0,Math.sin(x*.52+q*4.2+Math.sin(q*7+x*.13)*1.3))+3.4*Math.max(0,Math.sin(q*13-x*.27+t*7*cl(m*5))))*(.35+.65*(1-u*u));/* les plis */
   if(q>=1-this.bq)y+=beam*Math.exp(-(((x-mid)/3.4)**2));/* la poutre sous la toile */
   if(ring)y+=ring*2.1*Math.sin(u*7+q*2-(t-T.snap)*30)*4*u*(1-u);/* l'onde quand la toile se tend */
   return Math.max(.6,y)}}}

 function draw(t,o){
  D.fill(0);hs.fill(0);
  const S=shape(t),un=io(seg(t,T.roll,T.flat)),bundled=t<T.roll,flying=seg(t,0,T.land),rho=2+7*Math.sqrt(1-un),rx=x0+8+(x1-x0-6)*un,lim=t<T.roll?-1:t<T.flat?rx:W,shut=io(seg(t,T.snap+.02,T.shut)),low=1-cl(S.mf);
  /* la toile, colonne par colonne, du fond vers l'avant */
  for(let x=x0;x<=x1&&x<lim;x++){
   const n=edge[x]-top[x],lit=x<mid;let last=-99,f=0;
   for(let i=0;i<=n;i++){const q=i/n,y=S.y(x,q),r=top[x]+i+Math.round(h0[x]-y),k=((top[x]+i)*W+x)*4;let c=[B[k],B[k+1],B[k+2]];
    if(i>0&&x>x0&&x<x1){/* lumière en haut à gauche : ce qui monte vers la droite s'éclaire */
     const sl=(S.y(x+1,q)-S.y(x-1,q)-(h0[x+1]-h0[x-1])*cl(S.mf))/2;
     let a=(lit?.05:.15)*low+cl(sl*.17,-.2,.2);a=Math.round(a/.075)*.075;if(a)c=mixc(c,a)}
    if(last>-99&&r>last+1)for(let v=last+1;v<r;v++)put(x,v,c);put(x,r,c);last=r;f=r;hgt(x,Math.round(q*36)+1,y)}
   /* devant : charpente visible, puis les deux pans se ferment vers la porte */
   const b=bot[x],d=Math.abs(x-mid),shown=d>=hw*(1-shut)||S.mf<.03,m=b-edge[x];
   for(let r=f+1;r<=b;r++){let c;const k=((edge[x]+Math.max(1,Math.round((r-f)*m/Math.max(1,b-f))))*W+x)*4;
    if(shown||r===b)c=B[k+3]?[B[k],B[k+1],B[k+2]]:DARK;
    else{const e=r-f;c=d<1.6?WOOD[x<mid?0:1]:e<3?WOOD[x<mid?0:1]:e===3?WOOD[2]:d>=1.6&&d<2.6?WOOD[2]:DARK;if(shut>0&&d>=hw*(1-shut)-1.2)c=mixc(cloth,-.35)}
    put(x,r,c)}
  }
  /* piquets : ils tombent, puis deux coups les enfoncent */
  if(S.mf<.35)[[x0+2,16],[x1-2,16],[x0+3,-12],[x1-3,-12]].forEach(([x,z],i)=>{const a=T.peg[i];if(t<a-.1)return;const dr=seg(t,a-.1,a),up=(1-dr*dr)*13,sk=t<a?0:t<a+.07?2:4;
   for(let j=0;j<8-sk;j++){const y=OY+z-up-j;put(x-1,y,WOOD[2]);put(x,y,WOOD[0]);put(x+1,y,j===7-sk?WOOD[0]:WOOD[1]);put(x+2,y,WOOD[2])}for(let j=-1;j<3;j++)put(x+j,OY+z-up-8+sk,WOOD[2])});
  /* le piquet de la vraie tente */
  if(t>=T.peg[1])for(let x=x1+1;x<W;x++)for(let y=0;y<H;y++){const k=(y*W+x)*4;if(B[k+3])put(x,y,[B[k],B[k+1],B[k+2]])}
  /* la poutre du faîte glisse sous la toile */
  if(t>T.beam-.14&&S.bq<1){const len=(1-S.bq)*36*(.5+.5*seg(t,T.beam-.14,T.beam-.04)),y0=OY+ZB-1-Math.round((1-seg(t,T.beam-.14,T.beam-.02)**2)*12);for(let j=0;j<len;j++)for(let e=-2;e<=2;e++)put(mid+e,y0+j-1,WOOD[Math.abs(e)>1?2:e<0?0:1]);for(let e=-1;e<=1;e++){put(mid+e,y0+len-1,WOOD[0]);put(mid+e,y0+len,WOOD[1])}put(mid-2,y0+len,WOOD[2]);put(mid+2,y0+len,WOOD[2]);for(let e=-1;e<=1;e++)put(mid+e,y0+len+1,WOOD[2])}
  /* le rouleau */
  if(t<T.flat+.05){const u=flying,air=t<T.land?(1-u)*24+Math.sin(u*Math.PI)*12:0,sq=t<T.land?0:Math.sin(seg(t,T.land,T.roll)*Math.PI)*2,cx=rx+(o.from-rx)*(1-u)*(1-u),z1=.55+.45*cl(u*2),R=rho,zb=ZB*z1,cy=OY+(1-u)*8;
   const lx=R+sq;for(let dx=-Math.ceil(lx);dx<=Math.ceil(lx);dx++){const e=Math.abs(dx)/(lx+.4);if(e>1)continue;const v=Math.sqrt(1-e*e)*(R-sq*.6),yt=R-sq*.6+v,yb=R-sq*.6-v,x=Math.round(cx+dx);
     const rim=e>.86;for(let r=Math.round(cy-zb-yt-air);r<=Math.round(cy+zb-yt-air);r++){const q=(r-(cy-zb-yt-air))/(2*zb);let c=mixc(cloth,rim?-.5:-dx/lx*.22+.04);if(r===Math.round(cy-zb-yt-air))c=mixc(cloth,-.5);if(R>6&&un<.12&&!rim&&(Math.abs(q-.24)<.045||Math.abs(q-.76)<.045))c=ROPE_D;put(x,r,c)}
     for(let r=Math.round(cy+zb-yt-air)+1;r<=Math.round(cy+zb-yb-air);r++){const yy=(cy+zb-R-air)-r,d=Math.hypot(dx,yy),w=(d+Math.atan2(yy,dx)*.48-un*9+90)%3;put(x,r,d>R-1?mixc(cloth,-.5):w<1?mixc(cloth,-.32):mixc(cloth,.2))}
     for(let q=Math.round(19-zb);q<=19+zb;q++)hgt(x,q,yt+air*.2)}}
  /* la corde qui tire le faîte */
  if(o.rope&&t>T.pull-.12&&t<T.snap+.24){const g=seg(t,T.snap+.04,T.snap+.24),k=seg(t,T.pull-.12,T.pull),y=OY+ZB-2-S.y(Math.round(mid),1);const[ex,ey]=o.rope;line(mid,y+g*10,mid+(ex-mid)*k*(1-g*.2),y+(ey-y)*k+g*8,(1-k)*5+g*12+(t<T.pull+.06?2:0),ROPE,ROPE_D)}
  /* la tente s'assoit : elle penche d'un ou deux pixels, puis plus du tout */
  if(t>T.snap&&t<T.still-.05){const a=2.2*Math.exp(-(t-T.snap)*5)*Math.sin((t-T.snap)*22);if(Math.abs(a)>.4){const R=new Uint8ClampedArray(W*4);for(let y=0;y<OY+14;y++){const d=Math.round(a*(1-y/(OY+14))*1.7);if(!d)continue;const k=y*W*4;R.set(D.subarray(k,k+W*4));for(let x=0;x<W;x++){const p=cl(x-d,0,W-1)*4;for(let j=0;j<4;j++)D[k+x*4+j]=R[p+j]}}}}
  /* neige : la poussière blanche retombe sur la toile, flocon après flocon */
  if(bare!==s&&t>T.snap+.12){const v=seg(t,T.snap+.12,T.still-.03)*1.15;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=(y*W+x)*4;if(F[k+3]&&(F[k]!==B[k]||F[k+1]!==B[k+1]||F[k+2]!==B[k+2]||!B[k+3])&&(v>=1||rnd(x>>1,y>>1)*.6+Math.abs(x-mid)/hw*.55<v))put(x,y,[F[k],F[k+1],F[k+2]])}}
  g.putImageData(im,0,0);shadow();return spr}

 /* ombre au sol, avec la même lumière que les bâtiments : elle grandit avec la toile */
 function shadow(){SD.fill(0);const w=W+30;for(let q=0;q<40;q++)for(let x=0;x<W;x++){const v=hs[q*W+x];if(v<=0)continue;for(let a=0;;a+=1.6){const e=Math.min(a,v),X=Math.floor(x+e*.6),Y=Math.floor(OY+q-19+e*.2625);for(let j=0;j<2;j++)for(let i=0;i<2;i++){const k=((Y+j)*w+X+i)*4;if(X+i<w&&Y+j<H){SD[k]=58;SD[k+1]=44;SD[k+2]=92;SD[k+3]=255}}if(a>=v)break}}sg.putImageData(sim,0,0)}

 /* mouvements réduits : la tente monte doucement en transparence, rien ne bouge */
 const[fc,fg]=cnv(s.c.width,s.c.height),[fsc,fsg]=cnv(s.sh.c.width,s.sh.c.height),fade={c:fc,w:s.w,h:s.h,ax:s.ax,ay:s.ay,sh:{...s.sh,c:fsc}};
 function soft(t){const a=seg(t,0,SOFT);for(const[q,i]of[[fg,s.c],[fsg,s.sh.c]]){q.clearRect(0,0,i.width,i.height);q.globalAlpha=a;q.drawImage(i,0,0)}return fade}
 return{draw,soft}}
return{T,SOFT,OX,OY,make}})();
