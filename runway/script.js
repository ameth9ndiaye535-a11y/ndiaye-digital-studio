const looks=[
{name:"THE CITY EDIT",products:[["Air Jordan 12 Retro","$149.00","https://images.unsplash.com/photo-1556906781-9a412961c28c?w=300&q=85"],["Essential Boxy T-shirt","$39.00","https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&q=85"],["Heavyweight Crewneck","$89.00","https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&q=85"]]},
{name:"SOFT STRUCTURE",products:[["Studio Zip Hoodie","$98.00","https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&q=85"],["Wide Denim Jean","$110.00","https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&q=85"],["Everyday Runner","$125.00","https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&q=85"]]},
{name:"AFTER HOURS",products:[["Oversized Utility Jacket","$180.00","https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&q=85"],["Washed Baggy Denim","$115.00","https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&q=85"],["Retro Runner","$135.00","https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&q=85"]]},
{name:"EARTH TONES",products:[["Fleece Zip Sweatshirt","$105.00","https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&q=85"],["Relaxed Fit Denim","$110.00","https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&q=85"],["Low-Top Court Shoe","$95.00","https://images.unsplash.com/photo-1556906781-9a412961c28c?w=300&q=85"]]},
{name:"OFF-DUTY",products:[["Grey Everyday Hoodie","$92.00","https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&q=85"],["Classic Loose Jean","$105.00","https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&q=85"],["Court Sneaker","$120.00","https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&q=85"]]},
{name:"MODERN UNIFORM",products:[["Leather-Effect Jacket","$190.00","https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&q=85"],["Relaxed Blue Denim","$108.00","https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&q=85"],["Minimal Leather Sneaker","$140.00","https://images.unsplash.com/photo-1556906781-9a412961c28c?w=300&q=85"]]}];
const cards=[...document.querySelectorAll(".model-card")],dots=[...document.querySelectorAll(".dot")],stage=document.getElementById("stage"),productList=document.getElementById("productList"),fill=document.getElementById("progressFill"),count=document.getElementById("progressCount"),title=document.getElementById("lookTitle"),panelIndex=document.getElementById("panelIndex"),bundlePrice=document.getElementById("bundlePrice"),pauseButton=document.getElementById("pause"),bagCount=document.getElementById("bagCount");
let active=0,paused=false,timer=null,bag=0,startX=0;
const fmt=n=>String(n).padStart(2,"0");
function renderProducts(){const items=looks[active].products;productList.innerHTML=items.map((p,i)=>'<article class="product-row"><div class="product-thumb"><img src="'+p[2]+'" alt="" loading="lazy"></div><div class="product-meta"><div class="product-kicker">RUNWAY / COLLECTION</div><p class="product-name">'+p[0]+'</p><div class="product-price">'+p[1]+'</div></div><button class="product-add" data-product="'+i+'" aria-label="Ajouter '+p[0]+'">+</button></article>').join("");const total=items.reduce((sum,p)=>sum+Number(p[1].replace("$","")),0);bundlePrice.textContent="$"+(total*.9).toFixed(2)}
function update(){
  const mobile=window.innerWidth<680;
  const radius=Math.min(stage.clientWidth*(mobile?.40:.39),mobile?184:350);
  const depth=mobile?128:220;
  const lift=mobile?15:22;
  cards.forEach((card,i)=>{
    const step=(i-active+cards.length)%cards.length;
    const signedStep=step>3?step-cards.length:step;
    const angle=signedStep*Math.PI/3;
    const x=Math.sin(angle)*radius;
    const z=Math.cos(angle)*depth;
    const distance=Math.abs(signedStep);
    const scale=distance===0?1:distance===1?.79:distance===2?.61:.49;
    const y=distance===0?0:distance===1?lift:distance===2?lift*1.65:lift*2;
    const turn=-Math.sin(angle)*10;
    const opacity=distance===0?1:distance===1?.82:distance===2?.48:.2;
    card.style.transform='translate(-50%, 0) translate3d('+x.toFixed(1)+'px, '+y.toFixed(1)+'px, '+z.toFixed(1)+'px) rotateY('+turn.toFixed(1)+'deg) scale('+scale+')';
    card.style.zIndex=String(Math.round(z+depth+20));
    card.style.opacity=String(opacity);
    card.style.filter=distance===0?'none':distance===1?'blur(.55px)':distance===2?'blur(2px) grayscale(.1)':'blur(3.5px) grayscale(.18)';
    card.className='model-card '+(distance===0?'is-active':distance===1?'is-near':'is-far');
    card.setAttribute('aria-pressed',distance===0?'true':'false');
  });
  dots.forEach((dot,i)=>dot.classList.toggle('active',i===active));
  fill.style.width=((active+1)/cards.length*100)+'%';
  count.textContent=fmt(active+1)+' — '+fmt(cards.length);
  panelIndex.textContent=fmt(active+1);
  title.textContent=fmt(active+1)+' / '+looks[active].name;
  renderProducts();
}function stopTimer(){if(timer)clearInterval(timer);timer=null}function restartTimer(){stopTimer();if(!paused)timer=setInterval(()=>{active=(active+1)%cards.length;update()},5000)}function go(n){active=(n+cards.length)%cards.length;update();restartTimer()}function next(){go(active+1)}function prev(){go(active-1)}
document.getElementById("next").addEventListener("click",next);document.getElementById("prev").addEventListener("click",prev);cards.forEach((card,i)=>card.addEventListener("click",()=>go(i)));dots.forEach((dot,i)=>dot.addEventListener("click",()=>go(i)));
pauseButton.addEventListener("click",()=>{paused=!paused;pauseButton.innerHTML=paused?'<span class="pause-icon">▶</span>':'<span class="pause-icon">Ⅱ</span>';pauseButton.setAttribute("aria-label",paused?"Reprendre le défilement":"Mettre en pause");restartTimer()});
function toast(message){const el=document.getElementById("toast");el.textContent=message;el.classList.add("visible");clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove("visible"),1900)}
productList.addEventListener("click",e=>{const btn=e.target.closest("[data-product]");if(!btn)return;bag++;bagCount.textContent=bag;toast("Article ajouté au panier")});document.getElementById("addLook").addEventListener("click",()=>{bag+=3;bagCount.textContent=bag;toast("Le look complet a été ajouté au panier")});document.getElementById("bagButton").addEventListener("click",()=>toast(bag?bag+" article(s) dans le panier":"Votre panier est vide"));
stage.addEventListener("pointerdown",e=>{startX=e.clientX;stage.setPointerCapture(e.pointerId)});stage.addEventListener("pointerup",e=>{const delta=e.clientX-startX;if(Math.abs(delta)>45)delta<0?next():prev();startX=0});window.addEventListener("keydown",e=>{if(e.key==="ArrowRight")next();if(e.key==="ArrowLeft")prev();if(e.key===" "&&e.target.tagName!=="BUTTON"){e.preventDefault();pauseButton.click()}});window.addEventListener("resize",update);update();restartTimer();