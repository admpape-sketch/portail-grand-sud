/* Portail Grand Sud - moteur d'affichage (langues, communes, pages) */
var lang=0,cc=SITE.def,$=function(i){return document.getElementById(i)};
try{lang=parseInt(localStorage.getItem("lang"))||0;var sv=localStorage.getItem("commune");if(sv)cc=sv}catch(e){}
try{var q=new URLSearchParams(location.search).get("c");if(q)cc=q}catch(e){}
function t(a){return a?a[lang]:""}
function C(){return COMMUNES[cc]||COMMUNES[Object.keys(COMMUNES)[0]]}
function setLang(i){lang=i;try{localStorage.setItem("lang",i)}catch(e){};render()}
function setCommune(v){cc=v;try{localStorage.setItem("commune",v)}catch(e){};render()}
function bars(c){return c.bar.map(function(b){return '<div class="bar"><span>'+t(b[0])+' — '+b[1]+'%</span><div><i style="width:'+b[1]+'%"></i></div></div>'}).join("")+(c.barDemo?'<p><small>'+t(UI.demo)+'</small></p>':'')}
function opts(a){return a.map(function(x){return '<option>'+t(x)+'</option>'}).join("")}
function form(k,c){
 var btn='<p><button class="btn" onclick="sub('+(k=="form"?1:2)+')">'+t(UI.send)+'</button></p><div id="res"></div>';
 if(k=="form")return '<label>'+t(UI.sec)+'<select id="f1">'+opts(c.sections)+'</select></label><label>'+t(UI.post)+'<select id="f2">'+opts([UI.mayor,UI.casec,UI.dep,UI.oth])+'</select></label><label>'+t(UI.th)+'<select id="f3">'+opts(c.bar.map(function(b){return b[0]}))+'</select></label><label>'+t(UI.msg)+'<textarea id="f4" rows="4"></textarea></label>'+btn;
 return '<label>'+t(UI.nm)+'<input id="f1"></label><label>'+t(UI.sub)+'<input id="f2"></label><label>'+t(UI.msg)+'<textarea id="f4" rows="4"></textarea></label>'+btn}
function sub(m){
 var g=function(i){var e=$(i);return e?e.value:""};
 if(!g("f4").trim()){$("f4").focus();return}
 var tag="["+SITE.name+" - "+t(C().name)+"] ",x=tag+(m==1?g("f1")+" | "+g("f2")+" | "+g("f3")+" | "+g("f4"):g("f1")+" | "+g("f2")+" | "+g("f4"));
 $("res").innerHTML='<div class="ok">'+t(UI.ok)+'<br><a target="_blank" rel="noopener" href="https://wa.me/'+SITE.wa+'?text='+encodeURIComponent(x)+'">'+t(UI.wa)+' →</a></div>'}
function tiles(){
 var n=function(k){return NAV.filter(function(x){return x.k==k})[0]};
 return '<div class="tiles">'+[["🚑",UI.urg,"annuaire"],["📒",n("annuaire").n,"annuaire"],["📰",n("actualites").n,"actualites"],["🗳️",n("citoyen").n,"citoyen"],["🏝️",n("decouvrir").n,"decouvrir"],["✉️",n("contact").n,"contact"]].map(function(x){return '<a class="tile" href="'+x[2]+'.html"><i>'+x[0]+'</i>'+t(x[1])+'</a>'}).join("")+'</div>'}
