(function(){
var input=document.getElementById('city-search-input'),box=document.getElementById('city-search-results');
if(!input||!box)return;
var WA='https://wa.me/6282338345489?text=';
var cities=null,loading=null,failed=false,activeIdx=-1;
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function waUrl(c){return WA+encodeURIComponent('Halo ARLEA ABADI, apakah layanan sedot WC tersedia untuk wilayah '+c+'?');}
function loadCities(){
  if(cities)return Promise.resolve(cities);
  if(loading)return loading;
  loading=fetch('/cities.json').then(function(r){
    if(!r.ok)throw new Error('HTTP '+r.status);
    return r.json();
  }).then(function(data){
    cities=Array.isArray(data)?data:[];
    failed=false;
    return cities;
  }).catch(function(){
    failed=true;
    loading=null;
    return null;
  });
  return loading;
}
function row(idx,href,extra,label,badge){
  return '<a id="city-opt-'+idx+'" role="option" aria-selected="false" href="'+esc(href)+'"'+extra+' style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px;min-height:44px;color:#0F172A;font-size:14px;font-weight:700;text-decoration:none;border-bottom:1px solid #F1F5F9;"><span>'+label+'</span>'+badge+'</a>';
}
function closeBox(){
  box.classList.add('hidden');
  input.setAttribute('aria-expanded','false');
  input.removeAttribute('aria-activedescendant');
  activeIdx=-1;
}
function openBox(html){
  box.innerHTML=html;
  box.classList.remove('hidden');
  input.setAttribute('aria-expanded','true');
  activeIdx=-1;
}
function setActive(idx){
  var opts=box.querySelectorAll('a[role="option"]');
  if(!opts.length)return;
  if(idx<0)idx=opts.length-1;
  if(idx>=opts.length)idx=0;
  for(var i=0;i<opts.length;i++){
    var on=i===idx;
    opts[i].setAttribute('aria-selected',on?'true':'false');
    opts[i].style.background=on?'#F1F5F9':'#FFFFFF';
  }
  activeIdx=idx;
  input.setAttribute('aria-activedescendant',opts[idx].id);
  opts[idx].scrollIntoView({block:'nearest'});
}
function render(raw){
  var q=(raw||'').trim(),ql=q.toLowerCase();
  if(!q){closeBox();return;}
  if(!cities){
    if(failed){
      openBox(row(0,waUrl(q),' target="_blank" rel="noopener noreferrer"','Tanyakan armada untuk &ldquo;'+esc(q)+'&rdquo;','<span style="font-size:11px;font-weight:700;color:#087A48;">WhatsApp &rarr;</span>'));
      return;
    }
    openBox('<div style="padding:12px 14px;color:#475569;font-size:13px;font-weight:600;">Memuat daftar wilayah...</div>');
    loadCities().then(function(){render(input.value);});
    return;
  }
  var prefix=[],sub=[],exact=false;
  for(var i=0;i<cities.length;i++){
    var c=cities[i],nl=c.n.toLowerCase();
    if(nl===ql){exact=true;prefix.unshift(c);}
    else if(nl.indexOf(ql)===0){prefix.push(c);}
    else if(nl.indexOf(ql)!==-1){sub.push(c);}
    if(prefix.length+sub.length>=30&&exact)break;
  }
  var matches=prefix.concat(sub).slice(0,25);
  var html='',idx=0;
  for(var j=0;j<matches.length;j++){
    var item=matches[j];
    var href=item.u||waUrl(item.n);
    var extra=item.u?'':' target="_blank" rel="noopener noreferrer"';
    var badge=item.u?'<span style="font-size:11px;font-weight:700;color:#007A7A;">Lihat Area &rarr;</span>':'<span style="font-size:11px;font-weight:700;color:#087A48;">WhatsApp &rarr;</span>';
    html+=row(idx++,href,extra,esc(item.n),badge);
  }
  if(!exact){
    html+=row(idx++,waUrl(q),' target="_blank" rel="noopener noreferrer"','Sedot WC di &ldquo;'+esc(q)+'&rdquo;','<span style="font-size:11px;font-weight:700;color:#087A48;">WhatsApp &rarr;</span>');
  }
  openBox(html);
}
input.addEventListener('focus',function(){loadCities();if(input.value.trim())render(input.value);});
input.addEventListener('input',function(){loadCities();render(input.value);});
input.addEventListener('keydown',function(e){
  if(e.key==='Escape'){closeBox();return;}
  if(e.key==='ArrowDown'){e.preventDefault();if(box.classList.contains('hidden'))render(input.value);setActive(activeIdx+1);return;}
  if(e.key==='ArrowUp'){e.preventDefault();if(!box.classList.contains('hidden'))setActive(activeIdx-1);return;}
  if(e.key==='Enter'){
    var opts=box.querySelectorAll('a[role="option"]');
    var target=activeIdx>=0&&opts[activeIdx]?opts[activeIdx]:opts[0];
    if(target){e.preventDefault();target.click();}
  }
});
document.addEventListener('click',function(e){
  var wrap=document.getElementById('city-search');
  if(!box.classList.contains('hidden')&&wrap&&!wrap.contains(e.target)){closeBox();}
});
try{
  var q0=new URLSearchParams(window.location.search).get('q');
  if(q0){input.value=q0;loadCities().then(function(){render(q0);});}
}catch(e){}
})();
