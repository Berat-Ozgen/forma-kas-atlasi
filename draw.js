import * as THREE from './three.js';
import {part} from './anatomy.js';
import {pose,equipment} from './pose.js';
export function unpack(bytes){
 const [count,length,bones]=new Uint32Array(bytes,0,3);
 const raw=new Uint8Array(bytes,12), shorts=new Int16Array(bytes,12), signed=new Int8Array(bytes,12)
 const pos=new Float32Array(count*3), normal=new Float32Array(count*3), attr=new Uint8Array(count*4),skin=new Uint8Array(count*4)
 const index=new Uint32Array(bytes,12+count*16,length);
 const nBones=index[bones-1]!==undefined?index.subarray(0,bones).reduce((m,i)=>Math.max(m,i),0)+1:0;
 for(let i=0;i<count;i++){
  for(let k=0;k<3;k++){
   pos[3*i+k]=shorts[8*i+k]/10;normal[3*i+k]=signed[i*16+k+6]/127;skin[4*i+k]=raw[i*16+k+10]
  }
  attr[4*i]=raw[i*16+9];attr[4*i+1]=raw[i*16+13];attr[4*i+2]=i<nBones?1:0;attr[4*i+3]=raw[16*i+14]
 }
 return {count,pos,normal,attr,skin,index,bones,nBones}
}
export function cameraFor(width,height,state){
 const {yaw=0,pitch=0,center=[0,855,0],scale=1930,zoom=1,panX=0,panY=0}=state;
 const hh=scale/zoom/2,hw=hh*width/height;
 const camera=new THREE.OrthographicCamera(-hw,hw,hh,-hh,10,14000);
 const r=new THREE.Euler(-pitch,yaw,0,'YXZ');
 camera.rotation.copy(r);
 camera.position.set(panX,panY,5000).applyEuler(r).add(new THREE.Vector3(...center));
 camera.updateMatrixWorld();return camera
}
// In Focus mode only the chosen structure and the skeleton reach the z-buffer.
// This keeps deep muscles visible and the CPU picker identical to the GPU geometry.
function subset(model,state){
 if(!state.focus||state.bone)return model.index
 const key=state.group+':'+state.piece
 if(model.lastFocus===key)return model.focusIndex
 const {attr,index,bones}=model, ids=[]
 for(let j=bones;j<index.length;j+=3){
  const tag=attr[index[j]*4+3]
  if(state.piece?tag===state.piece:part[tag]?.group===state.group)ids.push(index[j],index[j+1],index[j+2])
 }
 model.lastFocus=key;model.focusIndex=new Uint32Array(bones+ids.length)
 model.focusIndex.set(index.subarray(0,bones));model.focusIndex.set(ids,bones)
 return model.focusIndex
}
const metal=[[.15,.18,.23],[.30,.34,.41],[.71,.78,.87],[.2,.45,1]]
// Z-buffered software renderer for thumbnails, picking and devices without WebGL2.
export class Raster {
 constructor(model){this.model=model;this.proj=new Float32Array((model.count+1200)*6)}
 render(width,height,frame,cam,state,idsOnly=false){
  const size=width*height;
  if(!this.pixels||this.pixels.length!==size){
   this.pixels=new Uint32Array(size);this.depth=new Float32Array(size);this.ids=new Uint8Array(size);this.tags=new Uint8Array(size)
  }
  const {pixels,depth,ids,tags,proj:pr,model}=this;
  depth.fill(-1e6);pixels.fill(0);ids.fill(0);tags.fill(0);
  const factor=height*cam.projectionMatrix.elements[5]*.5;
  const view=cam.matrixWorldInverse;
  const mat=frame.m.map(m=>new THREE.Matrix4().multiplyMatrices(view,m).elements)
  const {group,hover,bone}=state
  function draw(mesh){
   const {pos,normal,skin,attr,tone}=mesh,index=skin?subset(model,state):mesh.index;
   const count=skin&&bone?model.nBones:pos.length/3
   const end=skin&&bone?model.bones:index.length
   for(let j=0;j<count;j++){
    const p=3*j,u=4*j,o=6*j;
    const a=skin?mat[skin[u]]:view.elements,b=skin?mat[skin[u+1]]:a,t=skin?skin[u+2]/255:0,s=1-t;
    const x=pos[p],y=pos[p+1],z=pos[p+2];
    const xx=a[0]*s+b[0]*t,xy=a[4]*s+b[4]*t,xz=a[8]*s+b[8]*t;
    const yx=a[1]*s+b[1]*t,yy=a[5]*s+b[5]*t,yz=a[9]*s+b[9]*t;
    const zx=a[2]*s+b[2]*t,zy=a[6]*s+b[6]*t,zz=a[10]*s+b[10]*t;
    pr[o]=width*.5+(xx*x+xy*y+xz*z+a[12]*s+b[12]*t)*factor
    pr[o+1]=height*.5-(yx*x+yy*y+yz*z+a[13]*s+b[13]*t)*factor
    pr[o+2]=zx*x+zy*y+zz*z+a[14]*s+b[14]*t
    if(idsOnly)continue;
    const l=normal[p],m=normal[p+1],n=normal[p+2]
    const nx=xx*l+xy*m+xz*n,ny=yx*l+yy*m+yz*n,nz=zx*l+zy*m+zz*n
    const ao=skin?.37+.63*attr[u]/255:1;
    const diff=.32+.65*Math.max(0,-nx*.51+ny*.54+nz*.67)+.23*Math.max(0,nx*.88+ny*.15+nz*.42)
    const rim=(1-Math.abs(nz))**3.0
    const spec=Math.pow(Math.max(0,-nx*.28+ny*.39+nz*.877),21)*.28
    let r,g,b1
    if(skin){
     const id=attr[u+1],sk=attr[u+2];
     const light=255*ao*(diff+spec*.83+(sk?.09:0))
     if(sk&&bone&&[state.boneID,hover].includes(attr[u+3])){
      r=.25*light;g=.61*light+12;b1=light*1.17+46
     }else if(sk&&state.focus){
      r=light*.51;g=light*.57;b1=light*.68
     }else if(!sk&&state.helpers&&id!==group&&state.helpers.includes(id)){
      r=light*.16;g=light*.86;b1=light*.78
     }else if(!sk&&(state.focus||id&&(id===group||id===hover))){
      r=light*.095+spec*149;g=light*.435+spec*120;b1=light*1.15+59
      if(id===hover&&hover!==group){r+=53;g+=58}
     }else{
      r=light*.83;g=light*.86;b1=light*.925
     }
    }else{
     const k=metal[tone],lt=255*(diff+rim*.26)
     r=k[0]*lt+spec*86;g=k[1]*lt+spec*89;b1=k[2]*lt+spec*90
    }
    pr[o+3]=Math.min(255,r+rim*65*ao);pr[o+4]=Math.min(255,g+rim*85*ao);pr[o+5]=Math.min(255,b1+rim*110*ao)
   }
   for(let i=0;i<end;i+=3){
    let a=6*index[i],b=6*index[i+1],c=6*index[i+2]
    const ax=pr[a],ay=pr[a+1],x1=pr[b]-ax,x2=pr[c]-ax,y1=pr[b+1]-ay,y2=pr[c+1]-ay
    const det=x1*y2-x2*y1;if(det>=-.0001)continue
    const left=Math.max(0,Math.ceil(Math.min(ax,pr[b],pr[c]))),right=Math.min(width-1,Math.floor(Math.max(ax,pr[b],pr[c])))
    if(left>right)continue
    const top=Math.max(0,Math.ceil(Math.min(ay,pr[b+1],pr[c+1]))),bottom=Math.min(height-1,Math.floor(Math.max(ay,pr[b+1],pr[c+1])))
    if(top>bottom)continue
    const du=y2/det,dv=-y1/det,f=x2/det,h=x1/det;
    const tag=attr?attr[(index[i]<<2)+3]:0
    const id=attr?(bone?tag:state.focus?(tag>=100?0:group):attr[(index[i]<<2)+1]):0
    for(let y=top;y<=bottom;y++){
     let u=(left-ax)*du-(y-ay)*f,v=(left-ax)*dv+(y-ay)*h
     for(let x=left;x<=right;x++,u+=du,v+=dv){
      const w=1-u-v;if(w<-.00001||u<-.00001||v<-.00001)continue
      const offset=y*width+x,z=pr[a+2]*w+pr[b+2]*u+pr[c+2]*v;
      if(z<=depth[offset])continue;
      depth[offset]=z;ids[offset]=id;tags[offset]=tag;
      if(!idsOnly)pixels[offset]=0xff000000|((pr[a+5]*w+pr[b+5]*u+pr[c+5]*v)<<16)|((pr[a+4]*w+pr[b+4]*u+pr[c+4]*v)<<8)|(pr[a+3]*w+pr[b+3]*u+pr[c+3]*v)
     }
    }
   }
  }
  draw(model)
  for(let prop of equipment(frame.props))draw(prop)
  return new Uint8ClampedArray(pixels.buffer)
 }
}
export function gpu(canvas,model){
 const ctx=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true})
 if(!ctx)return null;
 const render=new THREE.WebGLRenderer({canvas,context:ctx,antialias:true,alpha:true});
 // Three.js normally only logs link errors and leaves a blank canvas.
 render.debug.onShaderError=(gl,program,vs,fs)=>{
  throw new Error([gl.getProgramInfoLog(program),gl.getShaderInfoLog(vs),gl.getShaderInfoLog(fs)].filter(Boolean).join(' ')||'WebGL programı bağlanamadı')
 }
 const scene=new THREE.Scene(),geom=new THREE.BufferGeometry();
 for(let a of ['normal','pos','skin','attr'])geom.setAttribute(a==='pos'?'position':a,new THREE.BufferAttribute(model[a],['pos','normal'].includes(a)?3:4));
 const baseIndex=new THREE.BufferAttribute(model.index,1);geom.setIndex(baseIndex);
 const focusBuffer=new THREE.BufferAttribute(new Uint32Array(model.index.length),1).setUsage(THREE.DynamicDrawUsage)
 let uploadedIndex=null
 const uniforms={joint:{value:[]},region:{value:1},hover:{value:0},layer:{value:0},selectedBone:{value:0},helpers:{value:new THREE.Vector4(-1,-1,-1,-1)}};
 const mat=new THREE.ShaderMaterial({uniforms,vertexShader:`
 attribute vec4 skin,attr;
 uniform mat4 joint[19];
 varying vec3 norm,objectPos;
 varying vec4 info;
 void main(){
  float w=skin.z/255.;
  mat4 skinM=joint[int(skin.x)]*(1.-w)+joint[int(skin.y)]*w;
  norm=normalMatrix*mat3(skinM)*normal;
  objectPos=position;
  info=attr;
  gl_Position=projectionMatrix*modelViewMatrix*skinM*vec4(position,1.);
 }`,
 fragmentShader:`
 varying vec3 norm,objectPos;
 varying vec4 info;
 uniform float region,hover,layer,selectedBone;uniform vec4 helpers;
 void main(){
  vec3 n=normalize(norm);
  float ao=.37+.63*info.x/255.;
  float d=.31+.65*max(0.,dot(n,vec3(-.51,.54,.67)))+.23*max(0.,dot(n,vec3(.88,.15,.42)));
  float rim=pow(1.-abs(n.z),3.);
  float spec=pow(max(0.,dot(n,vec3(-.28,.39,.877))),21.)*.28;
  float id=floor(info.y+.5);
  float tag=floor(info.w+.5);
  bool sk=info.z>.5;
  bool blue=sk?layer==2.&&(tag==selectedBone||tag==hover):layer==1.||(id>0.&&(id==region||id==hover));
  bool assisting=!sk&&id>0.&&any(equal(helpers,vec4(id)));
  vec3 color;
  if(blue){
   color=ao*(vec3(.093,.436,1.17)*(d+spec*.78)+vec3(.56,.47,.18)*spec+vec3(.0,.01,.27));
   if(id==hover&&id!=region)color+=vec3(.2,.2,.04);
  }else if(assisting){
   color=ao*vec3(.16,.87,.79)*(d+.77*spec)+.19*spec;
  }else{
   color=ao*vec3(.83,.865,.927)*(d+.83*spec+info.z*.09);
   if(sk&&layer==1.)color*=vec3(.56,.64,.71);
  }
  if(info.z<.5){
   vec3 p=objectPos;
   float f=abs(p.x)+.18*p.z+sin(p.y*.012)*4.;
   if(id==1.)f=p.y+(1325.-p.y)*abs(p.x)*.004+.15*p.z;
   if(id==8.||id==9.||id==7.)f=.8*p.y+abs(p.x)*.53;
   if(id==2.)f=atan(p.y-1270.,abs(p.x)-207.)*72.+p.z*.55;
   if(id==15.||id==21.)f=abs(p.x)-sin(p.y*.011)*8.+p.z*.45;
   if(id==11.||id==19.)f=p.y-abs(p.x)*.43+sin(p.z*.024)*7.;
   float wave=.044*sin(2.23*f+sin(.61*f))+.028*sin(f*3.72)+.019*sin(f*.92);
   color*=1.+wave*(1.-smoothstep(2.,6.,fwidth(f)));
  }
  gl_FragColor=vec4(color+rim*ao*vec3(.29,.37,.49),1.);
 }`});
 const anatomy=new THREE.Mesh(geom,mat);anatomy.frustumCulled=false;scene.add(anatomy)
 const props=[],materials=metal.map(([r,g,b])=>new THREE.MeshPhongMaterial({color:new THREE.Color(r,g,b).convertSRGBToLinear(),specular:0x282d33,shininess:29}))
 scene.add(new THREE.AmbientLight(0xffffff,.87))
 for(const [x,y,z,intensity]of [[-.5,1,.8,2.4],[.7,.3,-.9,2.1]]){
  const sun=new THREE.DirectionalLight(0xf2f7ff,intensity)
  sun.position.set(x,y,z);scene.add(sun)
 }
 return (w,h,frame,cam,state)=>{
  if(canvas.width!==w||canvas.height!==h)render.setSize(w,h,false)
  const index=subset(model,state)
  if(index!==uploadedIndex){
   if(index!==model.index){
    focusBuffer.array.set(index)
    focusBuffer.clearUpdateRanges()
    focusBuffer.addUpdateRange(0,index.length)
    focusBuffer.needsUpdate=true
   }
   geom.setIndex(index===model.index?baseIndex:focusBuffer)
   uploadedIndex=index
  }
  geom.setDrawRange(0,state.bone?model.bones:index.length)
  uniforms.layer.value=state.bone?2:state.focus?1:0
  uniforms.selectedBone.value=state.boneID||0
  uniforms.helpers.value.fromArray([...(state.helpers||[]),-1,-1,-1,-1])
  uniforms.joint.value=frame.m;uniforms.region.value=state.group;uniforms.hover.value=state.hover||0;
  for(let i=0;i<props.length;i++)props[i].visible=false;
  frame.props.forEach(({geo,mat,tone},i)=>{
   if(!props[i]){props[i]=new THREE.Mesh(geo,materials[tone]);props[i].matrixAutoUpdate=false;scene.add(props[i])}
   let obj=props[i];obj.visible=true;obj.geometry=geo;obj.material=materials[tone];obj.matrix.copy(mat);obj.matrixWorldNeedsUpdate=true;
  })
  render.render(scene,cam)
  if(ctx.isContextLost())throw new Error("WebGL bağlamı kayboldu")
 }
}
