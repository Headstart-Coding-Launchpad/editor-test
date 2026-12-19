(function(){"use strict";const $n="black",An="black",vn="#ffffff",Nn=Math.PI/180;function Oe(){return{x:0,y:0,heading:0,penDown:!0,color:$n,fillColor:An,background:vn,visible:!0,pensize:1,speed:null}}function ft(e){const t=e%360;return t<0?t+360:t+0}function ht(e,t,n){return!e.penDown||t===e.x&&n===e.y?null:{x1:e.x,y1:e.y,x2:t,y2:n,color:e.color}}function Mn(e,t){const n=e.heading*Nn,r=e.x+t*Math.cos(n),s=e.y+t*Math.sin(n);return{nextState:{...e,x:r,y:s},segment:ht(e,r,s)}}function Cn(e,t){return{...e,heading:ft(e.heading+t)}}function On(e,t){return{...e,heading:ft(t)}}function dt(e,t,n){return{nextState:{...e,x:t,y:n},segment:ht(e,t,n)}}function Rn(e,t){return{...e,fillColor:String(t)}}function jn(e,t){return{...e,background:String(t)}}function In(e,t){return{...e,visible:!!t}}const Re=Math.PI/180,pt=2e3,Ln=2e4,Pn={forward:"forward",fd:"forward",backward:"backward",bk:"backward",back:"backward",left:"left",lt:"left",right:"right",rt:"right",goto:"goto",setpos:"goto",setposition:"goto",setheading:"setheading",seth:"setheading",home:"home",penup:"penup",pu:"penup",up:"penup",pendown:"pendown",pd:"pendown",down:"pendown",circle:"circle"},Hn={forward:[1,1],backward:[1,1],left:[1,1],right:[1,1],goto:[2,2],setheading:[1,1],home:[0,0],penup:[0,0],pendown:[0,0],circle:[1,2]},zn=/^[+-]?(\d+(\.\d*)?|\.\d+)$/;function Dn(e){const t=e.indexOf("#");return(t>=0?e.slice(0,t):e).replace(/\s+$/,"")}function Fn(e){return e.match(/^[ \t]*/)[0].replace(/\t/g,"    ").length}function Gn(e){const t=String(e??"").split(/\r?\n/),n=[];t.forEach((l,a)=>{const i=Dn(l);if(!i.trim())return;const c=i.trim();/^import\s+turtle\b/.test(c)||/^from\s+turtle\s+import\b/.test(c)||n.push({indent:Fn(i),text:c,line:a+1})});let r=0;function s(l){const a=[];for(;r<n.length;){const i=n[r];if(i.indent<l)break;if(i.indent>l)return{error:`line ${i.line}: this line is indented but nothing above opens a loop`};r+=1;const c=i.text.match(/^for\s+[A-Za-z_]\w*\s+in\s+range\(\s*(\d+)\s*\)\s*:$/);if(c){const g=n[r];if(!g||g.indent<=l)return{error:`line ${i.line}: the loop needs an indented line under it`};const b=s(g.indent);if(b.error)return b;a.push({kind:"loop",line:i.line,times:Number(c[1]),body:b.body});continue}const f=i.text.match(/^(?:[A-Za-z_]\w*\.)?([A-Za-z_]\w*)\s*\((.*)\)$/);if(!f)return{error:`line ${i.line}: "${i.text}" isn't a turtle command trackCode understands`};const u=Pn[f[1]];if(!u)return{error:`line ${i.line}: trackCode can't use ${f[1]}()`};const _=f[2].trim(),h=_?_.split(",").map(g=>g.trim()):[];if(h.some(g=>!zn.test(g)))return{error:`line ${i.line}: ${f[1]}() needs plain numbers, like 100 or -45`};const[p,d]=Hn[u];if(h.length<p||h.length>d)return{error:`line ${i.line}: ${f[1]}() takes ${p===d?p:`${p} or ${d}`} number${d===1?"":"s"}`};a.push({kind:"call",line:i.line,command:u,args:h.map(Number)})}return{body:a}}const o=s(n.length?n[0].indent:0);return o.error?o:r<n.length?{error:`line ${n[r].line}: this line's indentation doesn't match`}:o}function gt(e){const t=Gn(e);if(t.error)return{error:t.error};const n=[];let r=0,s=0,o=0,l=!0,a=0,i=null;function c(_,h){l&&(_!==r||h!==s)&&n.push({x1:r,y1:s,x2:_,y2:h}),r=_,s=h}function f(_){c(r+_*Math.cos(o*Re),s+_*Math.sin(o*Re))}function u(_){for(const h of _){if(i)return;if(a+=1,a>Ln||n.length>pt){i=`trackCode draws too much (at most ${pt} lines)`;return}if(h.kind==="loop"){for(let g=0;g<h.times&&!i;g+=1)u(h.body);continue}const[p,d]=h.args;switch(h.command){case"forward":f(p);break;case"backward":f(-p);break;case"left":o+=p;break;case"right":o-=p;break;case"goto":c(p,d);break;case"setheading":o=p;break;case"home":c(0,0),o=0;break;case"penup":l=!1;break;case"pendown":l=!0;break;case"circle":{const g=p,b=d===void 0?360:d;if(!g)break;const v=Math.max(12,Math.min(60,Math.trunc(Math.abs(g)/3)+12)),E=Math.abs(b)/v,N=2*Math.abs(g)*Math.sin(E*Re/2),O=g>0?E:-E;for(let k=0;k<v;k+=1)f(N),o+=O;break}}}}return u(t.body),i?{error:i}:{segments:n}}const Un=["turtle","car","rover","boat","drone"],je="turtle",V=30,K={"#":"wall",".":"road",G:"goal","*":"pickup",">":"start","<":"start","^":"start",v:"start"," ":"off"},qn={">":0,"^":90,"<":180,v:270},Xn=10,Ie=30,mt=12,Bn=20,Vn="#93c5fd",Le=400/2,Pe=400/2;function ce(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function yt(e){if(typeof e!="string")return{error:"a grid map must be text, one line per row"};const t=e.split(/\r?\n/).map(n=>n.replace(/\s+$/,""));for(;t.length&&!t[0].trim();)t.shift();for(;t.length&&!t[t.length-1].trim();)t.pop();return t.length===0?{error:"the grid map is empty"}:{rows:t}}function Wn(e){const t=yt(e);if(t.error)return[t.error];const{rows:n}=t,r=[],s=Math.max(...n.map(i=>i.length));(n.length>V||s>V)&&r.push(`the grid map is ${s} × ${n.length}; the most is ${V} × ${V}`);const o=new Set;let l=0,a=0;return n.forEach(i=>{for(const c of i)c in K?K[c]==="start"?l+=1:K[c]==="goal"&&(a+=1):o.add(c)}),o.size&&r.push(`the grid map uses ${[...o].map(i=>`"${i}"`).join(", ")}; use # wall, . road, G goal, * pickup and one of > < ^ v for the start`),l!==1&&r.push(l===0?"the grid map has no start: put one of > < ^ v where the vehicle starts":`the grid map has ${l} starts; it needs exactly one of > < ^ v`),a===0&&r.push("the grid map has no goal: put a G where the vehicle should end"),r}function Yn(e,t){const n=yt(e);if(n.error)return{error:n.error};const r=Wn(e);if(r.length)return{error:r[0]};const s=n.rows,o=s.length,l=Math.max(...s.map(d=>d.length)),a=Math.min(400/l,400/o),i=-(l*a)/2,c=o*a/2,f=[],u=[],_=[];let h=null;for(let d=0;d<o;d+=1){const g=[];for(let b=0;b<l;b+=1){const v=s[d][b]??" ",E=K[v]??"off";E==="start"?(h={row:d,col:b,heading:qn[v]},g.push("road")):g.push(E),E==="goal"&&u.push({row:d,col:b}),E==="pickup"&&_.push({row:d,col:b})}f.push(g)}const p={type:"grid",vehicle:t,rows:o,cols:l,cell:a,left:i,top:c,cells:f,goals:u};return p.pickups=_.map(d=>({...d,...He(p,d.row,d.col)})),p.start={...He(p,h.row,h.col),heading:h.heading},p}function He(e,t,n){return{x:e.left+(n+.5)*e.cell,y:e.top-(t+.5)*e.cell}}function me(e,t,n){return{row:Math.floor((e.top-n)/e.cell+1e-9),col:Math.floor((t-e.left)/e.cell+1e-9)}}function ze(e,t,n){return t<0||n<0||t>=e.rows||n>=e.cols?"off":e.cells[t][n]}function wt(e,t,n){const r=ze(e,t,n);return r==="wall"||r==="off"}function bt(e){const t=(Math.round(Number(e))%360+360)%360;return Math.abs(Number(e)-Math.round(Number(e)))>1e-6?null:{0:{dr:0,dc:1},90:{dr:-1,dc:0},180:{dr:0,dc:-1},270:{dr:1,dc:0}}[t]??null}const Jn={2:"two",3:"three",4:"four",5:"five"};function kt(e){if(typeof e!="string")return null;const t=e.replace(/\r\n?/g,`
`).split(`
`).map(r=>r.replace(/\s+$/,""));for(;t.length&&!t[0].trim();)t.shift();for(;t.length&&!t[t.length-1].trim();)t.pop();if(t.length===0)return null;const n=Math.min(...t.filter(r=>r.trim()).map(r=>r.match(/^ */)[0].length));return t.map(r=>r.slice(n)).join(`
`)}function Kn(e){return e==="	"?"a tab":`"${e}"`}function Zn(e,t=je){if(typeof e!="string")return['course_map() needs your map as text in triple quotes: turtle.course_map("""…""")'];const n=kt(e);if(!n)return["Your map is empty: draw it with # for walls, . for road, G for the goal and > for the start"];const r=n.split(`
`),s=Math.max(...r.map(u=>u.length)),o=Fe(t),l=[];r.length>V&&l.push(`Your map is ${r.length} rows tall; the most is ${V}`),s>V&&l.push(`Your map is ${s} squares wide; the most is ${V}`);const a=new Set,i=new Set;let c=0,f=0;return r.forEach(u=>{for(const _ of u)_ in K?K[_]==="start"?(c+=1,i.add(_)):K[_]==="goal"&&(f+=1):a.add(_)}),a.size&&l.push(`Your map uses ${[...a].map(Kn).join(", ")}: use # for walls, . for road, G for the goal, * for stars and > for the start`),c===0?l.push(`Your map needs a start: put > where the ${o} begins (or < ^ v to face another way)`):c>1&&l.push(`Your map has ${Jn[c]??c} starts (${[...i].join(" ")}): keep just one`),f===0&&l.push("Your map needs a G for the goal"),l}function z(e){const t=Number(e);return e!==null&&e!==""&&e!==void 0&&Number.isFinite(t)?t:null}function ye(e,t){if(!Array.isArray(e)||e.length!==t)return null;const n=e.map(z);return n.some(r=>r===null)?null:n}function we(e){if(Array.isArray(e)){const t=ye(e,2);return t?{x:t[0],y:t[1]}:null}if(ce(e)){const t=z(e.x),n=z(e.y);return t===null||n===null?null:{x:t,y:n}}return null}function be(e){const t=ye(e,4);if(!t)return null;const[n,r,s,o]=t;return{x1:Math.min(n,s),y1:Math.min(r,o),x2:Math.max(n,s),y2:Math.max(r,o)}}function xt(e){const{x1:t,y1:n,x2:r,y2:s}=e;return[{x1:t,y1:n,x2:r,y2:n},{x1:r,y1:n,x2:r,y2:s},{x1:r,y1:s,x2:t,y2:s},{x1:t,y1:s,x2:t,y2:n}]}const Qn=xt({x1:-Le,y1:-Pe,x2:Le,y2:Pe});function er(e){if(!ce(e))return["a track map must be an object with start, goal and walls"];const t=[];if(e.start!==void 0)if(!ce(e.start))t.push("start must be { x, y, heading }");else{for(const o of["x","y","heading"])e.start[o]!==void 0&&z(e.start[o])===null&&t.push(`start.${o} must be a number`);const r=z(e.start.x)??0,s=z(e.start.y)??0;(Math.abs(r)>Le||Math.abs(s)>Pe)&&t.push(`start (${r}, ${s}) is outside the picture (x and y run from -200 to 200)`)}const n=e.goal;if(n==null?t.push("the track has no goal: add goal: { x, y, r } or goal: { rect: [x1, y1, x2, y2] }"):ce(n)?n.rect!==void 0?be(n.rect)||t.push("goal.rect must be four numbers: [x1, y1, x2, y2]"):we(n)?n.r!==void 0&&!(z(n.r)>0)&&t.push("goal.r must be a number above 0"):t.push("goal needs x and y (and r for its size), or rect: [x1, y1, x2, y2]"):t.push("goal must be { x, y, r } or { rect: [x1, y1, x2, y2] }"),e.walls!==void 0&&(Array.isArray(e.walls)?e.walls.forEach((r,s)=>{(Array.isArray(r)?!!ye(r,4):ce(r)&&!!be(r.rect))||t.push(`wall ${s+1} must be a line [x1, y1, x2, y2] or a box { rect: [x1, y1, x2, y2] }`)}):t.push("walls must be a list")),e.pickups!==void 0&&(Array.isArray(e.pickups)?e.pickups.forEach((r,s)=>{we(r)||t.push(`pickup ${s+1} must be [x, y]`)}):t.push("pickups must be a list of [x, y] points")),e.trackCode!==void 0&&e.trackCode!==null)if(typeof e.trackCode!="string")t.push("trackCode must be text");else{const r=gt(e.trackCode);r.error&&t.push(`trackCode ${r.error}`)}return t}function tr(e,t){var c,f,u;const n=er(e);if(n.length)return{error:n[0]};const r={x:z((c=e.start)==null?void 0:c.x)??0,y:z((f=e.start)==null?void 0:f.y)??0,heading:((z((u=e.start)==null?void 0:u.heading)??0)%360+360)%360},s=e.goal.rect!==void 0?{rect:be(e.goal.rect)}:{...we(e.goal),r:z(e.goal.r)??Bn},o=[],l=[];for(const _ of e.walls??[])if(Array.isArray(_)){const[h,p,d,g]=ye(_,4);o.push({x1:h,y1:p,x2:d,y2:g})}else l.push(be(_.rect));typeof e.trackCode=="string"&&e.trackCode.trim()&&o.push(...gt(e.trackCode).segments);const a=[...o,...l.flatMap(xt),...Qn],i=(e.pickups??[]).map(we);return{type:"track",vehicle:t,radius:Xn,start:r,goal:s,lines:o,rects:l,segments:a,pickups:i}}function St(e,t,n=je){const r=Un.includes(n)?n:je;return e==="grid"?Yn(t,r):e==="track"?tr(t,r):{error:"course type must be grid or track"}}function Et(e,t,n){const r=n.x2-n.x1,s=n.y2-n.y1,o=r*r+s*s;let l=o>0?((e-n.x1)*r+(t-n.y1)*s)/o:0;return l=Math.max(0,Math.min(1,l)),{distance:Math.hypot(e-(n.x1+l*r),t-(n.y1+l*s)),t:l}}function De(e,t,n){let r=1/0;for(const s of e.segments){const{distance:o}=Et(t,n,s);o<r&&(r=o)}return r}function Tt(e,t,n,r,s){const o=Math.hypot(r-t,s-n);if(!(o>0))return{hit:!1,x:t,y:n,t:1};const l=e.radius,a=Math.max(.5,l/4),i=Math.ceil(o/a);let c=0,f=De(e,t,n);const u=_=>({x:t+(r-t)*_,y:n+(s-n)*_});for(let _=1;_<=i;_+=1){const h=_/i,p=u(h),d=De(e,p.x,p.y);if(d<l-1e-9&&d<f-1e-9){let g=c,b=h;for(let E=0;E<20;E+=1){const N=(g+b)/2,O=u(N);De(e,O.x,O.y)<l-1e-9?b=N:g=N}const v=u(g);return{hit:!0,x:v.x,y:v.y,t:g}}c=h,f=d}return{hit:!1,x:r,y:s,t:1}}function nr(e,t,n){const r=e.goal;if(r.rect){const s=r.rect;return t>=s.x1-1e-9&&t<=s.x2+1e-9&&n>=s.y1-1e-9&&n<=s.y2+1e-9}return Math.hypot(t-r.x,n-r.y)<=r.r+1e-9}const rr={turtle:"turtle",car:"car",rover:"rover",boat:"boat",drone:"drone"};function Fe(e){return rr[e]??"turtle"}const $t=1e3,At=2e4,vt=Math.PI/180;function sr(e){const t=Number(e)%360;return t<0?t+360:t+0}function Ge(e){return Number.isFinite(e)&&Math.abs(e-Math.round(e))<1e-9}function Nt(e){return String(Math.round(Number(e)*100)/100)}function or(e,t,{index:n=0,count:r=1,taskId:s=null,studentMap:o=null}={}){const l=Fe(e.vehicle),a=new Set;let i=0,c=0,f=null,u=null;function _(m,w){return u={kind:m,message:w},`stop|${w}`}function h(){return u?`stop|${u.message}`:null}function p(){return i+=1,i>$t?_("moves",`The ${l} made ${$t} moves without the program finishing, so it was stopped. Is a loop going round forever?`):null}function d(m,w){const y=t.state;if(m===y.x&&w===y.y)return;const x={x1:y.x,y1:y.y,x2:m,y2:w,heading:y.heading};t.push(y.penDown?{type:"line",...x,color:y.color,width:y.pensize}:{type:"move",...x}),t.setState({...y,x:m,y:w})}function g(m){if(a.has(m))return;a.add(m);const w=e.pickups[m];t.push({type:"pickup",index:m,x:w.x,y:w.y})}function b(m,w,y,x,$){const M=t.state,P={x:M.x+m*y,y:M.y+w*y};t.push({type:"move",x1:M.x,y1:M.y,x2:P.x,y2:P.y,heading:M.heading}),t.push({type:"move",x1:P.x,y1:P.y,x2:M.x,y2:M.y,heading:M.heading});const D={x:M.x+m*x,y:M.y+w*x};return t.push({type:"crash",x:D.x,y:D.y,heading:M.heading}),t.setState({...t.state,crashed:!0}),f={message:$,x:D.x,y:D.y},_("crash",$)}function v(m,w){if(!Ge(m))return`error|On a grid, ${w}() moves whole squares: use ${w}() or ${w}(2), not ${w}(${Nt(Math.abs(m))}).`;const y=bt(t.state.heading);if(!y)return`error|The ${l} isn't facing along the grid, so it can't drive. Turn it with left() or right().`;const x=m<0?-1:1,$=y.dr*x,M=y.dc*x;for(let P=0;P<Math.abs(Math.round(m));P+=1){const D=me(e,t.state.x,t.state.y),X=D.row+$,B=D.col+M;if(wt(e,X,B)){const ue=ze(e,X,B)==="off"&&(X<0||B<0||X>=e.rows||B>=e.cols)?`The ${l} hit the edge of the map at row ${D.row+1}, column ${D.col+1}.`:`The ${l} hit a wall at row ${X+1}, column ${B+1}.`;return b(M,-$,e.cell*.2,e.cell/2,ue)}const ge=He(e,X,B);d(ge.x,ge.y),e.pickups.forEach((ue,J)=>{ue.row===X&&ue.col===B&&g(J)})}return""}function E(m,w){const y=t.state,x=Tt(e,y.x,y.y,m,w),$={x1:y.x,y1:y.y,x2:x.x,y2:x.y},M=[];e.pickups.forEach((J,te)=>{if(a.has(te))return;const{distance:Ws,t:Ys}=Et(J.x,J.y,$);Ws<=mt&&M.push({pickupIndex:te,t:Ys})}),M.sort((J,te)=>J.t-te.t);for(const{pickupIndex:J,t:te}of M)d($.x1+($.x2-$.x1)*te,$.y1+($.y2-$.y1)*te),g(J);if(d(x.x,x.y),!x.hit)return"";const P=Math.hypot(m-$.x1,w-$.y1)||1,D=(m-$.x1)/P,X=(w-$.y1)/P,B=Math.abs(x.x)+e.radius>=199.5||Math.abs(x.y)+e.radius>=199.5,ge=`x ${Math.round(x.x)}, y ${Math.round(x.y)}`,ue=B?`The ${l} hit the edge of the picture at ${ge}.`:`The ${l} hit a wall at ${ge}.`;return b(D,X,Math.min(4,e.radius/2),e.radius,ue)}function N(m,w){const y=t.state,x=m*vt;return Tt(e,y.x,y.y,y.x+w*Math.cos(x),y.y+w*Math.sin(x)).hit}function O(m){const w=bt(sr(m));if(!w)return!1;const y=me(e,t.state.x,t.state.y);return wt(e,y.row+w.dr,y.col+w.dc)}function k(){const{x:m,y:w}=t.state;if(e.type==="grid"){const y=me(e,m,w);return ze(e,y.row,y.col)==="goal"}return nr(e,m,w)}function R(){const{x:m,y:w}=t.state;if(e.type==="grid"){const y=me(e,m,w);return e.pickups.some(x=>x.row===y.row&&x.col===y.col)}return e.pickups.some(y=>Math.hypot(y.x-m,y.y-w)<=mt)}return{world:e,forward(m,{count:w=!0}={}){const y=h();if(y)return y;const x=Number(m);if(!Number.isFinite(x))return"error|forward() needs a number.";if(w){const P=p();if(P)return P}if(e.type==="grid")return v(x,x<0?"backward":"forward");const $=t.state,M=$.heading*vt;return E($.x+x*Math.cos(M),$.y+x*Math.sin(M))},turn(m,{count:w=!0}={}){const y=h();if(y)return y;const x=Number(m);if(!Number.isFinite(x))return"error|left() and right() need a number of degrees.";if(e.type==="grid"&&!Ge(x/90)){const $=x>=0?"left":"right";return`error|On a grid, the ${l} turns in quarter turns: use ${$}() or ${$}(90), not ${$}(${Nt(Math.abs(x))}).`}if(w){const $=p();if($)return $}return""},circle(){const m=h();return m||(e.type==="grid"?"error|circle() can't be used on a grid course.":p()??"")},setHeading(m){const w=h();if(w)return w;const y=Number(m);return e.type==="grid"&&!Ge(y/90)?"error|On a grid, setheading() takes 0, 90, 180 or 270.":""},goto(m,w){const y=h();if(y)return y;if(e.type==="grid")return"error|goto() can't be used on a grid course: drive with forward(), left() and right().";const x=p();return x||E(Number(m),Number(w))},refuse(m){const w=e.type==="grid"?"a grid course":"a course";return`error|${m}() can't be used on ${w}.`},sense(m){const w=h();if(w)return w;if(c+=1,c>At)return _("sensors",`The program checked the sensors ${At} times without finishing, so it was stopped. Is a loop going round without moving the ${l}?`);const y=t.state.heading;switch(m){case"wall_ahead":return String(e.type==="grid"?O(y):N(y,Ie));case"wall_left":return String(e.type==="grid"?O(y+90):N(y+90,Ie));case"wall_right":return String(e.type==="grid"?O(y-90):N(y-90,Ie));case"at_goal":return String(k());case"on_pickup":return String(R());case"collected":return String(a.size);default:return`error|${m}() isn't a course sensor.`}},get halted(){return u},get moves(){return i},get result(){return{type:e.type,vehicle:e.vehicle,index:n,count:r,...s!=null?{taskId:String(s)}:{},goalReached:k(),crashed:!!f,crash:f?{message:f.message,x:f.x,y:f.y}:null,pickups:a.size,pickupsTotal:e.pickups.length,moves:i,stopped:u&&u.kind!=="crash"?u.kind:null,message:u?u.message:null,...typeof o=="string"?{studentMap:o}:{}}}}}function ar(e){const t=Number(e)>0?Number(e):1;return Math.max(t+4,t*2)}function Mt(e,t){let n=((Number(t)-Number(e))%360+360)%360;return n>180&&(n-=360),n}function Ct(){let e=Oe(),t=[];const n=[];let r=null,s=null,o=null;const l={get state(){return e},setState(u){e=u,r&&r.points.push({x:e.x,y:e.y})},push(u){t.push(u)}};function a(u,_=[]){n.push({name:u,args:_})}function i(u,_,h=null){const{x:p,y:d,heading:g}=u.start,b=u.type==="grid"?Math.max(2,u.cell*.08):3,v={...Oe(),color:Vn,pensize:b},E=h?{penDown:e.penDown,color:e.color,fillColor:e.fillColor,background:e.background,visible:e.visible,speed:e.speed,pensize:n.some(N=>N.name==="pensize")?e.pensize:b}:{};e={...v,...E,x:p,y:d,heading:g},t=[{type:"visible",visible:!1},{type:"move",x1:0,y1:0,x2:p,y2:d,heading:g},{type:"visible",visible:!0}],h&&e.speed!==void 0&&e.speed!==null&&t.push({type:"speed",speed:e.speed}),h&&!e.visible&&t.push({type:"visible",visible:!1}),r=null,s=or(u,l,{index:_.index??0,count:_.count??1,taskId:_.taskId??null,studentMap:h})}function c(u){if(u.x!==e.x||u.y!==e.y){const h={x1:e.x,y1:e.y,x2:u.x,y2:u.y,heading:e.heading};t.push(e.penDown?{type:"line",...h,color:e.color,width:e.pensize}:{type:"move",...h})}e=u,r&&r.points.push({x:e.x,y:e.y})}function f(u,_,h=!1){_!==0&&t.push({type:"turn",from:e.heading,delta:_,...h?{instant:!0}:{}}),e={...e,heading:u}}return{get state(){return e},get commands(){return t},get calls(){return n},setCourse(u={}){const _=St(u.type,u.map,u.vehicle);return _.error?`error|This task's course map can't be used: ${_.error}.`:(o=u,i(_,u),"")},setStudentMap(u){if(!s||!o)return"error|course_map() only works on a course task that lets you make your own map.";if(!o.studentMap)return"error|This task's map is set for you, so course_map() can't change it.";if(o.type!=="grid")return"error|course_map() only works on grid courses.";const _=Fe(o.vehicle);if(s.moves>0)return`error|Call course_map() before the ${_} moves: put it near the top, straight after import turtle.`;const h=Zn(u,o.vehicle);if(h.length)return`error|${h[0]}.`;const p=kt(u),d=St("grid",p,o.vehicle);return d.error?`error|Your map can't be used: ${d.error}.`:(i(d,o,p),"")},sense(u){return s?s.sense(String(u)):`error|${u}() only works on a course task (a task with a map to drive round).`},get course(){return s?s.result:null},get courseHalt(){return s?s.halted:null},forward(u,_=!1){if(a("forward",[u]),s)return s.forward(u,{count:!_});c(Mn(e,Number(u)||0).nextState)},turn(u,_=!1){a("turn",[u]);const h=Number(u)||0;if(s){const p=s.turn(h,{count:!_});if(p)return p}return f(Cn(e,h).heading,h,_),s?"":void 0},goto(u,_){if(a("goto",[u,_]),s)return s.goto(u,_);c(dt(e,Number(u),Number(_)).nextState)},setHeading(u){if(a("setheading",[u]),s){const h=s.setHeading(u);if(h)return h}const _=On(e,Number(u)||0).heading;return f(_,Mt(e.heading,_)),s?"":void 0},home(){if(a("home",[]),s)return s.refuse("home");c(dt(e,0,0).nextState),f(0,Mt(e.heading,0))},reset(){if(a("reset",[]),s)return s.refuse("reset");e=Oe(),t=[],r=null},penUp(){a("penup",[]),e={...e,penDown:!1}},penDown(){a("pendown",[]),e={...e,penDown:!0}},setColor(u){a("pencolor",[u]),e={...e,color:String(u)}},setFillColor(u){a("fillcolor",[u]),e=Rn(e,u)},setBackground(u){a("bgcolor",[u]),e=jn(e,u)},setVisible(u){a(u?"showturtle":"hideturtle",[]),!!u!==e.visible&&t.push({type:"visible",visible:!!u}),e=In(e,u)},setPensize(u){const _=Math.max(0,Number(u)||0);a("pensize",[_]),e={...e,pensize:_}},setSpeed(u){const _=Math.max(0,Math.min(10,Math.round(Number(u)||0)));a("speed",[_]),t.push({type:"speed",speed:_}),e={...e,speed:_}},beginFill(){a("beginfill",[]);const u={type:"fill",points:[],color:e.fillColor,closedAt:null};t.push(u),r={command:u,points:[{x:e.x,y:e.y}]}},endFill(){a("endfill",[]),r&&r.points.length>=3&&(r.command.points=r.points,r.command.color=e.fillColor,r.command.closedAt=t.length),r=null},stamp(){a("stamp",[]),t.push({type:"stamp",x:e.x,y:e.y,heading:e.heading,color:e.color})},write(u,_,h,p){a("write",[u]),t.push({type:"text",x:e.x,y:e.y,text:String(u),color:e.color,align:String(_),fontSize:Number(h)||8,...p&&{bold:!0}})},dot(u=null,_=null){const h=u!=null&&Number.isFinite(Number(u)),p=h?Math.max(1,Number(u)):ar(e.pensize);a("dot",h?[p]:[]),t.push({type:"dot",x:e.x,y:e.y,size:p,color:_==null||_===""?e.color:String(_)})},markCommand(u,_=[]){return a(String(u),Array.isArray(_)?_:[]),s&&u==="circle"?s.circle():s?"":void 0}}}const G=Object.freeze({maxStringChars:500,maxItems:50,maxDepth:3,maxNodes:2400,maxVarNodes:1100,stepNodes:600,stepVarNodes:450,maxReprChars:120,maxPaletteColours:64}),ir=`
import sys as _hs_sys, types as _hs_types, ast as _hs_ast

_HS_MAX_STR = ${G.maxStringChars}
_HS_MAX_ITEMS = ${G.maxItems}
_HS_MAX_DEPTH = ${G.maxDepth}
_HS_MAX_NODES = ${G.maxNodes}
_HS_MAX_VAR_NODES = ${G.maxVarNodes}
_HS_STEP_NODES = ${G.stepNodes}
_HS_STEP_VAR_NODES = ${G.stepVarNodes}
_HS_MAX_PALETTE = ${G.maxPaletteColours}
_HS_MAX_REPR = ${G.maxReprChars}

def _hs_short_repr(value):
    try:
        text = repr(value)
    except BaseException:
        text = '<' + type(value).__name__ + '>'
    if len(text) > _HS_MAX_REPR:
        text = text[:_HS_MAX_REPR] + '...'
    return text

def _hs_encode_value(value, depth=0, budget=None):
    if budget is None:
        budget = [_HS_MAX_NODES]
    budget[0] -= 1
    # An answer that was never waited for (programShape.py.js): the run ends with its error.
    if type(value).__name__ == '_HsPending':
        return {'t': 'obj', 'type': 'waiting', 'r': '…'}
    if value is None:
        return {'t': 'none'}
    if isinstance(value, bool):
        return {'t': 'bool', 'v': value}
    if isinstance(value, int):
        if -9007199254740991 <= value <= 9007199254740991:
            return {'t': 'int', 'v': value}
        return {'t': 'int', 'r': _hs_short_repr(value)}
    if isinstance(value, float):
        node = {'t': 'float', 'r': repr(value)}
        if value == value and value not in (float('inf'), float('-inf')):
            node['v'] = value
        return node
    if isinstance(value, str):
        node = {'t': 'str', 'v': value[:_HS_MAX_STR]}
        if len(value) > _HS_MAX_STR:
            node['more'] = len(value) - _HS_MAX_STR
        return node
    if isinstance(value, (list, tuple, set, frozenset)):
        kind = 'list' if isinstance(value, list) else ('tuple' if isinstance(value, tuple) else 'set')
        items = list(value)
        if kind == 'set':
            try:
                items = sorted(items, key=repr)
            except Exception:
                pass
        node = {'t': kind, 'len': len(items), 'items': []}
        if depth >= _HS_MAX_DEPTH or budget[0] <= 0:
            node['cut'] = True
            return node
        for item in items[:_HS_MAX_ITEMS]:
            if budget[0] <= 0:
                node['cut'] = True
                break
            node['items'].append(_hs_encode_value(item, depth + 1, budget))
        return node
    if isinstance(value, dict):
        node = {'t': 'dict', 'len': len(value), 'items': []}
        if depth >= _HS_MAX_DEPTH or budget[0] <= 0:
            node['cut'] = True
            return node
        for key, item in list(value.items())[:_HS_MAX_ITEMS]:
            if budget[0] <= 0:
                node['cut'] = True
                break
            node['items'].append({
                'k': _hs_encode_value(key, depth + 1, budget),
                'v': _hs_encode_value(item, depth + 1, budget),
            })
        return node
    return {'t': 'obj', 'type': type(value).__name__, 'r': _hs_short_repr(value)}

def _hs_visible_name(name, value, hidden):
    if name.startswith('__') or name.startswith('_hs') or type(value).__name__ == '_HsPending':
        return False
    if name in hidden:
        return False
    if isinstance(value, _hs_types.ModuleType):
        return False
    try:
        if callable(value):
            return False
    except Exception:
        return False
    return True

# The lists the Stage's grid() drew in this run: { id(rows): (rows, palette, width) }, the
# latest call winning. The stage module (src/shared/stage/stagePy.js) keeps them in its
# _hs_drawn list, emptied before every run.
def _hs_drawn_rows():
    module = _hs_sys.modules.get('stage')
    drawn = getattr(module, '_hs_drawn', None) if module is not None else None
    out = {}
    try:
        for entry in list(drawn or []):
            rows, palette = entry[0], entry[1]
            width = entry[2] if len(entry) > 2 else None
            out[id(rows)] = (rows, palette, width)
    except Exception:
        return {}
    return out

# A flat list's width= as a whole number of 1 or more, or None (a list of rows has none).
def _hs_drawn_width(value, width):
    if isinstance(width, bool) or not isinstance(width, int) or width < 1:
        return None
    try:
        if any(isinstance(item, (list, tuple)) for item in value):
            return None
    except Exception:
        return None
    return width

def _hs_palette_words(palette):
    if not isinstance(palette, (list, tuple)) or not palette or len(palette) > _HS_MAX_PALETTE:
        return None
    words = []
    for entry in palette:
        if entry is None:
            words.append('none')
        elif isinstance(entry, str):
            words.append(entry[:40])
        else:
            return None
    return words

def _hs_snapshot(namespace, hidden=(), scope=None, max_nodes=None, max_var_nodes=None):
    total = [max_nodes or _HS_MAX_NODES]
    per_var = max_var_nodes or _HS_MAX_VAR_NODES
    drawn = _hs_drawn_rows()
    out = []
    for name, value in list(namespace.items()):
        if not _hs_visible_name(name, value, hidden):
            continue
        budget = [min(per_var, total[0])]
        start = budget[0]
        try:
            node = _hs_encode_value(value, 0, budget)
        except Exception:
            node = {'t': 'obj', 'type': type(value).__name__, 'r': '?'}
        total[0] -= max(1, start - budget[0])
        mark = drawn.get(id(value))
        if mark is not None and mark[0] is value and node.get('t') in ('list', 'tuple'):
            node['g'] = 1
            words = _hs_palette_words(mark[1])
            if words:
                node['gp'] = words
            width = _hs_drawn_width(value, mark[2])
            if width:
                node['gw'] = width
        out.append({'n': name, 'v': node})
    return {'vars': out, 'scope': scope}

_hs_base = {}

def _hs_is_run_frame(frame):
    return frame.f_code.co_name == '<module>' and frame.f_code.co_filename == '<student>'

def _hs_own_names(namespace):
    return {n: v for n, v in namespace.items() if n not in _hs_base or _hs_base[n] is not v}

def _hs_frame_namespace(frame):
    top = frame
    while top is not None and not _hs_is_run_frame(top):
        top = top.f_back
    namespace = {}
    if top is not None:
        namespace.update(_hs_own_names(top.f_locals))
    if top is frame:
        return namespace, None
    namespace.update(frame.f_locals)
    return namespace, frame.f_code.co_name

def _hs_imported(tree, modules):
    found = {}
    for node in _hs_ast.walk(tree):
        if isinstance(node, _hs_ast.ImportFrom) and (node.module or '').split('.')[0] in modules:
            for alias in node.names:
                module = _hs_sys.modules.get(node.module)
                if alias.name == '*':
                    names = getattr(module, '__all__', None) or dir(module)
                    found.update({n: getattr(module, n, None) for n in names})
                else:
                    found[alias.asname or alias.name] = getattr(module, alias.name, None)
    return found

class _HsStopRun(BaseException):
    pass

class _HsLineWatch:
    def __init__(self, on_line):
        self.on_line = on_line
        self.active = False

    def _on_call(self, frame, event, arg):
        if not self.active or frame.f_code.co_filename != '<student>':
            return None
        return self._on_event

    def _on_event(self, frame, event, arg):
        if not self.active:
            return None
        if event == 'line':
            try:
                keep = self.on_line(frame, frame.f_lineno)
            except _HsStopRun:
                self.stop(frame)
                raise
            except Exception:
                keep = False
            if keep is False:
                self.stop(frame)
                return None
        return self._on_event

    def start(self):
        self.active = True
        _hs_sys.settrace(self._on_call)

    def stop(self, frame=None):
        self.active = False
        _hs_sys.settrace(None)
        while frame is not None:
            try:
                frame.f_trace = None
            except Exception:
                pass
            frame = frame.f_back
`,lr=`
import ast as _hs_ast, asyncio as _hs_asyncio, functools as _hs_functools, sys as _hs_sys

_hs_waiting = {}

# "RuntimeError" to read, but a student's \`except Exception\` can't swallow it.
_HsCannotWait = type('RuntimeError', (BaseException,), {'__module__': 'builtins'})

class _HsPending:
    def __init__(self, coroutine, name):
        frame = _hs_sys._getframe(1)
        while frame is not None and frame.f_code.co_filename != '<student>':
            frame = frame.f_back
        self._hs_coroutine, self._hs_name = coroutine, name
        self._hs_line = frame.f_lineno if frame is not None else 1
        self._hs_init = frame is not None and frame.f_code.co_name == '__init__'
        _hs_waiting[id(self)] = self

    def __await__(self):
        _hs_waiting.pop(id(self), None)
        return self._hs_coroutine.__await__()

    # Raised on the line that made the call, wherever its answer was used.
    def _hs_use(self, *args, **kwargs):
        where = ('inside __init__. Do it outside the class (and pass the answer in).' if self._hs_init
                 else 'here (map(), sorted(), a lambda, yield, @property, a class body or a __special__ method).')
        error = _HsCannotWait(self._hs_name + '() has to wait, and Python cannot wait ' + where)
        code = compile(chr(10) * (self._hs_line - 1) + 'raise _hs_error', '<student>', 'exec')
        tracer = _hs_sys.gettrace()
        _hs_sys.settrace(None)
        try:
            exec(code, {'_hs_error': error})
        finally:
            _hs_sys.settrace(tracer)  # A variable tag's repr() lands here too: keep counting.

    __bool__ = __str__ = __repr__ = __format__ = __hash__ = __call__ = _hs_use
    __eq__ = __ne__ = __lt__ = __le__ = __gt__ = __ge__ = _hs_use
    __len__ = __iter__ = __getitem__ = __setitem__ = __contains__ = _hs_use
    __add__ = __radd__ = __sub__ = __rsub__ = __mul__ = __rmul__ = __pow__ = __rpow__ = _hs_use
    __truediv__ = __rtruediv__ = __floordiv__ = __rfloordiv__ = __mod__ = __rmod__ = _hs_use
    __neg__ = __abs__ = __int__ = __float__ = __index__ = __round__ = _hs_use

    def __getattr__(self, name):
        self._hs_use()

# An async function (or shim sleep) as the program sees it.
def _hs_wait(function):
    @_hs_functools.wraps(function)
    def call(*args, **kwargs):
        return _HsPending(function(*args, **kwargs), function.__name__.lstrip('_') or 'it')
    call._hs_waits = True
    return call

async def _hs_given(value):
    return value

# Where the program can wait. The coroutine itself is handed back, so waiting costs recursion
# no extra frames.
def _hs_aw(value):
    if type(value) is not _HsPending:
        return _hs_given(value)
    _hs_waiting.pop(id(value), None)
    return value._hs_coroutine

# Where it can't.
def _hs_now(value):
    if type(value) is _HsPending:
        value._hs_use()
    return value

def _hs_close_waiting():
    for pending in list(_hs_waiting.values()):
        pending._hs_coroutine.close()
    _hs_waiting.clear()

# Something that had to wait never ran: raise it on the line that called it.
def _hs_check_waited():
    for pending in list(_hs_waiting.values()):
        _hs_close_waiting()
        pending._hs_use()

# The name an expression goes by: f, or the attribute in anything.f.
def _hs_name(node):
    if isinstance(node, _hs_ast.Attribute):
        return node.attr
    return node.id if isinstance(node, _hs_ast.Name) else None

# A function's own nodes (its lambdas included, nested def and class bodies not).
def _hs_own_nodes(function):
    stack = list(function.body)
    while stack:
        node = stack.pop()
        yield node
        inner = isinstance(node, (_hs_ast.FunctionDef, _hs_ast.AsyncFunctionDef, _hs_ast.ClassDef))
        # A nested def's or class's decorators, bases and defaults run here; its body doesn't.
        body = node.body if inner else []
        stack.extend(n for n in _hs_ast.iter_child_nodes(node) if n not in body)

# The defs that must be async: they call a blocking name or another such def (anything.f() only
# reaches a method f), or hand one to a call. Once one is handed around as a value (or decorated),
# so are the defs that call a function held in a variable, parameter, attribute, list or dict.
def _hs_async_defs(tree, blocking):
    nodes = list(_hs_ast.walk(tree))
    held = {n.arg for n in nodes if isinstance(n, _hs_ast.arg)}
    held |= {_hs_name(n) for n in nodes if isinstance(getattr(n, 'ctx', None), _hs_ast.Store)}
    methods = {d for c in nodes if isinstance(c, _hs_ast.ClassDef) for d in c.body}
    called = {id(n.func) for n in nodes if isinstance(n, _hs_ast.Call)}
    values = {n.id for n in nodes if isinstance(n, _hs_ast.Name) and id(n) not in called}
    defs = [
        d for d in nodes
        if isinstance(d, _hs_ast.FunctionDef)
        and not (d.name.startswith('__') and d.name.endswith('__'))
        and not any(isinstance(n, (_hs_ast.Yield, _hs_ast.YieldFrom)) for n in _hs_own_nodes(d))
    ]
    names, attributes, chosen = set(blocking), set(blocking), set()

    def waits(n):
        if not isinstance(n, _hs_ast.Call):
            return False
        passed = [*n.args, *(k.value for k in n.keywords)]
        reach = attributes if isinstance(n.func, _hs_ast.Attribute) else names
        if _hs_name(n.func) in reach or any(_hs_name(a) in names for a in passed):
            return True
        if not (values & names or any(d.decorator_list for d in chosen)):
            return False
        return isinstance(n.func, _hs_ast.Subscript) or _hs_name(n.func) in held

    while True:
        before = len(chosen)
        for d in defs:
            if d not in chosen and any(waits(n) for n in _hs_own_nodes(d)):
                chosen.add(d)
                names.add(d.name)
                if d in methods:
                    attributes.add(d.name)
        if len(chosen) == before:
            return chosen

class _HsShape(_hs_ast.NodeTransformer):
    def __init__(self, chosen):
        self.chosen = chosen
        self.can_wait = True

    def _within(self, can_wait, nodes):
        outer, self.can_wait = self.can_wait, can_wait
        out = [self.visit(n) for n in nodes]
        self.can_wait = outer
        return out

    def visit_FunctionDef(self, node):
        waits = node in self.chosen or isinstance(node, _hs_ast.AsyncFunctionDef)
        node.decorator_list = [self.visit(d) for d in node.decorator_list]
        node.args = self.visit(node.args)
        node.body = self._within(waits, node.body)
        if node not in self.chosen:
            return node
        new = _hs_ast.AsyncFunctionDef(**{f: getattr(node, f, None) for f in node._fields})
        wrap = _hs_ast.Name(id='_hs_wait', ctx=_hs_ast.Load())
        new.decorator_list.append(_hs_ast.copy_location(wrap, node))
        return _hs_ast.copy_location(new, node)

    visit_AsyncFunctionDef = visit_FunctionDef

    def visit_ClassDef(self, node):
        body, node.body = node.body, []
        self.generic_visit(node)
        node.body = self._within(False, body)
        return node

    # A call whose answer goes straight to the caller, which can wait for it.
    def _handed_on(self, node):
        if not self.can_wait and isinstance(node, _hs_ast.IfExp):
            node.test = self.visit(node.test)
            node.body, node.orelse = self._handed_on(node.body), self._handed_on(node.orelse)
            return node
        if not self.can_wait and isinstance(node, _hs_ast.BoolOp):
            node.values = [*map(self.visit, node.values[:-1]), self._handed_on(node.values[-1])]
            return node
        if not self.can_wait and isinstance(node, _hs_ast.Call):
            self.generic_visit(node)
            return node
        return self.visit(node)

    def visit_Lambda(self, node):
        node.args = self.visit(node.args)
        outer, self.can_wait = self.can_wait, False
        node.body = self._handed_on(node.body)
        self.can_wait = outer
        return node

    def visit_Return(self, node):
        node.value = node.value and self._handed_on(node.value)
        if self.can_wait and node.value and not isinstance(node.value, _hs_ast.Await):  # return answers[0]
            node.value = _hs_ast.copy_location(_hs_ast.Await(value=self._call('_hs_aw', node.value)), node)
        return node

    # A bare except: must not swallow "cannot wait" (or slow-mo's stop).
    def visit_ExceptHandler(self, node):
        kind = _hs_ast.Name(id='Exception', ctx=_hs_ast.Load())
        node.type = node.type or _hs_ast.copy_location(kind, node)
        self.generic_visit(node)
        return node

    def visit_GeneratorExp(self, node):
        node.generators[0].iter = self.visit(node.generators[0].iter)
        first, node.generators[0].iter = node.generators[0].iter, _hs_ast.Constant(None)
        node.elt = self._within(False, [node.elt])[0]
        node.generators = self._within(False, node.generators)
        node.generators[0].iter = first
        return node

    def _call(self, name, node):
        func = _hs_ast.copy_location(_hs_ast.Name(id=name, ctx=_hs_ast.Load()), node)
        return _hs_ast.copy_location(_hs_ast.Call(func=func, args=[node], keywords=[]), node)

    def visit_Call(self, node):
        self.generic_visit(node)
        if not self.can_wait:
            return self._call('_hs_now', node)
        return _hs_ast.copy_location(_hs_ast.Await(value=self._call('_hs_aw', node)), node)

    def visit_Await(self, node):
        # The student's own await: leave that call to it.
        self.generic_visit(node.value)
        return node

# Rewrites the tree in place, only when the program names something that has to wait.
def _hs_shape(tree, blocking):
    nodes = list(_hs_ast.walk(tree))
    blocking = set(blocking)
    blocking |= {
        a.asname for n in nodes if isinstance(n, _hs_ast.ImportFrom)
        for a in n.names if a.asname and a.name in blocking
    }
    used = {n.id for n in nodes if isinstance(n, _hs_ast.Name)}
    used |= {n.attr for n in nodes if isinstance(n, _hs_ast.Attribute)}
    if used & blocking:
        _HsShape(_hs_async_defs(tree, blocking)).visit(tree)
        _hs_ast.fix_missing_locations(tree)
`,ur=`
import json as _json
import sys as _sys
try:
    import js as _js
except Exception:
    _js = None

WIDTH = 400
HEIGHT = 400

__all__ = ['background', 'rect', 'square', 'circle', 'polygon', 'line', 'text', 'stamp', 'grid',
           'clear', 'hue', 'WIDTH', 'HEIGHT']


def _hs_unsendable(value):
    return {'__hs_type__': type(value).__name__}


def _payload(name, args, kwargs, label=None, tuples=False):
    data = {'args': list(args), 'kwargs': kwargs}
    if label:
        data['label'] = label
    if tuples:
        data['tuples'] = True
    try:
        return _json.dumps(data, allow_nan=False, default=_hs_unsendable)
    except ValueError:
        raise ValueError(name + '(): use ordinary numbers, not infinity or nan') from None


def _raise(problem):
    kind, _sep, message = problem.partition('|')
    error = {'TypeError': TypeError, 'RuntimeError': RuntimeError}.get(kind, ValueError)
    raise error(message) from None


def _draw(name, args, kwargs, label=None, tuples=False):
    payload = _payload(name, args, kwargs, label, tuples)
    if _js is None:
        return
    problem = str(_js.__hsStageCall(name, payload) or '')
    if problem:
        _raise(problem)


def background(*args, **kwargs):
    """background(colour): fills the whole stage with a colour."""
    _draw('background', args, kwargs)


def circle(*args, **kwargs):
    """circle(r, colour, x, y): a circle of radius r centred on (x, y) (default: the middle).
    Also angle=, opacity=, outline=, width=; colour=None draws just the outline."""
    _draw('circle', args, kwargs)


def square(*args, **kwargs):
    """square(size, colour, x, y): a square centred on (x, y) (default: the middle).
    Also angle= (degrees clockwise), opacity=, outline=, width=; colour=None for an outline."""
    _draw('square', args, kwargs)


def rect(*args, **kwargs):
    """rect(w, h, colour, x, y): a rectangle w wide and h tall, centred on (x, y).
    Also angle= (degrees clockwise), opacity=, outline=, width=; colour=None for an outline."""
    _draw('rect', args, kwargs)


def polygon(*args, **kwargs):
    """polygon(sides, size, colour, x, y): a regular shape, size from centre to corner, one
    corner pointing up. Also angle=, opacity=, outline=, width=; colour=None for an outline."""
    _draw('polygon', args, kwargs)


def line(*args, **kwargs):
    """line(x1, y1, x2, y2, colour, width=2): a line from (x1, y1) to (x2, y2)."""
    _draw('line', args, kwargs)


def text(*args, **kwargs):
    """text(words, colour, x, y, size=16): words centred on (x, y). Also angle=, opacity=."""
    args = list(args)
    if args and args[0] is not None and not isinstance(args[0], str):
        args[0] = str(args[0])
    if kwargs.get('words') is not None and not isinstance(kwargs['words'], str):
        kwargs['words'] = str(kwargs['words'])
    _draw('text', args, kwargs)


def stamp(*args, **kwargs):
    """stamp(emoji, x, y, size=32): an emoji centred on (x, y). Also angle=, opacity=."""
    _draw('stamp', args, kwargs)


# The lists grid() drew in this run, with their palettes and width=, so the name-tag panel can
# tell which variables are on the Stage (showVariables stageLists). The worker empties it before
# each run.
_hs_drawn = []


# The caller's variable name for a value (the student's 'pixels', local or top-level), or None.
def _hs_name_of(value, frame):
    try:
        for name, item in [*frame.f_locals.items(), *frame.f_globals.items()]:
            if item is value and not name.startswith('_'):
                return name
    except Exception:
        pass
    return None


def grid(*args, **kwargs):
    """grid(rows, palette, cell, x, y): a 2D list as a pixel grid centred on (x, y).
    grid(values, width=8): one long list, 8 squares to a row.
    Values index palette, or are colours themselves."""
    rows = args[0] if len(args) > 0 else kwargs.get('rows')
    label = None
    if isinstance(rows, (list, tuple)):
        try:
            label = _hs_name_of(rows, _sys._getframe(1))
        except Exception:
            label = None
    _draw('grid', args, kwargs, label)
    palette = args[1] if len(args) > 1 else kwargs.get('palette')
    _hs_drawn.append((rows, palette, kwargs.get('width')))
    if len(_hs_drawn) > 50:
        del _hs_drawn[0]


def clear(*args, **kwargs):
    """clear(): wipes the stage back to white."""
    _draw('clear', args, kwargs)


def hue(*args, **kwargs):
    """hue(n, light=50): a colour round the colour wheel as a hex string.
    hue(0) is red, hue(120) green, hue(240) blue; it wraps every 360."""
    payload = _payload('hue', args, kwargs)
    if _js is None:
        return '#ff0000'
    answer = str(_js.__hsStageHue(payload) or '')
    if answer.startswith('ok|'):
        return answer[3:]
    _raise(answer)
`+`

# ── Image Lab (src/shared/stage/stagePicturesPy.js) ─────────────────────────────────────────
__all__ += ['rgb', 'red', 'green', 'blue', 'load_image', 'snapshot']

_HS_HEX_DIGITS = frozenset('0123456789abcdef')


def _hs_given(value):
    if value is None or isinstance(value, bool):
        return str(value)
    if isinstance(value, (int, float)):
        return repr(value)
    if isinstance(value, str):
        return "the text '" + value[:30] + "'"
    return 'a ' + type(value).__name__


def _hs_is_number(value):
    return isinstance(value, (int, float)) and not isinstance(value, bool)


# A number as a colour channel: rounded, and kept within 0-255.
def _hs_channel(fn, name, value):
    if not _hs_is_number(value):
        raise TypeError(fn + '(): ' + name + ' should be a number from 0 to 255, like 200, not ' + _hs_given(value)) from None
    if value != value or value in (float('inf'), float('-inf')):
        raise ValueError(fn + '(): ' + name + ' should be an ordinary number from 0 to 255') from None
    return int(max(0, min(255, value)) + 0.5)


def _hs_hex(r, g, b, fn='rgb'):
    return '#%02x%02x%02x' % (_hs_channel(fn, 'red', r), _hs_channel(fn, 'green', g), _hs_channel(fn, 'blue', b))


def _hs_is_colour_tuple(value):
    return isinstance(value, tuple) and len(value) in (3, 4) and all(_hs_is_number(n) for n in value)


def rgb(*args, **kwargs):
    """rgb(r, g, b): a colour from how much red, green and blue it has (each 0 to 255), as a hex
    string like '#ff8800'. rgb(255, 136, 0) is orange."""
    if len(args) == 1 and not kwargs and _hs_is_colour_tuple(args[0]):
        args = tuple(args[0][:3])
    names = ('r', 'g', 'b')
    values = list(args)
    for key in kwargs:
        if key not in names:
            raise TypeError('rgb() has no ' + key + '= — it takes r, g and b, like rgb(255, 136, 0)') from None
    for i, key in enumerate(names):
        if key in kwargs:
            if i < len(values):
                raise TypeError('rgb() got ' + key + ' twice') from None
            values.append(kwargs[key])
    if len(values) != 3:
        raise TypeError('rgb() needs three numbers: red, green and blue, each 0 to 255, like rgb(255, 136, 0)') from None
    return _hs_hex(values[0], values[1], values[2])


# Any Stage colour as '#rrggbb' (for red(), green(), blue()).
def _hs_colour_hex(fn, args, kwargs):
    if len(args) == 1 and not kwargs:
        value = args[0]
        if _hs_is_colour_tuple(value):
            return _hs_hex(value[0], value[1], value[2], fn)
        if isinstance(value, str):
            text = value.strip().lower()
            if len(text) == 7 and text[0] == '#' and _HS_HEX_DIGITS.issuperset(text[1:]):
                return text
    if _js is None:
        return '#000000'
    answer = str(_js.__hsStageColour(fn, _payload(fn, args, kwargs)) or '')
    if answer.startswith('ok|'):
        return answer[3:]
    _raise(answer or 'ValueError|' + fn + "(): give it a colour, like '#ff8800'")


def red(*args, **kwargs):
    """red(c): how much red is in colour c, from 0 to 255. red('#ff8800') is 255."""
    return int(_hs_colour_hex('red', args, kwargs)[1:3], 16)


def green(*args, **kwargs):
    """green(c): how much green is in colour c, from 0 to 255. green('#ff8800') is 136."""
    return int(_hs_colour_hex('green', args, kwargs)[3:5], 16)


def blue(*args, **kwargs):
    """blue(c): how much blue is in colour c, from 0 to 255. blue('#ff8800') is 0."""
    return int(_hs_colour_hex('blue', args, kwargs)[5:7], 16)


# The worker's answer 'ok|rrggbb…' as a list of '#rrggbb'.
def _hs_pixels(fn, answer):
    answer = str(answer or '')
    if answer.startswith('names|'):
        return answer[6:].split(',')
    if not answer.startswith('ok|'):
        _raise(answer or 'RuntimeError|' + fn + "() didn't work — press Run again")
    hexes = answer[3:]
    return ['#' + hexes[i:i + 6] for i in range(0, len(hexes), 6)]


def load_image(*args, **kwargs):
    """load_image(name, size=32): a picture from the Head Start image library, as one long list
    of colours, row by row. Draw it with grid(pixels, width=32). size can be 8, 16, 32 or 64."""
    if _js is None:
        return []
    return _hs_pixels('load_image', _js.__hsStageImage(_payload('load_image', args, kwargs)))


def snapshot(*args, **kwargs):
    """snapshot(size=32): what the Stage shows so far, as one long list of colours, row by row
    (shapes and grids; not text or emoji). Draw it with grid(pixels, width=32)."""
    if _js is None:
        return []
    return _hs_pixels('snapshot', _js.__hsStageSnapshot(_payload('snapshot', args, kwargs)))


_HS_SEE_THROUGH = frozenset(('transparent', 'none', 'clear'))
_HS_COLOUR_EXAMPLE = "'orange', '#ff8800' or rgb(255, 136, 0)"


# What a value matches as, for recolour(): '#rrggbb' for any colour however it is written, the
# number itself for a palette index, 'transparent' for a see-through word. A picture's value that
# is none of these gives None and never matches; old and new (strict) raise instead.
def _hs_match_key(value, known, strict=False, name='old'):
    if _hs_is_colour_tuple(value):
        return '#%02x%02x%02x' % tuple(int(max(0, min(255, n)) + 0.5) for n in value[:3])
    if _hs_is_number(value):
        return value
    if not isinstance(value, str):
        if strict:
            raise TypeError('recolour(): ' + name + ' should be a colour, like ' + _HS_COLOUR_EXAMPLE + ', not ' + _hs_given(value)) from None
        return None
    text = value.strip().lower()
    if text in known:
        return known[text]
    if len(text) == 7 and text[0] == '#' and _HS_HEX_DIGITS.issuperset(text[1:]):
        key = text
    elif text in _HS_SEE_THROUGH:
        key = 'transparent'
    elif _js is None:
        key = text
    else:
        answer = str(_js.__hsStageColour('recolour', _payload('recolour', [value], {})) or '')
        if answer.startswith('ok|'):
            key = answer[3:]
        elif strict:
            _raise(answer or 'ValueError|recolour(): ' + name + ' should be a colour, like ' + _HS_COLOUR_EXAMPLE)
        else:
            key = None
    known[text] = key
    return key


def _hs_palette_number(name, value):
    if isinstance(value, float) and not value.is_integer() or value != value:
        raise TypeError('recolour(): ' + name + ' should be a colour, or a whole number from 0 for a palette, like recolour(rows, 1, 2), not ' + _hs_given(value)) from None
    if value < 0:
        raise ValueError('recolour(): ' + name + ' is ' + _hs_given(value) + ', but palette numbers start at 0, like recolour(rows, 1, 2)') from None


# Is this item of a picture a row (a list, or a tuple that isn't one (r, g, b) colour)? Matches
# grid(), which draws list and tuple rows alike.
def _hs_is_row(item, numbers):
    if isinstance(item, list):
        return True
    return isinstance(item, tuple) and (numbers or not _hs_is_colour_tuple(item))


def recolour(*args, **kwargs):
    """recolour(picture, old, new): changes every square of the picture that is colour old to
    colour new, in the picture itself. recolour(spy, 'orange', 'royalblue') then grid(spy, width=16)."""
    example = "like recolour(spy, 'orange', 'blue')"
    names = ('picture', 'old', 'new')
    for key in kwargs:
        if key not in names:
            raise TypeError('recolour() has no ' + key + '= — it takes picture, old and new, ' + example) from None
    values = list(args)
    for i, key in enumerate(names):
        if key in kwargs:
            if i < len(values):
                raise TypeError('recolour(): ' + key + ' is given twice, once in its place and once as ' + key + '=. Give it once, ' + example) from None
            values.append(kwargs[key])
    if len(values) != 3:
        raise TypeError('recolour() needs three things: the picture, the colour to find and the colour to put instead, ' + example) from None
    picture, old, new = values
    if isinstance(picture, tuple):
        raise TypeError("recolour(): picture is a tuple, which can't be changed. Make it a list first, like spy = list(spy)") from None
    if not isinstance(picture, list):
        message = 'recolour(): picture should be a list of colours, like spy = load_image("pixel_fox", size=16), not ' + _hs_given(picture)
        if isinstance(picture, str):
            message += ". Use the picture's name without quotes, like recolour(spy, ...)"
        raise TypeError(message) from None
    known = {}
    find = _hs_match_key(old, known, True, 'old')
    _hs_match_key(new, known, True, 'new')
    numbers = _hs_is_number(old)
    if numbers:
        _hs_palette_number('old', old)
    if _hs_is_number(new):
        _hs_palette_number('new', new)
    if numbers != _hs_is_number(new):
        first, second = ('old', 'new') if numbers else ('new', 'old')
        raise TypeError('recolour(): ' + first + ' is a palette number but ' + second + " is a colour. Use two colours, like recolour(spy, 'orange', 'blue'), or two numbers, like recolour(rows, 1, 2)") from None
    put = _hs_tuple_colour(new)

    # The squares, row by row; a picture made only of the other kind of value gets a plain error.
    rows = [picture] + [row for row in picture if _hs_is_row(row, numbers)]
    has_number = has_colour = False
    for row in rows:
        for item in row:
            if _hs_is_row(item, numbers):
                continue
            if _hs_is_number(item):
                has_number = True
            elif isinstance(item, str) or _hs_is_colour_tuple(item):
                has_colour = True
    try:
        label = _hs_name_of(picture, _sys._getframe(1)) or 'the picture'
    except Exception:
        label = 'the picture'
    if numbers and has_colour and not has_number:
        raise TypeError('recolour(): ' + label + " is made of colours, not palette numbers, so old should be a colour, like recolour(spy, 'orange', 'blue')") from None
    if not numbers and has_number and not has_colour:
        raise TypeError('recolour(): ' + label + ' is made of palette numbers, not colours, so old should be a number, like recolour(rows, 1, 2)') from None

    def swap(items):
        changed = list(items)
        for i, item in enumerate(changed):
            if not _hs_is_row(item, numbers) and _hs_match_key(item, known) == find:
                changed[i] = put
        return changed

    picture[:] = swap(picture)
    for i, row in enumerate(picture):
        if isinstance(row, list):
            row[:] = swap(row)
        elif _hs_is_row(row, numbers):
            # A tuple row can't change, so the picture gets a new tuple in its place (only when
            # something in it changed).
            changed = tuple(swap(row))
            if changed != row:
                picture[i] = changed


__all__ += ['recolour']


def _hs_tuple_colour(value):
    if _hs_is_colour_tuple(value):
        return '#%02x%02x%02x' % tuple(int(max(0, min(255, n)) + 0.5) for n in value[:3])
    return value


# A call's values with every (r, g, b) tuple that is a colour turned into '#rrggbb', and whether
# a grid's cells had any (so the colour tap never shows one as a '#rrggbb' string).
def _hs_colour_values(name, args, kwargs):
    if name != 'grid':
        return [_hs_tuple_colour(v) for v in args], {k: _hs_tuple_colour(v) for k, v in kwargs.items()}, False
    args = list(args)
    kwargs = dict(kwargs)
    flat = kwargs.get('width') is not None
    found = []

    def cell(value):
        if _hs_is_colour_tuple(value):
            found.append(True)
        return _hs_tuple_colour(value)

    def cells(rows):
        if not isinstance(rows, (list, tuple)):
            return rows
        if flat:
            return [cell(v) for v in rows]
        return [[cell(v) for v in row] if isinstance(row, (list, tuple)) else row for row in rows]

    def palette(value):
        return [_hs_tuple_colour(v) for v in value] if isinstance(value, (list, tuple)) else value

    if args:
        args[0] = cells(args[0])
    elif 'rows' in kwargs:
        kwargs['rows'] = cells(kwargs['rows'])
    if len(args) > 1:
        args[1] = palette(args[1])
    elif 'palette' in kwargs:
        kwargs['palette'] = palette(kwargs['palette'])
    return args, kwargs, bool(found)


_hs_draw_plain = _draw


def _draw(name, args, kwargs, label=None):
    args, kwargs, tuples = _hs_colour_values(name, args, kwargs)
    _hs_draw_plain(name, args, kwargs, label, tuples)
`,cr=`
import sys as _hs_sys, types as _hs_types
_hs_stage_module = _hs_types.ModuleType('stage')
_hs_stage_module.__file__ = '<stage>'
exec(compile(_hs_stage_src, '<stage>', 'exec'), _hs_stage_module.__dict__)
_hs_sys.modules['stage'] = _hs_stage_module
del _hs_stage_module
`,Ue=Object.freeze([{name:"black",hex:"#000000"},{name:"dark_blue",hex:"#1d2b53"},{name:"dark_purple",hex:"#7e2553"},{name:"dark_green",hex:"#008751"},{name:"brown",hex:"#ab5236"},{name:"dark_gray",hex:"#5f574f"},{name:"light_gray",hex:"#c2c3c7"},{name:"white",hex:"#fff1e8"},{name:"red",hex:"#ff004d"},{name:"orange",hex:"#ffa300"},{name:"yellow",hex:"#ffec27"},{name:"green",hex:"#00e436"},{name:"blue",hex:"#29adff"},{name:"lavender",hex:"#83769c"},{name:"pink",hex:"#ff77a8"},{name:"peach",hex:"#ffccaa"}]);Object.freeze(Object.fromEntries(Ue.map(({name:e,hex:t})=>[e,t])));const _r=`aliceblue f0f8ff antiquewhite faebd7 aqua 00ffff aquamarine 7fffd4 azure f0ffff
beige f5f5dc bisque ffe4c4 black 000000 blanchedalmond ffebcd blue 0000ff blueviolet 8a2be2
brown a52a2a burlywood deb887 cadetblue 5f9ea0 chartreuse 7fff00 chocolate d2691e coral ff7f50
cornflowerblue 6495ed cornsilk fff8dc crimson dc143c cyan 00ffff darkblue 00008b darkcyan 008b8b
darkgoldenrod b8860b darkgray a9a9a9 darkgreen 006400 darkgrey a9a9a9 darkkhaki bdb76b
darkmagenta 8b008b darkolivegreen 556b2f darkorange ff8c00 darkorchid 9932cc darkred 8b0000
darksalmon e9967a darkseagreen 8fbc8f darkslateblue 483d8b darkslategray 2f4f4f
darkslategrey 2f4f4f darkturquoise 00ced1 darkviolet 9400d3 deeppink ff1493 deepskyblue 00bfff
dimgray 696969 dimgrey 696969 dodgerblue 1e90ff firebrick b22222 floralwhite fffaf0
forestgreen 228b22 fuchsia ff00ff gainsboro dcdcdc ghostwhite f8f8ff gold ffd700 goldenrod daa520
gray 808080 green 008000 greenyellow adff2f grey 808080 honeydew f0fff0 hotpink ff69b4
indianred cd5c5c indigo 4b0082 ivory fffff0 khaki f0e68c lavender e6e6fa lavenderblush fff0f5
lawngreen 7cfc00 lemonchiffon fffacd lightblue add8e6 lightcoral f08080 lightcyan e0ffff
lightgoldenrodyellow fafad2 lightgray d3d3d3 lightgreen 90ee90 lightgrey d3d3d3 lightpink ffb6c1
lightsalmon ffa07a lightseagreen 20b2aa lightskyblue 87cefa lightslategray 778899
lightslategrey 778899 lightsteelblue b0c4de lightyellow ffffe0 lime 00ff00 limegreen 32cd32
linen faf0e6 magenta ff00ff maroon 800000 mediumaquamarine 66cdaa mediumblue 0000cd
mediumorchid ba55d3 mediumpurple 9370db mediumseagreen 3cb371 mediumslateblue 7b68ee
mediumspringgreen 00fa9a mediumturquoise 48d1cc mediumvioletred c71585 midnightblue 191970
mintcream f5fffa mistyrose ffe4e1 moccasin ffe4b5 navajowhite ffdead navy 000080 oldlace fdf5e6
olive 808000 olivedrab 6b8e23 orange ffa500 orangered ff4500 orchid da70d6 palegoldenrod eee8aa
palegreen 98fb98 paleturquoise afeeee palevioletred db7093 papayawhip ffefd5 peachpuff ffdab9
peru cd853f pink ffc0cb plum dda0dd powderblue b0e0e6 purple 800080 rebeccapurple 663399
red ff0000 rosybrown bc8f8f royalblue 4169e1 saddlebrown 8b4513 salmon fa8072 sandybrown f4a460
seagreen 2e8b57 seashell fff5ee sienna a0522d silver c0c0c0 skyblue 87ceeb slateblue 6a5acd
slategray 708090 slategrey 708090 snow fffafa springgreen 00ff7f steelblue 4682b4 tan d2b48c
teal 008080 thistle d8bfd8 tomato ff6347 turquoise 40e0d0 violet ee82ee wheat f5deb3
white ffffff whitesmoke f5f5f5 yellow ffff00 yellowgreen 9acd32`;function fr(e){const t=e.split(/\s+/).filter(Boolean),n={};for(let r=0;r+1<t.length;r+=2)n[t[r]]=`#${t[r+1]}`;return n}const ke=Object.freeze(fr(_r)),Ot=Object.freeze(Object.fromEntries(Ue.map(({name:e,hex:t})=>[e,t]))),hr=Object.freeze(Ue.map(({hex:e})=>e)),dr=new Set(["transparent","none","clear"]);function qe(e){return typeof e=="string"&&dr.has(e.trim().toLowerCase())}function Xe(e){if(typeof e!="string")return null;const t=e.trim().toLowerCase();if(!t)return null;const n=t.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/);if(n){const o=n[1];return o.length===3?`#${o.split("").map(l=>l+l).join("")}`:`#${o}`}if(ke[t])return ke[t];const r=t.replace(/[\s-]+/g,"_").replace(/grey/g,"gray");if(Ot[r])return Ot[r];const s=t.replace(/[\s_-]+/g,"");return ke[s]?ke[s]:null}function pr(e){const t=parseInt(String(e).slice(1),16);return[t>>16&255,t>>8&255,t&255]}function gr([e,t,n]){return`#${[e,t,n].map(r=>Math.max(0,Math.min(255,r)).toString(16).padStart(2,"0")).join("")}`}function mr(e,t=50){const n=(Number(e)%360+360)%360/360,r=Math.max(0,Math.min(100,Number(t)))/100,s=r<.5?r*2:1,o=2*r-s,l=a=>{let i=a;return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(s-o)*6*i:i<1/2?s:i<2/3?o+(s-o)*(2/3-i)*6:o};return gr([l(n+1/3),l(n),l(n-1/3)].map(a=>Math.round(a*255)))}const W=400,yr="#ffffff",wr=W/2,br="#4169e1",Rt="#000000",_e=2e4,ne=100,jt=2e5,It=200,kr=16,Lt=100,xr=Object.freeze(["background","rect","square","circle","polygon","line","text","stamp","grid","clear"]),Be="a name like 'red' or a hex code like '#ff0000'";function U(e){return e==null?"None":e===!0?"True":e===!1?"False":typeof e=="number"?String(e):typeof e=="string"?`the text '${e.length>30?`${e.slice(0,30)}…`:e}'`:Array.isArray(e)?"a list":typeof e=="object"&&typeof e.__hs_type__=="string"?`a ${e.__hs_type__}`:"something else"}class xe extends Error{constructor(t,n){super(n),this.kind=t}}function C(e){return new xe("TypeError",e)}function L(e){return new xe("ValueError",e)}function j(e,t,n,{example:r="50"}={}){if(typeof n!="number"||!Number.isFinite(n))throw C(`${e}(): ${t} should be a number, like ${r}, not ${U(n)}`);return n}function re(e,t,n,r,s){if(n<r)throw L(`${e}(): ${t} ${s}, not ${n}`);return n}function Se(e,t,n){if(typeof n!="string")throw C(`${e}(): ${t} should be a colour in quotes, ${Be}, not ${U(n)}`);const r=Xe(n);if(!r)throw L(`${e}(): '${n.length>30?`${n.slice(0,30)}…`:n}' isn't a colour I know. Try ${Be}`);return r}const Ee=["angle","opacity","outline","width"],Pt={background:{positional:["colour"],required:1,example:"background('navy')"},circle:{positional:["r","colour","x","y"],required:1,keywords:Ee,example:"circle(50)"},square:{positional:["size","colour","x","y"],required:1,keywords:Ee,example:"square(80)"},rect:{positional:["w","h","colour","x","y"],required:2,keywords:Ee,example:"rect(120, 60)"},polygon:{positional:["sides","size","colour","x","y"],required:2,keywords:Ee,example:"polygon(6, 60)"},line:{positional:["x1","y1","x2","y2","colour","width"],required:4,keywords:["opacity"],example:"line(0, 0, 400, 400)"},text:{positional:["words","colour","x","y","size"],required:1,keywords:["angle","opacity"],example:"text('Hello')"},stamp:{positional:["emoji","x","y","size"],required:1,keywords:["angle","opacity"],example:'stamp("⭐")'},grid:{positional:["rows","palette","cell","x","y"],required:1,keywords:["width"],example:"grid([[0, 1], [1, 0]])"},clear:{positional:[],required:0,example:"clear()"}},Sr={colour:"a colour",r:"a radius",size:"a size",w:"a width",h:"a height",sides:"a number of sides",x1:"x1",y1:"y1",x2:"x2",y2:"y2",words:"some words",emoji:"an emoji",rows:"a list of rows"},Er={rotation:"angle",rotate:"angle",turn:"angle",heading:"angle",alpha:"opacity",transparency:"opacity",border:"outline",stroke:"outline",fill:"colour",radius:"r",thickness:"width",length:"size"},Ht=["first","second","third","fourth","fifth","sixth"];function Tr(e){return e.length<=1?e.join(""):`${e.slice(0,-1).join(", ")} and ${e[e.length-1]}`}function zt(e,t,n,r){const{positional:s,required:o,keywords:l=[],example:a}=t;if(n.length>s.length){const _=s.length?` (${s.join(", ")})`:"";throw C(s.length===0?`${e}() takes no values — write ${a}`:`${e}() takes at most ${s.length} value${s.length===1?"":"s"} in order${_} — you gave ${n.length}. Give the others by name, like x=100`)}const i={},c={};n.forEach((_,h)=>{i[s[h]]=_,c[s[h]]=h});const f=[...s,...l];for(const[_,h]of Object.entries(r??{})){const p=_==="color"&&f.includes("colour")?"colour":_;if(!f.includes(p)){const d=Er[p],g=d&&f.includes(d)?` — did you mean ${d}=?`:` — it understands ${f.map(b=>`${b}=`).join(", ")}`;throw C(`${e}() has no ${p}=${g}`)}if(Object.hasOwn(i,p))throw C(c[p]!==void 0?`${e}() got ${p} twice: once as the ${Ht[c[p]]??"next"} value and once as ${p}=`:`${e}() got ${p} twice`);i[p]=h}const u=s.slice(0,o).filter(_=>i[_]===void 0||i[_]===null);if(u.length>0)throw C(`${e}() needs ${Tr(u.map(_=>Sr[_]??_))}, like ${a}`);return{values:i,positionOf:c}}function Te(e){return typeof e=="number"&&Number.isFinite(e)||typeof e=="string"&&e.trim()!==""&&Number.isFinite(Number(e))}function Ve(e){return`'${String(e).replace(/\\/g,"\\\\").replace(/'/g,"\\'")}'`}function Dt(e){return String(Math.round(Number(e)*100)/100)}function $r(e,t){const n=r=>typeof r=="string"?`, ${Ve(r)}`:"";if(e==="circle"&&t.length>=3&&t.slice(0,3).every(Te)){const[r,s,o,l]=t;return{x:r,y:s,call:`circle(${o}${n(l)}, x=${r}, y=${s})`}}if(e==="rect"&&t.length>=4&&t.slice(0,4).every(Te)){const[r,s,o,l,a]=t,i=Dt(Number(r)+Number(o)/2),c=Dt(Number(s)+Number(l)/2);return{x:i,y:c,call:`rect(${o}, ${l}${n(a)}, x=${i}, y=${c})`}}if(e==="text"&&t.length>=3&&Te(t[0])&&Te(t[1])){const[r,s,o,l]=t;return{x:r,y:s,call:`text(${Ve(o)}${n(l)}, x=${r}, y=${s})`}}return null}const Ft={circle:"circle(50, 'red', x=100, y=80)",square:"square(80, 'red', x=100, y=80)",rect:"rect(120, 60, 'red', x=100, y=80)",polygon:"polygon(6, 60, 'red', x=100, y=80)",text:"text('Hello', 'red', x=100, y=80)",line:"line(0, 0, 400, 400, 'red')"};function We(e,{values:t,positionOf:n},r,{fallback:s,allowNone:o=!1}){if(!Object.hasOwn(t,"colour"))return s;const l=t.colour;if(l===null&&o)return null;const a=n.colour;if(a!==void 0&&typeof l=="number"){const i=$r(e,r),c=Ht[a];throw C(e==="line"?`${e}(): the ${c} value is the colour, like 'red'. A line takes x1, y1, x2, y2 and then its colour, like ${Ft.line}`:i?`${e}(): the ${c} value is the colour, like 'red'. To place it, write x=${i.x}, y=${i.y}, like ${i.call}`:`${e}(): the ${c} value is the colour, like 'red'. To place it, write x= and y=, like ${Ft[e]??`${e}(…, x=100, y=80)`}`)}return Se(e,"colour",l)}function Y(e,t,n){const r=t[n];return r==null?wr:j(e,n,r,{example:"200"})}function $e(e,t){return{x:Y(e,t,"x"),y:Y(e,t,"y")}}function fe(e,t,n,r,{example:s="50",fallback:o}={}){const l=t[n];return l==null&&o!==void 0?o:re(e,r,j(e,r,l,{example:s}),0,"can't be negative")}function Ae(e,t,{outlines:n=!0}={}){const r={};if(t.angle!==void 0&&t.angle!==null){const o=(j(e,"angle",t.angle,{example:"45"})%360+360)%360;o!==0&&(r.angle=o)}if(t.opacity!==void 0&&t.opacity!==null){const s=j(e,"opacity",t.opacity,{example:"0.5"});if(s<0||s>1)throw L(`${e}(): opacity goes from 0 (invisible) to 1 (solid), like opacity=0.5, not ${s}`);s<1&&(r.opacity=s)}if(!n)return r;if(t.outline!==void 0&&t.outline!==null&&(r.outline=Se(e,"outline",t.outline),r.width=2),t.width!==void 0&&t.width!==null){if(!r.outline)throw L(`${e}(): width= is how thick the outline is, so it needs an outline too, like outline='black', width=4`);r.width=re(e,"width",j(e,"width",t.width,{example:"4"}),.1,"should be more than 0")}return r}function ve(e,t,n){const r=We(e,t,n,{fallback:br,allowNone:!0}),s=Ae(e,t.values);if(r===null&&!s.outline)throw L(`${e}(): with colour=None and no outline nothing would show — give it a colour, or an outline like outline='black'`);return{colour:r,...s}}function Ar(e,t,n,r,s,o){if(t==null)return-1;if(typeof t=="string"){if(qe(t)||!t.trim())return-1;const c=Xe(t);if(!c)throw L(`${e}(): ${n} is '${t}', which isn't a colour I know. Try ${Be}`);return o(c,t)}let l=t;if(typeof t=="boolean"&&(l=t?1:0),typeof l!="number"||!Number.isInteger(l))throw C(`${e}(): ${n} should be a whole number or a colour, not ${U(t)}`);const a=r??hr;if(l<0||l>=a.length)throw L(r?`${e}(): ${n} is ${l}, but the palette only has ${a.length} colour${a.length===1?"":"s"} (numbers 0 to ${a.length-1})`:`${e}(): ${n} is ${l}, but without a palette the numbers are the 16 Arcade colours, 0 to 15`);const i=a[l];return i==null?-1:o(i,t)}const vr="=",Ye="?",Nr=/^#[0-9a-f]{6}$/;function Mr(e,t,n){return typeof e!="string"?e:n&&Nr.test(e)?Ye:e===t?vr:e.length>40?Ye:e}function Cr(e,t,n,r){const s=r??"the list";if(n==null){const l=Math.sqrt(t.length),a=Number.isInteger(l)&&l>1?l:8;throw C(`${e}(): ${r?`${r} is`:"the values are"} one long list. Say how many squares fit in a row, like grid(${r??"pixels"}, width=${a})`)}if(typeof n!="number"||!Number.isFinite(n))throw C(`${e}(): width is how many squares fit in a row, a whole number like width=8, not ${U(n)}`);if(!Number.isInteger(n)||n<1)throw L(`${e}(): width is how many squares fit in a row, so it should be a whole number of 1 or more, like width=8, not ${n}`);if(t.length===0)throw L(`${e}(): ${s} is empty — put some values in it`);const o=[];for(let l=0;l<t.length;l+=n)o.push(t.slice(l,l+n));return o}function Or(e,t,{label:n=null,tuples:r=!1}={}){const{palette:s=null,cell:o=null,width:l}=t;let{rows:a}=t;const i=l==null&&Array.isArray(a)&&a.every(k=>typeof k=="string"&&/^\d{2,}$/.test(k)),c=Array.isArray(a)&&a.length>0&&!a.some(Array.isArray)&&!i;let f=null;if(c)a=Cr(e,a,l,n),f=l;else if(Array.isArray(a)&&a.length>0&&l!==void 0&&l!==null)throw C(`${e}(): width= is only for one long list. ${n??"This"} is already a list of rows, so take out width=`);if(!Array.isArray(a)||a.length===0)throw C(`${e}(): rows should be a list of rows, like [[0, 1], [1, 0]], not ${U(a)}`);if(a.length>ne)throw L(`${e}(): the grid has ${a.length} rows — the most is ${ne}`);let u=0;if(a.forEach((k,R)=>{if(!Array.isArray(k))throw C(`${e}(): rows[${R}] should be a list, like [0, 1, 0], not ${U(k)}`);u=Math.max(u,k.length)}),u===0)throw L(`${e}(): every row is empty — put some values in the rows`);if(u>ne)throw L(`${e}(): the grid has ${u} columns — the most is ${ne}`);let _=null;if(s!=null){if(!Array.isArray(s)||s.length===0)throw C(`${e}(): palette should be a list of colours, like ["white", "red"], not ${U(s)}`);_=s.map((k,R)=>k==null||qe(k)?null:Se(e,`palette[${R}]`,k))}const h=o==null?W/Math.max(a.length,u):re(e,"cell",j(e,"cell",o,{example:"20"}),.01,"should be more than 0"),p=[],d=[],g=new Map,b=(k,R)=>{g.has(k)||(g.set(k,p.length),p.push(k),d.push(R));const m=g.get(k);return d[m]!==R&&(d[m]=Ye),m},v=(k,R)=>f?`${n??"values"}[${k*f+R}]`:`rows[${k}][${R}]`,E=a.map((k,R)=>k.map((m,w)=>Ar(e,m,v(R,w),_,p,b))),N=Y(e,t,"x"),O=Y(e,t,"y");return{type:"grid",x:N-u*h/2,y:O-a.length*h/2,cell:h,colours:p,cells:E,...f?{wrap:f}:{},written:d.map((k,R)=>Mr(k,p[R],r)),...n?{name:n}:{}}}function Rr(e,t,n,{label:r=null,tuples:s=!1}={}){const o=Object.hasOwn(Pt,e)?Pt[e]:null;if(!o)throw C(`The stage has no ${String(e)}() — use one of: ${xr.join(", ")}, hue`);const l=zt(e,o,t,n),{values:a}=l;switch(e){case"background":return{type:"background",colour:Se(e,"colour",a.colour)};case"circle":{const i=fe(e,a,"r","r (the radius)"),c=ve(e,l,t);return{type:"circle",...$e(e,a),r:i,...c}}case"square":{const i=fe(e,a,"size","size",{example:"80"}),c=ve(e,l,t);return{type:"square",...$e(e,a),size:i,...c}}case"rect":{const i=fe(e,a,"w","w (the width)",{example:"120"}),c=fe(e,a,"h","h (the height)",{example:"60"}),f=ve(e,l,t);return{type:"rect",...$e(e,a),w:i,h:c,...f}}case"polygon":{const i=j(e,"sides",a.sides,{example:"6"});if(!Number.isInteger(i)||i<3||i>Lt)throw L(`${e}(): sides should be a whole number from 3 to ${Lt}, like 6 for a hexagon, not ${i}`);if(typeof a.size=="string")throw C(`${e}(): the second value is the size, like polygon(${i}, 60). Put the colour after it, like polygon(${i}, 60, ${Ve(a.size)})`);const c=fe(e,a,"size","size",{example:"60"}),f=ve(e,l,t);return{type:"polygon",...$e(e,a),sides:i,size:c,...f}}case"line":return{...{type:"line",x1:j(e,"x1",a.x1),y1:j(e,"y1",a.y1),x2:j(e,"x2",a.x2),y2:j(e,"y2",a.y2),colour:We(e,l,t,{fallback:Rt}),width:a.width===void 0||a.width===null?2:re(e,"width",j(e,"width",a.width,{example:"2"}),.1,"should be more than 0")},...Ae(e,a,{outlines:!1})};case"text":{const i=We(e,l,t,{fallback:Rt}),c=a.words,f=typeof c=="string"?c:typeof c=="number"?String(c):U(c);return{type:"text",x:Y(e,a,"x"),y:Y(e,a,"y"),text:f.length>It?f.slice(0,It):f,colour:i,size:a.size===void 0||a.size===null?16:re(e,"size",j(e,"size",a.size,{example:"16"}),1,"should be at least 1"),...Ae(e,a,{outlines:!1})}}case"stamp":{const{emoji:i}=a;if(typeof i!="string"||!i.trim())throw C(`stamp(): emoji should be an emoji in quotes, like "⭐", not ${U(i)}`);if(i.length>kr)throw L('stamp(): stamp one emoji at a time, like "⭐"');return{type:"stamp",emoji:i.trim(),x:Y(e,a,"x"),y:Y(e,a,"y"),size:a.size===void 0||a.size===null?32:re(e,"size",j(e,"size",a.size,{example:"32"}),1,"should be at least 1"),...Ae(e,a,{outlines:!1})}}case"grid":return Or(e,a,{label:r,tuples:s});case"clear":return{type:"clear"};default:return null}}function Je(e){return e&&typeof e=="object"&&!Array.isArray(e)?e:{}}function jr(e,t,n={},{label:r=null,tuples:s=!1}={}){try{return{command:Rr(e,Array.isArray(t)?t:[],Je(n),{label:Gt(r),tuples:s===!0})}}catch(o){if(o instanceof xe)return{error:{kind:o.kind,message:o.message}};throw o}}function Ir(e,t={}){try{const n=zt("hue",{positional:["n","light"],required:1,example:"hue(120)"},Array.isArray(e)?e:[],Je(t)),r=j("hue","n",n.values.n,{example:"120"});let s=50;if(n.values.light!==void 0&&n.values.light!==null&&(s=j("hue","light",n.values.light),s<0||s>100))throw L(`hue(): light goes from 0 (black) to 100 (white), with 50 the full colour, not ${s}`);return{value:mr(r,s)}}catch(n){if(n instanceof xe)return{error:{kind:n.kind,message:n.message}};throw n}}function Gt(e){return typeof e=="string"&&/^[A-Za-z_][A-Za-z0-9_]{0,39}$/.test(e)?e:null}function Ne(e){return Array.isArray(e)?{args:e,kwargs:{},label:null,tuples:!1}:{args:Array.isArray(e==null?void 0:e.args)?e.args:[],kwargs:Je(e==null?void 0:e.kwargs),label:Gt(e==null?void 0:e.label),tuples:(e==null?void 0:e.tuples)===!0}}function Ke(){const e=[];let t=0;return{commands:e,call(n,r,s={},o={}){const{command:l,error:a}=jr(n,r,s,o);return a?`${a.kind}|${a.message}`:e.length>=_e?`RuntimeError|The stage stopped after ${_e.toLocaleString("en-GB")} drawing commands — is a loop drawing forever?`:l.type==="grid"&&(t+=l.cells.reduce((i,c)=>i+c.length,0),t>jt)?`RuntimeError|The stage stopped: the grids have more than ${jt.toLocaleString("en-GB")} cells altogether`:(e.push(l),"")}}}const Lr=`
import json as _json
try:
    import js as _js
except Exception:
    _js = None

__all__ = ['play', 'stop']


def _hs_unsendable(value):
    return {'__hs_type__': type(value).__name__}


def _raise(problem):
    kind, _sep, message = problem.partition('|')
    error = {'TypeError': TypeError, 'RuntimeError': RuntimeError}.get(kind, ValueError)
    raise error(message) from None


def _send(name, args, kwargs):
    try:
        payload = _json.dumps({'args': list(args), 'kwargs': kwargs}, allow_nan=False,
                              default=_hs_unsendable)
    except ValueError:
        raise ValueError(name + '(): use ordinary numbers, not infinity or nan') from None
    if _js is None:
        return
    problem = str(_js.__hsBeatsCall(name, payload) or '')
    if problem:
        _raise(problem)


def play(*args, **kwargs):
    """play(kick, snare, hat, clap, tempo=100): plays drum patterns together and shows them as a
    step grid on the Stage. A pattern is a string, x for a hit and . for a rest, one character
    per step: play("x...x...x...x..."). Give patterns by name too: play(hat="x.x.", clap="..x.").
    Noises go by name only: play(kick, moo="..x.", boing="x...").
    Each play() in a program is one part; the parts play one after another."""
    _send('play', args, kwargs)


def stop(*args, **kwargs):
    """stop(): the beat won't play. Any play() before it is dropped."""
    _send('stop', args, kwargs)
`,Pr=`
import sys as _hs_sys, types as _hs_types
_hs_beats_module = _hs_types.ModuleType('beats')
_hs_beats_module.__file__ = '<beats>'
exec(compile(_hs_beats_src, '<beats>', 'exec'), _hs_beats_module.__dict__)
_hs_sys.modules['beats'] = _hs_beats_module
del _hs_beats_module
`,se=Object.freeze(["kick","snare","hat","clap"]),Ze=Object.freeze([["moo","🐮","#15803d"],["meow","🐱","#ea580c"],["woof","🐶","#78350f"],["quack","🦆","#ca8a04"],["ribbit","🐸","#65a30d"],["boing","🌀","#db2777"],["laser","🔫","#0d9488"],["zap","⚡","#4f46e5"],["coin","🪙","#b45309"],["splash","💦","#1d4ed8"],["honk","📯","#c026d3"],["bell","🔔","#64748b"]].map(([e,t,n])=>Object.freeze({name:e,emoji:t,colour:n}))).map(e=>e.name),Hr=e=>se.includes(e)||Ze.includes(e),Ut=10,qt=480,zr=100,Xt=64,Bt=32,Dr=Object.freeze({kicks:"kick",snares:"snare",hats:"hat",hihat:"hat",hi_hat:"hat",claps:"clap"}),Vt='"x...x...x...x..."',Fr=/^[xX.]+$/;class Qe extends Error{constructor(t,n){super(n),this.kind=t}}const q=e=>new Qe("TypeError",e),he=e=>new Qe("ValueError",e);function et(e){return e==null?"None":e===!0?"True":e===!1?"False":typeof e=="number"?`the number ${e}`:typeof e=="string"?`the text "${e.length>20?`${e.slice(0,20)}…`:e}"`:Array.isArray(e)?"a list":e&&typeof e=="object"&&typeof e.__hs_type__=="string"?`a ${e.__hs_type__}`:"something else"}function Gr(e){const t=e%100;return t>=11&&t<=13?`${e}th`:`${e}${{1:"st",2:"nd",3:"rd"}[e%10]??"th"}`}function Ur(e){return e===" "?"a space":e==="	"?"a tab":`"${e}"`}function qr(e,t){if(t==null)return null;let n;if(typeof t=="string")n=t;else if(Array.isArray(t)){const r=t.find(s=>typeof s!="string");if(r!==void 0)throw q(`play(): the ${e} list should hold patterns in quotes, like ["x...", "x.x."], not ${et(r)}`);n=t.join("")}else throw q(`play(): the ${e} pattern should be in quotes, like ${Vt}, not ${et(t)}`);if(n.length===0)throw he(`play(): the ${e} pattern is empty. Give it at least one step, like "x..."`);if(!Fr.test(n)){const r=[...n].findIndex(o=>!/[xX.]/.test(o)),s=[...n][r];throw he(`play(): the ${e} pattern has ${Ur(s)} as its ${Gr(r+1)} character. Use x for a hit and . for a rest`)}if(n.length>Xt)throw he(`play(): the ${e} pattern has ${n.length} steps. The most is ${Xt}`);return n}function Xr(e){if(e==null)return zr;if(typeof e!="number"||!Number.isFinite(e)){const t=typeof e=="string"&&/^\s*\d+(\.\d+)?\s*$/.test(e)?" (try int())":"";throw q(`play(): tempo should be a number, like tempo=100, not ${et(e)}${t}`)}if(e<Ut||e>qt)throw he(`play(): tempo goes from ${Ut} (slow) to ${qt} (very fast), not ${e}`);return Math.round(e*10)/10}function Br(e){const t=String(e).toLowerCase();return Hr(t)?t:Dr[t]??null}function Vr(e,t){const n={};if(e.length>se.length){const i=e[se.length];throw q(typeof i=="number"?`play(): to set the speed, give it a name: tempo=${i}`:`play() takes up to ${se.length} patterns, in the order kick, snare, hat, clap`)}e.forEach((i,c)=>{if(c>0&&typeof i=="number")throw q(`play(): ${i} isn't a pattern. To set the speed, give it a name: tempo=${i}`);n[se[c]]=i});let r;for(const[i,c]of Object.entries(t)){if(i==="tempo"){r=c;continue}const f=Br(i);if(!f)throw q(`play() has no instrument called "${i}". Use kick, snare, hat or clap (and tempo=), or a noise: ${Ze.join(", ")}`);if(f in n)throw q(`play() got the ${f} pattern twice`);n[f]=c}const s=Xr(r),o=[],l=[...se,...Object.keys(n).filter(i=>Ze.includes(i))];for(const i of l){if(!(i in n))continue;const c=qr(i,n[i]);c!==null&&o.push({name:i,steps:c})}if(o.length===0)throw he(`play() needs at least one pattern, like play(${Vt})`);const a=Math.max(...o.map(i=>i.steps.length));return{type:"beat",tempo:s,length:a,rows:o}}function Wr(e,t,n={}){const r=Array.isArray(t)?t:[],s=n&&typeof n=="object"&&!Array.isArray(n)?n:{};try{if(e==="play")return{command:Vr(r,s)};if(e==="stop"){if(r.length>0||Object.keys(s).length>0)throw q("stop() takes nothing in its brackets: just stop()");return{command:{type:"beat_stop"}}}throw q(`beats has no ${e}()`)}catch(o){if(o instanceof Qe)return{error:{kind:o.kind,message:o.message}};throw o}}function Yr(e,t,n,r={},{maxCommands:s=1/0}={}){const{command:o,error:l}=Wr(String(t),n,r);if(l)return`${l.kind}|${l.message}`;const a=e.commands;return o.type==="beat"&&a.filter(c=>(c==null?void 0:c.type)==="beat").length>=Bt?`RuntimeError|play() was called more than ${Bt} times in one run. Is a loop calling it over and over?`:a.length>=s?"RuntimeError|The stage is full: too many drawing commands and beats in one run":(a.push(o),"")}const tt=64,Jr=Object.freeze([8,16,32,64]),Kr=32,Zr=tt*tt*3,Qr="image-lab",A=(e,t,n,r=!1)=>Object.freeze({name:e,words:t,kind:n,crisp:r}),Wt=Object.freeze([A("fox","a red fox, face on","animal"),A("tiger","a tiger","animal"),A("parrot","a scarlet macaw parrot","animal"),A("frog","a red-eyed tree frog on a leaf","animal"),A("jellyfish","a jellyfish in dark water","animal"),A("earth","the Earth from space","space"),A("moon","the full Moon","space"),A("saturn","Saturn and its rings","space"),A("mars","the planet Mars","space"),A("rocket","a Space Shuttle launching","vehicle"),A("car","a red sports car","vehicle"),A("eiffel_tower","the Eiffel Tower","place"),A("pyramids","the pyramids of Giza","place"),A("pizza","a pizza","food"),A("strawberries","two strawberries","food"),A("donut","a chocolate donut with sprinkles","food"),A("moon_surface","the Moon's surface (a backdrop)","backdrop"),A("mars_surface","Mars's surface (a backdrop)","backdrop"),A("nebula","a glowing nebula in space (a backdrop)","backdrop"),A("beach","a sandy beach and sky (a backdrop)","backdrop"),A("astronaut_green","an astronaut on a flat green screen (#00ff00)","green screen",!0),A("pixel_fox","a pixel-art fox face","pixel art",!0),A("alien","a pixel-art green alien","pixel art",!0),A("spaceship","a pixel-art spaceship","pixel art",!0),A("robot","a pixel-art robot","pixel art",!0),A("gem","a pixel-art blue gem","pixel art",!0),A("sword","a pixel-art sword","pixel art",!0)]),Yt=Object.freeze(Wt.map(e=>e.name)),es=new Map(Wt.map(e=>[e.name,e]));function nt(e){return String(e??"").trim().toLowerCase().replace(/[\s-]+/g,"_")}function Jt(e){return es.get(nt(e))??null}function Kt(e,t="/"){return`${String(t||"/").replace(/\/?$/,"/")}${Qr}/${nt(e)}.rgb`}function ts(e){const t=String(e??"");if(!t.includes("load_image"))return[];const n=new Set;for(const r of t.matchAll(/(['"])([A-Za-z][A-Za-z_ -]{0,30})\1/g)){const s=Jt(r[2]);s&&n.add(s.name)}return[...n]}function ns(e,t){const n=Array.from({length:t.length+1},(r,s)=>s);for(let r=1;r<=e.length;r++){let s=n[0];n[0]=r;for(let o=1;o<=t.length;o++){const l=n[o];n[o]=Math.min(n[o]+1,n[o-1]+1,s+(e[r-1]===t[o-1]?0:1)),s=l}}return n[t.length]}function rs(e){const t=nt(e);if(!t)return null;let n=null,r=1/0;for(const s of Yt){const o=s.includes(t)&&t.length>=3?1:ns(t,s);o<r&&(n=s,r=o)}return r<=Math.max(1,Math.floor(t.length/3))?n:null}function Zt(e){return e==null?"None":e===!0?"True":e===!1?"False":typeof e=="number"?String(e):typeof e=="string"?`the text '${e.slice(0,30)}'`:Array.isArray(e)?"a list":typeof e=="object"&&typeof e.__hs_type__=="string"?`a ${e.__hs_type__}`:"something else"}const ss="8, 16, 32 or 64";function os(e=[],t={}){const n=(i,c)=>({error:{kind:i,message:c}}),r=Array.isArray(e)?e:[],s=t&&typeof t=="object"?t:{};if(r.length>2)return n("TypeError",'load_image() takes a name and a size, like load_image("fox", size=64)');for(const i of Object.keys(s))if(i!=="name"&&i!=="size")return n("TypeError",`load_image() has no ${i}= — it understands name= and size=`);if(r.length>0&&"name"in s)return n("TypeError","load_image() got the name twice");if(r.length>1&&"size"in s)return n("TypeError","load_image() got the size twice");const o=r.length>0?r[0]:s.name,l=r.length>1?r[1]:s.size??Kr;if(o===void 0)return n("TypeError",'load_image() needs the name of a picture, like load_image("fox")');if(typeof o!="string")return n("TypeError",`load_image(): the name should be a picture's name in quotes, like load_image("fox"), not ${Zt(o)}`);if(typeof l!="number"||!Jr.includes(l))return n(typeof l=="number"?"ValueError":"TypeError",`load_image(): size can be ${ss} (squares along each side), like load_image("fox", size=64), not ${Zt(l)}`);const a=Jt(o);if(!a){const i=rs(o),c=o.length>30?`${o.slice(0,30)}…`:o;return n("ValueError",i?`load_image(): there's no picture called '${c}' — did you mean '${i}'?`:`load_image(): there's no picture called '${c}'. Pictures you can load: ${Yt.join(", ")}`)}return{name:a.name,size:l,image:a}}function as(e,t,{crisp:n=!1,from:r=tt}={}){if(t===r)return e;const s=r/t;if(!Number.isInteger(s)||s<1)throw new Error(`Can't shrink ${r} to ${t}`);const o=new Uint8Array(t*t*3),l=s*s;for(let a=0;a<t;a++)for(let i=0;i<t;i++){const c=(a*t+i)*3;if(n){const f=(a*s*r+i*s)*3;o[c]=e[f],o[c+1]=e[f+1],o[c+2]=e[f+2];continue}for(let f=0;f<3;f++){let u=0;for(let _=0;_<s;_++)for(let h=0;h<s;h++)u+=e[((a*s+_)*r+i*s+h)*3+f];o[c+f]=Math.round(u/l)}}return o}const oe=Array.from({length:256},(e,t)=>t.toString(16).padStart(2,"0")),is=Object.freeze({"000000":"black",ffffff:"white",808080:"gray",a9a9a9:"darkgray",d3d3d3:"lightgray",c0c0c0:"silver",696969:"dimgray","2f4f4f":"darkslategray",ff0000:"red",ffa500:"orange",ffff00:"yellow",ffd700:"gold",daa520:"goldenrod",f0e68c:"khaki","00ff00":"lime","32cd32":"limegreen","00bfff":"deepskyblue","87ceeb":"skyblue","4169e1":"royalblue",191970:"midnightblue",800080:"purple",d2691e:"chocolate",a0522d:"sienna"});function ls(e){const t=[];for(let n=0;n+2<e.length;n+=3){const r=oe[e[n]]+oe[e[n+1]]+oe[e[n+2]];t.push(is[r]??`#${r}`)}return t.join(",")}function us(e){let t="";for(let n=0;n+2<e.length;n+=3)t+=oe[e[n]]+oe[e[n+1]]+oe[e[n+2]];return t}const cs=Object.freeze(["rect","square","circle","polygon"]),_s=2,fs=Math.PI/180;function hs(e){return cs.includes(e==null?void 0:e.type)}function ds(e){const t=Number(e==null?void 0:e.angle);return Number.isFinite(t)?t:0}function Qt(e){const t=Number(e==null?void 0:e.opacity);return Number.isFinite(t)?Math.max(0,Math.min(1,t)):1}function ps(e){return typeof(e==null?void 0:e.colour)=="string"&&e.colour?e.colour:null}function en(e){return typeof(e==null?void 0:e.outline)=="string"&&e.outline?e.outline:null}function tn(e){if(!en(e))return 0;const t=Number(e.width);return Number.isFinite(t)&&t>0?t:_s}function nn(e){switch(e==null?void 0:e.type){case"rect":case"square":{const t=Math.max(0,Number(e.type==="square"?e.size:e.w)||0),n=Math.max(0,Number(e.type==="square"?e.size:e.h)||0);return[[-t/2,-n/2],[t/2,-n/2],[t/2,n/2],[-t/2,n/2]]}case"polygon":{const t=Math.max(3,Math.round(Number(e.sides)||3)),n=Math.max(0,Number(e.size)||0);return Array.from({length:t},(r,s)=>{const o=-Math.PI/2+s*2*Math.PI/t;return[n*Math.cos(o),n*Math.sin(o)]})}default:return null}}function gs(e){if((e==null?void 0:e.type)==="circle")return Math.max(0,Number(e.r)||0);const t=nn(e);return t?Math.max(0,...t.map(([n,r])=>Math.hypot(n,r))):0}function rn(e,t,n,r,s,o){const l=s-n,a=o-r,i=l*l+a*a,c=i===0?0:Math.max(0,Math.min(1,((e-n)*l+(t-r)*a)/i));return Math.hypot(e-(n+c*l),t-(r+c*a))}const rt=1,st=2;function ms(e,{minHalf:t=0}={}){const n=ds(e)*fs,r=Math.cos(n),s=Math.sin(n),o=Number(e.x)||0,l=Number(e.y)||0,a=Math.max(tn(e)/2,t),i=(h,p)=>{const d=h-o,g=p-l;return[d*r+g*s,-d*s+g*r]};if(e.type==="circle"){const h=Math.max(0,Number(e.r)||0);return(p,d)=>{const g=Math.hypot(p-o,d-l);return(g<=h?rt:0)|(Math.abs(g-h)<=a?st:0)}}const c=nn(e)??[],f=e.type==="rect"||e.type==="square",[u,_]=f?[c[1][0],c[2][1]]:[0,0];return(h,p)=>{const[d,g]=i(h,p);let b;if(f)b=d>=-u&&d<u&&g>=-_&&g<_;else{b=!1;for(let E=0,N=c.length-1;E<c.length;N=E++){const[O,k]=c[E],[R,m]=c[N];k>g!=m>g&&d<(R-O)*(g-k)/(m-k)+O&&(b=!b)}}let v=!1;if(a>0)for(let E=0,N=c.length-1;E<c.length&&!v;N=E++)v=rn(d,g,c[N][0],c[N][1],c[E][0],c[E][1])<=a;return(b?rt:0)|(v?st:0)}}const ys=100,sn=ae(yr);function ae(e){const[t,n,r]=pr(e);return t<<16|n<<8|r}function Me(e,t,n){if(n>=1)return t;if(n<=0)return e;const r=s=>Math.round((e>>s&255)*(1-n)+(t>>s&255)*n);return r(16)<<16|r(8)<<8|r(0)}function H(e,t){return Math.max(0,Math.min(t-1,e))}function ws(e,t,n,r,s,o,l){if(!(s>0)||!(o>0))return;const a=W/t,i=H(Math.floor(n/a-.5),t),c=H(Math.ceil((n+s)/a),t),f=H(Math.floor(r/a-.5),t),u=H(Math.ceil((r+o)/a),t);let _=!1;for(let h=f;h<=u;h++){const p=(h+.5)*a;if(!(p<r||p>=r+o))for(let d=i;d<=c;d++){const g=(d+.5)*a;g<n||g>=n+s||(e[h*t+d]=l,_=!0)}}_||on(e,t,n+s/2,r+o/2,l)}function on(e,t,n,r,s,o=1){if(n<0||r<0||n>=W||r>=W)return;const l=W/t,a=Math.floor(r/l)*t+Math.floor(n/l);e[a]=Me(e[a],s,o)}function bs(e,t,n){const r=ps(n),s=en(n);if(!r&&!s)return;const o=W/t,l=Qt(n),a=r?ae(r):0,i=s?ae(s):0,c=ms(n,{minHalf:s?o/2:0}),f=gs(n)+(s?Math.max(tn(n)/2,o):0),u=H(Math.floor((n.x-f)/o),t),_=H(Math.ceil((n.x+f)/o),t),h=H(Math.floor((n.y-f)/o),t),p=H(Math.ceil((n.y+f)/o),t);let d=!1;for(let g=h;g<=p;g++){const b=(g+.5)*o;for(let v=u;v<=_;v++){const E=c((v+.5)*o,b);if(!E)continue;const N=g*t+v;r&&E&rt&&(e[N]=Me(e[N],a,l),d=!0),s&&E&st&&(e[N]=Me(e[N],i,l),d=!0)}}!d&&l>0&&on(e,t,n.x,n.y,r?a:i,l)}function ks(e,t,n,r){const{x1:s,y1:o,x2:l,y2:a}=n,i=Qt(n),c=W/t,f=Math.max((Number(n.width)||2)/2,c/2),u=H(Math.floor((Math.min(s,l)-f)/c),t),_=H(Math.ceil((Math.max(s,l)+f)/c),t),h=H(Math.floor((Math.min(o,a)-f)/c),t),p=H(Math.ceil((Math.max(o,a)+f)/c),t);for(let d=h;d<=p;d++){const g=(d+.5)*c;for(let b=u;b<=_;b++){const v=(b+.5)*c;rn(v,g,s,o,l,a)<=f&&(e[d*t+b]=Me(e[d*t+b],r,i))}}}function xs(e,t,n){const r=(n.colours??[]).map(ae);(Array.isArray(n.cells)?n.cells:[]).forEach((o,l)=>{(Array.isArray(o)?o:[]).forEach((a,i)=>{!(a>=0)||r[a]===void 0||ws(e,t,n.x+i*n.cell,n.y+l*n.cell,n.cell,n.cell,r[a])})})}function Ss(e,t=ys){const n=new Int32Array(t*t).fill(sn);for(const r of Array.isArray(e)?e:[])if(!(!r||typeof r!="object")){if(hs(r)){bs(n,t,r);continue}switch(r.type){case"clear":n.fill(sn);break;case"background":n.fill(ae(r.colour));break;case"line":ks(n,t,r,ae(r.colour));break;case"grid":xs(n,t,r);break}}return{resolution:t,cells:n}}const an=32,ln="'#ff8800', 'orange' or rgb(255, 136, 0)";function un(e){return e==null?"None":e===!0?"True":e===!1?"False":typeof e=="number"?String(e):typeof e=="string"?`the text '${e.slice(0,30)}'`:Array.isArray(e)?"a list":typeof e=="object"&&typeof e.__hs_type__=="string"?`a ${e.__hs_type__}`:"something else"}function Es(e,t=[],n={}){const r=typeof e=="string"&&/^[a-z_]{1,20}$/.test(e)?e:"colour",s=Array.isArray(t)?t:[],o=s.length>0?s[0]:n==null?void 0:n.c;if(s.length!==1&&(n==null?void 0:n.c)===void 0)return{error:{kind:"TypeError",message:`${r}() reads one colour, like ${r}('#ff8800')`}};if(typeof o!="string")return{error:{kind:"TypeError",message:`${r}(): give it a colour, like ${ln}, not ${un(o)}`}};if(qe(o))return{error:{kind:"ValueError",message:`${r}(): '${o.trim()}' is see-through, so it has no red, green or blue to read`}};const l=Xe(o);if(!l){const a=o.length>30?`${o.slice(0,30)}…`:o;return{error:{kind:"ValueError",message:`${r}(): '${a}' isn't a colour I know. Try ${ln}`}}}return{value:l}}function Ts(e=[],t={}){const n=Array.isArray(e)?e:[],r=t&&typeof t=="object"?t:{},s=Object.keys(r).find(l=>l!=="size");if(s)return{error:{kind:"TypeError",message:`snapshot() has no ${s}= — it understands size=`}};if(n.length>1||n.length===1&&"size"in r)return{error:{kind:"TypeError",message:"snapshot() takes one value, the size, like snapshot(size=32)"}};const o=n.length===1?n[0]:r.size??an;return typeof o!="number"||!Number.isInteger(o)||o<1||o>ne?{error:{kind:typeof o=="number"?"ValueError":"TypeError",message:`snapshot(): size is how many squares along each side, a whole number from 1 to ${ne}, like snapshot(size=32), not ${un(o)}`}}:{size:o}}const ot=Array.from({length:256},(e,t)=>t.toString(16).padStart(2,"0"));function $s(e,t=an){const{cells:n}=Ss(Array.isArray(e)?e:[],t);let r="";for(const s of n)r+=ot[s>>16&255]+ot[s>>8&255]+ot[s&255];return r}async function As(e){const t=await fetch(e);if(!t.ok)throw new Error(`${t.status}`);return new Uint8Array(await t.arrayBuffer())}function vs(e){if(typeof XMLHttpRequest>"u")return null;const t=new XMLHttpRequest;return t.open("GET",e,!1),t.responseType="arraybuffer",t.send(),t.status<200||t.status>=300||!t.response?null:new Uint8Array(t.response)}function cn(e){return e instanceof Uint8Array&&e.length===Zr?e:null}function at(e){try{return Ne(JSON.parse(String(e)))}catch{return null}}const it=e=>`${e.kind}|${e.message}`;function Ns({getCommands:e=()=>[],base:t="/",fetchBytes:n=As,fetchSync:r=vs}={}){const s=new Map,o=new Map;function l(i){return s.has(i)?Promise.resolve(s.get(i)):(o.has(i)||o.set(i,Promise.resolve().then(()=>n(Kt(i,t))).then(c=>{const f=cn(c);return f&&s.set(i,f),f}).catch(()=>null).finally(()=>o.delete(i))),o.get(i))}function a(i){if(s.has(i))return s.get(i);let c=null;try{c=cn(r(Kt(i,t)))}catch{c=null}return c&&s.set(i,c),c}return{async prepare(i){const c=ts(i);c.length!==0&&await Promise.all(c.map(l))},cached(i){return s.has(i)},image(i){const c=at(i);if(!c)return'ValueError|load_image(): use a name in quotes, like load_image("fox")';const f=os(c.args,c.kwargs);if(f.error)return it(f.error);const u=a(f.name);if(!u)return`RuntimeError|load_image(): the picture '${f.name}' couldn't be downloaded. Check the internet connection and press Run again`;const _=as(u,f.size,{crisp:f.image.crisp});return f.image.crisp?`names|${ls(_)}`:`ok|${us(_)}`},colour(i,c){const f=at(c),u=String(i);if(!f)return`ValueError|${u}(): give it a colour, like '#ff8800'`;const{value:_,error:h}=Es(u,f.args,f.kwargs);return h?it(h):`ok|${_}`},snapshot(i){const c=at(i);if(!c)return"ValueError|snapshot(): use a whole number, like snapshot(size=32)";const{size:f,error:u}=Ts(c.args,c.kwargs);return u?it(u):`ok|${$s(e(),f)}`}}}const _n=2e3,fn="This task's setup has a problem — tell your tutor.",Ms=Object.freeze(["matplotlib"]),Cs=800,hn=4e5,dn=20,Os=300,pn="Charts couldn't load. Check the computer is online, then press Run again.",Rs=/^[ \t]*(?:import[ \t]+(?:[\w.]+(?:[ \t]+as[ \t]+\w+)?[ \t]*,[ \t]*)*matplotlib\b|from[ \t]+matplotlib\b)/m;function gn(...e){return e.some(t=>typeof t=="string"&&Rs.test(t))}const js=/^[A-Za-z0-9+/]+={0,2}$/;function Is(e,t,n,r=""){const s=String(e??"");if(!s||!js.test(s))return{error:{kind:"RuntimeError",message:"plt.show(): the chart couldn't be drawn"}};if(s.length>hn)return{error:{kind:"RuntimeError",message:"plt.show(): this chart is too big to show. Try fewer points or a smaller figure"}};const o=Math.round(Number(t)),l=Math.round(Number(n));if(!(o>0)||!(l>0))return{error:{kind:"RuntimeError",message:"plt.show(): the chart couldn't be drawn"}};const a=String(r??"").replace(/\s+/g," ").trim().slice(0,Os);return{command:{type:"image",png:s,w:o,h:l,...a?{alt:a}:{}}}}function Ls(e,t,n,r,s){const{command:o,error:l}=Is(t,n,r,s);if(l)return`${l.kind}|${l.message}`;const a=e.commands;return a.length>=_e?`RuntimeError|The stage stopped after ${_e.toLocaleString("en-GB")} drawing commands — is a loop drawing forever?`:a.reduce((c,f)=>c+((f==null?void 0:f.type)==="image"?1:0),0)>=dn?`RuntimeError|plt.show() has shown ${dn} charts already — is a loop calling it over and over?`:(a.push(o),"")}const Ps=`
import os as _hs_os
_hs_os.environ['MPLBACKEND'] = 'Agg'

def _hs_charts_install():
    import base64, io, warnings
    import matplotlib
    matplotlib.use('Agg', force=True)
    import matplotlib.pyplot as plt
    import matplotlib.figure
    import matplotlib.style
    from matplotlib.patches import Rectangle, Wedge
    import js

    warnings.filterwarnings('ignore', message=r'.*Glyph .* missing from')
    pixels_max = ${Cs}
    chars_max = ${hn}

    def raise_problem(problem):
        kind, _sep, message = problem.partition('|')
        error = {'TypeError': TypeError, 'ValueError': ValueError}.get(kind, RuntimeError)
        raise error(message) from None

    def count(n, word):
        return f"{n} {word}{'' if n == 1 else 's'}"

    def alt_text(fig):
        parts = []
        for ax in fig.get_axes():
            bits = []
            title = ax.get_title()
            bars = sum(1 for p in ax.patches if isinstance(p, Rectangle))
            slices = sum(1 for p in ax.patches if isinstance(p, Wedge))
            lines = len(ax.get_lines())
            dots = len(ax.collections)
            things = []
            if bars:
                things.append(count(bars, 'bar'))
            if slices:
                things.append(count(slices, 'slice'))
            if lines:
                things.append(count(lines, 'line'))
            if dots:
                things.append(count(dots, 'set') + ' of points')
            head = 'a chart'
            if title:
                head += f" titled '{title}'"
            if things:
                head += ' with ' + ', '.join(things)
            bits.append(head)
            if ax.get_xlabel():
                bits.append(f"across: {ax.get_xlabel()}")
            if ax.get_ylabel():
                bits.append(f"up: {ax.get_ylabel()}")
            parts.append(', '.join(bits))
        suptitle = getattr(fig, '_suptitle', None)
        head = f"'{suptitle.get_text()}': " if suptitle is not None and suptitle.get_text() else ''
        return head + ('; '.join(parts) if parts else 'an empty chart')

    def png_of(fig, pixels):
        w, h = fig.get_size_inches()
        dpi = pixels / max(w, h, 0.1)
        buf = io.BytesIO()
        fig.savefig(buf, format='png', dpi=dpi, facecolor='white')
        data = base64.b64encode(buf.getvalue()).decode('ascii')
        return data, max(1, round(w * dpi)), max(1, round(h * dpi))

    def send(fig):
        pixels = pixels_max
        data, pw, ph = png_of(fig, pixels)
        while len(data) > chars_max and pixels > 250:
            pixels = int(pixels * 0.7)
            data, pw, ph = png_of(fig, pixels)
        problem = str(js.__hsStageChart(data, pw, ph, alt_text(fig)) or '')
        if problem:
            raise_problem(problem)

    def show(*args, **kwargs):
        """show(): puts every open chart on the Stage."""
        try:
            for n in plt.get_fignums():
                send(plt.figure(n))
        finally:
            plt.close('all')

    def figure_show(self, *args, **kwargs):
        send(self)

    plt.show = show
    matplotlib.figure.Figure.show = figure_show

    def reset():
        plt.close('all')
        # The documented reset: matplotlib's own default look, leaving the backend alone.
        matplotlib.style.use('default')
        # A little bigger than matplotlib's 10 so labels read on a projector.
        matplotlib.rcParams['font.size'] = 12

    def flush():
        if plt.get_fignums():
            show()

    return reset, flush

_hs_charts_reset, _hs_charts_flush = _hs_charts_install()
del _hs_charts_install
`,mn="_hs_charts_reset()",yn="_hs_charts_flush()",wn="https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";let T=null,Z=null,ie={},Q=null,ee=null,lt={},Ce={},Hs=0;const ut=new Map;let S=Ct(),I=Ke(),de=!1,bn=!1,F=null;const zs=5e4,Ds=_n*20,kn=ir+lr+`
import js as _js
import sys, builtins, ast, json

async def _hs_read_input(prompt):
    val = await _js.__hsInput(str(prompt) if prompt else '')
    return str(val).rstrip('\\n')

def _hs_input(prompt=''):
    return _HsPending(_hs_read_input(prompt), 'input')

builtins.input = _hs_input
_hs_waiting.clear()

_tree = ast.parse(_hs_user_code, filename='<student>')

# A task's hidden setupCode (_hs_setup_json): its statements join the top of the student's code,
# after the runtime's own first lines (afterLine), numbered from two past the student's last
# line, so the student's line numbers are unchanged and an error there is known as the setup's.
_hs_setup_cfg = json.loads(_hs_setup_json or '{}')
_hs_setup_src = _hs_setup_cfg.get('code') or ''
if _hs_setup_src:
    _hs_setup_tree = ast.parse(_hs_setup_src, filename='<setup>')
    ast.increment_lineno(_hs_setup_tree, len(_hs_user_code.split(chr(10))) + 1)
    _hs_setup_after = int(_hs_setup_cfg.get('afterLine') or 0)
    _hs_split = 0
    while _hs_split < len(_tree.body) and _tree.body[_hs_split].lineno <= _hs_setup_after:
        _hs_split += 1
    _tree.body[_hs_split:_hs_split] = _hs_setup_tree.body

# The runtime's own first statements (Turtle's and Electronics' shims, the course set-up) run
# before the student's, unchanged; what they define is not the student's.
def _hs_is_runtime(node):
    call = node.value if isinstance(node, ast.Expr) else None
    name = call.func.id if isinstance(call, ast.Call) and isinstance(call.func, ast.Name) else ''
    if name == 'exec' and call.args:
        return str(getattr(call.args[0], 'value', '')).startswith('import sys, types, ')
    return name == '_turtle_course_setup'

_hs_split = 0
while _hs_split < len(_tree.body) and _hs_is_runtime(_tree.body[_hs_split]):
    _hs_split += 1
_hs_runtime = ast.Module(body=_tree.body[:_hs_split], type_ignores=[])
_tree.body = _tree.body[_hs_split:]
_hs_has_runtime = bool(_hs_runtime.body)

_hs_blocking = {'input'} | set(json.loads(_hs_async_names_json or '[]'))
# Electronics' time module stays in the worker after its run.
if getattr(getattr(sys.modules.get('time'), 'sleep', None), '_hs_waits', False):
    _hs_blocking |= {'sleep', 'sleep_ms'}
_hs_shape(_tree, _hs_blocking)

_hs_cfg = json.loads(_hs_capture_json or '{}')
_hs_panel_on = bool(_hs_cfg.get('panel'))
_hs_peek_line = _hs_cfg.get('peekLine')
# Run counts (task runCounts / #@count, src/shared/runCounts.js): how many times each listed line
# of the student's code ran. Lines are the editor's; the runtime's own first lines (Turtle's shim)
# are added on, so the same 'line' events the peek and slow-mo watch are counted.
_hs_count_offset = int(_hs_cfg.get('lineOffset') or 0)
_hs_line_counts = {
    int(n) + _hs_count_offset: 0
    for n in (_hs_cfg.get('countLines') or [])
    if isinstance(n, int) and not isinstance(n, bool) and n > 0
}
_hs_count_on = bool(_hs_line_counts)
_hs_rec_cfg = json.loads(_hs_record_json or '{}')
_hs_rec_on = bool(_hs_rec_cfg.get('on'))
_hs_hidden = set(_hs_cfg.get('hide') or []) | set(_hs_rec_cfg.get('hide') or [])
_hs_end_locals = {}
_hs_panel = {'end': None, 'peek': None, 'peekLine': _hs_peek_line, 'peekReached': False}

# The Stage's record of the lists grid() drew (the panel's stageLists) starts empty each run.
_hs_drawn_list = getattr(sys.modules.get('stage'), '_hs_drawn', None)
if isinstance(_hs_drawn_list, list):
    _hs_drawn_list.clear()
del _hs_drawn_list

# The program's own module namespace.
_g = {
    '_hs_wait': _hs_wait,
    '_hs_aw': _hs_aw,
    '_hs_now': _hs_now,
    '__builtins__': builtins,
    '__name__': '__main__',
}
# The shims keep their own globals (_hs_base), so a student's math = 5 can't break them; the
# student's namespace starts with a copy. A new dict each run: earlier shims are still in use.
_hs_base = dict(_g)
_hs_runtime = compile(_hs_runtime, '<student>', 'exec')
_hs_code = compile(_tree, '<student>', 'exec', flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)

# '#@peek' (showVariables at: marker): the variables the first time that line is about to run.
def _hs_on_peek_line(frame, lineno):
    if lineno != _hs_peek_line:
        return True
    _hs_ns, _hs_scope = _hs_frame_namespace(frame)
    _hs_panel['peek'] = _hs_snapshot(_hs_ns, _hs_hidden, _hs_scope)
    _hs_panel['peekReached'] = True
    return False

# Slow-mo (record): one step per line of the student's file that runs, sent to the worker's
# __hsSlowMoStep (see src/modules/python/slowMo/recording.js for the step shape). A 'line'
# event fires BEFORE its line runs, so each event closes the previous line's step with the
# variables as that line left them. The worker answers 1 at the step cap, which ends the program.
_hs_rec_offset = int(_hs_rec_cfg.get('lineOffset') or 0)
_hs_rec_last = len(_hs_user_code.split(chr(10)))
_hs_rec = {'pending': None, 'scope': None, 'prev': {}, 'capped': False}

def _hs_rec_depth(frame):
    depth = 0
    while frame is not None and not _hs_is_run_frame(frame):
        depth += frame.f_code.co_filename == '<student>'
        frame = frame.f_back
    return depth

def _hs_rec_const_int(node):
    if isinstance(node, ast.Constant) and type(node.value) is int:
        return node.value
    if isinstance(node, ast.UnaryOp) and isinstance(node.op, ast.USub):
        inner = _hs_rec_const_int(node.operand)
        return None if inner is None else -inner
    return None

def _hs_rec_loop_total(node):
    if not isinstance(node, (ast.For, ast.AsyncFor)):
        return None
    it = node.iter
    if isinstance(it, ast.Await):
        it = it.value
    # The wrapper's own calls around the student's (programShape.py.js).
    if isinstance(it, ast.Call) and getattr(it.func, 'id', '') in ('_hs_aw', '_hs_now'):
        it = it.args[0]
    try:
        if isinstance(it, (ast.List, ast.Tuple, ast.Set)):
            if any(isinstance(e, ast.Starred) for e in it.elts):
                return None
            return len(it.elts)
        if isinstance(it, ast.Dict):
            return None if None in it.keys else len(it.keys)
        if isinstance(it, ast.Constant) and isinstance(it.value, str):
            return len(it.value)
        if (isinstance(it, ast.Call) and isinstance(it.func, ast.Name) and it.func.id == 'range'
                and not it.keywords and 1 <= len(it.args) <= 3):
            nums = [_hs_rec_const_int(a) for a in it.args]
            if None in nums or (len(nums) == 3 and nums[2] == 0):
                return None
            return len(range(*nums))
    except Exception:
        return None
    return None

def _hs_rec_loops():
    out = []
    for node in ast.walk(_tree):
        if not isinstance(node, (ast.For, ast.AsyncFor, ast.While)):
            continue
        line = node.lineno - _hs_rec_offset
        # The runtime's own lines and the task's hidden setup are not the student's loops.
        if line < 1 or node.lineno > _hs_rec_last:
            continue
        end = max([getattr(b, 'end_lineno', None) or b.lineno for b in node.body] or [node.lineno])
        out.append({'line': line, 'end': end - _hs_rec_offset, 'total': _hs_rec_loop_total(node)})
    return out

def _hs_rec_close(namespace, scope, final=False):
    pending = _hs_rec['pending']
    if pending is None:
        return
    _hs_rec['pending'] = None
    step = {'l': pending[0], 'k': pending[1]}
    prev = _hs_rec['prev']
    changed = {}
    seen = set()
    for item in _hs_snapshot(namespace, _hs_hidden, scope, _HS_STEP_NODES, _HS_STEP_VAR_NODES)['vars']:
        name = item['n']
        seen.add(name)
        encoded = json.dumps(item['v'], sort_keys=True)
        if prev.get(name) != encoded:
            prev[name] = encoded
            changed[name] = item['v']
    gone = [name for name in prev if name not in seen]
    for name in gone:
        del prev[name]
    if changed:
        step['s'] = changed
    if gone:
        step['d'] = gone
    if scope != _hs_rec['scope']:
        step['c'] = scope
        _hs_rec['scope'] = scope
    try:
        sys.stdout.flush()
        sys.stderr.flush()
    except Exception:
        pass
    if _js.__hsSlowMoStep(json.dumps(step)) and not final:
        _hs_rec['capped'] = True
        raise _HsStopRun()

def _hs_rec_on_line(frame, lineno):
    _hs_ns, _hs_scope = _hs_frame_namespace(frame)
    _hs_rec_close(_hs_ns, _hs_scope)
    line = lineno - _hs_rec_offset
    # The runtime's own lines (Turtle's shim) and the setup's lines are not steps.
    if line >= 1 and lineno <= _hs_rec_last:
        _hs_rec['pending'] = (line, _hs_rec_depth(frame))
    return True

if _hs_rec_on:
    _js.__hsSlowMoLoops(json.dumps(_hs_rec_loops()))

_hs_peek_on = [_hs_panel_on and isinstance(_hs_peek_line, int)]

def _hs_on_line(frame, lineno):
    # A 'line' event fires each time a line is about to run (a loop body once per pass), so
    # it is one run of that line. Counting keeps the watch on for the whole run.
    if _hs_count_on and lineno in _hs_line_counts:
        _hs_line_counts[lineno] += 1
    if _hs_peek_on[0]:
        _hs_peek_on[0] = bool(_hs_on_peek_line(frame, lineno))
    if _hs_rec_on:
        return _hs_rec_on_line(frame, lineno)
    return _hs_peek_on[0] or _hs_count_on

_hs_watch = _HsLineWatch(_hs_on_line)
if _hs_peek_on[0] or _hs_rec_on or _hs_count_on:
    _hs_watch.start()
try:
    exec(_hs_runtime, _hs_base)
    _g.update(_hs_base)
    # What the student imported from these is not theirs, until they give the name a new value.
    _hs_base = {**_hs_base, **_hs_imported(_tree, ('turtle', 'stage', 'beats'))}
    _hs_result = eval(_hs_code, _g)
    if _hs_result is not None:
        await _hs_result
    _hs_watch.stop()
    _hs_check_waited()
except TypeError as _hs_error:
    # C code (join, json) refuses a call that never waited in its own words: say ours.
    if '_HsPending' in str(_hs_error):
        _hs_watch.stop()
        _hs_check_waited()
    raise
except _HsStopRun:
    pass
finally:
    _hs_watch.stop()
    _hs_close_waiting()
    _hs_end_locals.update(_hs_own_names(_g))
    if _hs_rec_on:
        try:
            _hs_rec_close(_hs_end_locals, None, True)
        except Exception:
            pass
    if _hs_panel_on:
        try:
            _hs_panel['end'] = _hs_snapshot(_hs_end_locals, _hs_hidden)
        except Exception:
            _hs_panel['end'] = None
        _js.__hsSetVariablesPanel(json.dumps(_hs_panel))
    if _hs_count_on:
        _js.__hsSetLineCounts(json.dumps({
            str(n - _hs_count_offset): c for n, c in _hs_line_counts.items()
        }))
    _hs_vars = {}
    # After a shim (Turtle, Electronics) the checks read only the student's names, as the panel does.
    for _name, _value in list((_hs_own_names(_g) if _hs_has_runtime else _g).items()):
        if _name.startswith('_') or type(_value) is _HsPending:
            continue
        try:
            _hs_repr = repr(_value)
        except BaseException:
            continue
        try:
            _hs_json = json.dumps(_value)
            _hs_vars[_name] = {
                'type': type(_value).__name__,
                'json': _hs_json,
                'repr': _hs_repr,
            }
        except Exception:
            _hs_vars[_name] = {
                'type': type(_value).__name__,
                'json': None,
                'repr': _hs_repr,
            }
    _js.__hsSetVariables(_hs_vars)
    sys.stdout.flush()
    sys.stderr.flush()
`;globalThis.__hsInput=async e=>de?"":new Promise(t=>{e&&self.postMessage({type:"output",text:String(e),kind:"stdout"});const n=I.commands.length>0?{stage:{commands:I.commands}}:{};self.postMessage({type:"input_required",prompt:String(e),...n}),le(String(e??"")),Z=r=>{le(String(r)+`
`),t(r)}});function Fs(){return{steps:[],events:0,output:"",outputCut:!1,loops:[],marks:{o:0,t:0,te:0,ts:-1,g:0},turtleArray:null,turtleEpochs:[],turtleStates:[],turtleStateKeys:new Map,capped:!1}}function le(e){const t=F;if(!t||!e)return;const n=zs-t.output.length;if(n<=0){t.outputCut=!0;return}e.length>n?(t.output+=e.slice(0,n),t.outputCut=!0):t.output+=e}function Gs(e){if(S.calls.length===0)return{};S.commands!==e.turtleArray&&(e.turtleArray=S.commands,e.turtleEpochs.push(S.commands));const t=JSON.stringify(S.state);let n=e.turtleStateKeys.get(t);return n===void 0&&(n=e.turtleStates.length,e.turtleStates.push({...S.state}),e.turtleStateKeys.set(t,n)),{t:S.commands.length,te:e.turtleEpochs.length-1,ts:n}}globalThis.__hsSlowMoStep=e=>{const t=F;if(!t||t.capped)return 0;let n;try{n=JSON.parse(String(e))}catch{return 0}t.events+=1;const r={l:n.l,k:n.k||0};n.s&&(r.s=n.s),n.d&&(r.d=n.d),"c"in n&&(r.c=n.c??null);const s={...t.marks,o:t.output.length,...Gs(t),g:I.commands.length};for(const a of["o","t","te","ts","g"])s[a]!==t.marks[a]&&(r[a]=s[a]);t.marks=s;const o=t.steps[t.steps.length-1];return Object.keys(r).length===2&&o&&o.l===r.l&&o.k===r.k||t.steps.push(r),t.steps.length>=_n||t.events>=Ds?(t.capped=!0,1):0},globalThis.__hsSlowMoLoops=e=>{if(F)try{const t=JSON.parse(String(e));F.loops=Array.isArray(t)?t:[]}catch{F.loops=[]}};function ct(e){const t=F;return F=null,t?{steps:t.steps,output:t.output,...t.outputCut?{outputCut:!0}:{},loops:t.loops,turtle:t.turtleEpochs.length>0?{epochs:t.turtleEpochs,states:t.turtleStates}:null,stage:I.commands.length>0?{commands:I.commands}:null,status:t.capped?"capped":e}:null}globalThis.__hsSetVariablesPanel=e=>{try{Q=JSON.parse(String(e))}catch{Q=null}},globalThis.__hsSetLineCounts=e=>{try{ee=JSON.parse(String(e))}catch{ee=null}},globalThis.__hsSetVariables=e=>{ie=e!=null&&e.toJs?e.toJs({dict_converter:Object.fromEntries}):e??{}};function xn(e={}){const t=e!=null&&e.toJs?e.toJs({dict_converter:Object.fromEntries}):e;return Object.fromEntries(Object.entries(t??{}).map(([n,r])=>{const s=String(n??"").trim();return s?[s,r==null?null:r?1:0]:null}).filter(Boolean))}globalThis.__hsGpioWrite=(e,t)=>{const n=String(e??"").trim();if(!n)return;const r=t?1:0;Ce[n]=r,self.postMessage({type:"gpio_write",pin:n,value:r})},globalThis.__hsGpioConfigure=(e,t,n)=>{const r=String(e??"").trim();r&&self.postMessage({type:"gpio_configure",pin:r,mode:Number(t)||0,pull:n==null?null:Number(n)})},globalThis.__hsGpioRead=e=>{const t=String(e??"").trim();return t?Ce[t]!==void 0?Ce[t]:lt[t]??null:null},globalThis.__hsGpioSleep=async e=>{const t=Math.max(0,Number(e)||0)*1e3;await new Promise(r=>setTimeout(r,t));const n=++Hs;return self.postMessage({type:"gpio_poll",requestId:n}),new Promise(r=>{ut.set(n,r)})},globalThis.__hsStageCall=(e,t)=>{let n=null;try{n=JSON.parse(String(t))}catch{return`ValueError|${String(e)}(): those values can't be drawn`}const{args:r,kwargs:s,label:o,tuples:l}=Ne(n);return I.call(String(e),r,s,{label:o,tuples:l})},globalThis.__hsStageChart=(e,t,n,r)=>Ls(I,String(e??""),Number(t),Number(n),String(r??"")),globalThis.__hsStageHue=e=>{let t=null;try{t=JSON.parse(String(e))}catch{return"ValueError|hue(): use an ordinary number, like hue(120)"}const{args:n,kwargs:r}=Ne(t),{value:s,error:o}=Ir(n,r);return o?`${o.kind}|${o.message}`:`ok|${s}`};const pe=Ns({getCommands:()=>I.commands,base:"/"});globalThis.__hsStageImage=e=>pe.image(e),globalThis.__hsStageSnapshot=e=>pe.snapshot(e),globalThis.__hsStageColour=(e,t)=>pe.colour(e,t),globalThis.__hsBeatsCall=(e,t)=>{let n=null;try{n=JSON.parse(String(t))}catch{return`ValueError|${String(e)}(): those values can't be played`}const{args:r,kwargs:s}=Ne(n);return Yr(I,String(e),r,s,{maxCommands:_e})},globalThis.__hsTurtleForward=(e,t)=>S.forward(e,!!t),globalThis.__hsTurtleTurn=(e,t)=>S.turn(e,!!t),globalThis.__hsTurtleCourse=(e,t)=>{if(String(e)==="map")return S.setStudentMap(t==null?null:String(t));if(String(e)!=="setup")return S.sense(String(e));try{return S.setCourse(JSON.parse(String(t)))}catch{return"error|This task's course map can't be read."}},globalThis.__hsTurtleGoto=(e,t)=>S.goto(e,t),globalThis.__hsTurtleSetHeading=e=>S.setHeading(e),globalThis.__hsTurtleHome=()=>S.home(),globalThis.__hsTurtleReset=()=>S.reset(),globalThis.__hsTurtlePenUp=()=>S.penUp(),globalThis.__hsTurtlePenDown=()=>S.penDown(),globalThis.__hsTurtleSetColor=e=>S.setColor(e),globalThis.__hsTurtleSetVisible=e=>S.setVisible(!!e),globalThis.__hsTurtleGetState=()=>JSON.stringify(S.state),globalThis.__hsTurtleSetFillColor=e=>S.setFillColor(e),globalThis.__hsTurtleSetBackground=e=>S.setBackground(e),globalThis.__hsTurtleBeginFill=()=>S.beginFill(),globalThis.__hsTurtleEndFill=()=>S.endFill(),globalThis.__hsTurtleStamp=()=>S.stamp(),globalThis.__hsTurtleWrite=(e,t,n,r)=>S.write(e,t,n,r),globalThis.__hsTurtlePensize=e=>S.setPensize(e),globalThis.__hsTurtleSpeed=e=>S.setSpeed(e),globalThis.__hsTurtleDot=(e,t)=>S.dot(e==null?null:Number(e),t==null?null:String(t)),globalThis.__hsTurtleMarkCommand=(e,t)=>{let n=[];try{n=JSON.parse(t)}catch{n=[]}return S.markCommand(String(e),Array.isArray(n)?n:[])},self.onmessage=async({data:e})=>{var t;if(e.type==="init"){try{await _t(),self.postMessage({type:"ready"})}catch(n){self.postMessage({type:"load_error",msg:String(n)})}return}if(e.type==="run"){if(!T)try{await _t()}catch{self.postMessage({type:"done",status:"error"});return}Z=null,ie={},Q=null,ee=null,lt=xn(e.gpioInputs),Ce={},S=Ct(),I=Ke(),de=!1;let n="",r="",s=!1;const o=Sn(),l=Sn(),a=()=>{s=!1,n&&(self.postMessage({type:"output",text:n,kind:"stdout"}),n=""),r&&(self.postMessage({type:"output",text:r,kind:"stderr"}),r="")},i=()=>{s||(s=!0,setTimeout(a,0))};T.setStdout({raw:p=>{const d=o(p);d&&(le(d),n+=d,d===`
`?(self.postMessage({type:"output",text:n,kind:"stdout"}),n="",s=!1):i())}}),T.setStderr({raw:p=>{const d=l(p);d&&(le(d),r+=d,d===`
`?(self.postMessage({type:"output",text:r,kind:"stderr"}),r="",s=!1):i())}}),T.globals.set("_hs_user_code",e.code),T.globals.set("_hs_async_names_json",JSON.stringify(Array.isArray(e.asyncNames)?e.asyncNames:[])),T.globals.set("_hs_capture_json",JSON.stringify(Xs(e.capture)));const c=Bs(e.record);T.globals.set("_hs_record_json",JSON.stringify(c));const f=Vs(e.setup);T.globals.set("_hs_setup_json",JSON.stringify(f));const u=f.code?String(e.code??"").split(`
`).length+2:null;F=c.on?Fs():null,await pe.prepare(`${e.code??""}
${f.code??""}`);const _=()=>({state:S.state,commands:S.commands,calls:S.calls,course:S.course}),h=gn(e.code,f.code);if(!await Tn(h)){F=null,self.postMessage({type:"output",text:`${pn}
`,kind:"stderr"}),self.postMessage({type:"done",status:"error",variables:{},variablesPanel:null,lineCounts:null,turtle:_(),stage:{commands:[]},slowMo:null});return}try{h&&T.runPython(mn),await T.runPythonAsync(kn),h&&T.runPython(yn),a();const p=ct("success");self.postMessage({type:"done",status:(p==null?void 0:p.status)==="capped"?"stopped":"success",variables:ie,variablesPanel:Q,lineCounts:ee,turtle:_(),stage:{commands:I.commands},slowMo:p})}catch(p){a();const d=String(p).replace(/^PythonError:\s*/,""),g=S.courseHalt;if(g&&d.includes("_CourseStop")){const O=`${g.message}
`;self.postMessage({type:"output",text:O,kind:"stdout"}),le(O);const k=ct("success");self.postMessage({type:"done",status:(k==null?void 0:k.status)==="capped"?"stopped":"success",variables:ie,variablesPanel:Q,lineCounts:ee,turtle:{..._(),printedHalt:O},stage:{commands:I.commands},slowMo:k});return}const{text:b,line:v,setupError:E}=En(d,{setupFrom:u,...e.capture});E&&console.warn(`[setupCode] ${d}`),self.postMessage({type:"output",text:b+`
`,kind:"stderr",line:v}),le(b+`
`);const N=ct("error");self.postMessage({type:"done",status:"error",variables:ie,variablesPanel:Q,lineCounts:ee,turtle:_(),stage:{commands:I.commands},slowMo:N})}return}if(e.type==="stage_render"){self.postMessage({type:"stage_rendered",id:e.id,...await Us(e.code)});return}if(e.type==="input"){Z==null||Z(String(e.value)),Z=null;return}if(e.type==="gpio_inputs"){lt=xn(e.values),e.requestId!=null&&((t=ut.get(e.requestId))==null||t(),ut.delete(e.requestId));return}};async function Us(e){try{await _t()}catch(n){return{status:"error",commands:[],error:String(n)}}Z=null,ie={},Q=null,ee=null,I=Ke(),de=!0,T.setStdout({raw:()=>{}}),T.setStderr({raw:()=>{}}),T.globals.set("_hs_user_code",String(e??"")),T.globals.set("_hs_async_names_json","[]"),T.globals.set("_hs_capture_json",JSON.stringify({panel:!1})),T.globals.set("_hs_record_json",JSON.stringify({on:!1})),T.globals.set("_hs_setup_json","{}"),F=null;const t=gn(e);if(!await Tn(t))return de=!1,{status:"error",commands:[],error:pn};await pe.prepare(e);try{return t&&T.runPython(mn),await T.runPythonAsync(kn),t&&T.runPython(yn),{status:"success",commands:I.commands,error:null}}catch(n){const{text:r}=En(String(n).replace(/^PythonError:\s*/,""));return{status:"error",commands:I.commands,error:r}}finally{de=!1}}const qs=20;function Xs(e){if(!e||typeof e!="object")return{panel:!1};const t=Array.isArray(e.countLines)?[...new Set(e.countLines.filter(l=>Number.isInteger(l)&&l>0))].slice(0,qs):[],n=Number.isInteger(e.lineOffset)&&e.lineOffset>0?e.lineOffset:0,r=t.length>0?{countLines:t,lineOffset:n}:{};if(!e.panel)return{panel:!1,...r};const s=Number.isInteger(e.peekLine)&&e.peekLine>0?e.peekLine:null,o=Array.isArray(e.hide)?e.hide.filter(l=>typeof l=="string"&&l):[];return{panel:!0,peekLine:s,hide:o,...r}}function Bs(e){if(!e||typeof e!="object")return{on:!1};const t=Number.isInteger(e.lineOffset)&&e.lineOffset>0?e.lineOffset:0,n=Array.isArray(e.hide)?e.hide.filter(r=>typeof r=="string"&&r):[];return{on:!0,lineOffset:t,hide:n}}function Vs(e){if(!e||typeof e!="object")return{};const t=typeof e.code=="string"&&e.code.trim()?e.code:"";if(!t)return{};const n=Number.isInteger(e.afterLine)&&e.afterLine>0?e.afterLine:0;return{code:t,afterLine:n}}function Sn(){const e=new TextDecoder("utf-8");return t=>e.decode(new Uint8Array([t]),{stream:!0})}function En(e,{setupFrom:t=null,lineOffset:n=0}={}){var f;const r=e.split(`
`).map(u=>u.trimEnd()).filter(Boolean);if(r.length===0)return{text:e,line:null};const s=Number.isInteger(t);if(s&&r.some(u=>u.includes('File "<setup>"')))return{text:fn,line:null,setupError:!0};let o=null,l=!1;for(let u=r.length-1;u>=0;u--){const _=r[u].match(/File "<student>", line (\d+)/);if(!_)continue;const h=parseInt(_[1],10);if(s&&h>=t){l=!0;continue}o=h;break}if(o==null&&l)return{text:fn,line:null,setupError:!0};const a=(f=r.findLast(u=>/^ *File "/.test(u)))==null?void 0:f.includes('"<student>"'),i=u=>u.replace(new RegExp("(?<=(on|at) line )\\d+","g"),_=>_-(a?n:0)),c=r.at(-1).replace(/^(Syntax|Indentation|Tab)Error.*/,i);return o!=null&&(o=o>n?o-n:null),o!=null?{text:`Line ${o}: ${c}`,line:o}:{text:c,line:null}}async function Tn(e){if(!e||bn)return!0;self.postMessage({type:"charts_loading",active:!0});try{return await T.loadPackage([...Ms],{messageCallback:()=>{},errorCallback:t=>console.warn(`[charts] ${t}`)}),T.runPython(Ps),bn=!0,!0}catch(t){return console.warn("[charts]",t),!1}finally{self.postMessage({type:"charts_loading",active:!1})}}async function _t(){if(T)return;self.postMessage({type:"progress",msg:"Loading Python…"});const{loadPyodide:e}=await import(wn+"pyodide.mjs");self.postMessage({type:"progress",msg:"Starting Python runtime…"}),T=await e({indexURL:wn}),T.globals.set("_hs_stage_src",ur),T.runPython(cr),T.globals.set("_hs_beats_src",Lr),T.runPython(Pr)}})();
