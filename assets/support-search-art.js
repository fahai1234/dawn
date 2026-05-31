
(function(){
  var IDX=null, box=document.getElementById('q'), res=document.getElementById('results');
  if(!box) return;
  fetch(window.OONTZ_SEARCH_INDEX_URL||'../assets/search-index.json').then(r=>r.json()).then(d=>IDX=d);
  function esc(s){return s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));}
  function mark(t,q){var i=t.toLowerCase().indexOf(q.toLowerCase());if(i<0)return esc(t.slice(0,140));var s=Math.max(0,i-40);return (s>0?'…':'')+esc(t.slice(s,i))+'<mark>'+esc(t.slice(i,i+q.length))+'</mark>'+esc(t.slice(i+q.length,i+q.length+80))+'…';}
  function run(q){
    if(!IDX||!q.trim()){res.classList.remove('open');res.innerHTML='';return;}
    var ql=q.toLowerCase(), hits=[];
    for(var i=0;i<IDX.length;i++){var it=IDX[i];var hay=it.h.toLowerCase();var bi=it.b.toLowerCase().indexOf(ql);var hi=hay.indexOf(ql);if(hi>=0||bi>=0){hits.push([(hi>=0?0:1)+(it.k=='Article'?0:0.1),it,bi]);}}
    hits.sort((a,b)=>a[0]-b[0]);hits=hits.slice(0,12);
    if(!hits.length){res.innerHTML='<div class="nores">No results. Try “pairing”, “charging”, “reset”, or a product name.</div>';res.classList.add('open');return;}
    res.innerHTML=hits.map(function(x){var it=x[1];return '<a class="res" href="'+it.u+'"><span class="rk">'+it.k+' · '+esc(it.p)+'</span><div class="rt">'+esc(it.h)+'</div><div class="rs">'+mark(it.b,q)+'</div></a>';}).join('');
    res.classList.add('open');
  }
  box.addEventListener('input',e=>run(e.target.value));
  box.addEventListener('focus',e=>{if(box.value)run(box.value);});
  document.addEventListener('click',e=>{if(!res.contains(e.target)&&e.target!==box)res.classList.remove('open');});
  box.addEventListener('keydown',e=>{if(e.key=='Escape')res.classList.remove('open');});
})();
