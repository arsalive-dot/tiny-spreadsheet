import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',T0=Date.UTC(1899,11,30),DY=864e5;
const E=c=>{throw{e:c}},G=v=>v&&typeof v=='object';
const VE='#VALUE!',NU='#NUM!',DI='#DIV/0!',NA='#N/A',RE='#REF!',NM='#NAME?';
const R=/^\s*[+-]?(\d*\.?\d+)([eE][+-]?\d+)?%?\s*$/;
function N(v){if(v===null)return 0;if(v===+v)return v;if(v===!!v)return v?1:0;if(G(v))throw v;R.test(v)||E(VE);let s=v.trim();return s.endsWith('%')?+s.slice(0,-1)/100:+s;}
function T(v){if(v===null)return'';if(v===String(v))return v;if(v===!!v)return v?'TRUE':'FALSE';if(G(v))throw v;return ''+ +v.toPrecision(15);}
function B(v){if(v===!!v)return v;if(v===+v)return!!v;if(v===null)return false;if(G(v))throw v;let s=v.toLowerCase();return s=='true'||s!='false'&&E(VE);}
function K(s){let t=[];for(let m of s.matchAll(/"((?:""|[^"])*)"|\$?[A-Z]\$?\d+|[A-Z]+|\d*\.?\d+|<>|<=|>=|\S/gi)){let x=m[0];if(x[0]=='"')t.push(['s',m[1].replaceAll('""','"')]);else if(!isNaN(x))t.push(['n',+x]);else if(/\d/.test(x)){let y=x.replaceAll('$','');t.push(['r',y.charCodeAt(0)&31,+y.slice(1)]);}else if(/[a-z]/i.test(x[0]))t.push(['w',x.toUpperCase()]);else t.push(['o',x]);}return t;}
function P(s){let T=K(s),p=0;const k=()=>T[p],O=x=>k()?.[0]=='o'&&k()[1]==x;
function e(l){let x=O('-')?(p++,['u',e(5)]):O('+')?(p++,e(5)):r();while(O('%')){p++;x=['%',x];}for(;;){if(!k()||k()[0]!='o')break;let q=k()[1],d=q[1]?0:+'122334000'['&+-*/^=<>'.indexOf(q[0])];if(!(d>=l))break;p++;let y=e(d+1);x=d==0?['c',q,x,y]:d==1?['&',x,y]:[q,x,y];}return x;}
function r(){let t=T[p++];if(t[0]=='n'||t[0]=='s')return t;if(t[0]=='r'){if(O(':')){p++;let y=T[p++];return['g',t[1],t[2],y[1],y[2]];}return t;}if(t[0]=='w'){if(t[1]=='TRUE'||t[1]=='FALSE')return['b',t[1]=='TRUE'];if(O('(')){p++;let A=[];while(!O(')')){A.push(e(0));if(O(','))p++;}p++;return['f',t[1],A];}}if(t[0]=='o'&&t[1]=='('){let v=e(0);return p++,v;}return['e',NM];}
return e(0);}
function Q(t){let[,a,b,c,d]=t;return t[0]=='r'?[a,b,a,b]:[a<c?a:c,b<d?b:d,a>c?a:c,b>d?b:d];}
let C,H,M;
function V(c,r){let k=c+','+r,x=C[k];if(!x)return null;if(!x.a)return x.v;if(k in M)return M[k];if(H.has(k))return{e:'#CIRC!'};H.add(k);try{M[k]=J(x.a)}catch(e){M[k]=e}H.delete(k);return M[k];}
function D(g){let[a,b,c,d]=Q(g),o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(V(x,r));return o;}
function F(v){if(v===null)return'0';if(v===+v)return''+(v||0);if(v===String(v))return JSON.stringify(v);if(v===!!v)return v?'TRUE':'FALSE';return v.e;}
function Y(x,y){if(G(x))throw x;if(G(y))throw y;let R=v=>v===+v?0:v===String(v)?1:2;if(x===null)x=[0,'',false][R(y)];if(y===null)y=[0,'',false][R(x)];let a=R(x),b=R(y);if(a!=b)return a-b;if(a==0)return x-y;if(a==1)return(x=x.toLowerCase())<(y=y.toLowerCase())?-1:x>y?1:0;return x-y;}
function Z(v,cs,t){let b=-1,i=0;for(let c of cs){if(!G(c)&&typeof c===typeof v){let k=Y(c,v);if(t==0&&k==0)return i;if(t&&(t==1?k>0:k<0))break;if(t)b=i;}i++;}return b;}
function X(n){return Math.trunc(N(J(n)));}
function Ar(a,m=1,n=99){if(a.length<m||a.length>n)E(VE);}
function W(t){if(t[0]!='r'&&t[0]!='g')E(VE);return Q(t);}
function J(n){switch(n[0]){
case'n':case's':case'b':return n[1];
case'e':E(n[1]);
case'r':return V(n[1],n[2]);
case'g':E(VE);
case'u':{let v=N(J(n[1]));return -v||0;}
case'%':return N(J(n[1]))/100;
case'+':case'-':case'*':case'/':case'^':{let x=N(J(n[1])),y=N(J(n[2])),v;if(n[0]=='/'){y===0&&E(DI);v=x/y;}else if(n[0]=='^'){if(x===0)(y===0?E(NU):y<0?E(DI):0);v=x**y;v!=v&&E(NU);}else v=n[0]=='+'?x+y:n[0]=='-'?x-y:x*y;isFinite(v)||E(NU);return v||0;}
case'&':return T(J(n[1]))+T(J(n[2]));
case'c':{let q=Y(J(n[2]),J(n[3]));return{'=':q==0,'<>':q!=0,'<':q<0,'>':q>0,'<=':q<=0,'>=':q>=0}[n[1]];}
case'f':return S(n[1],n[2]);}E(VE);}
function S(f,a){
if(/^(SUM|AVERAGE|MIN|MAX)$/.test(f)){Ar(a);let s=0,n=0,mn=Infinity,mx=-Infinity,U=v=>{s+=v;n++;mn=mn<v?mn:v;mx=mx>v?mx:v;};for(let g of a){if(g[0]=='r'||g[0]=='g'){for(let v of D(g)){if(G(v))return v;if(v===+v)U(v);}}else U(N(J(g)));}if(f=='MIN'||f=='MAX')return n?f=='MIN'?mn:mx:0;if(!isFinite(s))E(NU);if(f=='SUM')return s||0;if(!n)E(DI);return(s/n)||0;}
if(f=='COUNT'){Ar(a);let n=0;for(let g of a){if(g[0]=='r'||g[0]=='g'){for(let v of D(g))if(v===+v)n++;}else{let v=J(g);n+=v===+v||v===!!v||v===String(v)&&R.test(v)?1:0;}}return n;}
if(f=='CONCAT'){Ar(a);let o='';for(let g of a){if(g[0]=='r'||g[0]=='g'){for(let v of D(g)){if(G(v))return v;o+=T(v);}}else o+=T(J(g));}return o;}
if(f=='IF'){Ar(a,2,3);let c=B(J(a[0]));return c?J(a[1]):a[2]?J(a[2]):false;}
if(f=='VLOOKUP'){Ar(a,3,4);let v=J(a[0]);if(G(v))return v;v===null&&E(NA);let col=X(a[2]),ap=a.length==4?B(J(a[3])):true;col<1&&E(VE);let[u1,v1,u2,v2]=W(a[1]);col>u2-u1+1&&E(RE);let p=Z(v,D(['g',u1,v1,u1,v2]),ap?1:0);p<0&&E(NA);return V(u1+col-1,v1+p);}
if(f=='INDEX'){Ar(a,2,3);let[u1,v1,u2,v2]=W(a[0]),rw=X(a[1]),cl=a.length==3?X(a[2]):1;if(a.length==2&&v2-v1==0&&u2-u1>0){cl=rw;rw=1;}(rw<1||cl<1)&&E(VE);(rw>v2-v1+1||cl>u2-u1+1)&&E(RE);return V(u1+cl-1,v1+rw-1);}
if(f=='MATCH'){Ar(a,2,3);let v=J(a[0]);if(G(v))return v;v===null&&E(NA);let ty=Math.sign(a.length==3?X(a[2]):1),[u1,v1,u2,v2]=W(a[1]);(v2-v1>0&&u2-u1>0)&&E(NA);let p=Z(v,D(a[1]),ty);p<0&&E(NA);return p+1;}
if(f=='LEFT'||f=='RIGHT'){Ar(a,1,2);let s=T(J(a[0])),n=a.length==2?X(a[1]):1;n<0&&E(VE);return f=='LEFT'?s.slice(0,n):s.slice(Math.max(0,s.length-n));}
if(f=='LEN'){Ar(a,1,1);return T(J(a[0])).length;}
if(f=='DATE'){Ar(a,3,3);let y=X(a[0]),m=X(a[1]),d=X(a[2]);(y<1900||y>9999)&&E(NU);let s=Math.round((Date.UTC(y,m-1,d)-T0)/DY);s>=61&&s<=2958465||E(NU);return s;}
if(/^(YEAR|MONTH|DAY)$/.test(f)){Ar(a,1,1);let s=Math.floor(N(J(a[0])));s>=61&&s<=2958465||E(NU);let d=new Date(T0+s*DY);return f=='YEAR'?d.getUTCFullYear():f=='MONTH'?d.getUTCMonth()+1:d.getUTCDate();}
E(NM);}
for(const id of fs.readdirSync(I)){let L=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n');C={};let Fm=[];
for(let ln of L){if(!ln)continue;let[rf,ct]=ln.split('\t'),cl=rf.charCodeAt(0)-64,rw=+rf.slice(1),k=cl+','+rw;
if(ct[0]=='='){C[k]={a:P(ct.slice(1))};Fm.push([rf,k,cl,rw]);}
else C[k]={v:ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:ct!==''&&!isNaN(ct)?+ct:ct};}
H=new Set();M={};let out='';
for(let[rf,,cl,rw]of Fm)out+=rf+'\t'+F(V(cl,rw))+'\n';
fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',out);}
