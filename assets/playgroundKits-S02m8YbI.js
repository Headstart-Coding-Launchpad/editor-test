import{D as c,a as u,O as d,Q as p,i as g,e as f,f as _,g as b,E as m,W as y,j as h,at as T,aA as S,aV as A,aW as P,m as x,q as C,v as R,w as E,x as L,y as O,B as I,F as D,H as k,I as K,U as B,V as v,Y as j,a1 as w,a2 as Y,a5 as G,a7 as M,a8 as N,a9 as z,aa as U,ab as F,ae as $,ag as H,ah as Q,ai as V,aj as W,ak as q,am as J,ap as X,ar as Z,as as aa,au as ea,aw as ta,ax as ra,az as sa,aB as oa,aF as na,aG as ia,aL as la}from"./main-D-OWYukM.js";import{P as ca}from"./composedLesson-DIP6dZ-u.js";const ha=Object.freeze(Object.defineProperty({__proto__:null,DataSnapshot:c,Database:u,OnDisconnect:d,QueryConstraint:p,TransactionResult:g,_QueryImpl:f,_QueryParams:_,_ReferenceImpl:b,_TEST_ACCESS_forceRestClient:m,_TEST_ACCESS_hijackHash:y,_initStandalone:h,_repoManagerDatabaseFromApp:T,_setSDKVersion:S,_validatePathString:A,_validateWritablePath:P,child:x,connectDatabaseEmulator:C,enableLogging:R,endAt:E,endBefore:L,equalTo:O,forceLongPolling:I,forceWebSockets:D,get:k,getDatabase:K,goOffline:B,goOnline:v,increment:j,limitToFirst:w,limitToLast:Y,off:G,onChildAdded:M,onChildChanged:N,onChildMoved:z,onChildRemoved:U,onDisconnect:F,onValue:$,orderByChild:H,orderByKey:Q,orderByPriority:V,orderByValue:W,push:q,query:J,ref:X,refFromURL:Z,remove:aa,runTransaction:ea,serverTimestamp:ta,set:ra,setPriority:sa,setWithPriority:oa,startAfter:na,startAt:ia,update:la},Symbol.toStringTag,{value:"Module"})),t="python",ua=`/playground/${t}`,da=`from stage import *

fox = load_image("pixel_fox")
recolour(fox, "orange", "purple")
grid(fox, width=32)
`,pa=`from beats import *

kick  = "x...x...x...x..."
snare = "....x.......x..."
hat   = "x.x.x.x.x.x.x.x."
play(kick, snare, hat, tempo=100)
`,ga=`from stage import *

background("midnightblue")
for i in range(8):
    circle(160 - i * 20, hue(i * 40))
text("My Stage", "white", y=24, size=24)
stamp("🚀", x=340, y=350, size=56)
`,r=Object.freeze([{id:"turtle",label:"Turtle",icon:"🐢",blurb:"Draw with code",playgroundType:"turtle"},{id:"game",label:"Game",icon:"🕹️",blurb:"Move a sprite with the arrow keys",playgroundType:"arcade"},{id:"picture",label:"Picture Lab",icon:"🦊",blurb:"Change the colours in a picture",starterCode:da},{id:"beats",label:"Beats",icon:"🥁",blurb:"Make a drum beat",starterCode:pa},{id:"stage",label:"Stage",icon:"🎨",blurb:"Draw shapes, words and emoji",starterCode:ga}]),fa=Object.freeze({id:"blank",label:"Blank page",icon:"📄",blurb:"Start from nothing",starterCode:""}),_a=[...r,fa];function s(a){return _a.find(e=>e.id===a)??null}function Ta(a){const e=s(a);return e&&!e.playgroundType?e:null}function Sa(a){return a.playgroundType?`/playground/${a.playgroundType}`:`${ua}?kit=${encodeURIComponent(a.id)}`}const n=Object.freeze(r.map(a=>a.playgroundType).filter(Boolean));function ba(a){return a===t}function Aa(a){return ba(a)||n.includes(a)}function Pa(a){const e=`__playground__${t}`;return a==="blank"?e:`${e}:${a}`}const xa=Object.freeze(ca.filter(a=>!n.includes(a))),i="headstart_playground_last_kit";function Ca(){try{const a=localStorage.getItem(i);return s(a)?a:null}catch{return null}}function Ra(a){try{s(a)&&localStorage.setItem(i,a)}catch{}}function Ea(a,e=null){var o;return e?e.id:((o=r.find(l=>l.playgroundType===a))==null?void 0:o.id)??null}export{fa as B,ua as C,xa as L,r as M,Ta as a,Sa as b,Aa as c,s as g,ba as h,ha as i,Ea as k,Ca as l,Pa as p,Ra as s};
