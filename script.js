// اطلاعات محصولات فروشگاه
const products = [
 {id:"bike-20",name:"دوچرخه شهری سایز ۲۰",category:"دوچرخه",group:"bicycle",price:4850000,priceLabel:"۴٬۸۵۰٬۰۰۰",meta:"سایز ۲۰ | مناسب مسیرهای شهری",image:"bike-20.webp",description:"دوچرخه‌ای جمع‌وجور برای استفاده روزمره و مسیرهای شهری.",specs:[["سایز","۲۰"],["کاربری","شهری"]]},
 {id:"bike-21",name:"دوچرخه سایز ۲۱",category:"دوچرخه",group:"bicycle",price:5190000,priceLabel:"۵٬۱۹۰٬۰۰۰",meta:"سایز ۲۱ | طراحی اسپرت",image:"bike-21.webp",description:"مدلی اسپرت برای رفت‌وآمد و تفریح.",specs:[["سایز","۲۱"],["کاربری","شهری و تفریحی"]]},
 {id:"bike-22",name:"دوچرخه سایز ۲۲",category:"دوچرخه",group:"bicycle",price:5450000,priceLabel:"۵٬۴۵۰٬۰۰۰",meta:"سایز ۲۲ | مناسب استفاده روزانه",image:"bike-22.webp",description:"دوچرخه‌ای برای استفاده روزمره.",specs:[["سایز","۲۲"],["کاربری","روزمره"]]},
 {id:"bike-24",name:"دوچرخه کوهستان سایز ۲۴",category:"دوچرخه",group:"bicycle",price:6250000,priceLabel:"۶٬۲۵۰٬۰۰۰",meta:"سایز ۲۴ | سبک کوهستان",image:"bike-24.webp",description:"مدل کوهستانی سایز ۲۴.",specs:[["سایز","۲۴"],["کاربری","کوهستان"]]},
 {id:"bike-26",name:"دوچرخه کوهستان سایز ۲۶",category:"دوچرخه",group:"bicycle",price:6990000,priceLabel:"۶٬۹۹۰٬۰۰۰",meta:"سایز ۲۶ | مناسب مسیرهای متنوع",image:"bike-26.webp",description:"دوچرخه سایز ۲۶ برای مسیرهای شهری و طبیعت‌گردی سبک.",specs:[["سایز","۲۶"],["کاربری","کوهستان و شهری"]]},
 {id:"honda-mirror",name:"آینه موتور هوندا ۱۲۵",category:"لوازم هوندا ۱۲۵",group:"motor",price:280000,priceLabel:"۲۸۰٬۰۰۰",meta:"قطعه جانبی",image:"honda-mirror.webp",description:"آینه جانبی موتور هوندا ۱۲۵.",specs:[["دسته‌بندی","لوازم جانبی"]]},
 {id:"honda-light",name:"چراغ جلو موتور هوندا ۱۲۵",category:"لوازم هوندا ۱۲۵",group:"motor",price:690000,priceLabel:"۶۹۰٬۰۰۰",meta:"قطعه برقی",image:"honda-light.webp",description:"چراغ جلو موتور هوندا ۱۲۵.",specs:[["دسته‌بندی","سیستم روشنایی"]]},
 {id:"rapid-chain",name:"زنجیر موتور راپیدو",category:"لوازم راپیدو",group:"motor",price:420000,priceLabel:"۴۲۰٬۰۰۰",meta:"قطعه مصرفی",image:"rapid-chain.webp",description:"زنجیر موتور راپیدو.",specs:[["دسته‌بندی","انتقال نیرو"]]},
 {id:"honda-grip",name:"دسته گاز و گریپ موتور",category:"لوازم هوندا ۱۲۵ و راپیدو",group:"motor",price:190000,priceLabel:"۱۹۰٬۰۰۰",meta:"لوازم فرمان",image:"honda-grip.webp",description:"مجموعه دسته و گریپ فرمان.",specs:[["دسته‌بندی","لوازم فرمان"]]}
];

const fa = n => new Intl.NumberFormat("fa-IR").format(n);

// پیام اطلاع‌رسانی
function toast(message){
 const el=document.getElementById("toast");
 if(!el)return;
 el.textContent=message;
 el.classList.add("show");
 clearTimeout(window.toastTimer);
 window.toastTimer=setTimeout(()=>el.classList.remove("show"),2400);
}

