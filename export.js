// A local, uncompressed ZIP with CRC-32. No client data is exported.
const table=Uint32Array.from({length:256},(_,n)=>{
 for(let i=0;i<8;i++)n=(n>>>1)^((n&1)?0xedb88320:0)
 return n
})
function crc(data){let n=-1;for(let c of data)n=table[(n^c)&255]^(n>>>8);return ~n}
export async function download(exercises){
 const paths=['index.html','style.css','logo.svg','app.js','export.js','atlas.js','pose.js','icons.js','draw.js','data.js','anatomy.js','structures.js','lessons.js','three.js','forma.bin','three-license.txt','inter-license.txt','model-credits.txt','CC-BY-SA-4.0.txt','inter-latin-wght-normal.woff2','inter-latin-ext-wght-normal.woff2','README.txt',...exercises.map(e=>'thumbs/'+e.id+'.webp')]
 const items=await Promise.all(paths.map(async name=>{
  const r=await fetch('./'+name)
  if(!r.ok)throw Error(name)
  return [new TextEncoder().encode('forma/'+name),new Uint8Array(await r.arrayBuffer())]
 }))
 const data=[],cd=[]
 let pos=0,size=0
 for(const [name,bytes] of items){
  let header=new Uint8Array(30),v=new DataView(header.buffer)
  v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(12,33,true)
  v.setUint32(14,crc(bytes),true);v.setUint32(18,bytes.length,true);v.setUint32(22,bytes.length,true);v.setUint16(26,name.length,true)
  let entry=new Uint8Array(46),e=new DataView(entry.buffer)
  e.setUint32(0,0x02014b50,true);e.setUint16(4,20,true);entry.set(header.subarray(4),6);e.setUint32(42,pos,true)
  data.push(header,name,bytes);cd.push(entry,name)
  pos+=30+name.length+bytes.length;size+=46+name.length
 }
 const end=new Uint8Array(22),ev=new DataView(end.buffer)
 ev.setUint32(0,0x06054b50,true);ev.setUint16(8,items.length,true);ev.setUint16(10,items.length,true);ev.setUint32(12,size,true);ev.setUint32(16,pos,true)
 const url=URL.createObjectURL(new Blob([...data,...cd,end],{type:'application/zip'})),a=document.createElement('a')
 a.href=url;a.download='Forma-ThreeJS.zip';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
}
