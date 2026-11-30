// parole doppie: niente duplicati all'aggiunta, «Juntar repetidas» per quelle vecchie
const {JSDOM}=require('jsdom'); const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8');
const words={
 w0:{it:'scrivania',pt:'escrivaninha',d:5,v:true,srs:{ivl:1,ease:2.5,reps:1,lapses:0,due:'2026-11-29'}},
 w1:{it:'la Scrivània',pt:'mesa de trabalho',ex:'La scrivania è piena.',d:9,v:false,srs:{ivl:10,ease:2.5,reps:4,lapses:0,due:'2026-12-08'}},
 w2:{it:'il capitale',pt:'o capital (dinheiro)',d:3,v:true},
 w3:{it:'la capitale',pt:'a capital (cidade)',d:4,v:true},
 w4:{it:'il cassetto',pt:'a gaveta',d:2,v:true}};
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://x.test/#fuori',pretendToBeVisual:true,beforeParse(w){ w.scrollTo=()=>{}; w.Element.prototype.scrollIntoView=function(){}; w.localStorage.setItem('quaderno-italiano-v1',JSON.stringify({planMig2:1,storyMig110:1,myvoc:words})); w.addEventListener('error',e=>console.log('ERR',e.message)); }});
const d=dom.window.document,$=s=>d.querySelector(s),$$=s=>[...d.querySelectorAll(s)];
const rows=()=>$$('#mvtbl tr').map(r=>r.querySelector('b').textContent+' = '+r.querySelector('td.pt').textContent);
const submit=(it,pt,ex)=>{ $('#mv-it').value=it; $('#mv-pt').value=pt; $('#mv-ex').value=ex||''; $('#mvf').dispatchEvent(new dom.window.Event('submit',{cancelable:true})); };
setTimeout(()=>{
  console.log('dupbox:', $('.mvdupbox')&&$('.mvdupbox').textContent.trim());
  console.log('before', rows().length, rows());
  // aggiunta di una parola già esistente
  submit('il cassetto','gaveta; o compartimento','Apri il cassetto.');
  console.log('after add', rows().length, '| msg:', $('#mvmsg').textContent);
  console.log('hit row:', $('#mvtbl tr.mvhit b')&&$('#mvtbl tr.mvhit b').textContent);
  // parola nuova che sta nel lessico
  submit('buongiorno','bom dia');
  console.log('after new', rows().length, '| msg:', $('#mvmsg').textContent);
  // unisci le doppie
  $('#mvdupbtn').click();
  console.log('merged msg:', $('#mvmsg').textContent);
  console.log('after merge', rows());
  const S=JSON.parse(dom.window.localStorage.getItem('quaderno-italiano-v1')||'{}');
  setTimeout(()=>{ const S=JSON.parse(dom.window.localStorage.getItem('quaderno-italiano-v1')); const sc=Object.values(S.myvoc).find(w=>/^la scriv/i.test(w.it)); console.log('scrivania kept:', JSON.stringify(sc)); console.log('tombstones', Object.keys(S.myvocDel)); console.log('dupbox gone:', !$('.mvdupbox')); process.exit(0); },300);
},400);
