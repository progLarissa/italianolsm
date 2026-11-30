// parole doppie con conferma + frase di dica (comodín) nell'Anki
const {JSDOM}=require('jsdom'); const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8');
const words={
 w0:{it:'scrivania',pt:'escrivaninha',d:5,v:true,srs:{ivl:1,ease:2.5,reps:1,lapses:0,due:'2026-11-29'}},
 w1:{it:'la Scrivània',pt:'mesa de trabalho',ex:'La scrivania è piena di libri.',d:9,v:false,srs:{ivl:10,ease:2.5,reps:4,lapses:0,due:'2026-12-08'}},
 w2:{it:'il capitale',pt:'o capital (dinheiro)',d:3,v:true},
 w3:{it:'la capitale',pt:'a capital (cidade)',d:4,v:true},
 w4:{it:'il cassetto',pt:'a gaveta',d:2,v:true,fr:'Ho messo le chiavi nel cassetto della cucina.',frw:'cassetto',frpt:'Coloquei as chaves na gaveta da cozinha.',srsR:{ivl:1,ease:2.5,reps:1,lapses:0,due:'2026-11-01',first:'2026-10-30'}},
 w5:{it:'sbrigarsi',pt:'apressar-se',d:1,v:true,ex:'Mi sbrigo, il treno parte tra cinque minuti!',srsR:{ivl:1,ease:2.5,reps:1,lapses:0,due:'2026-11-01',first:'2026-10-30'}},
 w6:{it:'buongiorno',pt:'bom dia',d:0,v:true}};
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://x.test/#fuori',pretendToBeVisual:true,beforeParse(w){ w.scrollTo=()=>{}; w.Element.prototype.scrollIntoView=function(){}; w.speechSynthesis=undefined; w.localStorage.setItem('quaderno-italiano-v1',JSON.stringify({planMig2:1,storyMig110:1,myvoc:words,ankiCfg:{nuove:25,dir:'both'}})); w.addEventListener('error',e=>console.log('ERR',e.message)); }});
const d=dom.window.document,$=s=>d.querySelector(s),$$=s=>[...d.querySelectorAll(s)];
const rows=()=>$$('#mvtbl tr').map(r=>r.querySelector('b').textContent+' = '+r.querySelector('td.pt').textContent);
const submit=(it,pt,ex)=>{ $('#mv-it').value=it; $('#mv-pt').value=pt; $('#mv-ex').value=ex||''; $('#mvf').dispatchEvent(new dom.window.Event('submit',{cancelable:true})); };
const st=()=>JSON.parse(dom.window.localStorage.getItem('quaderno-italiano-v1'));
setTimeout(()=>{
  console.log('dupbox:', $('.mvdupbox')&&$('.mvdupbox').textContent.trim());
  submit('il cassetto','o compartimento');
  console.log('confirm shown:', !!$('#mvsame'), '| rows', rows().length);
  $('#mvsame').click();
  console.log('after same:', rows().length, '|', $('#mvmsg').textContent);
  submit('Cassetto','caixote');
  $('#mvother').click();
  console.log('after other:', rows().length);
  submit('il cassetto','x'); console.log('asks again for 3rd:', !!$('#mvsame')); $('#mvcancel').click(); console.log('after cancel', rows().length, !!$('#mvsame'));
  $('#mvdupbtn').click();
  console.log('groups:', $$('.mvgroup').map(g=>g.querySelector('.mvpair').textContent.slice(0,60)));
  $('[data-gsame="0"]').click();
  console.log('after merge', !!$('.mvdupbox')||!!$('.mvgroup'), rows().filter(r=>/scriv/i.test(r)));
  setTimeout(()=>{
  // Anki: carte e dica
  $('#ankigo').click();
  const seen=[];
  for(let i=0;i<12&&$('#ankishow');i++){
    const front=$('.ankif .ankiw').textContent.trim(), dir=$('.ankif .note').textContent;
    $('#ankihintb').click();
    seen.push((dir.includes('português →')?'PT→IT ':'IT→PT ')+front+'  💡 '+$('#ankihint').textContent.replace(/\s+/g,' ').trim());
    $('#ankishow').click(); $('#ankig [data-g="2"]').click();
  }
  console.log(seen.join('\n'));
  process.exit(0); },300);
},400);