// دریافت سبد خرید
function getCart(){
 try{
  return JSON.parse(localStorage.getItem("saeedNejadCart")||"[]");
 }catch{
  return [];
 }
}

// ذخیره سبد خرید
function saveCart(cart){
 localStorage.setItem("saeedNejadCart",JSON.stringify(cart));
 updateCartCount();
}

// به‌روزرسانی تعداد کنار آیکون سبد
function updateCartCount(){
 const count=getCart().reduce((sum,item)=>sum+item.qty,0);
 const el=document.getElementById("cartCount");
 if(el)el.textContent=fa(count);
}

// افزودن محصول به سبد خرید
function addToCart(id){
 const product=products.find(p=>p.id===id);
 if(!product)return;

 const cart=getCart();
 const found=cart.find(x=>x.id===id);

 if(found){
  found.qty++;
 }else{
  cart.push({id,qty:1});
 }

 saveCart(cart);
 toast("محصول به سبد خرید اضافه شد.");
}

// رفتن به صفحه سبد خرید
function showCart(){
 location.href="cart.html";
}

// نمایش کارت محصول در صفحه اصلی
function card(p){
 return `
 <article class="product-card">
  <a class="product-image" href="product.html?id=${encodeURIComponent(p.id)}">
   <img src="${p.image}" alt="${p.name}" loading="lazy">
  </a>
  <div class="product-info">
   <span class="product-category">${p.category}</span>
   <h3>${p.name}</h3>
   <div class="product-meta">${p.meta}</div>
   <div class="product-bottom">
    <span class="price">${p.priceLabel} <small>تومان</small></span>
    <button class="view-button add-home-cart" data-id="${p.id}" type="button">
     افزودن به سبد خرید
    </button>
   </div>
  </div>
 </article>`;
}

// نمایش محصولات صفحه اصلی
function renderHome(){
 const bike=document.getElementById("bicycleGrid");
 const motor=document.getElementById("motorGrid");

 if(!bike||!motor)return;

 const draw=(q="")=>{
  const filtered=products.filter(p=>
   p.name.includes(q)||p.category.includes(q)||p.meta.includes(q)
  );

  bike.innerHTML=filtered.filter(p=>p.group==="bicycle").map(card).join("")||
   '<div class="empty-state">محصولی پیدا نشد.</div>';

  motor.innerHTML=filtered.filter(p=>p.group==="motor").map(card).join("")||
   '<div class="empty-state">محصولی پیدا نشد.</div>';
 };

 draw();

 [bike,motor].forEach(grid=>{
  grid.addEventListener("click",e=>{
   const button=e.target.closest(".add-home-cart");
   if(button)addToCart(button.dataset.id);
  });
 });

 const input=document.getElementById("searchInput");

 if(input){
  input.addEventListener("input",()=>draw(input.value.trim()));
 }
}

// نمایش جزئیات محصول
function renderProduct(){
 const root=document.getElementById("productDetail");
 if(!root)return;

 const id=new URLSearchParams(location.search).get("id");
 const p=products.find(x=>x.id===id);

 if(!p){
  root.innerHTML='<div class="empty-state">این محصول پیدا نشد. <a href="index.html">بازگشت به فروشگاه</a></div>';
  return;
 }

 document.title=p.name+" | فروشگاه سعید نژاد";

 root.innerHTML=`
 <div class="detail-card">
  <div class="detail-image-wrap" id="zoomTrigger">
   <img id="detailImage" src="${p.image}" alt="${p.name}">
  </div>
  <div class="detail-content">
   <span class="detail-category">${p.category}</span>
   <h1>${p.name}</h1>
   <div class="detail-price">${p.priceLabel} <small>تومان</small></div>
   <p class="detail-description">${p.description}</p>
   <h2 class="spec-title">مشخصات محصول</h2>
   <ul class="spec-list">
    ${p.specs.map(s=>`<li><span>${s[0]}</span><strong>${s[1]}</strong></li>`).join("")}
   </ul>
   <div class="detail-actions">
    <button class="add-button" id="addDetail">افزودن به سبد خرید</button>
   </div>
  </div>
 </div>
 <div class="zoom-overlay" id="zoomOverlay">
  <img src="${p.image}" alt="${p.name}">
 </div>`;

 document.getElementById("addDetail").addEventListener("click",()=>addToCart(p.id));

 const overlay=document.getElementById("zoomOverlay");

 document.getElementById("zoomTrigger").addEventListener("click",()=>overlay.classList.add("open"));
 overlay.addEventListener("click",()=>overlay.classList.remove("open"));
}

