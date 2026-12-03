import{mkdirSync as M,readdirSync as D,readFileSync as R,writeFileSync as W}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',
{exp:E,max:X,tanh:T}=Math,G=Float64Array,
F=new G(4e3),B=new G(4e3),D1=new G(80),w1=new G(80),w0=new G(80),
sig=z=>1/(1+E(-z)),
chk=(g,s,t,n,c)=>{let j=0,r=0;for(let i=0;i<n;i++)if(g[s+i*t])r++;else if(r){if(c[j++]!==r)return 0;r=0}return r&&c[j++]!==r?0:j===c.length},
ok=(W,H,r,c,g)=>{for(let y=0;y<H;y++)if(!chk(g,y*W,1,W,r[y]))return 0;for(let x=0;x<W;x++)if(!chk(g,x,W,H,c[x]))return 0;return 1},
dp=(n,c,p,o)=>{const k=c.length;if(!k)return o.fill(0,0,n);for(let i=0;i<n;i++){let v=p[i];v=v<1e-4?1e-4:v>1-1e-4?1-1e-4:v;const q=1-v,m=v>q?v:q;w1[i]=v/m;w0[i]=q/m}w1[n]=0;w0[n]=1;const S=n+2;F.fill(0,0,(k+1)*S);B.fill(0,0,(k+1)*S);F[0]=1;for(let j=0;j<=k;j++){const b=j*S,nb=b+S,l=j<k?c[j]:0;for(let i=0;i<=n;i++){const f=F[b+i];if(!f)continue;if(w0[i])F[b+i+1]+=f*w0[i];if(j<k&&i+l<=n&&w0[i+l]){let w=w0[i+l];for(let t=i;t<i+l;t++)w*=w1[t];F[nb+i+l+1]+=f*w}}}const Z=F[k*S+n+1];B[k*S+n+1]=1;for(let j=k;j>=0;j--){const b=j*S,nb=b+S,l=j<k?c[j]:0;for(let i=n;i>=0;i--){let v=w0[i]*B[b+i+1];if(j<k&&i+l<=n&&w0[i+l]){let w=w0[i+l];for(let t=i;t<i+l;t++)w*=w1[t];v+=w*B[nb+i+l+1]}B[b+i]=v}}D1.fill(0,0,n+1);for(let j=0;j<k;j++){const b=j*S,nb=b+S,l=c[j];for(let i=0;i+l<=n;i++){const f=F[b+i],bv=B[nb+i+l+1];if(!f||!bv||!w0[i+l])continue;let w=w0[i+l];for(let t=i;t<i+l;t++)w*=w1[t];const d=f*w*bv;D1[i]+=d;D1[i+l]-=d}}for(let i=0,a=0;i<n;i++){a+=D1[i];const m=a/Z;o[i]=m<0?0:m>1?1:m}};
for(const d of D(I).sort()){
const ls=R(`${I}/${d}/puzzle.txt`,'utf8').trim().split(/\r?\n/),
[W0,H]=ls[0].trim().split(/\s+/).map(Number),
P=i=>ls[i].trim()&&ls[i].trim()!=='0'?ls[i].trim().split(/\s+/).map(Number):[],
RC=Array.from({length:H},(_,y)=>P(1+y)),CC=Array.from({length:W0},(_,x)=>P(1+H+x)),
N=W0*H,Z=new G(N),V=new G(N),C=new G(N),pr=new G(X(W0,H)),mr=new G(X(W0,H)),g=new Uint8Array(N);
let q=123456789,S=0;const rnd=()=>(q^=q<<13,q^=q>>>17,q^=q<<5,(q>>>0)/4294967296);
for(let r=0;r<8&&!S;r++){
const kp=r<2?0:.3,s0=r<2?1.5:1.2,s1=r<2?2.5:2.8,it=r<2?250:400,b=[.5,.5,.5,.55,.45,.5,.55,.5][r];
for(let i=0;i<N;i++)Z[i]=r?kp*T(Z[i])+.5*(2*rnd()-1):0;
for(let t=0;t<it&&!S;t++){
const sc=s0+(s1-s0)*t/it;
for(let y=0;y<H;y++){const o=y*W0;for(let x=0;x<W0;x++)pr[x]=sig(sc*Z[o+x]);dp(W0,RC[y],pr,mr);for(let x=0;x<W0;x++)V[o+x]=2*mr[x]-1}
for(let i=0;i<N;i++)g[i]=V[i]>0?1:0;if(S=ok(W0,H,RC,CC,g))break;
for(let x=0;x<W0;x++){for(let y=0;y<H;y++){const i=y*W0+x;pr[y]=sig(sc*(2*V[i]-Z[i]))}dp(H,CC[x],pr,mr);for(let y=0;y<H;y++)C[y*W0+x]=2*mr[y]-1}
for(let i=0;i<N;i++)g[i]=C[i]>0?1:0;if(S=ok(W0,H,RC,CC,g))break;
for(let i=0;i<N;i++)Z[i]+=b*(C[i]-V[i]);
}}
let s='';for(let y=0;y<H;y++){for(let x=0;x<W0;x++)s+=g[y*W0+x]?'#':'.';s+='\n'}
M(`${O}/${d}`,{recursive:!0});W(`${O}/${d}/solution.txt`,s);
}