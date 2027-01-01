import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';

const html = readFileSync(new URL('../../rainbowlab/index.html', import.meta.url), 'utf8');
const quelle = html.split('<script>')[1].split('</script>')[0];

function labor(w, h) {
  // Absichtlich asymmetrischer Hintergrund mit unterschiedlichen Alpha-Werten.
  const bild = Uint8ClampedArray.from({ length: 4*w*h }, (_, i) => (17*i+31)%256);
  const ctx = {
    createLinearGradient:()=>({addColorStop(){}}),
    fillRect(){}, setLineDash(){}, beginPath(){}, moveTo(){}, lineTo(){}, stroke(){},
    getImageData:(x,y,b,h)=>({data:bild.slice(0,4*b*h)}),
    putImageData:({data})=>bild.set(data),
  };
  const elemente = {c:{width:w,height:h,getContext:()=>ctx}};
  for (const [,id,value] of html.matchAll(/<input id="(\w+)"[^>]+value="([\d.]+)"/g)) {
    elemente[id]={value,addEventListener(){}};
  }
  const document = {getElementById:id=>elemente[id] ??= {}};
  const vorher = bild.slice();
  const api = runInNewContext(quelle+'\n;({makeProfile, currentProfile, render});',{document});
  return {api,elemente,bild,vorher};
}

test('Beitrag je Pixel wie bei beidseitiger Winkelrechnung, auch am Rand und Horizont',()=>{
  for(const [w,h] of [[100,80],[99,79]]){
    const {api,bild,vorher,elemente} = labor(w,h);
    const {prof,step,maxAngle} = api.makeProfile();
    const winkel = Number(elemente.sunElev.value)*Math.PI/180;
    const fokus = h/2/Math.tan(60*Math.PI/180);
    let hell = 0;
    for(let y=0;y<=h/2;y++)for(let x=0;x<w;x++){
      const dy=h/2-y;
      const cos=(fokus*Math.cos(winkel)-dy*Math.sin(winkel))/Math.hypot(x-w/2,dy,fokus);
      const grad=Math.acos(Math.max(-1,Math.min(1,cos)))*180/Math.PI;
      if(grad>maxAngle)continue;
      const pos=grad/step, i=Math.floor(pos), j=4*(y*w+x);
      let summe=0;
      for(let k=0;k<3;k++){
        const a=prof[3*i+k], b=prof[3*i+k+3]??a;
        const wert=(a+(pos-i)*(b-a))*(Math.pow(dy/(h/2),.6)*(1-.15*elemente.sky.value));
        summe+=wert;
        vorher[j+k]+=Math.round(wert*255);
      }
      if(summe>.01)hell++;
      vorher[j+3]=Math.max(vorher[j+3],Math.round(255*Math.min(1,summe)));
    }
    assert.ok(hell>0);
    assert.deepEqual(bild,vorher);
  }
});

test('Nur Sonnenstand und Himmel lassen das Farbprofil unveraendert',()=>{
  const {api,elemente}=labor(48,40);
  for(const [id,value] of Object.entries({sky:.8,sunElev:42,rDrop:3000,gain:2,gamma:.8,supernum:.05,secondary:0})){
    const alt=api.currentProfile();
    elemente[id].value=String(value);
    const neu=api.currentProfile();
    assert.equal(neu===alt,['sky','sunElev'].includes(id));
    assert.deepEqual(neu.prof,api.makeProfile().prof);
  }
});