function imgCandidates(file){
 var b=file.replace(/\.(jpe?g|png|webp)$/i,"");
 return [file,b+".jpg",b+".jpeg",b+".JPG","img/"+file,"img/"+b+".jpg","img/"+b+".jpeg"];
}
function loadGalleryImgs(list){
 var els=document.querySelectorAll("#app .gallery-item img[data-file]");
 els.forEach(function(img,idx){
  var file=img.dataset.file||(list&&list[idx])||"";
  var urls=imgCandidates(file),i=0;
  function next(){
   if(i>=urls.length){
    if(img.parentElement){
     img.parentElement.textContent="404: "+file;
    }
    return;
   }
   var u=urls[i++];
   img.onload=function(){img.dataset.resolvedSrc=u};
   img.onerror=next;
   img.src=u;
  }
  next();
 });
}
function renderGallery(p){
 var list=(p&&p.gallery)||(window.PAGE&&window.PAGE.gallery);
 if(!list||!list.length)return"";
 var ttl=["Galerie photos — Saint-Louis-du-Sud","Galri foto — Sen Lwi di Sid","Photo gallery — Saint-Louis-du-Sud"][lang]||"Galerie photos";
 var desc=["Cliquez sur une photo pour l’agrandir.","Klike sou yon foto pou agrandi l.","Click any photo to enlarge it."][lang]||"";
 return '<div class="card wide"><h2><span class="ico">📷</span>'+ttl+'</h2><p>'+desc+'</p><div class="gallery-grid">'+
  list.map(function(file,idx){
   return '<div class="gallery-item" data-idx="'+idx+'" onclick="window.__openLb&&window.__openLb('+idx+')"><img data-file="'+file+'" alt="'+file+'" loading="lazy"></div>';
  }).join("")+'</div></div>';
}
function render(){
 var k=document.body.dataset.page||"accueil",c=C(),ids=Object.keys(COMMUNES),nm=t(c.name),nv=NAV.filter(function(x){return x.k==k})[0];
 var p=(c.pages&&c.pages[k])||COMMON.pages[k]||window.PAGE||{n:nv.n,h:nv.n,s:[[UI.nopT,UI.nopB]]};
 document.documentElement.lang=["fr","ht","en"][lang];document.body.className="p-"+k;
 document.title=t(p.n)+" | "+SITE.name+" — "+nm;
 var comm=ids.length>1?'<span>📍</span><select aria-label="Commune" onchange="setCommune(this.value)">'+ids.map(function(i){return '<option value="'+i+'"'+(i==cc?" selected":"")+'>'+t(COMMUNES[i].name)+'</option>'}).join("")+'</select>':'<span>📍 <b>'+nm+'</b></span><em>'+t(UI.pilot)+'</em>';
 $("top").innerHTML='<header><div class="top"><a class="brand" href="index.html"><span class="mk">🌊</span><span><b>'+SITE.name+'</b><small>'+SITE.by+'</small></span></a><div class="comm">'+comm+'</div><div class="lang">'+LN.map(function(l,i){return '<button class="'+(i==lang?"on":"")+'" onclick="setLang('+i+')">'+l+'</button>'}).join("")+'</div><a class="don" target="_blank" rel="noopener" href="https://wa.me/'+SITE.wa+'?text=Bonjou%20'+encodeURIComponent(SITE.name)+'">'+t(UI.don)+'</a></div><nav>'+NAV.map(function(x){return '<a href="'+x.f+'.html" class="'+(x.k==k?"on":"")+'">'+x.i+' '+t(x.n)+'</a>'}).join("")+'</nav></header>';
 var im=c.img&&c.img[k],h='<section class="hero"'+(im?' style="--im:url(\''+im+'\')"':'')+'><div class="hero-in"><span class="chip">📍 '+nm+' · '+t(UI.pilot)+'</span><h1>'+t(p.h)+'</h1>';
 if(k=="accueil")h+='<p class="sub">'+t(UI.slogan)+'</p><p><a class="btn" href="citoyen.html">'+t(UI.go)+' →</a> <a class="btn ghost" href="decouvrir.html">'+t(UI.disc)+'</a></p><p class="sub" style="font-size:14px">🚀 '+t(UI.soon)+'</p>';
 if(p.facts)h+='<div class="facts">'+p.facts.map(function(f){return '<div><b>'+f[0]+'</b><span>'+t(f[1])+'</span></div>'}).join("")+'</div>';
 h+='</div></section><div id="cards" class="cards">';
 var ic=ICONS[k]||[];
 p.s.forEach(function(s,i){var x=s[2],b="";
  if(s[1])b+='<p>'+t(s[1])+'</p>';
  if(x=="bar3"||x=="bars"){var cc2={bar:x=="bar3"?c.bar.slice(0,3):c.bar,barDemo:c.barDemo};b+=bars(cc2)}
  if(x=="form"||x=="form2")b+=form(x,c);
  if(x=="wall")b+='<p><small>'+t(UI.ex)+'</small></p>'+c.wall.map(function(w){return '<blockquote>'+t(w[0])+'<br><small>'+w[1]+'</small></blockquote>'}).join("");
  if(x=="quick")b+=tiles();
  h+='<div class="card'+(x?" wide":"")+'"><h2><span class="ico">'+(ic[i]||"•")+'</span>'+t(s[0])+'</h2>'+b+'</div>'});
 if(k=="decouvrir")h+=renderGallery(p);
 h+='</div>';
 if(p.sources)h+='<p class="src"><b>'+t(UI.src)+' :</b> '+p.sources.map(function(s){return '<a href="'+s[1]+'" target="_blank" rel="noopener">'+s[0]+'</a>'}).join(" · ")+'</p>';
 $("app").innerHTML=h;
 if(k=="decouvrir")loadGalleryImgs((p&&p.gallery)||(window.PAGE&&window.PAGE.gallery));
 $("foot").innerHTML='<div class="fg"><div><b>🌊 '+SITE.name+'</b>'+t(UI.fabout)+'</div><div><b>'+t(UI.fnav)+'</b>'+NAV.map(function(x){return '<a href="'+x.f+'.html">'+x.i+' '+t(x.n)+'</a>'}).join("")+'</div><div><b>'+t(UI.fcon)+'</b><a target="_blank" rel="noopener" href="https://wa.me/'+SITE.wa+'">💬 WhatsApp +509 3904 5395</a><a target="_blank" rel="noopener" href="https://wa.me/'+SITE.wa+'">'+t(UI.don)+'</a></div></div><div class="copy">© 2026 '+SITE.name+' · '+SITE.by+'</div>';
}
function boot(){var l=SITE.communes,n=0;l.forEach(function(id){var s=document.createElement("script");s.src="communes/"+id+".js";s.onload=s.onerror=function(){if(++n==l.length&&Object.keys(COMMUNES).length)render()};document.head.appendChild(s)})}
boot();
