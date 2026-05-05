// ===== PRODUCT DATA =====
const products = [
  {id:1,name:"Oversized Linen Blazer",price:129,cat:"women",color:"beige",sizes:["S","M","L"],badge:"new",img:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&q=80"},
  {id:2,name:"Classic Black Dress",price:89,cat:"women",color:"black",sizes:["XS","S","M","L"],badge:"",img:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&q=80"},
  {id:3,name:"Slim Fit Chinos",price:65,cat:"men",color:"beige",sizes:["M","L","XL"],badge:"",img:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&q=80"},
  {id:4,name:"Leather Crossbody Bag",price:195,cat:"accessories",color:"black",sizes:[],badge:"new",img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80"},
  {id:5,name:"White Sneakers",price:110,cat:"footwear",color:"white",sizes:["S","M","L","XL"],badge:"",img:"https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80"},
  {id:6,name:"Cashmere Knit Sweater",price:155,cat:"women",color:"white",sizes:["S","M","L"],badge:"sale",img:"https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&q=80",oldPrice:210},
  {id:7,name:"Tailored Wool Coat",price:245,cat:"men",color:"black",sizes:["M","L","XL"],badge:"new",img:"https://images.unsplash.com/photo-1544923246-77307dd270cb?w=500&q=80"},
  {id:8,name:"Silk Scarf",price:45,cat:"accessories",color:"red",sizes:[],badge:"",img:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&q=80"},
  {id:9,name:"Denim Jacket",price:98,cat:"women",color:"blue",sizes:["S","M","L"],badge:"sale",img:"https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=500&q=80",oldPrice:140},
  {id:10,name:"Chelsea Boots",price:175,cat:"footwear",color:"black",sizes:["M","L","XL"],badge:"",img:"https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=500&q=80"},
  {id:11,name:"Linen Summer Shirt",price:55,cat:"men",color:"white",sizes:["S","M","L","XL"],badge:"new",img:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&q=80"},
  {id:12,name:"Pleated Midi Skirt",price:78,cat:"women",color:"beige",sizes:["XS","S","M"],badge:"",img:"https://images.unsplash.com/photo-1583496661160-fb5886a0uj76?w=500&q=80"}
];

const reviews = [
  {name:"Sarah M.",text:"Absolutely love the quality! The blazer fits perfectly and the fabric is luxurious.",stars:5,img:"https://i.pravatar.cc/100?img=1",date:"2 weeks ago"},
  {name:"James K.",text:"Fast shipping, great packaging. The coat exceeded my expectations. Will order again!",stars:5,img:"https://i.pravatar.cc/100?img=3",date:"1 month ago"},
  {name:"Priya S.",text:"Beautiful designs and very comfortable. The cashmere sweater is my new favorite.",stars:4,img:"https://i.pravatar.cc/100?img=5",date:"3 weeks ago"},
  {name:"Michael R.",text:"Premium quality at reasonable prices. The sneakers are incredibly comfortable.",stars:5,img:"https://i.pravatar.cc/100?img=8",date:"1 week ago"}
];

// ===== TRANSLATIONS =====
const i18n = {
  en:{hero_title:"The New Season Collection",hero_sub:"Discover curated styles that define modern elegance.",hero_btn:"Shop Now",cat_title:"Shop by Category",cat_sub:"Explore our curated collections",cat_women:"Women",cat_men:"Men",cat_acc:"Accessories",cat_foot:"Footwear",trending_title:"Trending Now",trending_sub:"Handpicked styles loved by everyone",new_title:"New Arrivals",new_sub:"Fresh drops, just for you",rec_title:"✨ Recommended For You",rec_sub:"Based on your style preferences",rev_title:"What Our Customers Say",rev_sub:"Real stories from real people",news_title:"Stay in the Loop",news_sub:"Subscribe for exclusive offers and style tips.",news_btn:"Subscribe",cart_title:"Shopping Bag",cart_empty:"Your bag is empty",cart_total:"Total",cart_checkout:"Proceed to Checkout",login_title:"Welcome Back",login_btn:"Sign In",search_placeholder:"Search products...",f_all:"All Categories",checkout_title:"Checkout",checkout_place:"Place Order"},
  hi:{hero_title:"नया सीज़न कलेक्शन",hero_sub:"आधुनिक शान को परिभाषित करने वाली शैलियाँ खोजें।",hero_btn:"अभी खरीदें",cat_title:"श्रेणी से खरीदें",cat_sub:"हमारे संग्रह देखें",cat_women:"महिला",cat_men:"पुरुष",cat_acc:"एक्सेसरीज़",cat_foot:"जूते",trending_title:"ट्रेंडिंग",trending_sub:"सबकी पसंदीदा शैलियाँ",new_title:"नए आगमन",new_sub:"आपके लिए ताज़ा कलेक्शन",rec_title:"✨ आपके लिए सुझाव",rec_sub:"आपकी स्टाइल पसंद पर आधारित",rev_title:"ग्राहक समीक्षा",rev_sub:"असली लोगों की असली कहानियाँ",news_title:"जुड़े रहें",news_sub:"विशेष ऑफ़र और स्टाइल टिप्स के लिए सब्सक्राइब करें।",news_btn:"सब्सक्राइब",cart_title:"शॉपिंग बैग",cart_empty:"आपका बैग खाली है",cart_total:"कुल",cart_checkout:"चेकआउट",login_title:"वापसी पर स्वागत",login_btn:"साइन इन",search_placeholder:"खोजें...",f_all:"सभी श्रेणियाँ",checkout_title:"चेकआउट",checkout_place:"ऑर्डर करें"},
  fr:{hero_title:"Nouvelle Collection",hero_sub:"Découvrez des styles qui définissent l'élégance moderne.",hero_btn:"Acheter",cat_title:"Par Catégorie",cat_sub:"Explorez nos collections",cat_women:"Femmes",cat_men:"Hommes",cat_acc:"Accessoires",cat_foot:"Chaussures",trending_title:"Tendances",trending_sub:"Les styles préférés de tous",new_title:"Nouveautés",new_sub:"Les dernières arrivées",rec_title:"✨ Recommandé",rec_sub:"Basé sur vos préférences",rev_title:"Avis Clients",rev_sub:"De vraies histoires",news_title:"Restez Connecté",news_sub:"Abonnez-vous pour des offres exclusives.",news_btn:"S'abonner",cart_title:"Panier",cart_empty:"Votre panier est vide",cart_total:"Total",cart_checkout:"Commander",login_title:"Bienvenue",login_btn:"Connexion",search_placeholder:"Rechercher...",f_all:"Toutes",checkout_title:"Paiement",checkout_place:"Commander"},
  es:{hero_title:"Nueva Colección",hero_sub:"Descubre estilos que definen la elegancia moderna.",hero_btn:"Comprar",cat_title:"Por Categoría",cat_sub:"Explora nuestras colecciones",cat_women:"Mujeres",cat_men:"Hombres",cat_acc:"Accesorios",cat_foot:"Calzado",trending_title:"Tendencias",trending_sub:"Estilos preferidos por todos",new_title:"Novedades",new_sub:"Recién llegados",rec_title:"✨ Recomendado",rec_sub:"Basado en tus preferencias",rev_title:"Opiniones",rev_sub:"Historias reales",news_title:"Mantente Conectado",news_sub:"Suscríbete para ofertas exclusivas.",news_btn:"Suscribir",cart_title:"Carrito",cart_empty:"Tu carrito está vacío",cart_total:"Total",cart_checkout:"Pagar",login_title:"Bienvenido",login_btn:"Iniciar Sesión",search_placeholder:"Buscar...",f_all:"Todas",checkout_title:"Pago",checkout_place:"Ordenar"}
};

// ===== CURRENCY RATES =====
const rates = {USD:1,INR:83.5,EUR:0.92,GBP:0.79};
const symbols = {USD:"$",INR:"₹",EUR:"€",GBP:"£"};

// ===== STATE =====
let cart = JSON.parse(localStorage.getItem("luxe_cart")||"[]");
let wishlist = JSON.parse(localStorage.getItem("luxe_wish")||"[]");
let currentLang = "en";
let currentCurrency = "USD";

// ===== INIT =====
document.addEventListener("DOMContentLoaded",()=>{
  renderProducts(products,"productsGrid");
  renderProducts(products.filter(p=>p.badge==="new"),"newArrivalsGrid");
  renderRecommended();
  renderReviews();
  updateCartUI();
  updateWishlistCount();
  initHeroSlider();
  initScrollAnimations();
  initEventListeners();
});

// ===== RENDER PRODUCTS =====
function renderProducts(list,containerId){
  const grid=document.getElementById(containerId);
  if(!grid)return;
  grid.innerHTML=list.map(p=>{
    const inWish=wishlist.includes(p.id);
    const price=convertPrice(p.price);
    const oldP=p.oldPrice?convertPrice(p.oldPrice):"";
    return `<div class="product-card fade-up" data-id="${p.id}">
      <div class="product-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/500x600/f0ece6/999?text=${encodeURIComponent(p.name)}'">
        ${p.badge?`<span class="product-badge badge-${p.badge}">${p.badge}</span>`:""}
        <div class="product-actions">
          <button onclick="toggleWishlist(${p.id})" title="Wishlist" class="${inWish?'wishlisted':''}"><i class="fa${inWish?'s':'r'} fa-heart"></i></button>
          <button onclick="quickView(${p.id})" title="Quick View"><i class="fas fa-eye"></i></button>
        </div>
      </div>
      <div class="product-info">
        <h4>${p.name}</h4>
        <p class="price">${price}${oldP?`<span class="old-price">${oldP}</span>`:""}</p>
        ${p.sizes.length?`<div class="product-sizes">${p.sizes.map(s=>`<span>${s}</span>`).join("")}</div>`:""}
      </div>
      <button class="add-to-cart-btn" onclick="addToCart(${p.id})"><i class="fas fa-shopping-bag"></i> Add to Bag</button>
    </div>`;
  }).join("");
  initScrollAnimations();
}

function renderRecommended(){
  const row=document.getElementById("recommendedRow");
  const shuffled=[...products].sort(()=>Math.random()-.5).slice(0,6);
  row.innerHTML=shuffled.map(p=>{
    const price=convertPrice(p.price);
    return `<div class="product-card" data-id="${p.id}">
      <div class="product-img" style="height:260px">
        <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/500x600/f0ece6/999?text=Product'">
      </div>
      <div class="product-info"><h4>${p.name}</h4><p class="price">${price}</p></div>
      <button class="add-to-cart-btn" onclick="addToCart(${p.id})"><i class="fas fa-shopping-bag"></i> Add to Bag</button>
    </div>`;
  }).join("");
}

function renderReviews(){
  document.getElementById("reviewsGrid").innerHTML=reviews.map(r=>
    `<div class="review-card fade-up">
      <div class="review-stars">${"★".repeat(r.stars)}${"☆".repeat(5-r.stars)}</div>
      <p class="review-text">"${r.text}"</p>
      <div class="review-author">
        <img src="${r.img}" alt="${r.name}">
        <div><h5>${r.name}</h5><small>${r.date}</small></div>
      </div>
    </div>`
  ).join("");
  initScrollAnimations();
}

// ===== PRICE CONVERSION =====
function convertPrice(usd){
  const val=(usd*rates[currentCurrency]).toFixed(2);
  return `${symbols[currentCurrency]}${val}`;
}

// ===== CART =====
function addToCart(id){
  const existing=cart.find(c=>c.id===id);
  if(existing){existing.qty++}else{cart.push({id,qty:1})}
  saveCart();updateCartUI();showToast("Added to bag ✓");
}
function removeFromCart(id){
  cart=cart.filter(c=>c.id!==id);
  saveCart();updateCartUI();
}
function updateQty(id,delta){
  const item=cart.find(c=>c.id===id);
  if(!item)return;
  item.qty+=delta;
  if(item.qty<=0)return removeFromCart(id);
  saveCart();updateCartUI();
}
function saveCart(){localStorage.setItem("luxe_cart",JSON.stringify(cart))}
function updateCartUI(){
  const countEl=document.getElementById("cartCount");
  const itemsEl=document.getElementById("cartItems");
  const footerEl=document.getElementById("cartFooter");
  const emptyEl=document.getElementById("cartEmpty");
  const totalEl=document.getElementById("cartTotal");
  const total=cart.reduce((s,c)=>{const p=products.find(x=>x.id===c.id);return s+(p?p.price*c.qty:0)},0);
  countEl.textContent=cart.reduce((s,c)=>s+c.qty,0);
  if(cart.length===0){
    emptyEl.style.display="block";footerEl.style.display="none";
    itemsEl.innerHTML=emptyEl.outerHTML;return;
  }
  emptyEl.style.display="none";footerEl.style.display="block";
  totalEl.textContent=convertPrice(total);
  itemsEl.innerHTML=cart.map(c=>{
    const p=products.find(x=>x.id===c.id);if(!p)return"";
    return `<div class="cart-item">
      <img src="${p.img}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/100x120/f0ece6/999?text=Item'">
      <div class="cart-item-info">
        <h4>${p.name}</h4>
        <span class="cart-item-price">${convertPrice(p.price)}</span>
        <div class="cart-qty">
          <button onclick="updateQty(${p.id},-1)">−</button>
          <span>${c.qty}</span>
          <button onclick="updateQty(${p.id},1)">+</button>
        </div>
      </div>
      <span class="cart-item-remove" onclick="removeFromCart(${p.id})"><i class="fas fa-trash-alt"></i></span>
    </div>`;
  }).join("");
}

// ===== WISHLIST =====
function toggleWishlist(id){
  const i=wishlist.indexOf(id);
  if(i>-1){wishlist.splice(i,1);showToast("Removed from wishlist")}
  else{wishlist.push(id);showToast("Added to wishlist ❤️")}
  localStorage.setItem("luxe_wish",JSON.stringify(wishlist));
  updateWishlistCount();
  renderProducts(getFilteredProducts(),"productsGrid");
  renderProducts(products.filter(p=>p.badge==="new"),"newArrivalsGrid");
}
function updateWishlistCount(){
  const el=document.getElementById("wishlistCount");
  el.textContent=wishlist.length;
  el.style.display=wishlist.length>0?"flex":"none";
}

// ===== FILTERS & SEARCH =====
function getFilteredProducts(){
  let list=[...products];
  const cat=document.getElementById("filterCategory").value;
  const price=document.getElementById("filterPrice").value;
  const size=document.getElementById("filterSize").value;
  const color=document.getElementById("filterColor").value;
  const q=document.getElementById("searchInput").value.toLowerCase();
  if(cat!=="all")list=list.filter(p=>p.cat===cat);
  if(color!=="all")list=list.filter(p=>p.color===color);
  if(size!=="all")list=list.filter(p=>p.sizes.includes(size));
  if(price!=="all"){
    const[min,max]=price.includes("+")?[200,Infinity]:price.split("-").map(Number);
    list=list.filter(p=>p.price>=min&&p.price<=max);
  }
  if(q)list=list.filter(p=>p.name.toLowerCase().includes(q)||p.cat.includes(q));
  return list;
}
function applyFilters(){renderProducts(getFilteredProducts(),"productsGrid")}
function filterByCategory(cat){
  document.getElementById("filterCategory").value=cat;
  applyFilters();
  document.getElementById("shop").scrollIntoView({behavior:"smooth"});
}

// ===== HERO SLIDER =====
function initHeroSlider(){
  const slides=document.querySelectorAll(".hero-slide");
  const dots=document.querySelectorAll(".hero-dots span");
  let current=0;
  function goTo(i){
    slides[current].classList.remove("active");dots[current].classList.remove("active");
    current=i;
    slides[current].classList.add("active");dots[current].classList.add("active");
  }
  dots.forEach(d=>d.addEventListener("click",()=>goTo(+d.dataset.index)));
  setInterval(()=>goTo((current+1)%slides.length),5000);
}

// ===== DARK MODE =====
document.getElementById("themeToggle").addEventListener("click",()=>{
  const html=document.documentElement;
  const isDark=html.dataset.theme==="dark";
  html.dataset.theme=isDark?"light":"dark";
  document.querySelector("#themeToggle i").className=isDark?"fas fa-moon":"fas fa-sun";
  localStorage.setItem("luxe_theme",html.dataset.theme);
});
(()=>{const t=localStorage.getItem("luxe_theme");if(t){document.documentElement.dataset.theme=t;document.querySelector("#themeToggle i").className=t==="dark"?"fas fa-sun":"fas fa-moon"}})();

// ===== LANGUAGE =====
document.getElementById("langSwitcher").addEventListener("change",e=>{
  currentLang=e.target.value;
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.dataset.i18n;
    if(i18n[currentLang]&&i18n[currentLang][key])el.textContent=i18n[currentLang][key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{
    const key=el.dataset.i18nPlaceholder;
    if(i18n[currentLang]&&i18n[currentLang][key])el.placeholder=i18n[currentLang][key];
  });
});

// ===== CURRENCY =====
document.getElementById("currencySwitcher").addEventListener("change",e=>{
  currentCurrency=e.target.value;
  renderProducts(getFilteredProducts(),"productsGrid");
  renderProducts(products.filter(p=>p.badge==="new"),"newArrivalsGrid");
  renderRecommended();updateCartUI();
});

// ===== MODALS & SIDEBAR =====
function openModal(id){document.getElementById(id).classList.add("open")}
function closeModal(id){document.getElementById(id).classList.remove("open")}
function openCart(){document.getElementById("cartSidebar").classList.add("open");document.getElementById("cartOverlay").classList.add("open")}
function closeCart(){document.getElementById("cartSidebar").classList.remove("open");document.getElementById("cartOverlay").classList.remove("open")}

// ===== CHECKOUT =====
function goToCheckout(){
  closeCart();
  document.getElementById("checkoutPage").style.display="block";
  document.querySelector(".hero").style.display="none";
  document.querySelectorAll("section,.newsletter").forEach(s=>s.style.display="none");
  document.querySelector(".footer").style.display="none";
  const itemsEl=document.getElementById("checkoutItems");
  const total=cart.reduce((s,c)=>{const p=products.find(x=>x.id===c.id);return s+(p?p.price*c.qty:0)},0);
  document.getElementById("checkoutTotal").textContent=convertPrice(total);
  itemsEl.innerHTML=cart.map(c=>{
    const p=products.find(x=>x.id===c.id);if(!p)return"";
    return `<div class="order-summary-item"><span>${p.name} × ${c.qty}</span><span>${convertPrice(p.price*c.qty)}</span></div>`;
  }).join("");
  window.scrollTo(0,0);
}
function backToShop(){
  document.getElementById("checkoutPage").style.display="none";
  document.querySelector(".hero").style.display="flex";
  document.querySelectorAll("section").forEach(s=>s.style.display="block");
  document.querySelector(".footer").style.display="block";
}
function placeOrder(e){
  e.preventDefault();cart=[];saveCart();updateCartUI();
  document.getElementById("checkoutPage").style.display="none";
  backToShop();showToast("🎉 Order placed successfully!");
}
function handleLogin(e){e.preventDefault();closeModal("loginModal");showToast("Welcome back! 👋")}

// ===== VISUAL SEARCH =====
document.getElementById("visualSearchBtn").addEventListener("click",()=>openModal("visualSearchModal"));
document.getElementById("uploadArea").addEventListener("click",()=>document.getElementById("imageUpload").click());
function handleImageUpload(e){
  const file=e.target.files[0];if(!file)return;
  const reader=new FileReader();
  reader.onload=ev=>{
    document.getElementById("previewImg").src=ev.target.result;
    document.getElementById("uploadPreview").style.display="block";
    document.querySelector(".upload-area").style.display="none";
    setTimeout(()=>{closeModal("visualSearchModal");
      document.querySelector(".upload-area").style.display="block";
      document.getElementById("uploadPreview").style.display="none";
      showToast("Found 4 similar styles!");
      const shuffled=[...products].sort(()=>Math.random()-.5).slice(0,4);
      renderProducts(shuffled,"productsGrid");
      document.getElementById("shop").scrollIntoView({behavior:"smooth"});
    },2500);
  };reader.readAsDataURL(file);
}

// ===== CHAT =====
function toggleChat(){document.getElementById("chatBox").classList.toggle("open")}
function sendChat(){
  const input=document.getElementById("chatInput");
  const msg=input.value.trim();if(!msg)return;
  const body=document.getElementById("chatBody");
  body.innerHTML+=`<div class="chat-msg user">${msg}</div>`;
  input.value="";body.scrollTop=body.scrollHeight;
  setTimeout(()=>{
    const replies=["Thanks for reaching out! Our team will get back to you shortly.","I'd be happy to help! Could you tell me more?","Great question! Let me check that for you.","We have free shipping on orders over $100!"];
    body.innerHTML+=`<div class="chat-msg bot">${replies[Math.floor(Math.random()*replies.length)]}</div>`;
    body.scrollTop=body.scrollHeight;
  },1000);
}

// ===== NEWSLETTER =====
function subscribeNewsletter(e){e.preventDefault();e.target.reset();showToast("Subscribed successfully! 🎉")}

// ===== TOAST =====
function showToast(msg){
  const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");
  setTimeout(()=>t.classList.remove("show"),2500);
}

// ===== QUICK VIEW =====
function quickView(id){const p=products.find(x=>x.id===id);if(p)showToast(`${p.name} — ${convertPrice(p.price)}`)}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations(){
  const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");obs.unobserve(e.target)}})},{threshold:.1});
  document.querySelectorAll(".fade-up:not(.visible)").forEach(el=>obs.observe(el));
}

// ===== EVENT LISTENERS =====
function initEventListeners(){
  document.getElementById("cartBtn").addEventListener("click",openCart);
  document.getElementById("cartClose").addEventListener("click",closeCart);
  document.getElementById("cartOverlay").addEventListener("click",closeCart);
  document.getElementById("hamburger").addEventListener("click",()=>document.getElementById("navLinks").classList.toggle("open"));
  document.getElementById("filterCategory").addEventListener("change",applyFilters);
  document.getElementById("filterPrice").addEventListener("change",applyFilters);
  document.getElementById("filterSize").addEventListener("change",applyFilters);
  document.getElementById("filterColor").addEventListener("change",applyFilters);
  document.getElementById("searchInput").addEventListener("input",applyFilters);
  // Close mobile menu on link click
  document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>document.getElementById("navLinks").classList.remove("open")));
  // Navbar scroll effect
  window.addEventListener("scroll",()=>{document.getElementById("navbar").style.boxShadow=window.scrollY>50?"0 4px 20px var(--shadow)":"none"});
  // Close modals on overlay click
  document.querySelectorAll(".modal-overlay").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)m.classList.remove("open")}));
  // Wishlist button
  document.getElementById("wishlistBtn").addEventListener("click",()=>{
    if(wishlist.length===0)return showToast("Your wishlist is empty");
    const wishProducts=products.filter(p=>wishlist.includes(p.id));
    renderProducts(wishProducts,"productsGrid");
    document.getElementById("shop").scrollIntoView({behavior:"smooth"});
    showToast(`Showing ${wishlist.length} wishlist items`);
  });
}
