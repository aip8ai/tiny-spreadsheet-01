import{mkdirSync as M,readdirSync as R,readFileSync as S,writeFileSync as W}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const VE='#VALUE!',NE='#NUM!',D0='#DIV/0!',RF='#REF!',NA='#N/A';
const er=c=>({e:c}),isE=v=>v&&typeof v==='object'&&v.e;
const NT=/^\s*([+-]?(\d*\.?\d+)(e[+-]?\d+)?)\s*(%?)\s*$/i;
const toN=v=>{if(typeof v!=='string')return isE(v)?v:+v;const m=NT.exec(v);return m?m[4]?+m[1]/100:+m[1]:er(VE);};
const toT=v=>typeof v==='string'?v:v===null?'':isE(v)?v:v===true?'TRUE':v===false?'FALSE':`${+v.toPrecision(15)}`;
const toB=v=>{if(typeof v!=='string')return isE(v)?v:!!v;return BF[v.toUpperCase()]??er(VE);};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const BF={TRUE:true,FALSE:false};
const zv=v=>[0,'',false][rk(v)];
const ord=(a,b)=>{a===null&&(a=zv(b));b===null&&(b=zv(a));const x=rk(a),d=x-rk(b);if(d)return d<0?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;};
const TR=/\s*(?:(\d*\.?\d+)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][A-Za-z0-9_.]*)|([<>][=>]?|[-+*/^&=(),%]))/y;
const U=[v=>+v,v=>v.slice(1,-1).replace(/""/g,'"'),v=>v.replaceAll('$',''),v=>v.toUpperCase(),v=>v];
function tk(s){s=s.trim();const o=[];let a=0;while(a<s.length){TR.lastIndex=a;const m=TR.exec(s);if(!m)throw 0;a=TR.lastIndex;let k=1;while(m[k]===undefined)k++;o.push([k-1,U[k-1](m[k])]);}return o;}
const PR={'^':5,'*':4,'/':4,'+':3,'-':3,'&':2,'=':1,'<':1,'>':1};
function ps(s){const t=tk(s);let i=0;const O=v=>t[i]?.[0]===4&&t[i][1]===v;const X=v=>{if(!O(v))throw 0;i++;};const P=()=>{const x=t[i++];if(!x)throw 0;if(x[0]<2)return['l',x[1]];if(x[0]===2){const p=x[1].split(':').map(s=>[s.charCodeAt(0)&31,+s.slice(1)]);return['R',...p[0],...(p[1]||p[0])];}if(x[0]===3){if(O('(')){i++;const a=[];while(!O(')')){if(a.length)i++;a.push(E(1));}X(')');return['f',x[1],a];}return{TRUE:['l',true],FALSE:['l',false]}[x[1]]??['N',x[1]];}const e=E(1);X(')');return e;};const E=p=>{let l;if(O('-')){i++;l=['b','-',['l',0],E(6)];}else if(O('+')){i++;l=E(6);}else l=P();for(;;){if(O('%')){i++;l=['b','/',l,['l',100]];continue;}if(t[i]?.[0]===4){const o=t[i][1],q=PR[o[0]];if(q>=p){i++;l=['b',o,l,E(q+1)];continue;}}break;}return l;};const a=E(1);if(i<t.length)throw 0;return a;}
const fm=v=>isE(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v==='string'?JSON.stringify(v):v===null?'0':String(v);
function run(x){
const C=new Map(),F=[];
for(const L of x.split('\n')){if(!L)continue;const[r,s]=L.split('\t');const c=r.charCodeAt(0)&31,n=+r.slice(1);const f=s[0]==='=';const y={c,r,n,f,a:f?ps(s.slice(1)):null,v:f?undefined:(s[0]==="'"?s.slice(1):BF[s]??(/^-?\d+\.?\d*$/.test(s)?+s:s))};C.set(n*32+c,y);if(f)F.push(y);}
const rf=(n,o=[])=>{if(n[0]==='R'){for(const g of F)if(g.c>=n[1]&&g.c<=n[3]&&g.n>=n[2]&&g.n<=n[4])o.push(g);}else if(n[0]==='b'){rf(n[2],o);rf(n[3],o);}else if(n[0]==='f')for(const a of n[2])rf(a,o);return o;};
const K=new Set();
for(const y of F){const seen=new Set(),st=rf(y.a);while(st.length){const z=st.pop();if(z===y){K.add(y);break;}if(!seen.has(z)){seen.add(z);st.push(...rf(z.a));}}}
const vl=(c,r)=>{const y=C.get(r*32+c);if(!y||!y.f)return y?y.v:null;if(K.has(y))return er('#CIRC!');y.v??=ev(y.a)??0;return y.v;};
const rc=n=>n[0]==='R'?n:null;
const cO=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(vl(c,r));return o;};
const nm=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of cO(q)){if(isE(v))return v;typeof v==='number'&&o.push(v);}}else{const v=toN(ev(x));if(isE(v))return v;o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(!t){if(!o)return k;continue;}else if(o*t<=0)f=k;else break;}return f;};
const gn=x=>{const v=toN(ev(x));return isE(v)?v:Math.trunc(v);};
const sd=(a,l)=>{const t=toT(ev(a[0]));if(isE(t))return t;const n=gn(a[1]??['l',1]);if(isE(n))return n;return n<0?er(VE):l?t.slice(0,n):n?t.slice(-n):'';};
const pt=(a,k)=>{let n=gn(a[0]);if(isE(n))return n;const d=new Date((n-25569)*864e5);return n<61||n>2958465?er(NE):[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const fn=v=>Number.isFinite(v)?v:er(NE);
const agg=(a,f)=>{const x=nm(a);return isE(x)?x:f(x);};
const G={
SUM:a=>agg(a,x=>fn(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>agg(a,x=>x.length?fn(x.reduce((s,v)=>s+v,0)/x.length):er(D0)),
MIN:a=>agg(a,x=>x.length?Math.min(...x):0),
MAX:a=>agg(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cO(q))typeof v==='number'&&n++;continue;}const v=ev(x);v!==null&&!isE(toN(v))&&n++;}return n;},
IF:a=>{const c=toB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):ev(a[2]??['l',false]);},
VLOOKUP:a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return er(NA);const q=rc(a[1]);if(!q)return er(VE);const col=gn(a[2]);if(isE(col))return col;const ap=toB(ev(a[3]??['l',true]));if(isE(ap))return ap;if(col<1||col>q[3]-q[1]+1)return er(col<1?VE:RF);const k=lk(v,cO(['R',q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)return er(NA);return vl(q[1]+col-1,q[2]+k);},
INDEX:a=>{const q=rc(a[0]);if(!q)return er(VE);let row=gn(a[1]);if(isE(row))return row;let col=1;if(a.length===3){col=gn(a[2]);if(isE(col))return col;}else if(q[2]===q[4]&&q[3]>q[1]){col=row;row=1;}if(row<1||col<1||row>q[4]-q[2]+1||col>q[3]-q[1]+1)return er(row<1||col<1?VE:RF);return vl(q[1]+col-1,q[2]+row-1);},
MATCH:a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return er(NA);const q=rc(a[1]);if(!q)return er(VE);let t=gn(a[2]??['l',1]);if(isE(t))return t;t=Math.sign(t);if(q[2]!==q[4]&&q[1]!==q[3])return er(NA);const k=lk(v,cO(q),t);return k<0?er(NA):k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cO(q):[ev(x)]){const t=toT(v);if(isE(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{const t=toT(ev(a[0]));return isE(t)?t:t.length;},
DATE:a=>{const y=gn(a[0]),m=gn(a[1]),d=gn(a[2]);const e=[y,m,d].find(isE);if(e)return e;if(y<1900||y>9999)return er(NE);const s=Date.UTC(y,m-1,d)/864e5+25569;if(s<61||s>2958465)return er(NE);return s;},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
};
const bn=(o,a,b)=>{
if(o==='&'){const s=toT(a),t=toT(b);return isE(s)?s:isE(t)?t:s+t;}
if(o[0]==='='||o[0]==='<'||o[0]==='>'){if(isE(a))return a;if(isE(b))return b;const c=ord(a,b);return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];}
const x=toN(a);if(isE(x))return x;const y=toN(b);if(isE(y))return y;
if(o!=='^')return o==='+'?fn(x+y):o==='-'?fn(x-y):o==='*'?fn(x*y):y===0?er(D0):fn(x/y);
if(!x)return y?y<0?er(D0):0:er(NE);return fn(Math.pow(x,y));
};
const ev=n=>n[0]==='l'?n[1]:n[0]==='R'?(n[1]===n[3]&&n[2]===n[4]?vl(n[1],n[2]):er(VE)):n[0]==='N'?er('#NAME?'):n[0]==='f'?(G[n[1]]?.(n[2])??er('#NAME?')):bn(n[1],ev(n[2]),ev(n[3]));
return F.map(y=>y.r+'\t'+fm(vl(y.c,y.n))+'\n').join('');
}
for(const id of R(I)){M(O+'/'+id,{recursive:true});W(O+'/'+id+'/values.txt',run(S(I+'/'+id+'/workbook.txt','utf8')));}
