// Katalog contoh. Ganti data produk ini dengan produk asli INDOKOMPUTER.
const WHATSAPP_NUMBER = ""; // Isi dengan nomor WhatsApp format internasional, contoh 6281234567890 (tanpa +)
const products = [
  {id:1,name:"Laptop ASUS VivoBook 14",category:"Laptop",desc:"Laptop ringkas untuk belajar dan produktivitas.",price:0,icon:"▱",label:"LAPTOP"},
  {id:2,name:"Laptop Acer Aspire Go",category:"Laptop",desc:"Pilihan praktis untuk kebutuhan harian.",price:0,icon:"▱",label:"LAPTOP"},
  {id:3,name:"Desktop All-in-One",category:"Komputer",desc:"Komputer ringkas untuk ruang kerja modern.",price:0,icon:"▣",label:"ALL IN ONE"},
  {id:4,name:"PC Desktop Business",category:"Komputer",desc:"Performa andal untuk operasional kantor.",price:0,icon:"▣",label:"DESKTOP"},
  {id:5,name:"Printer Multifungsi",category:"Printer",desc:"Solusi cetak, pindai, dan salin dokumen.",price:0,icon:"▤",label:"PRINTER"},
  {id:6,name:"Server Rack Enterprise",category:"Server",desc:"Infrastruktur komputasi untuk kebutuhan bisnis.",price:0,icon:"▥",label:"SERVER"},
  {id:7,name:"Proyektor Presentasi",category:"Aksesoris",desc:"Dukung presentasi dan ruang meeting.",price:0,icon:"▰",label:"PROYEKTOR"},
  {id:8,name:"Monitor LED",category:"Aksesoris",desc:"Layar tambahan untuk produktivitas.",price:0,icon:"▱",label:"MONITOR"}
];
let selectedCategory = "Semua";
let cart = JSON.parse(localStorage.getItem("ik-cart") || "[]");
const rupiah = n => n ? new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n) : "Hubungi kami";
const grid = document.getElementById("productGrid");
function renderProducts(){
  const q = document.getElementById("searchInput").value.toLowerCase();
  let list = products.filter(p => (selectedCategory==="Semua" || p.category===selectedCategory) && (p.name+" "+p.category+" "+p.desc).toLowerCase().includes(q));
  if(document.getElementById("sortSelect").value==="name") list.sort((a,b)=>a.name.localeCompare(b.name));
  grid.innerHTML = list.map(p=>`<article class="product-card"><div class="product-art"><span class="art-label">${p.label}</span><span class="art-icon">${p.icon}</span></div><div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><span class="product-price">${rupiah(p.price)}</span><button class="add-btn" data-add="${p.id}" aria-label="Tambah ${p.name} ke keranjang">+</button></div></div></article>`).join("");
  document.getElementById("emptyState").hidden = list.length>0;
}
function saveCart(){localStorage.setItem("ik-cart",JSON.stringify(cart));renderCart();}
function renderCart(){
  document.getElementById("cartCount").textContent=cart.reduce((s,i)=>s+i.qty,0);
  document.getElementById("cartTotal").textContent=rupiah(cart.reduce((s,i)=>s+i.price*i.qty,0));
  const box=document.getElementById("cartItems");
  box.innerHTML=cart.length?cart.map(i=>`<div class="cart-line"><div><b>${i.name}</b><small>${rupiah(i.price)}</small></div><div class="qty-controls"><button data-qty="${i.id}" data-delta="-1">−</button><b>${i.qty}</b><button data-qty="${i.id}" data-delta="1">+</button></div></div>`).join(""):'<div class="cart-empty">Keranjang Anda masih kosong.</div>';
}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("overlay").classList.add("show");}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("overlay").classList.remove("show");}
grid.addEventListener("click",e=>{const id=Number(e.target.dataset.add);if(!id)return;const p=products.find(x=>x.id===id);const found=cart.find(x=>x.id===id);if(found)found.qty++;else cart.push({...p,qty:1});saveCart();openCart();});
document.getElementById("cartItems").addEventListener("click",e=>{const id=Number(e.target.dataset.qty);if(!id)return;const item=cart.find(x=>x.id===id);item.qty+=Number(e.target.dataset.delta);if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart();});
document.querySelectorAll(".category-tile").forEach(btn=>btn.addEventListener("click",()=>{selectedCategory=btn.dataset.category;document.querySelectorAll(".category-tile").forEach(x=>x.classList.toggle("active",x===btn));renderProducts();document.getElementById("produk").scrollIntoView({behavior:"smooth"});}));
document.getElementById("searchInput").addEventListener("input",renderProducts);
document.getElementById("sortSelect").addEventListener("change",renderProducts);
document.getElementById("cartOpen").addEventListener("click",openCart);
document.getElementById("cartClose").addEventListener("click",closeCart);
document.getElementById("overlay").addEventListener("click",closeCart);
document.getElementById("checkoutBtn").addEventListener("click",()=>{
 if(!cart.length){alert("Keranjang masih kosong.");return;}
 if(!WHATSAPP_NUMBER){alert("Nomor WhatsApp toko belum diatur. Hubungi admin untuk mengaktifkan checkout WhatsApp.");return;}
 const lines=cart.map(i=>`• ${i.name} (${i.qty}x)`).join("%0A");
 const msg=`Halo INDOKOMPUTER, saya ingin menanyakan produk:%0A${lines}%0AMohon info harga dan ketersediaannya.`;
 window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`,"_blank","noopener");
});
document.getElementById("footerWa").addEventListener("click",e=>{if(!WHATSAPP_NUMBER){e.preventDefault();alert("Nomor WhatsApp toko belum diatur.");}else e.currentTarget.href=`https://wa.me/${WHATSAPP_NUMBER}`;});
document.getElementById("menuBtn").addEventListener("click",()=>document.getElementById("nav").classList.toggle("show"));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();