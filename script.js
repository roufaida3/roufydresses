// Roufy dresses - edit SHOP_WHATSAPP below before taking orders.
const SHOP_WHATSAPP = "213000000000"; // Replace with your WhatsApp number, including country code, without + or spaces.
const DEFAULT_PRODUCTS = [
  {id:"sample-1",name:"The Rosy Dress",price:4500,category:"Occasion",description:"A soft, feminine look for your lovely moments.",image:"",placeholder:"♡"},
  {id:"sample-2",name:"Everyday Bloom",price:3800,category:"Everyday",description:"An easy, pretty style for everyday plans.",image:"",placeholder:"✿"},
  {id:"sample-3",name:"Blush Maxi",price:5200,category:"Long dresses",description:"A graceful long silhouette with a romantic feel.",image:"",placeholder:"୨୧"}
];
const $ = id => document.getElementById(id);
const load = (key, fallback) => { try { const v=localStorage.getItem(key); return v?JSON.parse(v):fallback; } catch { return fallback; } };
let products = load("roufy_products", DEFAULT_PRODUCTS);
let cart = load("roufy_cart", []);
let reviews = load("roufy_reviews", []);
let selectedRating = 5, activeCategory = "All";
const money = n => `${Number(n||0).toLocaleString("en-US")} DA`;
const save = () => { localStorage.setItem("roufy_products",JSON.stringify(products)); localStorage.setItem("roufy_cart",JSON.stringify(cart)); };
function safe(text){return String(text??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function imageMarkup(p, cls=""){return p.image?`<img class="${cls}" src="${p.image}" alt="${safe(p.name)}">`:`<div class="product-placeholder ${cls}" aria-label="${safe(p.name)}">${safe(p.placeholder||"♡")}</div>`;}
function renderProducts(){
 const q=$("searchInput").value.trim().toLowerCase();
 const list=products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(`${p.name} ${p.description} ${p.category}`).toLowerCase().includes(q));
 $("productGrid").innerHTML=list.map(p=>`<article class="product-card"><div class="product-image">${imageMarkup(p)}</div><div class="product-info"><span class="product-category">${safe(p.category)}</span><h3>${safe(p.name)}</h3><p class="product-description">${safe(p.description||"A lovely addition to your wardrobe.")}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-button" data-add="${safe(p.id)}">ADD TO BAG +</button></div></div></article>`).join("");
 $("emptyState").hidden=list.length>0;
}
function renderCart(){
 $("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);
 $("cartTotal").textContent=money(cart.reduce((s,x)=>{const p=products.find(y=>y.id===x.id);return s+(p?p.price*x.qty:0)},0));
 $("cartItems").innerHTML=cart.length?cart.map(x=>{const p=products.find(y=>y.id===x.id);if(!p)return "";return `<div class="cart-line"><div class="cart-thumb">${p.image?`<img src="${p.image}" alt="">`:"♡"}</div><div><strong>${safe(p.name)}</strong><small>${money(p.price)} each</small><div class="quantity"><button data-qty="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-delta="1" aria-label="Increase quantity">+</button></div></div><button class="remove-item" data-remove="${p.id}" aria-label="Remove ${safe(p.name)}">×</button></div>`}).join(""):"<p>Your bag is waiting for something lovely.</p>";
 save();
}
function renderReviews(){
 $("reviewList").innerHTML=reviews.length?reviews.slice().reverse().map(r=>`<article class="review-card"><div class="review-top"><strong>${safe(r.name)}</strong><span class="stars">${"★".repeat(r.rating)}${"☆".repeat(5-r.rating)}</span></div><p>${safe(r.text)}</p><small>${safe(r.date)}</small></article>`).join(""):"<p class='muted'>Your kind words could be the first review here. ♡</p>";
}
function renderManageList(){
 $("manageProductList").innerHTML=products.map(p=>`<div class="manage-product-row">${p.image?`<img src="${p.image}" alt="">`:"<span>♡</span>"}<div><strong>${safe(p.name)}</strong><small>${money(p.price)} · ${safe(p.category)}</small></div><button data-edit="${p.id}">Edit</button><button data-delete="${p.id}">Delete</button></div>`).join("")||"<p class='muted'>No products yet.</p>";
}
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2400);}
function openCart(){ $("cartPanel").classList.add("open");$("overlay").classList.add("show");$("cartPanel").setAttribute("aria-hidden","false");}
function closePanels(){ $("cartPanel").classList.remove("open");$("overlay").classList.remove("show");$("cartPanel").setAttribute("aria-hidden","true");}
$("productGrid").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const id=b.dataset.add;const item=cart.find(x=>x.id===id);item?item.qty++:cart.push({id,qty:1});renderCart();toast("Added to your bag ♡");});
$("cartItems").addEventListener("click",e=>{const q=e.target.closest("[data-qty]"),r=e.target.closest("[data-remove]");if(q){const item=cart.find(x=>x.id===q.dataset.qty);if(item){item.qty+=Number(q.dataset.delta);if(item.qty<=0)cart=cart.filter(x=>x.id!==item.id)}}if(r)cart=cart.filter(x=>x.id!==r.dataset.remove);renderCart();});
$("cartToggle").addEventListener("click",openCart);$("overlay").addEventListener("click",closePanels);document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",closePanels));
$("searchInput").addEventListener("input",renderProducts);$("searchToggle").addEventListener("click",()=>{$("searchBox").scrollIntoView({behavior:"smooth",block:"center"});$("searchInput").focus()});
$("categoryFilters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
$("menuToggle").addEventListener("click",()=>{const nav=$("mainNav"),open=nav.classList.toggle("open");$("menuToggle").setAttribute("aria-expanded",String(open));});
$("mainNav").addEventListener("click",e=>{if(e.target.closest("a"))$("mainNav").classList.remove("open")});
$("ratingPicker").addEventListener("click",e=>{const b=e.target.closest("[data-rating]");if(!b)return;selectedRating=Number(b.dataset.rating);[...$("ratingPicker").children].forEach(x=>x.textContent=Number(x.dataset.rating)<=selectedRating?"★":"☆");});
$("reviewForm").addEventListener("submit",e=>{e.preventDefault();reviews.push({name:$("reviewName").value.trim(),rating:selectedRating,text:$("reviewText").value.trim(),date:new Date().toLocaleDateString()});localStorage.setItem("roufy_reviews",JSON.stringify(reviews));renderReviews();e.target.reset();selectedRating=5;[...$("ratingPicker").children].forEach(x=>x.textContent="★");$("reviewMessage").textContent="Thank you for sharing your experience!";});
$("manageToggle").addEventListener("click",()=>{renderManageList();$("manageDialog").showModal()});$("closeManage").addEventListener("click",()=>$("manageDialog").close());
function resetProductForm(){$("productForm").reset();$("editProductId").value="";$("saveProduct").textContent="Save product";}
$("cancelEdit").addEventListener("click",resetProductForm);
$("productForm").addEventListener("submit",async e=>{e.preventDefault();const id=$("editProductId").value||`p-${Date.now()}`;const old=products.find(p=>p.id===id);const file=$("productImage").files[0];let image=old?.image||"";if(file){if(file.size>3*1024*1024){toast("Please choose an image smaller than 3 MB.");return;}image=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file);});}
 const p={id,name:$("productName").value.trim(),price:Number($("productPrice").value),category:$("productCategory").value,description:$("productDescription").value.trim(),image,placeholder:"♡"};
 const i=products.findIndex(x=>x.id===id);i>=0?products[i]=p:products.unshift(p);save();renderProducts();renderManageList();renderCart();resetProductForm();toast("Product saved ♡");
});
$("manageProductList").addEventListener("click",e=>{const edit=e.target.closest("[data-edit]"),del=e.target.closest("[data-delete]");if(edit){const p=products.find(x=>x.id===edit.dataset.edit);$("editProductId").value=p.id;$("productName").value=p.name;$("productPrice").value=p.price;$("productCategory").value=p.category;$("productDescription").value=p.description||"";$("saveProduct").textContent="Update product";$("productForm").scrollIntoView({behavior:"smooth"});}if(del){if(confirm("Delete this product?")){products=products.filter(p=>p.id!==del.dataset.delete);cart=cart.filter(x=>x.id!==del.dataset.delete);save();renderProducts();renderManageList();renderCart();toast("Product deleted.");}}});
$("checkoutForm").addEventListener("submit",e=>{e.preventDefault();if(!cart.length){toast("Your bag is empty.");return;}if(SHOP_WHATSAPP==="213000000000"){alert("Please add your shop WhatsApp number in script.js first (SHOP_WHATSAPP).");return;}
 const lines=cart.map(x=>{const p=products.find(y=>y.id===x.id);return p?`• ${p.name} × ${x.qty} — ${money(p.price*x.qty)}`:"";}).filter(Boolean).join("\n");
 const total=cart.reduce((s,x)=>{const p=products.find(y=>y.id===x.id);return s+(p?p.price*x.qty:0)},0);
 const msg=`Hello Roufy dresses! I would like to place an order:\n\n${lines}\n\nTotal: ${money(total)}\n\nName: ${$("customerName").value}\nPhone: ${$("customerPhone").value}\nDelivery address: ${$("customerAddress").value}\n\nPlease confirm my order.`;
 window.open(`https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(msg)}`,"_blank");});
$("contactWhatsApp").addEventListener("click",e=>{e.preventDefault();if(SHOP_WHATSAPP==="213000000000"){alert("Please add your shop WhatsApp number in script.js first (SHOP_WHATSAPP).");return;}window.open(`https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent("Hello Roufy dresses! I have a question.")}`,"_blank");});
$("year").textContent=new Date().getFullYear();
renderProducts();renderCart();renderReviews();
