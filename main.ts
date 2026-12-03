// exact evaluator: first error spreads, #CIRC! on cycles
import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from"node:fs";
const I=process.env.MAKEFUN_INPUT_DIR||"/input",O=process.env.MAKEFUN_OUTPUT_DIR||"/output",E=v=>typeof v=="string"&&v[0]=="#",T=/\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){let t=[],m,i=0;T.lastIndex=0;while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m);
let o=v=>t[i]&&t[i][5]==v;
let B=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=["b",t[i++][5],a,n()];return a};
let p=()=>{let x=t[i++];
if(x[1]!==undefined)return["l",+x[1]];
if(x[2]!==undefined)return["l",x[2].slice(1,-1)];
if(x[3]!==undefined){let[a,b=a]=x[3].replaceAll("$","").split(":").map(A);return["g",{c1:a[0],r1:a[1],c2:b[0],r2:b[1]},a===b]}
if(x[4]!==undefined){let w=x[4].toUpperCase(),y=[];if(!o("("))return["l",w=="TRUE"?true:w=="FALSE"?false:"#NAME?"];for(i++;!o(")");o(",")&&i++)y.push(C());i++;return["f",w,y]}
let e=C();i++;return e};
let u=()=>o("-")||o("+")?["n",t[i++][5],u()]:p();
let g=()=>{let a=u();for(;o("%");i++)a=["p",a];return a};
let C=B(B(B(B(B(g,["^"]),["*","/"]),["+","-"]),["&"]),["=","<>","<",">","<=",">="]);
return C()}
function W(s){
let m=new Map,h=[];
for(let l of s.split("\n")){if(!l)continue;let q=l.indexOf("\t"),f=l.slice(0,q),y=l.slice(q+1),c=f.charCodeAt(0)-64,r=+f.slice(1),x={f,c,r,k:r*32+c};
if(y[0]=="="){x.a=P(y.slice(1));h.push(x)}else x.v=y[0]=="'"?y.slice(1):y=="TRUE"?true:y=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(y)?+y:y;
m.set(x.k,x)}
let d=new Map(),k=(t,z)=>{let j=t[0];if(j=="g")z.push(t[1]);else if(j=="b"){k(t[2],z);k(t[3],z)}else if(j=="n")k(t[2],z);else if(j=="p")k(t[1],z);else if(j=="f")for(let a of t[2])k(a,z)};
for(let x of h){let z=[];k(x.a,z);let e=new Set();for(let q of z)for(let y of h)if(y.c>=q.c1&&y.c<=q.c2&&y.r>=q.r1&&y.r<=q.r2)e.add(y.k);d.set(x.k,e)}
// cycles: every cell on a cycle is #CIRC!
let C=new Set();
for(let x of h){let v=new Set([x.k]),t=[...d.get(x.k)];while(t.length){let y=t.pop();if(y==x.k){C.add(x.k);break}if(v.has(y))continue;v.add(y);for(let z of d.get(y))t.push(z)}}
let J=v=>{throw v};
let G=(c,r)=>{let x=m.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(C.has(x.k))throw"#CIRC!";if(x.v===undefined){try{x.v=e(x.a)}catch(t){x.v=t}}if(E(x.v))throw x.v;return x.v};
let H=(c,r)=>{try{return G(c,r)}catch(t){return t}};
let X=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let N=v=>{if(typeof v=="number")return v;if(v===null)return 0;if(E(v))throw v;if(typeof v=="boolean")return v?1:0;let m=X.exec(v);if(!m)throw"#VALUE!";return m[2]=="%"?+m[1]/100:+m[1]};
let S=v=>{if(E(v))throw v;if(typeof v=="string")return v;if(v===null)return"";if(typeof v=="boolean")return v?"TRUE":"FALSE";return String(Number(v.toPrecision(15)))};
let K=v=>{if(typeof v=="boolean")return v;if(E(v))throw v;if(v===null)return false;if(typeof v=="number")return v!==0;let u=v.toUpperCase();if(u=="TRUE")return true;if(u=="FALSE")return false;throw"#VALUE!"};
let R=v=>typeof v=="number"?0:typeof v=="string"?1:2;
let Q=(a,b)=>{if(E(a))throw a;if(E(b))throw b;if(a===null)a=[0,"",false][R(b)];if(b===null)b=[0,"",false][R(a)];let x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
let Y=(a,b)=>a!==null&&b!==null&&!E(a)&&!E(b)&&R(a)===R(b);
let f=x=>{if(!Number.isFinite(x))throw"#NUM!";return x};
let u=v=>Math.trunc(v);
let r=n=>n[0]=="g"?n[1]:null;
let V=(q,g)=>{let o=[];for(let y=q.r1;y<=q.r2;y++)for(let x=q.c1;x<=q.c2;x++)o.push(g(x,y));return o};
let n=a=>{let o=[];for(let x of a){let q=r(x);if(q!==null){for(let t of V(q,G))if(typeof t=="number")o.push(t)}else o.push(N(e(x)))}return o};
let L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(!Y(x,v))continue;let o=Q(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
let c=(a,l,h)=>{if(a.length<l||a.length>h)throw"#VALUE!"};
let D=(a,l)=>{c(a,1,2);let t=S(e(a[0]));let n=a.length==2?u(N(e(a[1]))):1;if(n<0)throw"#VALUE!";return l?t.slice(0,n):n==0?"":t.slice(-n)};
let Z=(a,k)=>{c(a,1,1);let n=Math.floor(N(e(a[0])));if(n<61||n>2958465)throw"#NUM!";let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
let M=a=>{let v=e(a[0]);if(E(v))throw v;if(v===null)throw"#N/A";let q=r(a[1]);if(q===null)throw"#VALUE!";return[v,q]};
let F={__proto__:null,
SUM:a=>f(n(a).reduce((p,q)=>p+q,0)),
AVERAGE:a=>{let x=n(a);if(!x.length)throw"#DIV/0!";return f(x.reduce((p,q)=>p+q,0)/x.length)},
MIN:a=>{let x=n(a);return x.length?Math.min(...x):0},
MAX:a=>{let x=n(a);return x.length?Math.max(...x):0},
COUNT:a=>{let t=0;for(let x of a){let q=r(x);if(q!==null){for(let v of V(q,H))if(typeof v=="number")t++}else{try{let v=e(x);if(typeof v=="number"||typeof v=="boolean"||typeof v=="string"&&X.test(v))t++}catch{}}}return t},
IF:a=>{c(a,2,3);return K(e(a[0]))?e(a[1]):a.length==3?e(a[2]):false},
VLOOKUP:a=>{c(a,3,4);let[v,q]=M(a);let s=u(N(e(a[2])));let p=a.length==4?K(e(a[3])):true;if(s<1)throw"#VALUE!";if(s>q.c2-q.c1+1)throw"#REF!";let k=L(v,V({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2},H),p?1:0);if(k<0)throw"#N/A";return G(q.c1+s-1,q.r1+k)},
INDEX:a=>{c(a,2,3);let q=r(a[0]);if(q===null)throw"#VALUE!";let s=u(N(e(a[1])));let t=1;if(a.length==3)t=u(N(e(a[2])));else if(q.r1==q.r2&&q.c2>q.c1){t=s;s=1}if(s<1||t<1)throw"#VALUE!";if(s>q.r2-q.r1+1||t>q.c2-q.c1+1)throw"#REF!";return G(q.c1+t-1,q.r1+s-1)},
MATCH:a=>{c(a,2,3);let[v,q]=M(a);let t=1;if(a.length==3)t=Math.sign(u(N(e(a[2]))));if(q.r1!=q.r2&&q.c1!=q.c2)throw"#N/A";let k=L(v,V(q,H),t);if(k<0)throw"#N/A";return k+1},
CONCAT:a=>a.map(x=>{let q=r(x);return q!==null?V(q,H).map(S).join(""):S(e(x))}).join(""),
LEFT:a=>D(a,1),RIGHT:a=>D(a,0),
LEN:a=>{c(a,1,1);return S(e(a[0])).length},
DATE:a=>{c(a,3,3);let[y,m,d]=a.map(z=>u(N(e(z))));if(y<1900||y>9999)throw"#NUM!";let s=Date.UTC(y,m-1,d)/864e5+25569;if(s<61||s>2958465)throw"#NUM!";return s},
YEAR:a=>Z(a,0),MONTH:a=>Z(a,1),DAY:a=>Z(a,2)};
let y=(o,a,b)=>{
if(o=="&")return S(a)+S(b);
if(o=="="||o=="<>"||o=="<"||o==">"||o=="<="||o==">="){let p=Q(a,b);return o=="="?p==0:o=="<>"?p!=0:o=="<"?p<0:o==">"?p>0:o=="<="?p<=0:p>=0}
let x=N(a),z=N(b);
if(o=="+")return f(x+z);if(o=="-")return f(x-z);if(o=="*")return f(x*z);if(o=="/"){if(z==0)throw"#DIV/0!";return f(x/z)}
if(x==0&&z==0)throw"#NUM!";if(x==0&&z<0)throw"#DIV/0!";let p=Math.pow(x,z);if(Number.isNaN(p))throw"#NUM!";return f(p)};
let e=x=>{let k=x[0];
if(k=="l")return x[1];
if(k=="g")return x[2]?G(x[1].c1,x[1].r1):J("#VALUE!");
if(k=="n"){if(x[1]=="+")return e(x[2]);let t=N(e(x[2]));return t==0?0:-t}
if(k=="p")return N(e(x[1]))/100;
if(k=="f"){let f=F[x[1]];if(!f)throw"#NAME?";return f(x[2])}
return y(x[1],e(x[2]),e(x[3]))};
let j=v=>v===null?"0":E(v)?v:typeof v=="boolean"?v?"TRUE":"FALSE":typeof v=="string"?JSON.stringify(v):String(v==0?0:v);
return h.map(x=>x.f+"\t"+j(H(x.c,x.r))+"\n").join("")}
for(let i of b(I)){a(O+"/"+i,{recursive:true});d(O+"/"+i+"/values.txt",W(c(I+"/"+i+"/workbook.txt","utf8")))}
