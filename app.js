// Katalog INDOKOMPUTER dengan data produk dari Supabase.
const WHATSAPP_NUMBER = ""; // Isi nomor toko format internasional, contoh 6281234567890.
const supabase = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_PUBLISHABLE_KEY);
const fallbackProducts = [
  {id:'demo-1',name:'Laptop ASUS VivoBook 14',category:'Laptop',description:'Laptop ringkas untuk belajar dan produktivitas.',price:0,stock:0,label:'LAPTOP'},
  {id:'demo-2',name:'Laptop Acer Aspire Go',category:'Laptop',description:'Pilihan praktis untuk kebutuhan harian.',price:0,stock:0,label:'LAPTOP'},
  {id:'demo-3',name:'Desktop All-in-One',category:'Komputer',description:'Komputer ringkas untuk ruang kerja modern.',price:0,stock:0,label:'ALL IN ONE'},
  {id:'demo-4',name:'PC Desktop Business',category:'Komputer',description:'Performa andal untuk operasional kantor.',price:0,stock:0,label:'DESKTOP'},
  {id:'demo-5',name:'Printer Multifungsi',category:'Printer',description:'Solusi cetak, pindai, dan salin dokumen.',price:0,stock:0,label:'PRINTER'},
  {id:'demo-6',name:'Server Rack Enterprise',category:'Server',description:'Infrastruktur komputasi untuk kebutuhan bisnis.',price:0,stock:0,label:'SERVER'},
  {id:'demo-7',name:'Proyektor Presentasi',category:'Aksesoris',description:'Dukung presentasi dan ruang meeting.',price:0,stock:0,label:'PROYEKTOR'},
  {id:'demo-8',name:'Monitor LED',category:'Aksesoris',description:'Layar tambahan untuk produktivitas.',price:0,stock:0,label:'MONITOR'}
];
let products = [];
let selectedCategory = 'Semua';
let cart = JSON.parse(localStorage.getItem('ik-cart') || '[]');
const rupiah = n => n ? new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n) : 'Hubungi kami';
const grid = document.getElementById('productGrid');
function safeText(value=''){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function renderProducts(){
  const q = document.getElementById('searchInput').value.toLowerCase();
  let list = products.filter(p => (selectedCategory==='Semua' || p.category===selectedCategory) && (p.name+' '+p.category+' '+(p.description||'')).toLowerCase().includes(q));
  if(document.getElementById('sortSelect').value==='name') list.sort((a,b)=>a.name.localeCompare(b.name));
  grid.innerHTML = list.map(p=>`<article class="product-card"><div class="product-art"><span class="art-label">${safeText(p.label||p.category||'PRODUK')}</span><span class="art-icon">▱</span></div><div class="product-info"><span class="product-category">${safeText(p.category)}</span><h3>${safeText(p.name)}</h3><p>${safeText(p.description||'')}</p><div class="product-bottom"><span class="product-price">${rupiah(Number(p.price)||0)}</span><button class="add-btn" data-add="${safeText(p.id)}" aria-label="Tambah ${safeText(p.name)} ke keranjang">+</button></div></div></article>`).join('');
  document.getElementById('emptyState').hidden = list.length>0;
  const note=document.querySelector('.catalog-note'); if(note) note.textContent = products.length ? 'Harga dan ketersediaan dapat dikonfirmasi kepada tim INDOKOMPUTER.' : 'Belum ada produk. Admin dapat menambahkan produk melalui halaman Login Admin.';
}
async function loadProducts(){
  const {data,error}=await supabase.from('products').select('*').eq('is_active',true).order('created_at',{ascending:false});
  if(error){console.error(error);products=fallbackProducts;const note=document.querySelector('.catalog-note');if(note)note.textContent='Katalog belum tersambung. Pastikan tabel Supabase sudah dibuat menggunakan file supabase-setup.sql.';}
  else products=data||[];
  renderProducts();
}
function saveCart(){localStorage.setItem('ik-cart',JSON.stringify(cart));renderCart();}
function renderCart(){
  document.getElementById('cartCount').textContent=cart.reduce((s,i)=>s+i.qty,0);
  document.getElementById('cartTotal').textContent=rupiah(cart.reduce((s,i)=>s+i.price*i.qty,0));
  const box=document.getElementById('cartItems');
  box.innerHTML=cart.length?cart.map(i=>`<div class="cart-line"><div><b>${safeText(i.name)}</b><small>${rupiah(i.price)}</small></div><div class="qty-controls"><button data-qty="${safeText(i.id)}" data-delta="-1">−</button><b>${i.qty}</b><button data-qty="${safeText(i.id)}" data-delta="1">+</button></div></div>`).join(''):'<div class="cart-empty">Keranjang Anda masih kosong.</div>';
}
function openCart(){document.getElementById('cartDrawer').classList.add('open');document.getElementById('overlay').classList.add('show');}
function closeCart(){document.getElementById('cartDrawer').classList.remove('open');document.getElementById('overlay').classList.remove('show');}
grid.addEventListener('click',e=>{const id=e.target.dataset.add;if(!id)return;const p=products.find(x=>String(x.id)===String(id));if(!p)return;const found=cart.find(x=>String(x.id)===String(id));if(found)found.qty++;else cart.push({id:p.id,name:p.name,price:Number(p.price)||0,qty:1});saveCart();openCart();});
document.getElementById('cartItems').addEventListener('click',e=>{const id=e.target.dataset.qty;if(!id)return;const item=cart.find(x=>String(x.id)===String(id));if(!item)return;item.qty+=Number(e.target.dataset.delta);if(item.qty<=0)cart=cart.filter(x=>String(x.id)!==String(id));saveCart();});
document.querySelectorAll('.category-tile').forEach(btn=>btn.addEventListener('click',()=>{selectedCategory=btn.dataset.category;document.querySelectorAll('.category-tile').forEach(x=>x.classList.toggle('active',x===btn));renderProducts();document.getElementById('produk').scrollIntoView({behavior:'smooth'});}));
document.getElementById('searchInput').addEventListener('input',renderProducts);
document.getElementById('sortSelect').addEventListener('change',renderProducts);
document.getElementById('cartOpen').addEventListener('click',openCart);
document.getElementById('cartClose').addEventListener('click',closeCart);
document.getElementById('overlay').addEventListener('click',closeCart);
document.getElementById('checkoutBtn').addEventListener('click',()=>{if(!cart.length){alert('Keranjang masih kosong.');return;}if(!WHATSAPP_NUMBER){alert('Nomor WhatsApp toko belum diatur.');return;}const lines=cart.map(i=>`• ${i.name} (${i.qty}x)`).join('\n');const msg=`Halo INDOKOMPUTER, saya ingin menanyakan produk:\n${lines}\nMohon info harga dan ketersediaannya.`;window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,'_blank','noopener');});
document.getElementById('footerWa').addEventListener('click',e=>{if(!WHATSAPP_NUMBER){e.preventDefault();alert('Nomor WhatsApp toko belum diatur.');}else e.currentTarget.href=`https://wa.me/${WHATSAPP_NUMBER}`;});
document.getElementById('menuBtn').addEventListener('click',()=>document.getElementById('nav').classList.toggle('show'));
document.getElementById('year').textContent=new Date().getFullYear();
renderCart();loadProducts();
