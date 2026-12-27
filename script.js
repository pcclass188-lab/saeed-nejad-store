// اطلاعات نمونه محصولات؛ نام، قیمت، توضیحات و عکس‌ها را می‌توانی بعداً تغییر بدهی.
const products = [
 {id:"bike-20",name:"دوچرخه شهری سایز ۲۰",category:"دوچرخه",group:"bicycle",price:4850000,priceLabel:"۴٬۸۵۰٬۰۰۰",meta:"سایز ۲۰ | مناسب مسیرهای شهری",image:"bike-20.webp",description:"دوچرخه‌ای جمع‌وجور برای استفاده روزمره و مسیرهای شهری. پیش از خرید، اندازه و تناسب دوچرخه با قد استفاده‌کننده بررسی شود.",specs:[["سایز","۲۰"],["کاربری","شهری"],["وضعیت","نمونه نمایشی؛ موجودی را تأیید کنید"]]},
 {id:"bike-21",name:"دوچرخه سایز ۲۱",category:"دوچرخه",group:"bicycle",price:5190000,priceLabel:"۵٬۱۹۰٬۰۰۰",meta:"سایز ۲۱ | طراحی اسپرت",image:"bike-21.webp",description:"مدلی اسپرت برای رفت‌وآمد و تفریح. مشخصات نهایی مانند نوع دنده و ترمز باید با کالای واقعی فروشگاه تطبیق داده شود.",specs:[["سایز","۲۱"],["کاربری","شهری و تفریحی"],["وضعیت","نمونه نمایشی؛ موجودی را تأیید کنید"]]},
 {id:"bike-22",name:"دوچرخه سایز ۲۲",category:"دوچرخه",group:"bicycle",price:5450000,priceLabel:"۵٬۴۵۰٬۰۰۰",meta:"سایز ۲۲ | مناسب استفاده روزانه",image:"bike-22.webp",description:"دوچرخه‌ای برای استفاده روزمره. لطفاً عکس و مشخصات دقیق مدل واقعی را جایگزین اطلاعات نمونه کنید.",specs:[["سایز","۲۲"],["کاربری","روزمره"],["وضعیت","نمونه نمایشی"]]},
 {id:"bike-24",name:"دوچرخه کوهستان سایز ۲۴",category:"دوچرخه",group:"bicycle",price:6250000,priceLabel:"۶٬۲۵۰٬۰۰۰",meta:"سایز ۲۴ | سبک کوهستان",image:"bike-24.webp",description:"مدل کوهستانی سایز ۲۴ برای مسیرهای متنوع. تعداد دنده، جنس بدنه و نوع ترمز را مطابق محصول واقعی تکمیل کنید.",specs:[["سایز","۲۴"],["کاربری","کوهستان"],["وضعیت","نمونه نمایشی"]]},
 {id:"bike-26",name:"دوچرخه کوهستان سایز ۲۶",category:"دوچرخه",group:"bicycle",price:6990000,priceLabel:"۶٬۹۹۰٬۰۰۰",meta:"سایز ۲۶ | مناسب مسیرهای متنوع",image:"bike-26.webp",description:"دوچرخه سایز ۲۶ برای مسیرهای شهری و طبیعت‌گردی سبک. مشخصات فنی باید بر اساس مدل واقعی درج شود.",specs:[["سایز","۲۶"],["کاربری","کوهستان و شهری"],["وضعیت","نمونه نمایشی"]]},
 {id:"honda-mirror",name:"آینه موتور هوندا ۱۲۵",category:"لوازم هوندا ۱۲۵",group:"motor",price:280000,priceLabel:"۲۸۰٬۰۰۰",meta:"قطعه جانبی | مناسب بررسی و جایگزینی",image:"honda-mirror.webp",description:"آینه جانبی موتور. قبل از سفارش، رزوه، سمت چپ یا راست و سازگاری آن با مدل موتور خود را بررسی کنید.",specs:[["دسته‌بندی","لوازم جانبی"],["سازگاری","هوندا ۱۲۵؛ تأیید شود"],["وضعیت","نمونه نمایشی"]]},
 {id:"honda-light",name:"چراغ جلو موتور هوندا ۱۲۵",category:"لوازم هوندا ۱۲۵",group:"motor",price:690000,priceLabel:"۶۹۰٬۰۰۰",meta:"قطعه برقی | سازگاری بررسی شود",image:"honda-light.webp",description:"چراغ جلو برای موتور. شکل قاب، سوکت و ولتاژ را با قطعه فعلی موتور تطبیق دهید.",specs:[["دسته‌بندی","سیستم روشنایی"],["سازگاری","هوندا ۱۲۵؛ تأیید شود"],["وضعیت","نمونه نمایشی"]]},
 {id:"rapid-chain",name:"زنجیر موتور راپیدو",category:"لوازم راپیدو",group:"motor",price:420000,priceLabel:"۴۲۰٬۰۰۰",meta:"قطعه مصرفی | اندازه باید تطبیق داده شود",image:"rapid-chain.webp",description:"زنجیر موتور؛ پیش از خرید طول، گام و سازگاری با مدل دقیق موتور را بررسی کنید.",specs:[["دسته‌بندی","انتقال نیرو"],["سازگاری","راپیدو؛ تأیید شود"],["وضعیت","نمونه نمایشی"]]},
 {id:"honda-grip",name:"دسته گاز و گریپ موتور",category:"لوازم هوندا ۱۲۵ و راپیدو",group:"motor",price:190000,priceLabel:"۱۹۰٬۰۰۰",meta:"لوازم فرمان | سازگاری بررسی شود",image:"honda-grip.webp",description:"مجموعه دسته و گریپ فرمان. قطر لوله و نوع اتصال را پیش از خرید با موتور خود تطبیق دهید.",specs:[["دسته‌بندی","لوازم فرمان"],["سازگاری","بسته به مدل موتور"],["وضعیت","نمونه نمایشی"]]}
];

