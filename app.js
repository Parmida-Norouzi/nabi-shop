// Nabi shop - English version (client-side only)
// Products are defined below. Images use Unsplash links.

const PRODUCTS = [
  {"id":"p1","title":"Nabi Liquid Lipstick","price":129000,"img":"https://images.unsplash.com/photo-1592878901645-7b5a0f6b6b3b?q=80&w=800&auto=format&fit=crop&crop=faces","desc":"Vibrant long-lasting shades."},
  {"id":"p2","title":"Nabi Compact Powder","price":98000,"img":"https://images.unsplash.com/photo-1580281657524-8d0b7b1060f1?q=80&w=800&auto=format&fit=crop&crop=faces","desc":"Natural lightweight finish."},
  {"id":"p3","title":"Nabi Volumizing Mascara","price":76000,"img":"https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=800&auto=format&fit=crop&crop=faces","desc":"Lift and volume without clumps."},
  {"id":"p4","title":"Nabi Eyeshadow Palette","price":220000,"img":"https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=800&auto=format&fit=crop&crop=faces","desc":"Premium color combinations."},
  {"id":"p5","title":"Nabi Face Primer","price":89000,"img":"https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=800&auto=format&fit=crop&crop=faces","desc":"Smooth base for makeup."},
  {"id":"p6","title":"Nabi Foundation","price":150000,"img":"https://images.unsplash.com/photo-1622532403131-3a8f7b3d6f90?q=80&w=800&auto=format&fit=crop&crop=faces","desc":"Full coverage, lightweight feel."}
];

// Utilities
const formatPrice = p => p.toLocaleString('en-US') + " IRR";
const $ = sel => document.querySelector(sel);

// State: cart stored in localStorage so it persists on device
let cart = JSON.parse(localStorage.getItem('nabi_cart_en') || "{}");

function saveCart(){ localStorage.setItem('nabi_cart_en', JSON.stringify(cart)); updateCartUI(); }

function renderProducts(){
  const container = $('#products');
  const tpl = document.getElementById('productTpl');
  PRODUCTS.forEach(p => {
    const node = tpl.content.cloneNode(true);
    node.querySelector('.product-image').src = p.img;
    node.querySelector('.product-image').alt = p.title;
    node.querySelector('.product-title').textContent = p.title;
    node.querySelector('.product-price').textContent = formatPrice(p.price);
    node.querySelector('.product-desc').textContent = p.desc;
    const qty = node.querySelector('.qty-input');
    const addBtn = node.querySelector('.add-btn');
    addBtn.addEventListener('click', ()=>{
      const q = Math.max(1, parseInt(qty.value||1));
      addToCart(p.id, q);
      showToast(`${q} × ${p.title} added to cart`);
    });
    container.appendChild(node);
  });
}

function addToCart(id, qty){
  if(!cart[id]) cart[id] = 0;
  cart[id] += qty;
  saveCart();
}

function updateCartUI(){
  const countSpan = $('#cartCount');
  const itemsDiv = $('#cartItems');
  itemsDiv.innerHTML = '';
  let total = 0, count = 0;
  Object.keys(cart).forEach(id => {
    const product = PRODUCTS.find(p=>p.id===id);
    if(!product) return;
    const q = cart[id];
    total += product.price * q;
    count += q;

    const tpl = document.getElementById('cartItemTpl');
    const node = tpl.content.cloneNode(true);
    node.querySelector('.cart-thumb').src = product.img;
    node.querySelector('.cart-name').textContent = product.title;
    node.querySelector('.cart-price').textContent = formatPrice(product.price);
    const qtyInput = node.querySelector('.cart-qty');
    qtyInput.value = q;
    qtyInput.addEventListener('change', (e)=>{
      const v = Math.max(1, parseInt(e.target.value||1));
      cart[id] = v;
      saveCart();
    });
    node.querySelector('.remove-item').addEventListener('click', ()=>{
      delete cart[id];
      saveCart();
      showToast(`${product.title} removed`);
    });
    itemsDiv.appendChild(node);
  });
  $('#cartTotal').textContent = formatPrice(total);
  countSpan.textContent = count;
  if(Object.keys(cart).length===0){ itemsDiv.innerHTML = '<p>Your cart is empty</p>'; $('#cartTotal').textContent = formatPrice(0); }
}

function toggleCart(open){
  const panel = $('#cartPanel');
  if(open){ panel.classList.add('open'); panel.setAttribute('aria-hidden','false'); }
  else{ panel.classList.remove('open'); panel.setAttribute('aria-hidden','true'); }
}

function showToast(text, ms=2000){
  const t = $('#toast');
  t.textContent = text;
  t.style.display = 'block';
  t.setAttribute('aria-hidden','false');
  setTimeout(()=>{ t.style.display='none'; t.setAttribute('aria-hidden','true'); }, ms);
}

// Checkout simulation
function checkout(){
  if(Object.keys(cart).length===0){ showToast('Cart is empty'); return; }
  let lines = [], total=0;
  Object.keys(cart).forEach(id=>{
    const p = PRODUCTS.find(x=>x.id===id);
    const q = cart[id];
    total += p.price*q;
    lines.push(`${p.title} × ${q} — ${formatPrice(p.price*q)}`);
  });
  const confirmed = confirm(`Total: ${formatPrice(total)}\n\nConfirm purchase?`);
  if(confirmed){
    showToast('Payment simulated — thank you for your purchase 🎉', 3000);
    cart = {}; saveCart();
  }
}

// Theme handling
const themeCheckbox = document.getElementById('themeCheckbox');
function applyTheme(dark){
  if(dark) document.documentElement.setAttribute('data-theme','dark');
  else document.documentElement.removeAttribute('data-theme');
  localStorage.setItem('nabi_theme_en', dark ? 'dark' : 'light');
}
themeCheckbox.addEventListener('change', ()=> applyTheme(themeCheckbox.checked));

document.addEventListener('DOMContentLoaded', ()=>{
  renderProducts();
  const saved = localStorage.getItem('nabi_theme_en') || 'light';
  applyTheme(saved==='dark');
  themeCheckbox.checked = saved==='dark';
  updateCartUI();

  document.getElementById('cartBtn').addEventListener('click', ()=> toggleCart(true));
  document.getElementById('closeCart').addEventListener('click', ()=> toggleCart(false));
  document.getElementById('checkoutBtn').addEventListener('click', ()=> checkout());
});