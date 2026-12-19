import {Vector3} from './three.js';
import {unpack,cameraFor,Raster,gpu} from './draw.js?v=2.1';
import {pose} from './pose.js';
import {muscles,view} from './data.js';
import {icon} from './icons.js';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const frame=$('#frame'),stage=$('#stage'),canvas=$('#model'),pointer=$('#pointer'),label=$('#label'),tooltip=$('#hover'),ground=$('#ground')
const clamp=(n,min,max)=>Math.max(min,Math.min(n,max)),rad=Math.PI/180
const state={group:1,bone:false,hover:0,id:'',yaw:0,pitch:.035,zoom:1,panX:0,panY:0,center:[0,855,0],scale:1880}
let render,ctx,ras,model,cam,atlasFrame,dirty=true,needPick=true,playing=false,fraction=0,speed=1,last=0,move=null,raf=0,stamp=0
let W=1,H=1,dp=1,fit=1,autoSelect=null,base,idLE
const marks=new Map()
const home=()=>state.id?view(state.id,state.group):state.focus&&followGroup?followGroup:{yaw:0,pitch:.035,center:[0,855,0],scale:1870,span:940}
function update(){
 if(raf)return
 raf=requestAnimationFrame(draw)
}
function invalidate(pick=true){dirty=true;if(pick)needPick=true;update()}
function resize(){
 W=frame.clientWidth;H=frame.clientHeight
 if(W<2||H<2)return
 const data=home()
 fit=Math.max(data.scale,data.span*H/W)
 state.scale=fit
 dp=Math.min(window.devicePixelRatio||1,render?2:1.7,Math.sqrt(2700000/(W*H)))
 if(!render&&ctx)dp=Math.min(1.65,dp)
 invalidate()
}
function loadError(error){
 console.error(error)
 const status=$('#loading')
 status.hidden=false
 status.innerHTML='Model açılamadı.<button class="primary" data-act="reload">Tekrar dene</button>'
}
function useSoftware(error){
 if(ctx)return
 if(error)console.warn('Yazılımla çizime geçiliyor.',error)
 render=null
 // A canvas which has obtained WebGL cannot also supply a 2D context.
 // Keep its pointer and keyboard listeners, and draw over it when necessary.
 ctx=canvas.getContext('2d')
 if(!ctx){
  const surface=document.createElement('canvas')
  surface.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none'
  surface.setAttribute('aria-hidden','true')
  ctx=surface.getContext('2d')
  if(!ctx){loadError(Error('2B çizim desteklenmiyor'));return}
  canvas.after(surface)
  canvas.style.opacity='0'
 }
 canvas.dataset.renderer='software'
 ras=new Raster(model)
 resize()
}
function draw(now){
 raf=0
 if(!model||W<2||H<2||document.hidden)return
 if(move){
  let u=clamp((now-move.at)/390,0,1)
  state.yaw=move.from+(move.to-move.from)*(u*u*(3-2*u))
  if(u===1)move=null
  dirty=needPick=true
 }
 if(playing&&state.id){
  if(last)fraction=(fraction+Math.min(150,now-last)*speed/activeLesson.duration)%1
  last=now
  $('#scrub').value=fraction*1000;dirty=true
 }
 if(dirty){
  dirty=false
  const t=activeLesson?motion(activeLesson,fraction):0
  const current=state.id?pose(state.id,t,lead):atlasFrame
  cam=cameraFor(W,H,state);
  const ratio=!render&&(playing||move||marks.size)?Math.min(1,dp):dp;
  const w=Math.round(W*ratio),h=Math.round(H*ratio)
  if(render){
   try{render(w,h,current,cam,state)}
   catch(error){useSoftware(error);return}
  }else if(ctx){
   const surface=ctx.canvas
   if(surface.width!==w||surface.height!==h){surface.width=w;surface.height=h}
   let pixels=ras.render(w,h,current,cam,state)
   ctx.putImageData(new ImageData(pixels,w,h),0,0)
  }
  $('#loading').hidden=true
  if(state.id){sync();angleOverlay(current)}
  annotate()
 }
 if(playing||move)update()
}
function project(pos){
 const pt=new Vector3(...pos).project(cam)
 return [(pt.x+1)*W/2,(1-pt.y)*H/2]
}
function annotate(){
 const {group,bone,id,yaw,pitch,zoom}=state
 const [gx,gy]=project([0,7,0])
 ground.style.left=gx+'px';ground.style.top=gy+frame.offsetTop+'px'
 ground.style.opacity=state.focus||zoom>1.5?'0':String(Math.max(0,1-Math.abs(pitch-.04)*2.4))
 ground.style.width=Math.min(W*.82,1280*H/fit*zoom)+'px'
 const face=Math.abs(Math.sin(yaw))>.80?'side':Math.cos(yaw)>0?'front':'back'
 for(const b of all('[data-face]')){b.classList.toggle('active',b.dataset.face===face);b.setAttribute('aria-pressed',b.dataset.face===face)}
 const b=bone&&state.boneID?bones[state.boneID-100]:null
 const [title,,angle,anchor]=b?[b[0],'',b[4],b[5]]:muscles[group]
 label.hidden=true;pointer.style.opacity=0;
 if((bone&&!b)||state.focus||id||move||Math.cos(yaw-angle*rad)<.47||Math.abs(pitch)>.84)return
 const [x,y]=project(anchor);
 if(x<8||x>W-8||y<62||y>H-24)return
 label.hidden=false;label.textContent=title;label.setAttribute('aria-label',title+(bone?' • Kemik seç':' • Kas grubunu değiştir'))
 const width=label.offsetWidth,sign=x>W*.45?1:-1
 const len=Math.min(W*.157,160,sign===1?W-x-width-14:x-width-14)
 if(len<20){label.hidden=true;return}
 const delta=Math.min(44,len*.42)
 let y2=y-delta;
 if(y2<64||sign===1&&y2>H-125&&x+len+width>W-78)y2=y+delta
 if(y2>H-27)y2=y-delta;
 const x2=x+len*sign
 label.style.top=y2+'px';label.style.left=(x2-(sign===1?0:width))+'px'
 pointer.querySelector('path').setAttribute('d','M'+x+' '+y+' L'+(x+delta*sign)+' '+y2+' H'+x2)
 pointer.querySelectorAll('circle').forEach(c=>{c.setAttribute('cx',x);c.setAttribute('cy',y)})
 pointer.style.opacity=1
}
function reset(a){
 base=home();Object.assign(state,base,{zoom:1,panX:0,panY:0})
 move=null;state.yaw=a??base.yaw;hover(0);resize()
}
function rotate(to){
 const d=to-state.yaw
 move={from:state.yaw,to:state.yaw+Math.atan2(Math.sin(d),Math.cos(d)),at:performance.now()}
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){state.yaw=move.to;move=null}
 state.pitch=.035;hover(0);invalidate()
}
function zoom(z,x=W/2,y=H/2){
 const old=fit/state.zoom;
 state.zoom=clamp(z,.72,3.8)
 const k=(old-fit/state.zoom)/H
 pan((x-W/2)*k,(H/2-y)*k)
}
function pan(dx,dy){
 const lim=Math.max(0,1-1/state.zoom)*fit*.67
 state.panX=clamp(state.panX+dx,-lim,lim);state.panY=clamp(state.panY+dy,-lim,lim)
 hover(0);invalidate()
}
function pick(x,y,r){
 if(!model||!cam||state.id||move)return 0
 if(needPick){
  if(!idLE)idLE=new Raster(model)
  idLE.render(W,H,atlasFrame,cam,state,true)
  needPick=false
 }
 const ids=idLE.ids
 x=Math.round(x);y=Math.round(y)
 hitPart=0; if(ids[y*W+x]){hitPart=idLE.tags[y*W+x];return ids[y*W+x]}
 for(let j=1;j<=r;j+=2)for(let a=0;a<6.28;a+=.52){
  const who=ids[(y+Math.round(Math.cos(a)*j))*W+x+Math.round(Math.sin(a)*j)]
  if(who){hitPart=idLE.tags[(y+Math.round(Math.cos(a)*j))*W+x+Math.round(Math.sin(a)*j)];return who}
 }
 return 0
}
function hover(id,x=0,y=0){
 tooltip.hidden=!id||id===state.boneID||id===state.group&&!state.focus
 if(!tooltip.hidden){
  tooltip.textContent=state.bone?bones[id-100][0]:state.focus&&part[hitPart]?part[hitPart].name:muscles[id][0];tooltip.style.left=clamp(x+17,5,W-tooltip.offsetWidth-8)+'px';tooltip.style.top=clamp(y-19,25,H-25)+'px'
 }
 canvas.style.cursor=id?'pointer':marks.size?'grabbing':'grab'
 if(state.hover!==id){state.hover=id;invalidate(false)}
}
const point=e=>{const r=canvas.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}}
let drag=false,start={},pinch
function fingers(){
 const [a,b]=[...marks.values()]
 return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(3,Math.hypot(a.x-b.x,a.y-b.y))}
}
canvas.onpointerdown=e=>{
 if(e.button!==0&&e.button!==2)return
 canvas.setPointerCapture(e.pointerId);marks.set(e.pointerId,point(e));move=null;hover(0)
 if(marks.size===1){start=point(e);drag=false}
 if(marks.size===2){pinch=fingers();drag=true}
}
canvas.onpointermove=e=>{
 const p=point(e),prev=marks.get(e.pointerId)
 if(!prev){
  if(e.pointerType==='mouse'&&performance.now()-stamp>27){
   stamp=performance.now();hover(pick(p.x,p.y,2),p.x,p.y)
  }
  return
 }
 marks.set(e.pointerId,p)
 if(marks.size>=2){
  const next=fingers()
  zoom(state.zoom*next.d/pinch.d,next.x,next.y)
  pan((pinch.x-next.x)*fit/state.zoom/H,(next.y-pinch.y)*fit/state.zoom/H);pinch=next;return
 }
 if(Math.hypot(p.x-start.x,p.y-start.y)>5)drag=true
 if(!drag)return
 const dx=p.x-prev.x,dy=p.y-prev.y
 if(e.shiftKey||e.buttons===2)pan(-dx*fit/state.zoom/H,dy*fit/state.zoom/H)
 else{state.yaw-=dx*4.9/Math.min(W,H);state.pitch=clamp(state.pitch+dy*3.25/H,-1.3,1.3);invalidate()}
}
canvas.onpointerup=e=>{
 if(!marks.has(e.pointerId))return
 marks.delete(e.pointerId);hover(0)
 if(!drag&&!marks.size&&e.button===0){
  const hit=pick(start.x,start.y,e.pointerType==='mouse'?4:16)
  if(hit)autoSelect(hit,hitPart,state.focus)
 }
 invalidate()
}
canvas.onpointercancel=e=>{marks.delete(e.pointerId);drag=true;hover(0);invalidate()}
canvas.onpointerleave=()=>hover(0)
canvas.oncontextmenu=e=>e.preventDefault()
canvas.addEventListener('wheel',e=>{e.preventDefault();const p=point(e);zoom(state.zoom*Math.exp(-e.deltaY*.0015),p.x,p.y)},{passive:false})
canvas.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','Home'].includes(e.key))return
 e.preventDefault();move=null
 if(e.key==='ArrowLeft')state.yaw+=.22
 if(e.key==='ArrowRight')state.yaw-=.22
 if(e.key==='ArrowUp'||e.key==='ArrowDown')state.pitch=clamp(state.pitch+(e.key==='ArrowUp'?.16:-.16),-1.3,1.3)
 if(e.key==='+'||e.key==='-')zoom(state.zoom*(e.key==='+'?1.2:1/1.2))
 if(e.key==='Home')reset()
 invalidate()
}
import {lesson,phaseAt,motion,marks as phases} from './lessons.js'
import {part,bones} from './anatomy.js'
import {byId} from './data.js'
let activeLesson,showAngle=false,assists=true,lead=1,record=0,hitPart=0,followGroup=null
const jointNames={elbow:'Dirsek',knee:'Diz',shoulder:'Omuz',wrist:'Bilek',hip:'Kalça',ankle:'Ayak bileği'}
export function layer(mode,tag=0,aim=false){
 const prev=state.focus
 state.bone=mode==='skeleton';state.focus=mode==='focus';state.piece=state.focus?tag:0
 if(state.bone&&tag)state.boneID=tag
 if(!state.bone)state.boneID=0
 hover(0)
 for(let b of all('[data-layer]')){
  const on=mode===b.dataset.layer
  b.classList.toggle('active',on);b.setAttribute('aria-pressed',on)
 }
 if(!state.id){
  if(state.focus)focusView()
  else if(prev||aim)reset(state.bone&&tag?bones[tag-100][4]*rad:muscles[state.group][2]*rad)
 }
 invalidate()
}
function focusView(){
 const g=state.group
 const data=muscles[g], a=data[3]
 let y=a[1],height=785
 if([4,5,22].includes(g))height=860
 if([2,17].includes(g))height=665
 if([9,10,8].includes(g))height=1020
 if(g===20)y=1000
 if(g===18)y=1260
 const angle=state.piece===63?-.3:state.piece===60?2.66:data[2]*rad
 const old=state.yaw
 followGroup={yaw:angle,pitch:.06,center:[0,y,0],scale:height,span:[5,22].includes(g)?1060:890}
 reset(angle)
 if(Math.abs(old-angle)>.15){state.yaw=old;rotate(angle)}
}
export function expand(on){
 document.body.classList.toggle('expanded',on);const btn=$('#expand')
 btn.innerHTML=icon(on?'shrink':'expand')
 btn.title=on?'Küçült':'Genişlet';btn.setAttribute('aria-label',btn.title);resize()
}
export function setAtlas(g,aim=true){
 const demo=!!state.id,focus=state.focus
 state.id='';state.group=g;state.helpers=null;play(false);hover(0)
 activeLesson=null;showAngle=false
 document.body.classList.remove('demonstrating')
 $('#player').hidden=true;$('#exitDemo').hidden=true;$('#demoMenu').hidden=true;$('#jointView').hidden=true
 $('#phaseTag').hidden=true
 layer('muscles')
 if(demo||focus)reset(muscles[g][2]*rad)
 else if(aim){state.zoom=1;state.panY=state.panX=0;rotate(muscles[g][2]*rad)}
 resize()
}
function play(on){
 playing=on;last=0
 $('#play').innerHTML=icon(on?'pause':'play')
 $('#play').setAttribute('aria-label',on?'Duraklat':'Oynat')
 invalidate(false)
}
function helperList(){
 const e=byId[state.id]
 state.helpers=assists&&e?e.regions.filter(n=>n!==state.group):null
 const b=$('#assists')
 if(b){b.setAttribute('aria-pressed',assists);b.classList.toggle('selected',assists)}
 invalidate(false)
}
export function highlight(g){
 state.group=g
 if(state.bone)layer('muscles')
 state.piece=0;helperList()
}
export function animate(id,g){
 const keepFocus=state.focus
 expand(false);state.id=id;state.group=g;fraction=0;speed=1;record=0;lead=1;showAngle=false
 activeLesson=lesson(byId[id]);layer(keepFocus||g===20?'focus':'muscles')
 document.body.classList.add('demonstrating')
 $('#player').hidden=false;$('#exitDemo').hidden=false;$('#speed').textContent='1×'
 $('#demoMenu').hidden=false;$('#phaseTag').hidden=false
 $('#flipSide').hidden=!activeLesson.single
 $('#angles').hidden=!activeLesson.joint
 $('#angles').classList.remove('active');$('#angles').setAttribute('aria-pressed',false)
 $('#flipSide').classList.remove('active');$('#flipSide').setAttribute('aria-pressed',false)
 $('#scrub').value=0;reset();helperList();play(!matchMedia('(prefers-reduced-motion: reduce)').matches)
}
function sync(){
 const phase=phaseAt(fraction)
 if(record===phase&&$('#phaseName').textContent===activeLesson.names[phase]&&document.querySelector('[data-phase="'+phase+'"].now'))return
 record=phase
 $('#phaseName').textContent=activeLesson.names[phase]
 $('#breath').textContent=activeLesson.breath[phase]
 $('#scrub').setAttribute('aria-valuetext',activeLesson.names[phase])
 for(const b of all('[data-phase]')){
  const on=+b.dataset.phase===phase
  b.classList.toggle('now',on)
  if(on)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')
 }
}
export function stageSettings(){
 return {phase:playing?null:record,angle:showAngle,lead}
}
export function seek(index){
 if(!state.id)return
 play(false);fraction=phases[(index+4)%4]
 $('#scrub').value=1000*fraction;invalidate(false)
}
function angleOverlay(f){
 const overlay=$('#jointView')
 overlay.hidden=!showAngle||!activeLesson?.joint
 if(overlay.hidden)return
 let joint=activeLesson.joint
 const s=activeLesson.single?(['onecalf','onebridge'].includes(state.id)?-lead:lead):(Math.sin(state.yaw)>=0?1:-1),i=s>0?0:1
 const p=(id,x,y,z=0)=>new Vector3(s*x,y,z).applyMatrix4(f.m[id+i])
 const shoulder=p(3,202,1393),elbow=p(5,202,1110),wrist=p(7,202,868),hand=p(7,202,790),hip=p(9,87,890),knee=p(11,87,454),ankle=p(13,87,70),toe=p(13,87,70,117)
 const [a,b,c]=({elbow:[shoulder,elbow,wrist],shoulder:[hip,shoulder,elbow],knee:[hip,knee,ankle],ankle:[knee,ankle,toe],hip:[shoulder,hip,knee],wrist:[elbow,wrist,hand]})[joint]
 const theta=Math.round(a.clone().sub(b).angleTo(c.clone().sub(b))/rad)
 const xy=[a,b,c].map(q=>project(q.toArray())),[x,y]=xy[1]
 if(x<0||x>W||y<0||y>H){overlay.hidden=true;return}
 $('#jointLine').setAttribute('points',xy.map(z=>z.join(',')).join(' '))
 const dot=$('#jointDot');dot.setAttribute('cx',x);dot.setAttribute('cy',y)
 const tip=$('#jointLabel')
 tip.textContent=jointNames[joint]+' · '+theta+'°'
 tip.style.left=clamp(x>W*.49?x+17:x-tip.offsetWidth-17,8,W-tip.offsetWidth-8)+'px'
 tip.style.top=clamp(y-15,38,H-45)+'px'
}
let resume=false
$('#scrub').onpointerdown=()=>{resume=playing;play(false)}
$('#scrub').oninput=e=>{fraction=e.target.value/1000;invalidate(false)}
$('#scrub').onchange=()=>{if(resume)play(true);resume=false}
$('#scrub').onpointerup=()=>{if(resume)play(true);resume=false}
export function stageAction(action){
 if(action==='in')zoom(state.zoom*1.24)
 if(action==='out')zoom(state.zoom/1.24)
 if(action==='reset')reset()
 if(action==='expand')expand(!document.body.classList.contains('expanded'))
 if(action==='play')play(!playing)
 if(action==='prev')seek(record-1)
 if(action==='next')seek(record+1)
 if(action==='repeat'){fraction=0;$('#scrub').value=0;play(true)}
 if(action==='assists'){assists=!assists;helperList()}
 if(action==='side'&&activeLesson?.single){
  lead=-lead;$('#flipSide').setAttribute('aria-pressed',lead<0);$('#flipSide').classList.toggle('active',lead<0);invalidate(false)
 }
 if(action==='angles'&&activeLesson?.joint){
  showAngle=!showAngle;$('#angles').classList.toggle('active',showAngle);$('#angles').setAttribute('aria-pressed',showAngle)
  invalidate(false)
 }
 if(action==='speed'){
  speed=speed===1?.5:speed===.5?.25:speed===.25?1.5:1
  $('#speed').textContent=String(speed).replace('.',',')+'×'
 }
}
for(let b of all('[data-face]'))b.onclick=()=>{
 state.zoom=1;state.panX=state.panY=0
 if(b.dataset.face==='default'){reset();return}
 rotate(({front:0,back:Math.PI,side:Math.PI*.5})[b.dataset.face])
}
new ResizeObserver(resize).observe(frame)
document.addEventListener('visibilitychange',()=>{last=0;invalidate()})
export async function init(cb){
 autoSelect=cb
 try{
  const res=await fetch('./forma.bin')
  if(!res.ok)throw Error('Model verisi alınamadı')
  const raw=await res.arrayBuffer()
  const buf=new Uint8Array(raw)[0]===31?await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():raw
  model=unpack(buf);atlasFrame=pose()
  try{render=gpu(canvas,model)}catch(error){useSoftware(error)}
  if(render){
   canvas.dataset.renderer='webgl2'
   canvas.addEventListener('webglcontextlost',()=>useSoftware(),{once:true})
  }else if(!ctx)useSoftware()
  if(!ctx&&!render)return
  resize()
 }catch(error){loadError(error)}
}
