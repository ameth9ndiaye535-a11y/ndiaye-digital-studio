const looks=[
{name:"THE CITY EDIT",products:[["Air Jordan 12 Retro","$149.00","https://images.unsplash.com/photo-1556906781-9a412961c28c?w=300&q=85"],["Essential Boxy T-shirt","$39.00","https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&q=85"],["Heavyweight Crewneck","$89.00","https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&q=85"]]},
{name:"SOFT STRUCTURE",products:[["Studio Zip Hoodie","$98.00","https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&q=85"],["Wide Denim Jean","$110.00","https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&q=85"],["Everyday Runner","$125.00","https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&q=85"]]},
{name:"AFTER HOURS",products:[["Oversized Utility Jacket","$180.00","https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&q=85"],["Washed Baggy Denim","$115.00","https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&q=85"],["Retro Runner","$135.00","https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&q=85"]]},
{name:"EARTH TONES",products:[["Fleece Zip Sweatshirt","$105.00","https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&q=85"],["Relaxed Fit Denim","$110.00","https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&q=85"],["Low-Top Court Shoe","$95.00","https://images.unsplash.com/photo-1556906781-9a412961c28c?w=300&q=85"]]},
{name:"OFF-DUTY",products:[["Grey Everyday Hoodie","$92.00","https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&q=85"],["Classic Loose Jean","$105.00","https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&q=85"],["Court Sneaker","$120.00","https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&q=85"]]},
{name:"MODERN UNIFORM",products:[["Leather-Effect Jacket","$190.00","https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&q=85"],["Relaxed Blue Denim","$108.00","https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&q=85"],["Minimal Leather Sneaker","$140.00","https://images.unsplash.com/photo-1556906781-9a412961c28c?w=300&q=85"]]}];
const CATALOG_KEY="runwayCatalogV1";
try{const saved=JSON.parse(localStorage.getItem(CATALOG_KEY)||"null");if(Array.isArray(saved)){saved.forEach((items,i)=>{if(looks[i]&&Array.isArray(items))looks[i].products=items.map(p=>[p.name,p.price,p.image,p.details||"",p.sizes||"",p.currency||"FCFA"]);});}}catch(e){console.warn("Catalogue local indisponible",e)}
const cards=[...document.querySelectorAll(".model-card")],dots=[...document.querySelectorAll(".dot")],stage=document.getElementById("stage"),productList=document.getElementById("productList"),fill=document.getElementById("progressFill"),count=document.getElementById("progressCount"),title=document.getElementById("lookTitle"),panelIndex=document.getElementById("panelIndex"),bundlePrice=document.getElementById("bundlePrice"),pauseButton=document.getElementById("pause"),bagCount=document.getElementById("bagCount");
let active=0,paused=false,timer=null,bag=0,startX=0;
const fmt=n=>String(n).padStart(2,"0");
function safeText(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderProducts(){const items=looks[active].products;productList.innerHTML=items.map((p,i)=>'<article class="product-row"><div class="product-thumb"><img src="'+safeText(p[2])+'" alt="" loading="lazy"></div><div class="product-meta"><div class="product-kicker">RUNWAY / COLLECTION</div><p class="product-name">'+safeText(p[0])+'</p><div class="product-price">'+safeText(p[1])+'</div>'+(p[3]?'<div class="product-details">'+safeText(p[3])+'</div>':'')+(p[4]?'<div class="product-details">Tailles : '+safeText(p[4])+'</div>':'')+'</div><button class="product-add" data-product="'+i+'" aria-label="Ajouter '+safeText(p[0])+'">+</button></article>').join("");const total=items.reduce((sum,p)=>sum+Number(String(p[1]).replace(/[^0-9.,]/g,"").replace(",",".")||0),0);const currency=items[0]?.[5]||"FCFA";bundlePrice.textContent=Math.round(total*.9).toLocaleString("fr-FR")+" "+currency}
function update(){
  const mobile=window.innerWidth<680;
  const radius=Math.min(stage.clientWidth*(mobile?.405:.405),mobile?188:365);
  const depth=mobile?142:238;
  const lift=mobile?13:19;
  cards.forEach((card,i)=>{
    const relative=(i-active+cards.length)%cards.length;
    const angle=relative*(Math.PI*2/cards.length);
    const x=Math.sin(angle)*radius;
    const z=Math.cos(angle)*depth;
    const side=Math.min(relative,cards.length-relative);
    const scale=side===0?1:side===1?.82:side===2?.64:.52;
    const y=side===0?0:side===1?lift:side===2?lift*1.7:lift*2.1;
    const yaw=-Math.sin(angle)*13;
    const opacity=side===0?1:side===1?.86:side===2?.53:.28;
    card.style.transform='translate(-50%, 0) translate3d('+x.toFixed(1)+'px, '+y+'px, '+z.toFixed(1)+'px) rotateY('+yaw.toFixed(1)+'deg) scale('+scale+')';
    card.style.zIndex=String(Math.round(z+depth+30));
    card.style.opacity=String(opacity);
    card.style.filter=side===0?'none':side===1?'blur(.45px)':side===2?'blur(1.8px) grayscale(.08)':'blur(3px) grayscale(.14)';
    card.className='model-card '+(side===0?'is-active':side===1?'is-near':'is-far');
    card.setAttribute('aria-pressed',side===0?'true':'false');
    card.style.pointerEvents=side<=2?'auto':'none';
  });
  dots.forEach((dot,i)=>dot.classList.toggle('active',i===active));
  count.textContent=fmt(active+1)+' — '+fmt(cards.length);
  panelIndex.textContent=fmt(active+1);
  title.textContent=fmt(active+1)+' / '+looks[active].name;
  renderProducts();
}
function animateProgress(){fill.classList.remove('is-running');void fill.offsetWidth;if(!paused)fill.classList.add('is-running')}function stopTimer(){if(timer)clearInterval(timer);timer=null;fill.classList.remove('is-running')}function restartTimer(){stopTimer();if(!paused){animateProgress();timer=setInterval(()=>{active=(active+1)%cards.length;update();animateProgress()},5000)}}function go(n){active=(n+cards.length)%cards.length;update();restartTimer()}function next(){go(active+1)}function prev(){go(active-1)}
document.getElementById("next").addEventListener("click",next);document.getElementById("prev").addEventListener("click",prev);cards.forEach((card,i)=>card.addEventListener("click",()=>go(i)));dots.forEach((dot,i)=>dot.addEventListener("click",()=>go(i)));
pauseButton.addEventListener("click",()=>{paused=!paused;pauseButton.innerHTML=paused?'<span class="pause-icon">▶</span>':'<span class="pause-icon">Ⅱ</span>';pauseButton.setAttribute("aria-label",paused?"Reprendre le défilement":"Mettre en pause");restartTimer()});
function toast(message){const el=document.getElementById("toast");el.textContent=message;el.classList.add("visible");clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove("visible"),1900)}
productList.addEventListener("click",e=>{const btn=e.target.closest("[data-product]");if(!btn)return;bag++;bagCount.textContent=bag;toast("Article ajouté au panier")});document.getElementById("addLook").addEventListener("click",()=>{bag+=3;bagCount.textContent=bag;toast("Le look complet a été ajouté au panier")});document.getElementById("bagButton").addEventListener("click",()=>toast(bag?bag+" article(s) dans le panier":"Votre panier est vide"));
stage.addEventListener("pointerdown",e=>{startX=e.clientX;stage.setPointerCapture(e.pointerId)});stage.addEventListener("pointerup",e=>{const delta=e.clientX-startX;if(Math.abs(delta)>45)delta<0?next():prev();startX=0});window.addEventListener("keydown",e=>{if(e.key==="ArrowRight")next();if(e.key==="ArrowLeft")prev();if(e.key===" "&&e.target.tagName!=="BUTTON"){e.preventDefault();pauseButton.click()}});window.addEventListener("resize",update);update();restartTimer();