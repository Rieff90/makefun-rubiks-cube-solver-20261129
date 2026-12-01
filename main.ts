import fs from'node:fs';
import path from'node:path';
const CF=[[8,9,20],[6,18,38],[0,36,47],[2,45,11],[29,26,15],[27,44,24],[33,53,42],[35,17,51]],EF=[[5,10],[7,19],[3,37],[1,46],[32,16],[28,25],[30,43],[34,52],[23,12],[21,41],[50,39],[48,14]],CC='URF UFL ULB UBR DFR DLF DBL DRB'.split(' '),EC='UR UF UL UB DR DF DL DB FR FL BL BR'.split(' '),BM=[[[3,0,1,2,4,5,6,7],[0,0,0,0,0,0,0,0],[3,0,1,2,4,5,6,7,8,9,10,11],[0,0,0,0,0,0,0,0,0,0,0,0]],[[4,1,2,0,7,5,6,3],[2,0,0,1,1,0,0,2],[8,1,2,3,11,5,6,7,4,9,10,0],[0,0,0,0,0,0,0,0,0,0,0,0]],[[1,5,2,3,0,4,6,7],[1,2,0,0,2,1,0,0],[0,9,2,3,4,8,6,7,1,5,10,11],[0,1,0,0,0,1,0,0,1,1,0,0]],[[0,1,2,3,5,6,7,4],[0,0,0,0,0,0,0,0],[0,1,2,3,5,6,7,4,8,9,10,11],[0,0,0,0,0,0,0,0,0,0,0,0]],[[0,2,6,3,4,1,5,7],[0,1,2,0,0,2,1,0],[0,1,10,3,4,5,9,7,8,2,6,11],[0,0,0,0,0,0,0,0,0,0,0,0]],[[0,1,3,7,4,5,2,6],[0,0,1,2,0,0,2,1],[0,1,2,11,4,5,6,10,8,9,3,7],[0,0,0,1,0,0,0,1,0,0,1,1]]],U8=n=>new Uint8Array(n),U16=n=>new Uint16Array(n),I32=n=>new Int32Array(n),I8=n=>new Int8Array(n),MN=[];
for(let f=0;f<6;f++)for(const s of['','2',"'"])MN.push('URFDLB'[f]+s);
const mul=(a,b)=>{const cp=U8(8),co=U8(8),ep=U8(12),eo=U8(12);for(let i=0;i<8;i++){const k=b[0][i];cp[i]=a[0][k];co[i]=(a[1][k]+b[1][i])%3}for(let i=0;i<12;i++){const k=b[2][i];ep[i]=a[2][k];eo[i]=a[3][k]^b[3][i]}return[cp,co,ep,eo]};
const invC=c=>{const cp=U8(8),co=U8(8),ep=U8(12),eo=U8(12);for(let i=0;i<8;i++){cp[c[0][i]]=i;co[c[0][i]]=(3-c[1][i])%3}for(let i=0;i<12;i++){ep[c[2][i]]=i;eo[c[2][i]]=c[3][i]}return[cp,co,ep,eo]};
const M18=[];
for(let f=0;f<6;f++){let c=[[0,1,2,3,4,5,6,7],[0,0,0,0,0,0,0,0],[0,1,2,3,4,5,6,7,8,9,10,11],[0,0,0,0,0,0,0,0,0,0,0,0]];for(let p=0;p<3;p++)M18.push(c=mul(c,BM[f]))}
const FROT=[17,16,15,14,13,12,11,10,9,20,23,26,19,22,25,18,21,24,2,5,8,1,4,7,0,3,6,36,37,38,39,40,41,42,43,44,51,48,45,52,49,46,53,50,47,29,32,35,28,31,34,27,30,33],CM={U:'R',R:'F',F:'U',D:'L',L:'B',B:'D'},rotF=s=>{const o=Array(54);for(let i=0;i<54;i++)o[FROT[i]]=CM[s[i]];return o.join('')};
const parseF=s=>{const cp=U8(8),co=U8(8),ep=U8(12),eo=U8(12);for(let i=0;i<8;i++){let o=0;while(s[CF[i][o]]!=='U'&&s[CF[i][o]]!=='D')o++;cp[i]=CC.indexOf(s[CF[i][o]]+s[CF[i][(o+1)%3]]+s[CF[i][(o+2)%3]]);co[i]=o}for(let i=0;i<12;i++){const a=s[EF[i][0]],b=s[EF[i][1]],idx=EC.indexOf(a+b);if(idx>=0){ep[i]=idx;eo[i]=0}else{ep[i]=EC.indexOf(b+a);eo[i]=1}}return[cp,co,ep,eo]};
const gTw=co=>{let x=0;for(let i=0;i<7;i++)x=x*3+co[i];return x},sTw=x=>{const co=U8(8);let s=0;for(let i=6;i>=0;i--){co[i]=x%3;s+=co[i];x=x/3|0}co[7]=(3-s%3)%3;return co};
const gFl=eo=>{let x=0;for(let i=0;i<11;i++)x=x*2+eo[i];return x},sFl=x=>{const eo=U8(12);let s=0;for(let i=10;i>=0;i--){eo[i]=x&1;s^=eo[i];x>>=1}eo[11]=s;return eo};
const CNK=Array.from({length:13},()=>I32(13));
for(let n=0;n<=12;n++){CNK[n][0]=1;for(let k=1;k<=n;k++)CNK[n][k]=CNK[n-1][k-1]+CNK[n-1][k]}
const gSl=ep=>{let a=0,k=4;for(let i=11;i>=0;i--){if(ep[i]>=8)k--;else if(k>0)a+=CNK[i][k-1]}return a},sSl=a=>{const ep=U8(12);let k=4,s=8,u=0;for(let i=11;i>=0;i--){if(k>0&&a>=CNK[i][k-1]){a-=CNK[i][k-1];ep[i]=u++}else if(k>0){ep[i]=s++;k--}else ep[i]=u++}return ep};
const p2i=(a,n)=>{let r=0;for(let i=0;i<n-1;i++){let c=0,v=a[i];for(let j=i+1;j<n;j++)if(a[j]<v)c++;r=(r+c)*(n-1-i)}return r},i2p=(idx,n,vo)=>{const o=U8(n),av=Array.from({length:n},(_,i)=>i+vo),ft=[1];for(let i=1;i<n;i++)ft[i]=ft[i-1]*i;for(let i=0;i<n;i++){const f=ft[n-1-i],q=idx/f|0;idx%=f;o[i]=av.splice(q,1)[0]}return o};
const gSlP=ep=>{const arr=U8(4);let t=0;for(let i=0;i<12;i++)if(ep[i]>=8)arr[t++]=ep[i];return gSl(ep)*24+p2i(arr,4)},sSlP=idx=>{const perm=i2p(idx%24,4,8),ep=sSl(idx/24|0);let t=0;for(let i=0;i<12;i++)if(ep[i]>=8)ep[i]=perm[t++];return ep};
const GF2={c:[5,4,7,6,1,0,3,2],e:[6,5,4,7,2,1,0,3,9,8,11,10],ef:0,mr:0,fm:[3,4,2,0,1,5]},GU4={c:[1,2,3,0,5,6,7,4],e:[1,2,3,0,5,6,7,4,9,10,11,8],ef:1,mr:0,fm:[0,2,4,3,5,1]},GLR={c:[1,0,3,2,5,4,7,6],e:[2,1,0,3,6,5,4,7,9,8,11,10],ef:0,mr:1,fm:[0,4,2,3,1,5]},compS=(a,b)=>{const c=U8(8),e=U8(12),fm=U8(6);for(let i=0;i<8;i++)c[i]=b.c[a.c[i]];for(let i=0;i<12;i++)e[i]=b.e[a.e[i]];for(let i=0;i<6;i++)fm[i]=b.fm[a.fm[i]];return{c,e,ef:a.ef^b.ef,mr:a.mr^b.mr,fm}},ID={c:[0,1,2,3,4,5,6,7],e:[0,1,2,3,4,5,6,7,8,9,10,11],ef:0,mr:0,fm:[0,1,2,3,4,5]},SYM=[];
for(let a=0;a<2;a++)for(let b=0;b<4;b++)for(let d=0;d<2;d++){let s=ID;if(a)s=compS(s,GF2);for(let k=0;k<b;k++)s=compS(s,GU4);if(d)s=compS(s,GLR);SYM.push(s)}
const symMul=U8(256),symInv=U8(16),symMv=U8(288);
for(let i=0;i<16;i++){for(let j=0;j<16;j++){const ab=compS(SYM[i],SYM[j]),idx=SYM.findIndex(s=>s.mr===ab.mr&&s.c.every((v,k)=>v===ab.c[k]));symMul[i*16+j]=idx;if(idx===0)symInv[i]=j}for(let m=0;m<18;m++)symMv[i*18+m]=SYM[i].fm[m/3|0]*3+(SYM[i].mr?2-m%3:m%3)}
const twM=U16(2187*18),flM=U16(2048*18),slM=U16(495*18),cpM18=U16(40320*18),slpM18=U16(11880*18),twC=U16(2187*16),slC=U16(495*16);
for(let i=0;i<2187;i++){const co=sTw(i);for(let m=0;m<18;m++){const b=M18[m],n=U8(8);for(let j=0;j<8;j++)n[j]=(co[b[0][j]]+b[1][j])%3;twM[i*18+m]=gTw(n)}for(let s=0;s<16;s++){const sy=SYM[s],n=U8(8);for(let j=0;j<8;j++)n[sy.c[j]]=sy.mr?(3-co[j])%3:co[j];twC[i*16+s]=gTw(n)}}
for(let i=0;i<2048;i++){const eo=sFl(i);for(let m=0;m<18;m++){const b=M18[m],n=U8(12);for(let j=0;j<12;j++)n[j]=eo[b[2][j]]^b[3][j];flM[i*18+m]=gFl(n)}}
for(let i=0;i<495;i++){const ep=sSl(i);for(let m=0;m<18;m++){const b=M18[m],n=U8(12);for(let j=0;j<12;j++)n[j]=ep[b[2][j]];slM[i*18+m]=gSl(n)}for(let s=0;s<16;s++){const sy=SYM[s],n=U8(12);for(let j=0;j<12;j++)n[sy.e[j]]=ep[j];slC[i*16+s]=gSl(n)}}
for(let i=0;i<40320;i++){const p=i2p(i,8,0);for(let m=0;m<18;m++){const b0=M18[m][0],n=U8(8);for(let j=0;j<8;j++)n[j]=p[b0[j]];cpM18[i*18+m]=p2i(n,8)}}
for(let i=0;i<11880;i++){const ep=sSlP(i);for(let m=0;m<18;m++){const b2=M18[m][2],n=U8(12);for(let j=0;j<12;j++)n[j]=ep[b2[j]];slpM18[i*18+m]=gSlP(n)}}
const r2s=I32(495*2048).fill(-1),repR=I32(64430),sSym=U16(64430),neo=U8(12);let nCls=0;
for(let sl=0;sl<495;sl++){const ep=sSl(sl),efM=U16(16);for(let s=0;s<16;s++)if(SYM[s].ef){const sy=SYM[s];let mk=0;for(let j=0;j<12;j++)if((j>=8)!==(ep[j]>=8)){const nj=sy.e[j];if(nj<11)mk|=1<<10-nj}efM[s]=mk}for(let fl=0;fl<2048;fl++){const raw=sl*2048+fl;if(r2s[raw]!==-1)continue;const cls=nCls++;repR[cls]=raw;const eo=sFl(fl);let ss=0;for(let s=0;s<16;s++){const sy=SYM[s],nsl=slC[sl*16+s];let nfl=0;for(let j=0;j<12;j++)neo[sy.e[j]]=eo[j];for(let j=0;j<11;j++)nfl=nfl<<1|neo[j];nfl^=efM[s];const nr=nsl*2048+nfl;if(nr===raw)ss|=1<<s;if(r2s[nr]===-1)r2s[nr]=cls<<4|symInv[s]}sSym[cls]=ss}}
const fsM=I32(nCls*18);
for(let c=0;c<nCls;c++){const raw=repR[c],so=(raw/2048|0)*18,fo=(raw&2047)*18,co=c*18;for(let m=0;m<18;m++)fsM[co+m]=r2s[slM[so+m]*2048+flM[fo+m]]}
const prun=U8(nCls*2187+1>>1).fill(0xaa),setP=(i,v)=>{const b=i>>1;prun[b]=i&1?prun[b]&15|v<<4:prun[b]&240|v},getP=i=>i&1?prun[i>>1]>>4:prun[i>>1]&15;
setP(0,0);let q0=[0];
for(let d=0;d<=6;d++){const nd=d+1,q1=[];for(let qi=0;qi<q0.length;qi++){const idx=q0[qi],c=idx/2187|0,tw=idx%2187,fmo=c*18,two=tw*18;for(let m=0;m<18;m++){const fs=fsM[fmo+m],nc=fs>>>4,ntw=twC[twM[two+m]*16+(fs&15)],ni=nc*2187+ntw;if(getP(ni)===10){setP(ni,nd);q1.push(ni);const ss=sSym[nc];if(ss!==1)for(let s=1;s<16;s++)if(ss>>s&1){const ni2=nc*2187+twC[ntw*16+s];if(getP(ni2)===10){setP(ni2,nd);q1.push(ni2)}}}}}q0=q1}
q0=null;
for(let d=7;d<=8;d++){const nd=d+1;for(let c=0;c<nCls;c++){const base=c*2187,fmo=c*18;for(let tw=0;tw<2187;tw++){const idx=base+tw;if(getP(idx)!==d)continue;const two=tw*18;for(let m=0;m<18;m++){const fs=fsM[fmo+m],nc=fs>>>4,ntw=twC[twM[two+m]*16+(fs&15)],ni=nc*2187+ntw;if(getP(ni)===10){setP(ni,nd);const ss=sSym[nc];if(ss!==1)for(let s=1;s<16;s++)if(ss>>s&1){const ni2=nc*2187+twC[ntw*16+s];if(getP(ni2)===10)setP(ni2,nd)}}}}}}
const P2M=[0,1,2,4,7,9,10,11,13,16],P2F=P2M.map(m=>m/3|0),cpM=U16(40320*10),epM=U16(40320*10),spM=U8(240);
for(let i=0;i<40320;i++){const p=i2p(i,8,0);for(let k=0;k<10;k++){cpM[i*10+k]=cpM18[i*18+P2M[k]];const b2=M18[P2M[k]][2],ne=U8(8);for(let j=0;j<8;j++)ne[j]=p[b2[j]];epM[i*10+k]=p2i(ne,8)}}
for(let i=0;i<24;i++)for(let k=0;k<10;k++)spM[i*10+k]=slpM18[i*18+P2M[k]];
const pCp=U8(40320*24).fill(255),pEp=U8(40320*24).fill(255),bfs2=(t,mA)=>{t[0]=0;const q=I32(40320*24);let h=0,tl=1;while(h<tl){const idx=q[h++],d=t[idx]+1,ao=(idx/24|0)*10,bo=idx%24*10;for(let k=0;k<10;k++){const ni=mA[ao+k]*24+spM[bo+k];if(t[ni]===255){t[ni]=d;q[tl++]=ni}}}};
bfs2(pCp,cpM);bfs2(pEp,epM);
const UF=[[0,1,2,3,4,5],[2,0,1,5,3,4],[1,2,0,4,5,3]],N1=Array.from({length:7},(_,l)=>I8(18).map((_,m)=>m).filter(m=>{const f=m/3|0;return l===6||f!==l&&f!==l-3})),N1L=Array.from({length:7},(_,l)=>N1[l].filter(m=>{const f=m/3|0;return f!==0&&f!==3&&m%3!==1})),N2=Array.from({length:7},(_,l)=>I8(10).map((_,k)=>k).filter(k=>{const f=P2F[k];return l===6||f!==l&&f!==l-3})),NG1=[3,5,6,8,12,14,15,17],sp=I8(32),sufBuf=I8(6),be0=U8(12),be1=U8(12),SOLVED='UUUUUUUUURRRRRRRRRFFFFFFFFFDDDDDDDDDLLLLLLLLLBBBBBBBBB';
function solve(facelets,maxN){
  if(facelets===SOLVED)return{mv:[],nd:0};
  const baseC=[];let fstr=facelets;
  for(let ax=0;ax<3;ax++){const c=parseF(fstr);baseC.push({ax,dir:0,c},{ax,dir:1,c:invC(c)});fstr=rotF(fstr)}
  let best=null,bL=22,nd=0,curB=maxN,p2E=0,curAx=0,curDir=0,curSlen=0,curCube=null;
  const rec=len=>{const tot=len+curSlen;if(tot>=bL)return;const raw=Array(tot);for(let i=0;i<len;i++)raw[i]=sp[i];for(let i=0;i<curSlen;i++)raw[len+i]=sufBuf[curSlen-1-i];const o=Array(tot),uf=UF[curAx];if(!curDir)for(let i=0;i<tot;i++){const m=raw[i];o[i]=uf[m/3|0]*3+m%3}else for(let i=0;i<tot;i++){const m=raw[tot-1-i];o[i]=uf[m/3|0]*3+(2-m%3)}best=o;bL=tot};
  function p2(dep,tg,cp,ep,slp,lf){if(++nd>p2E)return true;if(tg===0){rec(dep);return true}const rm=tg-1,nx=N2[lf];for(let i=0;i<nx.length;i++){const k=nx[i],nc=cpM[cp*10+k],ns=spM[slp*10+k];if(pCp[nc*24+ns]>rm)continue;const ne=epM[ep*10+k];if(pEp[ne*24+ns]>rm)continue;sp[dep]=P2M[k];if(p2(dep+1,rm,nc,ne,ns,P2F[k]))return true;if(nd>p2E)return true}return false}
  function entP2(d1,cp,slp,lf){const hC=pCp[cp*24+slp],mx=Math.min(bL-1-d1-curSlen,best?10:12);if(hC>mx)return;let ep=be0,ne=be1;ep.set(curCube[2]);for(let i=0;i<d1;i++){const b2=M18[sp[i]][2];for(let j=0;j<12;j++)ne[j]=ep[b2[j]];const t=ep;ep=ne;ne=t}const ei=p2i(ep,8),hE=pEp[ei*24+slp],h0=hC>hE?hC:hE;if(h0>mx)return;p2E=Math.min(curB,nd+(best?500:20000));for(let d2=h0;d2<=mx;d2++){if(d1+d2+curSlen>=bL)break;if(p2(d1,d2,cp,ei,slp,lf))break;if(nd>p2E)break}}
  function p1(dep,tg,cls,sym,tw,cp,slp,lf){if(++nd>curB)return;if(tg===0){entP2(dep,cp,slp,lf);return}const rm=tg-1,nx=rm===0?N1L[lf]:N1[lf],so=sym*18,co=cls*18,to=tw*18,cpo=cp*18,slpo=slp*18;for(let i=0;i<nx.length;i++){const m=nx[i],sm=symMv[so+m],fx=fsM[co+sm],nc=fx>>>4,ds=fx&15,ntw=twC[twM[to+sm]*16+ds];if(getP(nc*2187+ntw)>rm)continue;sp[dep]=m;p1(dep+1,rm,nc,symMul[sym*16+ds],ntw,cpM18[cpo+m],slpM18[slpo+m],m/3|0);if(nd>curB||dep+curSlen>=bL-1)return}}
  function rSuf(cur,dep,tSuf,lf,minD1,maxD1,stopL){if(nd>=curB||bL<=stopL)return;if(dep===tSuf){const r=r2s[gSl(cur[2])*2048+gFl(cur[3])],cls=r>>>4,sym=r&15,tw=twC[gTw(cur[1])*16+sym],h0=getP(cls*2187+tw);if(h0<=maxD1){curCube=cur;const cp0=p2i(cur[0],8),slp0=gSlP(cur[2]);for(let d1=h0>minD1?h0:minD1;d1<=maxD1&&nd<curB&&bL>stopL&&d1+curSlen<bL;d1++)p1(0,d1,cls,sym,tw,cp0,slp0,6)}return}const isL=dep===tSuf-1,mvs=isL?NG1:N1[lf];for(let i=0;i<mvs.length&&nd<curB&&bL>stopL;i++){const m=mvs[i],f=m/3|0;if(isL&&lf<6&&(f===lf||f===lf-3))continue;sufBuf[dep]=m;rSuf(mul(M18[m],cur),dep+1,tSuf,f,minD1,maxD1,stopL)}}
  const tier=(sL,mn,mx,st,cap)=>{if(bL<=st||nd>=maxN)return;curSlen=sL;curB=cap?Math.min(maxN,nd+cap):maxN;for(let bi=0;bi<6&&nd<curB&&bL>st;bi++){const b=baseC[bi];curAx=b.ax;curDir=b.dir;rSuf(b.c,0,sL,6,mn,mx,st)}};
  tier(0,0,11,14,0);tier(1,0,10,14,0);tier(2,0,9,14,0);tier(3,0,9,15,0);
  tier(0,12,12,15,0);tier(1,11,11,15,0);tier(2,10,10,15,0);tier(3,10,10,16,0);tier(4,0,9,16,0);
  tier(2,11,11,17,0);tier(1,12,12,17,0);tier(0,13,13,17,0);tier(0,14,14,17,0);tier(3,11,11,17,0);
  tier(0,13,13,16,18e5);tier(1,12,12,16,15e5);
  return{mv:best??[],nd};
}
const inDir=process.env.MAKEFUN_INPUT_DIR,outDir=process.env.MAKEFUN_OUTPUT_DIR;
const ids=fs.readdirSync(inDir).filter(d=>fs.existsSync(path.join(inDir,d,'cube.txt'))).sort();
let remB=55e6;
for(let i=0;i<ids.length;i++){
  const id=ids[i],fl=fs.readFileSync(path.join(inDir,id,'cube.txt'),'utf8').trim();
  const{mv,nd}=solve(fl,Math.floor(remB/(ids.length-i)));
  remB=Math.max(0,remB-nd);
  fs.mkdirSync(path.join(outDir,id),{recursive:true});
  fs.writeFileSync(path.join(outDir,id,'solution.txt'),mv.map(m=>MN[m]).join(' ')+'\n');
}