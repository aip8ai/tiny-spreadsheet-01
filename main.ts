import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',EP=-22091616e5;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+))\s*(%?)\s*$/;
const Y='#VALUE!',Z='#DIV/0!',X='#NUM!',Q='#N/A',J='#REF!',G='#NAME?';
const e=c=>[c],E=v=>Array.isArray(v),F=x=>isFinite(x)?x:e(X);
const AR={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
function ps(s,L){const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z][A-Za-z0-9]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,t=[];while(R.lastIndex<s.length){const m=R.exec(s);if(!m)break;t.push(m)}let i=0;const io=v=>t[i]?.[5]==v,et=v=>{if(!io(v))throw 0;i++},cl=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const pr=()=>{const x=t[i++];if(!x)throw 0;if(x[1]!=null)return['l',+x[1]];if(x[2]!=null)return['l',x[2].slice(1,-1).replaceAll('""','"')];if(x[3]!=null){const p=x[3].replaceAll('$','').split(':'),a=cl(p[0]);let n;if(p.length==1)n=['c',a[0],a[1],a[0],a[1]];else{const b=cl(p[1]);n=['g',a[0],a[1],b[0],b[1]]}L.push(n);return n}if(x[4]!=null){const w=x[4].toUpperCase();if(io('(')){i++;const g=[];if(!io(')')){g.push(P(1));while(io(',')){i++;g.push(P(1))}}et(')');return['f',w,g]}return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['m',w]}if(x[5]=='('){const y=P(1);et(')');return y}throw 0};
const U=()=>io('-')|io('+')?['u',t[i++][5],U()]:pr();
const BP=o=>['=<><><=>=','&','+-','*/','^'].findIndex(g=>g.includes(o))+1;
const P=m=>{let a=U();for(;io('%');i++)a=['p',a];while(t[i]?.[5]!=null){const o=t[i][5],b=BP(o);if(b<m)break;i++;a=['b',o,a,P(b+1)]}return a};
const y=P(1);if(i-t.length)throw 0;return y}
function rb(t){const C=new Map(),Fm=[];for(const ln of t.split('\n')){if(!ln)continue;const p=ln.split('\t'),m=/^([A-Z])(\d+)$/.exec(p[0]),c=m[1].charCodeAt(0)-64,r=+m[2],ct=p[1],f=ct[0]=='=';let v,w=[];if(!f)v=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:ct&&ct==+ct?+ct:ct;const z={c,r,s:m[0],f,a:f?ps(ct.slice(1),w):null,w,v};C.set(r*32+c,z);if(f)Fm.push(z)}
for(const x of Fm){const o=new Set();for(const n of x.w)for(const y of Fm)if(y.c>=n[1]&&y.c<=n[3]&&y.r>=n[2]&&y.r<=n[4])o.add(y);x.d=[...o]}
const ci=new Set();for(const x of Fm){const sn=new Set([x]),st=[...x.d];while(st.length){const w=st.pop();if(w===x){ci.add(x);break}if(!sn.has(w)){sn.add(w);st.push(...w.d)}}}
const N=v=>typeof v=='number'?v:v==null?0:E(v)?v:typeof v=='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:e(Y))(NR.exec(v));
const W=v=>(v=N(v),E(v)?v:Math.trunc(v));
const T=v=>typeof v=='string'?v:v==null?'':E(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):`${+v.toPrecision(15)}`;
const B=v=>typeof v=='boolean'?v:E(v)?v:v==null?false:typeof v=='number'?v!==0:/^true$/i.test(v)?true:/^false$/i.test(v)?false:e(Y);
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const NL=(a,b)=>a===null?[0,'',false][R(b)]:a;
const CV=(a,b)=>{a=NL(a,b);b=NL(b,a);const x=R(a),y=R(b);if(x!=y)return x-y;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const V=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(ci.has(x))return e('#CIRC!');if(x.v===undefined&&(x.v=EV(x.a))===null)x.v=0;return x.v};
const RO=n=>n[0]=='g'||n[0]=='c'?n:null;
const CO=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o};
const LK=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||E(x)||R(x)!=R(v))continue;const o=CV(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const SD=L=>a=>{const t=T(EV(a[0]));if(E(t))return t;const n=a.length==2?W(EV(a[1])):1;if(E(n))return n;if(n<0)return e(Y);return L?t.slice(0,n):n?t.slice(-n):''};
const PT=k=>a=>{let n=N(EV(a[0]));if(E(n))return n;n-=n%1;if(n<61||n>2958465)return e(X);const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const AG=k=>a=>{const x=[];for(const z of a){const q=RO(z);if(q){for(const v of CO(q)){if(E(v))return v;if(typeof v=='number')x.push(v)}}else{const v=N(EV(z));if(E(v))return v;x.push(v)}}if(k==1&&!x.length)return e(Z);let s=0,n=x[0]??0,m=n;for(const v of x){s+=v;if(v<n)n=v;if(v>m)m=v}return k==0?F(s):k==1?F(s/x.length):k==2?n:m};
const FN={
SUM:AG(0),AVERAGE:AG(1),MIN:AG(2),MAX:AG(3),
COUNT(a){let n=0;for(const x of a){const q=RO(x);if(q){for(const v of CO(q))if(typeof v=='number')n++;continue}const w=EV(x);if(w!=null&&!E(N(w)))n++}return n},
IF(a){const c=B(EV(a[0]));if(E(c))return c;return c?EV(a[1]):a.length==3?EV(a[2]):false},
VLOOKUP(a){const v=EV(a[0]);if(E(v))return v;if(v==null)return e(Q);const q=RO(a[1]);if(!q)return e(Y);const c=W(EV(a[2]));if(E(c))return c;const p=a.length==4?B(EV(a[3])):true;if(E(p))return p;if(c<1)return e(Y);if(c>q[3]-q[1]+1)return e(J);const k=LK(v,CO([0,q[1],q[2],q[1],q[4]]),p?1:0);return k<0?e(Q):V(q[1]+c-1,q[2]+k)},
INDEX(a){const q=RO(a[0]);if(!q)return e(Y);let r=W(EV(a[1]));if(E(r))return r;let c=1;if(a.length==3){c=W(EV(a[2]));if(E(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return e(Y);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return e(J);return V(q[1]+c-1,q[2]+r-1)},
MATCH(a){const v=EV(a[0]);if(E(v))return v;if(v==null)return e(Q);const q=RO(a[1]);if(!q)return e(Y);let t=1;if(a.length==3){t=W(EV(a[2]));if(E(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return e(Q);const k=LK(v,CO(q),t);return k<0?e(Q):k+1},
CONCAT(a){let s='';for(const x of a){const q=RO(x),vs=q?CO(q):[EV(x)];for(const v of vs){const t=T(v);if(E(t))return t;s+=t}}return s},
LEFT:SD(1),RIGHT:SD(0),
LEN(a){const t=T(EV(a[0]));return E(t)?t:t.length},
DATE(a){const p=a.map(x=>W(EV(x)));const b=p.find(E);if(b!=null)return b;if(p[0]<1900||p[0]>9999)return e(X);const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;return s<61||s>2958465?e(X):s},
YEAR:PT(0),MONTH:PT(1),DAY:PT(2),
};
const EV=n=>{switch(n[0]){case'l':return n[1];case'c':return V(n[1],n[2]);case'g':return e(Y);case'm':return e(G);case'u':{const v=EV(n[2]);return n[1]=='+'?v:(x=>E(x)?x:x==0?0:-x)(N(v))}case'p':{const x=N(EV(n[1]));return E(x)?x:x/100}case'f':{const f=FN[n[1]],r=AR[n[1]],l=n[2].length;return f==null?e(G):r==null?f(n[2]):l<(r/10|0)||l>r%10?e(Y):f(n[2])}case'b':return BO(n[1],EV(n[2]),EV(n[3]))}};
const BO=(o,a,b)=>{if(o=='&'){const s=T(a);if(E(s))return s;const t=T(b);return E(t)?t:s+t}if('<>= '.includes(o[0])){if(E(a))return a;if(E(b))return b;const c=CV(a,b);return c==0?o[0]=='='||o[1]=='=':c<0?o[0]=='<':o[0]=='>'||o=='<>'}const x=N(a);if(E(x))return x;const y=N(b);if(E(y))return y;if('+-*/'.includes(o)){if(o=='/'&&y==0)return e(Z);return F({'+':x+y,'-':x-y,'*':x*y,'/':x/y}[o])}if(x==0){if(y==0)return e(X);if(y<0)return e(Z)}const p=x**y;return p!==p?e(X):F(p)};
const FM=v=>E(v)?v[0]:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):`${v}`;
let out='';for(const x of Fm)out+=x.s+'\t'+FM(V(x.c,x.r))+'\n';return out;
}
for(const id of fs.readdirSync(I)){try{const q='/'+id,t=fs.readFileSync(I+q+'/workbook.txt','utf8'),p=O+q;fs.mkdirSync(p);fs.writeFileSync(p+'/values.txt',rb(t))}catch{}}