// نمایش محصولات داخل صفحه سبد خرید
function renderCartPage(){
 const area=document.getElementById("cartPageItems");
 if(!area)return;

 const cart=getCart();
 let total=0;
 let count=0;

 const validCart=cart.filter(item=>
  products.some(p=>p.id===item.id)
 );

 if(validCart.length!==cart.length){
  saveCart(validCart);
 }

 if(!validCart.length){
  area.innerHTML=`
   <div class="empty-cart">
    <strong>سبد خرید شما خالی است!</strong>
    هنوز محصولی انتخاب نکرده‌اید.
    <br><br>
    <a class="back-store" href="index.html">رفتن به فروشگاه</a>
   </div>`;
 }else{
  area.innerHTML=validCart.map(item=>{
   const p=products.find(x=>x.id===item.id);

   total+=p.price*item.qty;
   count+=item.qty;

   return `
    <div class="cart-page-item">
     <img src="${p.image}" alt="${p.name}">

     <div class="cart-page-info">
      <h3>${p.name}</h3>
      <div class="cart-page-price">${fa(p.price)} تومان</div>

      <div class="cart-page-controls">
       <button type="button" data-action="plus" data-id="${p.id}">+</button>
       <strong>${fa(item.qty)}</strong>
       <button type="button" data-action="minus" data-id="${p.id}">−</button>
       <button type="button" class="remove-item" data-action="remove" data-id="${p.id}">حذف</button>
      </div>
     </div>
    </div>`;
  }).join("");
 }

 document.getElementById("cartPageCount").textContent=fa(count);
 document.getElementById("cartPageTotal").textContent=fa(total)+" تومان";

 updateCartCount();
}

// کنترل دکمه‌های صفحه سبد خرید
function setupCartPage(){
 const area=document.getElementById("cartPageItems");
 if(!area)return;

 area.addEventListener("click",e=>{
  const button=e.target.closest("[data-action]");
  if(!button)return;

  const id=button.dataset.id;
  const action=button.dataset.action;
  const cart=getCart();
  const item=cart.find(x=>x.id===id);

  if(!item)return;

  if(action==="plus"){
   item.qty++;
  }

  if(action==="minus"){
   item.qty--;

   if(item.qty<=0){
    saveCart(cart.filter(x=>x.id!==id));
    renderCartPage();
    return;
   }
  }

  if(action==="remove"){
   saveCart(cart.filter(x=>x.id!==id));
   renderCartPage();
   return;
  }

  saveCart(cart);
  renderCartPage();
 });
}

// اشتراک‌گذاری لینک سایت
async function shareWebsite(){
 if(location.protocol==="file:"){
  toast("برای دریافت لینک قابل ارسال، ابتدا سایت باید روی هاست منتشر شود.");
  return;
 }

 const siteUrl=new URL("index.html",location.href).href;

 try{
  if(navigator.share){
   await navigator.share({
    title:"فروشگاه سعید نژاد",
    url:siteUrl
   });
  }else if(navigator.clipboard){
   await navigator.clipboard.writeText(siteUrl);
   toast("لینک اصلی سایت کپی شد.");
  }else{
   toast("آدرس سایت: "+siteUrl);
  }
 }catch(e){
  if(e.name!=="AbortError"){
   toast("امکان اشتراک‌گذاری سایت فراهم نشد.");
  }
 }
}

// اجرای برنامه پس از بارگذاری صفحه
document.addEventListener("DOMContentLoaded",()=>{
 updateCartCount();

 renderHome();
 renderProduct();
 renderCartPage();
 setupCartPage();

 const shareSite=document.getElementById("shareSite");
 if(shareSite){
  shareSite.addEventListener("click",shareWebsite);
 }

 const cartButton=document.getElementById("cartButton");
 if(cartButton){
  cartButton.addEventListener("click",showCart);
 }
});