const fa = n => new Intl.NumberFormat("fa-IR").format(n);
function toast(message){const el=document.getElementById("toast");if(!el)return;el.textContent=message;el.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove("show"),2400)}
function getCart(){try{return JSON.parse(localStorage.getItem("saeedNejadCart")||"[]")}catch{return []}}
function saveCart(cart){localStorage.setItem("saeedNejadCart",JSON.stringify(cart));updateCartCount()}
function updateCartCount(){const count=getCart().reduce((sum,item)=>sum+item.qty,0);const el=document.getElementById("cartCount");if(el)el.textContent=fa(count)}
function addToCart(id){const cart=getCart();const found=cart.find(x=>x.id===id);if(found)found.qty++;else cart.push({id,qty:1});saveCart(cart);toast("محصول به سبد خرید اضافه شد.")}
function showCart(){const cart=getCart();if(!cart.length){toast("سبد خرید شما خالی است.");return}const lines=cart.map(item=>{const p=products.find(x=>x.id===item.id);return p?`${p.name} × ${fa(item.qty)}`:""}).filter(Boolean);alert("سبد خرید شما:\n\n"+lines.join("\n")+"\n\nبرای ثبت سفارش، اطلاعات تماس و روش پرداخت باید به سایت اضافه شود.")}

function card(p){
return `<article class="product-card">
<a class="product-image" href="product.html?id=${encodeURIComponent(p.id)}">
<img src="${p.image}" alt="${p.name}" loading="lazy">
</a>
<div class="product-info">
<span class="product-category">${p.category}</span>
<h3>${p.name}</h3>
<div class="product-meta">${p.meta}</div>
<div class="product-bottom">
<span class="price">${p.priceLabel} <small>تومان</small></span>
<button class="view-button add-home-cart" data-id="${p.id}" type="button">افزودن به سبد خرید</button>
</div>
</div>
</article>`;
}

function renderHome(){const bike=document.getElementById("bicycleGrid"),motor=document.getElementById("motorGrid");if(!bike||!motor)return;const draw=(q="")=>{const filtered=products.filter(p=>p.name.includes(q)||p.category.includes(q)||p.meta.includes(q));bike.innerHTML=filtered.filter(p=>p.group==="bicycle").map(card).join("")||'<div class="empty-state">محصولی پیدا نشد.</div>';motor.innerHTML=filtered.filter(p=>p.group==="motor").map(card).join("")||'<div class="empty-state">محصولی پیدا نشد.</div>'};draw();const input=document.getElementById("searchInput");if(input)input.addEventListener("input",()=>draw(input.value.trim()));}
function renderProduct(){const root=document.getElementById("productDetail");if(!root)return;const id=new URLSearchParams(location.search).get("id");const p=products.find(x=>x.id===id);if(!p){root.innerHTML='<div class="empty-state">این محصول پیدا نشد. <a href="index.html">بازگشت به فروشگاه</a></div>';return}document.title=p.name+" | فروشگاه سعید نژاد";root.innerHTML=`<div class="detail-card"><div class="detail-image-wrap" id="zoomTrigger" title="برای بزرگ‌نمایی تصویر کلیک کنید"><img id="detailImage" src="${p.image}" alt="${p.name}" onerror="this.src='https://placehold.co/1000x800/f0f2f3/35434d?text=Product+Photo'"></div><div class="detail-content"><span class="detail-category">${p.category}</span><h1>${p.name}</h1><div class="detail-price">${p.priceLabel} <small>تومان</small></div><p class="detail-description">${p.description}</p><h2 class="spec-title">مشخصات محصول</h2><ul class="spec-list">${p.specs.map(s=>`<li><span>${s[0]}</span><strong>${s[1]}</strong></li>`).join("")}</ul><div class="detail-actions"><button class="add-button" id="addDetail">افزودن به سبد خرید</button></div></div></div><div class="zoom-overlay" id="zoomOverlay"><img src="${p.image}" alt="${p.name}"></div>`;document.getElementById("addDetail").addEventListener("click",()=>addToCart(p.id));const overlay=document.getElementById("zoomOverlay");document.getElementById("zoomTrigger").addEventListener("click",()=>overlay.classList.add("open"));overlay.addEventListener("click",()=>overlay.classList.remove("open"));}
async function shareWebsite(){
 if(location.protocol==="file:"){toast("برای دریافت لینک قابل ارسال، ابتدا سایت باید روی هاست منتشر شود.");return}
 const siteUrl=new URL("index.html",location.href).href;
 try{if(navigator.share)await navigator.share({title:"فروشگاه سعید نژاد",url:siteUrl});else if(navigator.clipboard){await navigator.clipboard.writeText(siteUrl);toast("لینک اصلی سایت کپی شد.")}else toast("آدرس سایت: "+siteUrl)}catch(e){if(e.name!=="AbortError")toast("امکان اشتراک‌گذاری سایت فراهم نشد.")}
}
document.addEventListener("DOMContentLoaded",()=>{updateCartCount();renderHome();renderProduct();const shareSite=document.getElementById("shareSite");if(shareSite)shareSite.addEventListener("click",shareWebsite);const cartButton=document.getElementById("cartButton");if(cartButton)cartButton.addEventListener("click",showCart)});
