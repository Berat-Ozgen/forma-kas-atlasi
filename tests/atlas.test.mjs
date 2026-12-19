import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {unpack} from '../draw.js'
import {pose} from '../pose.js'
import {muscles,exercises} from '../data.js'
import {pieces,bones,boneURL} from '../anatomy.js'
import {structures} from '../structures.js'
import {lesson,phaseAt,marks,motion} from '../lessons.js'

const read = name => readFileSync(new URL('../'+name,import.meta.url))

test('Kas ve kemik etiketleri modelde yer alıyor',()=>{
  const bytes = Uint8Array.from(gunzipSync(read('forma.bin')))
  const {count,attr,index}=unpack(bytes.buffer)
  assert.ok(index.every(i=>i<count))
  const tags = new Set()
  for(let i=0;i<count;i++) tags.add(attr[i*4+3])
  assert.equal(pieces.length,75)
  assert.equal(bones.length,20)
  assert.equal(muscles.length-1,22)
  for(const {id,group,name} of pieces){
    assert.ok(tags.has(id),name)
    assert.ok(muscles[group]&&structures[id].latin&&structures[id].action&&structures[id].attachments)
  }
  for(const [i,b] of bones.entries()){
    assert.ok(tags.has(100+i),b[0])
    assert.ok(!boneURL(i).includes('undefined'))
    assert.ok(b[5].every(Number.isFinite))
  }
})

test('Her kas grubuna ulaşılabiliyor ve 60 egzersizin tüm evreleri tanımlı',()=>{
  assert.equal(new Set(exercises.map(e=>e.id)).size,60)
  for(let g=1;g<muscles.length;g++){
    assert.ok(exercises.some(e=>e.regions.includes(g)),muscles[g][0])
  }
  for(const e of exercises){
    const l=lesson(e)
    assert.ok(read('thumbs/'+e.id+'.webp').length>0)
    assert.ok(e.regions.every(g=>muscles[g]))
    assert.equal(new URL(l.source).protocol,'https:')
    for(const [i,f] of marks.entries()){
      assert.equal(phaseAt(f),i)
      assert.ok(l.names[i]&&l.texts[i]&&l.breath[i])
      const frame=pose(e.id,motion(l,f))
      assert.equal(frame.m.length,19)
      for(const m of frame.m) assert.ok(m.elements.every(Number.isFinite),e.id)
    }
    const start=pose(e.id,0),end=pose(e.id,1)
    assert.ok(start.m.some((m,i)=>!m.equals(end.m[i])),e.id)
    if(l.single){
      const other=pose(e.id,1,-1)
      assert.ok(end.m.some((m,i)=>!m.equals(other.m[i])),e.id)
    }
  }
})

test('Yana eğilmede gövde dambılla birlikte taraf değiştiriyor',()=>{
  for(let i=0;i<=10;i++){
    const a=pose('side',i/10,1).m[1],b=pose('side',i/10,-1).m[1]
    assert.ok(Math.abs(a.elements[4]+b.elements[4])<1e-5)
  }
})
