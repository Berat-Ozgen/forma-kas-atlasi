// All dimensions are in millimetres. Y is up and +Z is the front of the torso.
import {Vector3, Matrix4, Quaternion, BoxGeometry, CylinderGeometry, Matrix3} from './three.js';
const v=(...a)=>new Vector3(...a), rad=Math.PI/180,
 X=a=>new Matrix4().makeRotationX(a*rad),Y=a=>new Matrix4().makeRotationY(a*rad),Z=a=>new Matrix4().makeRotationZ(a*rad),
 mult=(m,...r)=>r.reduce((a,b)=>a.multiply(b),m.clone()),
 dir=(m,x=0,y=-1,z=0)=>v(x,y,z).applyMatrix4(m),
 point=(p,m,x,y,z)=>p.clone().add(dir(m,x,y,z)),
 align=d=>new Matrix4().makeRotationFromQuaternion(new Quaternion().setFromUnitVectors(v(0,-1,0),d.clone().normalize())),
 bind=(q,p,x,y,z)=>q.clone().setPosition(p.clone().sub(dir(q,x,y,z))),
 up=v(0,1,0),side=v(1,0,0);
function limb(origin,target,pole,A,B){
 const D=target.clone().sub(origin),len=Math.max(Math.abs(A-B)+.1,Math.min(A+B-.05,D.length()));
 D.normalize();
 const a=(A*A-B*B+len*len)/(2*len);
 const n=pole.clone().addScaledVector(D,-D.dot(pole)).normalize();
 const joint=origin.clone().addScaledVector(D,a).addScaledVector(n,Math.sqrt(Math.max(0,A*A-a*a)));
 return [align(joint.clone().sub(origin)),align(origin.clone().addScaledVector(D,len).sub(joint))];
}
const cube=new BoxGeometry(1,1,1), cylinder=new CylinderGeometry(1,1,1,24);
export function pose(type='',t=0,lead=1){
 const pull=type==='pull'||type==='chin',lat=type==='pulldown',
 machine=type==='lcurl'||type==='lextend',wrists=type==='wrist'||type==='extension',
 bridge=type==='bridge'||type==='onebridge',calf=['calf','dbcalf','onecalf'].includes(type),
 plus=type==='plus',punch=type==='punch',bird=type==='bird',bug=type==='bug',
 split=type==='split',goblet=type==='goblet',seatedRow=type==='cablerow',
 band=type==='internal'||type==='external';
 const m=[],props=[];
 let torso=X(0),pelvis=X(0),hip=v(0,887,0),head=X(0),pivot=0,base=null;
 const load=['press','incline','fly','bench','closebench','skull'].includes(type),
 push=plus||['push','knees','narrow'].includes(type),kneel=type==='knees',
 squat=goblet||['squat','sumo','dbsquat'].includes(type), hinge=['rdl','hinge','row','underrow','reverse','kick'].includes(type),
 supine=bug||punch||bridge||['bridge','crunch','raise','tap'].includes(type),
 sitting=wrists||machine||lat||type==='sitmarch'||seatedRow||['sitcalf','sittoe'].includes(type);
 function add(geo,p,q,size,tone){
  props.push({geo,mat:q.clone().scale(size).setPosition(p),tone})
 }
 const box=(p,q,a,b,c,tone=1)=>add(cube,p,q,v(a,b,c),tone);
 const rod=(p,q,r,h,tone=1)=>add(cylinder,p,q,v(r,h,r),tone);
 function cable(a,b,r=5,tone=2){
  const d=b.clone().sub(a);rod(a.clone().lerp(b,.5),align(d),r,d.length(),tone)
 }
 function pulley(y,z){
  const p=v(0,y,z)
  rod(p,Z(90),39,30,1);rod(p,Z(90),15,38,3)
  return p
 }
 function dumbbell(p,q){
  const shaft=mult(q,Z(90));
  rod(p,shaft,15,300,2)
  for(let i of [-1,1]){
   rod(point(p,q,109*i,0,0),shaft,76,73);
   rod(point(p,q,110*i,0,0),shaft,77,11,3);
   rod(point(p,q,147*i,0,0),shaft,51,6,0);
   rod(point(p,q,151*i,0,0),shaft,20,12,2)
  }
 }
 function bar(p){
  p.x=0;
  rod(p,Z(90),14,1760,2);
  for(let i of [-1,1]){
   for(let [x,r,w,k] of [[742,24,273,2],[619,41,32,2],[681,178,80,1],[681,181,11,3],[725,137,10,0],[735,51,23,2]]){
    rod(p.clone().add(v(x*i,0,0)),Z(90),r,w,k)
   }
  }
 }
 function bench(incline,seatOnly=false){
  let q=X(incline);
  box(v(0,388,120),X(0),333,66,310,0);
  if(!seatOnly){
   box(point(v(0,388,-32),q,0,0,-432),q,325,66,864,0);
   box(point(v(0,347,-32),q,0,0,-432),q,106,44,865,1);
   box(v(0,220+2*incline,-512),X(0),64,314+5.5*incline,65)
   box(v(0,32,-512),X(0),565,64,75)
  }
  box(v(0,307,seatOnly?92:-201),X(0),86,75,seatOnly?230:806);
  box(v(0,192,107),X(0),65,325,72);box(v(0,30,107),X(0),530,60,80)
 }
 if(pull){
  hip=v(0,1140+t*431,-54*t);torso=X(-7*t)
  rod(v(0,2190,124),Z(90),19,1210,2)
  for(const x of [-550,550]){
   rod(v(x,2190,124),Z(90),22,70,3)
   box(v(x,2305,124),X(0),44,247,44)
   box(v(x,2430,124),X(0),156,18,176,0)
  }
 }else if(bird){
  hip=v(0,473,-195);torso=pelvis=X(78.5);head=X(8.5)
 }else if(split){
  hip=v(0,791-276*t,-40+54*t);torso=pelvis=X(7+8*t)
 }else if(load){
  const angle=type==='incline'?31:0;
  bench(angle);torso=X(-90+angle);hip=v(0,520,0);pelvis=torso;
 } else if(push){
  const angle=plus?71.05+2.61*t:(kneel?61:73.1)+(kneel?15.5:12.2)*t;
  torso=pelvis=X(angle);
  hip=point(kneel?v(0,45,-490):v(0,167,-835),torso,0,kneel?436:820,0);
 } else if(squat){
  const wide=type==='sumo';
  const bend=(wide?49:57)*t, shin=(wide?17:26)*t;
  hip=v(0,70+(384*Math.cos(shin*rad)+436*Math.cos(bend*rad))*(wide?.955:.994),384*Math.sin(shin*rad)-436*Math.sin(bend*rad))
  torso=pelvis=X((wide?23:33)*t+2)
 } else if(hinge){
  const b=type==='rdl'||type==='hinge'?t:1;
  hip=v(0,885-43*b,-151*b);torso=pelvis=X((type==='kick'?66:59)*b);
 } else if(sitting){
  bench(0,true);hip=v(0,509,75);torso=X(lat?-9:wrists?26:seatedRow?0:machine?-5:7);
  if(lat){rod(v(0,628,347),Z(90),58,539,0);rod(v(0,628,347),Z(90),17,590,2)}
  if(wrists){
   box(v(0,660,441),X(0),620,27,208,0);box(v(0,341,445),X(0),62,658,56)
  }
  if(machine){
   box(v(0,810,-56),X(-5),344,664,72,0);box(v(0,421,333),X(0),355,74,212,0)
   if(type==='lcurl')rod(v(0,603,375),Z(90),41,467,0)
  }
  if(seatedRow)for(const x of [-144,144])box(v(x,110,818),X(22),166,255,32)

 } else if(supine){
  if(bridge){
   torso=pelvis=X(-90-27*t);hip=point(v(0,112+32*t,-490),torso,0,-506,0); head=X(36*t)
  } else {
   hip=v(0,109,0);pelvis=X(-90);
   torso=mult(X(-90+(type==='crunch'?25*t:type==='tap'?13:0)),Z(type==='tap'?17*(2*t-1):0));
   pivot=type==='raise'?0:128;head=X(type==='crunch'?12*t:7);
  }
 } else if(type==='side'){torso=Z(-lead*21*t);pivot=82}
 else if(calf){hip.y+=56*t;hip.z+=32*t}
 else if(type==='toe'){hip.z-=23*t}
 if(type==='shrug')torso=X(0)
 const spine=point(hip,pelvis,0,pivot,0),body=point(spine,torso,0,-pivot,0);
 const shoulderRaise=type==='shrug'?34*t:pull||lat?18*(1-t):0;
 const reach=plus?30-58*t:punch?56*t:seatedRow||type==='row'?23-44*t:0;
 const scapAngle=type==='overhead'?25+25*t:pull||lat?45-36*t:type==='lateral'?21*t:0;

 m[0]=bind(pelvis,hip,0,890,0);
 m[1]=bind(torso,body,0,890,0);
 m[2]=bind(mult(torso,head),point(body,torso,0,1470-890,0),0,1470,0);
 for(let s of [1,-1]){
  const i=s>0?0:1,active=s===lead
  const scap=mult(torso,Z(s*scapAngle))
  m[17+i]=bind(scap,point(body,torso,s*114,465+shoulderRaise+scapAngle*.52,reach*.88),114*s,1355,0)
  // Legs are solved from the planted foot or from the moving hip.
  const socket=point(hip,pelvis,87*s,0,0);
  let thigh,shin,foot=Y(s*7),ankle,legPole=v(s*.10,0,1);
  if(pull){
   thigh=X(5);shin=X(34);foot=X(53)
  }else if(bird){
   thigh=X(active?85*t:0);shin=X(94-(active?6*t:0));foot=X(139-(active?35*t:0))
  }else if(bug){
   thigh=X(-180+(active?68*t:0));shin=X(-90-(active?20*t:0));foot=shin
  }else if(type==='onebridge'&&active){
   thigh=shin=X(-117-8*t);foot=X(-108-8*t)
  }else if(type==='onecalf'&&active){
   thigh=X(-8);shin=X(44);foot=X(51)
  }else if(type==='abduct'&&active){
   thigh=shin=Z(s*(4+31*t));foot=thigh
  }else if(type==='march'&&active){
   thigh=X(-3-81*t);shin=X(6);foot=X(4)
  }else if(type==='sitmarch'&&active){
   thigh=X(-98-26*t);shin=X(3);foot=X(0)
  }else if(machine){
   thigh=mult(Z(4*s),X(-90));shin=X(type==='lcurl'?-81+93*t:-4-79*t)
   foot=shin
   if(s>0){
    const joint=point(socket,thigh,0,-436,0)
    const pad=point(joint,shin,0,-317,type==='lcurl'?-74:75)
    pad.x=0
    rod(pad,Z(90),49,483,0);rod(pad,Z(90),19,533,2)
    for(const x of [-229,229]){
     cable(v(x,joint.y,joint.z),v(x,pad.y,pad.z),18,1);rod(v(x,joint.y,joint.z),Z(90),38,31,3)
     box(v(x,270,joint.z),X(0),44,478,53)
     box(v(x,31,joint.z),X(0),100,62,300)
    }
   }
  }else if(push){
   thigh=torso;shin=kneel?X(118):torso;foot=X(kneel?118:79)
  } else if(supine&&type==='raise'){
   thigh=shin=X(-107-60*t);foot=X(-102-60*t)
  } else if(type==='curlleg'&&active){
   thigh=X(3);shin=X(4+100*t);foot=X(2+101*t)
  } else if(type==='adduct'&&active){
   thigh=shin=Z(s*(32-30*t));foot=mult(Z(s*(32-30*t)),Y(5*s))
  } else if(!type) {
   thigh=Z(4*s);shin=Z(5*s)
  } else {
   let x=131,y=70,z=0
   if(load){x=249;z=428}
   if(supine){x=155;z=bridge?521:651}
   if(squat){x=type==='sumo'?328:179;legPole.x=s*(type==='sumo'?.71:.18);foot=Y(s*(type==='sumo'?31:13))}
   if(sitting){x=148;z=501}
   if(split){x=125;z=active?316:-408;if(!active){y=154;foot=X(52)}}
   if(seatedRow){x=135;z=686;y=158;foot=X(-24)}
   if(calf||type==='sitcalf'){y+=56*t;z+=32*t;foot=mult(X(26*t),Y(6*s))}
   if(type==='toe'||type==='sittoe'){foot=mult(X(-19*t),Y(5*s));y+=3*t}
   ankle=v(x*s,y,z);
   [thigh,shin]=limb(socket,ankle,legPole,436,384)
  }
  const knee=point(socket,thigh,0,-436,0);
  ankle=point(knee,shin,0,-384,0)
  m[9+i]=bind(thigh,socket,87*s,890,0);m[11+i]=bind(shin,knee,87*s,454,0);m[13+i]=bind(foot,ankle,87*s,70,0)
  // Shoulder, elbow, wrist and fingers share the same rest coordinates in every view.
  const shoulder=point(body,torso,s*202,503+shoulderRaise,reach);
  let arm=mult(torso,Z(s*9)),fore=mult(torso,Z(s*10),X(-5)),hand,weight=false,grip=false,palm=-s*73,barbell=false;
  const solve=(end,bend,a=283,b=242)=>[arm,fore]=limb(shoulder,end,bend,a,b);
  const local=(end,bend)=>solve(shoulder.clone().add(end.applyMatrix4(torso)),bend.applyMatrix4(torso))
  if(pull||lat){
   const x=type==='chin'?214:365
   const p=lat?v(s*x,1566-475*t,192):v(s*x,2190,124)
   hand=mult(X(-180),Y(type==='chin'?0:180))
   const end=p.clone().sub(dir(hand,0,-59,22))
   solve(end,v(s*(type==='chin'?.18:1),-1,type==='chin'?-.28:-.1))
   grip=true
   if(lat&&s>0){
    p.x=0;rod(p,Z(90),16,1050,2)
    for(const k of [-1,1])rod(v(k*x,p.y,p.z),Z(90),21,185,0)
    cable(p,pulley(1830,192));rod(p,Z(90),27,61,3)
   }
  }else if(seatedRow){
   solve(v(s*145,927-64*t,573-275*t),v(.18*s,-.32,-1))
   hand=mult(X(-90),Y(-90*s));grip=true
   if(s>0){
    const p=v(0,927-64*t,632-275*t)
    for(const k of [-1,1]){
     rod(v(k*123,p.y,p.z),X(0),15,196,2)
     for(const h of [-84,84])cable(v(k*123,p.y+h,p.z),v(0,p.y,p.z+96),11,1)
    }
    cable(v(0,p.y,p.z+96),pulley(682,1140))
   }
  }else if(type==='pressdown'||type==='cablecurl'){
   const pushing=type==='pressdown'
   arm=X(pushing?-8:-15);fore=X(pushing?-107+93*t:-25-107*t)
   palm=pushing?180:0;grip=true
  }else if(wrists){
   solve(v(s*199,712,562),v(0,-1,-.5))
   palm=type==='wrist'?0:180
   hand=mult(X(-71-46*t),Y(palm));weight=true
  }else if(type==='barcurl'){
   arm=X(-6);fore=X(-11-112*t);palm=0;weight=barbell=true
  }else if(band&&active){
   const angle=type==='external'?-30+78*t:35-79*t
   arm=mult(Z(s*6),Y(s*angle));fore=mult(arm,X(-90))
   palm=-s*90;grip=true
  }else if(goblet){
   const p=point(body,torso,0,375,258)
   solve(p.clone().add(v(s*99,-46,0)),v(s*.3,-1,-.4))
   hand=mult(X(-150),Y(-s*65));grip=true
   if(s>0)dumbbell(p.clone().add(v(0,-57,0)),Z(90))
  }else if(bird){
   arm=fore=X(active?0:-87*t);hand=active?mult(X(-90),Y(180)):mult(X(-90),Y(180-96*t))
  }else if(bug){
   arm=fore=X(active?-180:-180-82*t);palm=-90*s
  }else if(punch){
   arm=fore=X(-180);palm=-90*s;weight=true
  }else if(type==='onecalf'&&!active){
   solve(v(s*337,1006,284),v(.3*s,-.27,-1));hand=mult(X(-85),Y(180))
   const p=v(s*337,1006,335)
   box(v(p.x,p.y*.5,p.z+32),X(0),50,p.y,55)
   box(v(p.x,p.y,p.z+31),X(0),140,48,57)
   box(v(p.x,24,p.z+32),X(0),160,48,220)
  }else if(!type){
   arm=Z(s*16);fore=mult(Z(s*19),X(-6));palm=-s*36
  } else if(load){
   weight=true; palm=180
   if(type==='fly'){

    const a=(3+78*t)*rad;
    arm=mult(torso,align(v(s*Math.cos(a),-.1,Math.sin(a))));
    fore=mult(torso,align(v(s*Math.cos(a+.37),-.04,Math.sin(a+.37))));
    palm=-s*90;
   } else if(type==='skull'){
    arm=mult(torso,X(-101));fore=mult(torso,X(-192+91*t));palm=-90*s
   } else{
    barbell=type==='bench'||type==='closebench';
    const close=type==='closebench',incline=type==='incline';
    const dx=close?39:barbell?207:191-154*t
    const top=Math.sqrt(520**2-dx**2);
    const z=(incline?173:187)*(1-t)+top*t;
    local(v(s*dx,(close?-163:-97)*(1-t)+(incline?234:-14)*t,z-(incline?64:0)*t),v(s*(close?.23:.89),close?-1:-.68,.02))
   }
  } else if(push){
   const narrow=type==='narrow'
   solve(v(s*(plus?204:narrow?188:320),44,kneel?357:plus?449:434),v(s*(narrow?.16:.87),0,-1))
   hand=mult(X(-90),Y(180));
  } else if(['curl','hammer','reversecurl'].includes(type)){
   arm=Z(5*s);fore=mult(Z(s*5),X(-9-117*t));weight=true;
   palm=type==='curl'?0:type==='hammer'?-90*s:180
  } else if(type==='kick'){
   arm=mult(torso,X(24));fore=X(3+87*t);weight=true;palm=-90*s
  } else if(type==='overhead'){
   local(v(s*(302-203*t),54+451*t,69),v(s,-.8,.18));palm=180;weight=true
  } else if(type==='lateral'||type==='front'){
   const lat=type==='lateral'
   arm=lat?mult(X(-10),Z(s*(11+74*t))):mult(Z(7*s),X(-8-78*t))
   fore=mult(arm,X(-12));palm=lat?-90*s:180;weight=true
  } else if(type==='underrow'){
   arm=X(-13+91*t);fore=X(-9+10*t);weight=barbell=true;palm=0;
  } else if(type==='row'){
   arm=mult(Z(9*s),X(-2+89*t));fore=mult(Z(8*s),X(-2+14*t));weight=true;palm=-90*s
  } else if(type==='reverse'){
   arm=mult(X(-6),Z(s*(10+71*t)));fore=mult(arm,X(-16));weight=true;palm=-90*s
  } else if(type==='rdl'||type==='dbsquat'||type==='shrug'||type==='dbcalf'||type==='side'){
   arm=Z(s*(type==='dbsquat'?18:9));fore=mult(arm,X(type==='rdl'?-14:-3));palm=-s*88;weight=type!=='side'||active;
  } else if(type==='hinge'){
   arm=mult(torso,align(v(.04*s,-.79,.61)));fore=mult(torso,align(v(-.74*s,.66,-.13)));
  } else if(squat){
   arm=mult(Z(s*7),X(-16-72*t));fore=mult(arm,X(-9));palm=180
  } else if(hinge||sitting){
   arm=X(-16);fore=X(-25);
  } else if(supine){
   arm=mult(X(type==='crunch'?-144+23*t:bridge?-85+4*t:-86),Z(11*s));
   fore=mult(X(type==='crunch'?-133+23*t:bridge?-86+3*t:-85),Z(6*s));
   if(type==='tap'){arm=mult(torso,Z(s*12),X(-4));fore=mult(torso,Z(s*7),X(-1))}
   palm=type==='crunch'?0:180
  }
  const elbow=point(shoulder,arm,0,-283,0), wrist=point(elbow,fore,0,-242,0);
  hand=hand||mult(fore,Y(palm));grip=grip||weight;
  let twist=mult(fore,Y((palm===180?180*s:palm)*.56))
  if(push||bird)twist=mult(fore,Y(165*s))
  if(pull||lat)twist=mult(fore,Y(s*(type==='chin'?0:80)))
  m[3+i]=bind(arm,shoulder,202*s,1393,0);m[5+i]=bind(twist,elbow,202*s,1110,0)
  m[7+i]=bind(hand,wrist,202*s,868,0)
  const knuckle=point(wrist,hand,0,-78,14);
  m[15+i]=bind(mult(hand,X(grip?-105:push?17:bird?17*(active?1:1-t):0)),knuckle,202*s,790,14);
  if((type==='pressdown'||type==='cablecurl')&&s>0){
   const p=point(wrist,hand,0,-59,22);p.x=0
   rod(p,Z(90),16,569,2);rod(p,Z(90),26,38,3)
   for(const k of [-1,1])rod(v(k*202,p.y,p.z),Z(90),19,134,0)
   cable(p,pulley(type==='pressdown'?1778:63,628))
  }
  if(band&&active){
   const p=point(wrist,hand,0,-59,22)
   const anchor=v((type==='internal'?s:-s)*801,1110,type==='internal'?293:253)
   if(type==='external'){
    const pass=v(-s*130,1110,232);cable(anchor,pass,8,3);cable(pass,p,8,3)
   }else cable(anchor,p,8,3)
   rod(p,X(0),15,129,1);box(anchor,X(0),46,150,83,1)
  }
  if(weight){
   const p=point(wrist,hand,0,-59,22)
   if(barbell){if(s>0)bar(p)}
   else dumbbell(p,hand)
  }
 }
 return {m,props};
}
export function equipment(props){
 return props.map(({geo,mat,tone})=>{
  const pos=geo.attributes.position.clone().applyMatrix4(mat).array;
  const normal=geo.attributes.normal.clone().applyNormalMatrix(new Matrix3().getNormalMatrix(mat)).array
  return {pos,normal,index:geo.index.array,tone}
 })
}
