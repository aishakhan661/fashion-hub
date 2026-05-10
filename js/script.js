
const products = [
    { id: 1, name: "Classic Black Kurta Pajama Set", category: "men", price: 5000, img: "assets/products/men 1.jpg", desc: "Traditional wardrobe with this sophisticated, jet-black Kurta Pajama set, designed for the modern man who appreciates classic elegance with a contemporary edge. Perfect for festive occasions, evening gatherings or formal events, this ensemble effortlessly blends comfort with high-end style." },
    { id: 2, name: "Smart-Casual Sky Blue Shirt & Chino Pants", category: "men", price: 1500, img: "assets/products/men2.jpg", desc: "A crisp powder blue shirt and slim-fit stone chinos is the ultimate go-to for daytime events, upscale brunches, or sunset dinners." },
    { id: 3, name: "Luxury Off-White Indowestern Ensemble", category: "men", price: 5200, img: "assets/products/men 3.jpg", desc: "Step into absolute luxury with this magnificent off-white Indowestern ensemble, meticulously designed for grooms, groomsmen or anyone looking to make a grand statement at a festive celebration." },
    { id: 4, name: "Smart Brown Suit", category: "men", price: 1600, img: "assets/products/men 4.jpg", desc: "Look sharp and feel relaxed with this stylish brown suit. Made for warm weather and sunny days, this outfit combines the classy look of a tailored suit with a comfortable, breezy feel. It is perfect for summer weddings, outdoor parties, or a smart day out." },
    { id: 5, name: "Teal Green Kurta Shalwar with Waistcoat Set", category: "men", price: 2500, img: "assets/products/men 5.jpg", desc: "Make a stylish impression with this elegant, deep teal green traditional outfit. This complete set combines a matching kurta and shalwar with a perfectly coordinated waistcoat. It is an excellent choice for Eid, weddings, family dinners, or any special event where you want to look neat and classic." },
    { id: 6, name: "Beige & Teal Floral 3-Piece Suit", category: "women", price: 4500, img: "assets/products/women 1.png", desc: "Brighten up your daytime wardrobe with this lovely beige and teal three-piece suit. Decorated with a fresh, eye-catching floral print, this outfit is designed to keep you feeling cool, comfortable, and effortlessly stylish. It is perfect for casual outings, daytime get-togethers, or office wear." },
    { id: 7, name: "Deep Teal Embroidered Sharara Set", category: "women", price: 2000, img: "assets/products/women 2.jpg", desc: "Step into the festive season with this breathtaking deep teal-green three-piece sharara set. Decorated with sparkling gold embroidery, this outfit perfectly blends traditional royalty with modern grace. It is a stunning choice for weddings, Eid, festive parties, or family celebrations." },
    { id: 8, name: "Western-Style Aztec Poncho & Bell-Bottom Outfit", category: "women", price: 2500, img: "assets/products/women 3.jpg", desc: "Stay warm and look incredibly stylish with this eye-catching, Western-inspired winter look. This outfit features a beautiful patterned poncho paired with classic black bell-bottom pants. It is the perfect choice for chilly days, outdoor festivals, or a stylish day out in the city." },
    { id: 9, name: "Deep Purple Crop Top & Floral Lehenga Set", category: "women", price: 4700, img: "assets/products/women 4.jpg", desc: "Make a lasting impression with this stunning, modern fusion lehenga set. Combining a richly decorated crop top with a flowing, artistic skirt, this deep purple outfit is a perfect choice for weddings, receptions, evening parties, or any special celebration where you want to stand out." },
    { id: 10, name: "Elegant Crimson Red Crinkle Anarkali Frock", category: "women", price: 2100, img: "assets/products/women 5.jpg", desc: "Turn heads at your next big event with this breathtaking crimson red long frock. Designed with a rich, textured fabric and decorated with bright gold embroidery, this classic Anarkali-style dress is a perfect choice for weddings, receptions, festive dinners, or formal celebrations." },
    { id: 11, name: "Mint Green Embroidered Festive Suit", category: "children", price: 1200, img: "assets/products/kid 1.jpg", desc: "Dress your little one in absolute charm with this beautiful mint green three-piece festive suit. Decorated with shiny gold borders and delicate details, this outfit is designed to keep young girls feeling incredibly comfortable while looking picture-perfect. It is a wonderful choice for Eid, weddings, family parties, or festive events." },
    { id: 12, name: "Rainbow Pastel Party Gown", category: "children", price: 1300, img: "assets/products/kid 2.jpg", desc: "Make your little girl feel like a princess straight out of a fairy tale with this magical rainbow pastel party gown. Featuring a beautiful blend of soft colors and a fun, fluffy design, this dress is perfect for birthday parties, weddings, school events, or any special celebration where she wants to shine." },
    { id: 13, name: "Pastel Blue Waistcoat & Bow Tie Set", category: "children", price: 1100, img: "assets/products/kid 3.jpg", desc: "This three-piece suit for boys features a soft, light pastel blue waistcoat, matching straight-cut trousers with a sharp front crease, and a matching bow tie, all worn over a crisp white long-sleeve shirt. Made from smooth, structured suit material, the V-neck waistcoat has three blue buttons down the center and two small side pockets. Paired with classic brown leather shoes, this tailored outfit offers a very smart, comfortable, and polished look." },
    { id: 14, name: "Golden-Beige Embroidered Sherwani Set", category: "children", price: 1250, img: "assets/products/kid 4.jpg", desc: "This kid's three-piece sherwani set features a structured golden-beige jacket adorned with an all-over traditional damask pattern in gold and soft blue hues. The sherwani is styled with a stiff, high-neck band collar heavily decorated with detailed silver beadwork and embroidery, and showcases a neat center line of round, metallic buttons along with a decorative hanging gold chain on the chest pocket." },
    { id: 15, name: "Rose-Pink Tiered Party Frock", category: "children", price: 1400, img: "assets/products/kid 5.jpg", desc: "This kid's three-piece festive suit features a dusty-rose pink flared frock (kurta) paired with matching wide-leg trousers (gharara) and a soft dupatta drape. The lightweight, sheer-textured shirt is embellished with delicate silver-and-gold floral embroidery" }
];


function getCart() { return JSON.parse(localStorage.getItem("cart")) || []; }
function saveCart(c) { localStorage.setItem("cart", JSON.stringify(c)); }

function addToCart(id) {
    let cart = getCart();
    let p = products.find(item => item.id === id);
    let found = cart.find(i => i.id === id);

    found ? found.qty++ : cart.push({ ...p, qty: 1 });
    saveCart(cart);
    alert(p.name + " added to cart!");
    updateCartCount();
}

function updateCartCount() {
    let el = document.getElementById("cart-count");
    if (!el) return;
    let total = getCart().reduce((a, b) => a + b.qty, 0);
    el.innerText = total;
}


function displayProducts(list) {
    let container = document.getElementById("product-list");
    if (!container) return;

    container.innerHTML = list.map(product => `
        <div class="col-12 col-sm-6 col-lg-4 product-item">
            <div class="card shadow-sm h-100">
                <img src="${product.img}" class="card-img-top product-list-img">
                <div class="card-body text-center">
                    <h6>${product.name}</h6>
                    <p>Rs ${product.price}</p>
                    <a href="product.html?id=${product.id}" class="btn btn-sm btn-primary">View Product</a>
                    <button class="btn btn-sm btn-success" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        </div>
    `).join('');
}

function filterProducts(cat) {
    if (cat === "all") displayProducts(products);
    else displayProducts(products.filter(p => p.category === cat));

    document.querySelectorAll('.list-group-item').forEach(btn => {
        btn.classList.remove('active', 'bg-dark', 'text-white', 'border-dark');
        if (btn.innerText.toLowerCase() === cat.toLowerCase()) {
            btn.classList.add('active', 'bg-dark', 'text-white', 'border-dark');
        }
    });
}


function loadCartPage() {
    let list = document.getElementById("cart-list");
    let totalEl = document.getElementById("total");
    if (!list) return;

    let cart = getCart();
    let total = 0;
    list.innerHTML = "";

    cart.forEach((i, index) => {
        let itemTotal = i.price * i.qty;
        total += itemTotal;
        list.innerHTML += `
            <tr>
                <td class="ps-3">${i.name}</td>
                <td>Rs ${i.price}</td>
                <td>
                    <button class="btn btn-sm btn-outline-secondary" onclick="decreaseQty(${index})">-</button>
                    <span class="mx-2 fw-bold">${i.qty}</span>
                    <button class="btn btn-sm btn-outline-secondary" onclick="increaseQty(${index})">+</button>
                </td>
                <td class="fw-bold">Rs ${itemTotal}</td>
            </tr>`;
    });
    totalEl.innerText = total + " Pkr";
}

function increaseQty(i) { let c = getCart(); c[i].qty++; saveCart(c); loadCartPage(); updateCartCount(); }
function decreaseQty(i) {
    let c = getCart();
    c[i].qty--;
    if (c[i].qty <= 0) c.splice(i, 1);
    saveCart(c);
    loadCartPage();
    updateCartCount();
}


function loadProductDetails() {
    let box = document.getElementById("product-detail");
    if (!box) return;

    let id = Number(new URLSearchParams(window.location.search).get("id"));
    let p = products.find(item => item.id === id);

    if (!p) { box.innerHTML = "<h3>Product not found</h3>"; return; }

    box.innerHTML = `
        <div class="card shadow-lg border-0 overflow-hidden rounded-1rem">
          <div class="row g-0">
            <div class="col-md-6 bg-light d-flex align-items-center justify-content-center p-4 p-md-5">
                <img src="${p.img}" class="img-fluid product-detail-img" alt="${p.name}">
            </div>
            <div class="col-md-6 p-4 p-md-5 bg-white d-flex flex-column">
              
              <div class="d-flex justify-content-between align-items-center mb-3">
                <span class="badge bg-success px-3 py-2 rounded-pill">In Stock</span>
                <span class="text-muted small fw-bold text-uppercase tracking-wide">Category: ${p.category}</span>
              </div>
              
              <h2 class="fw-bold mb-2 display-6">${p.name}</h2>
              
              <div class="price mb-4 product-detail-price">
                Rs ${p.price.toLocaleString()}
              </div>

              <h5 class="fw-bold mb-3 text-dark border-bottom pb-2">Product Description</h5>
              <p class="text-muted mb-4 lh-lg text-1-1rem">
                ${p.desc}
              </p>

              <ul class="list-unstyled text-muted mb-5">
                <li class="mb-2"><i class="bi bi-check-circle-fill text-success me-2"></i> Premium Quality Construction</li>
                <li class="mb-2"><i class="bi bi-check-circle-fill text-success me-2"></i> Highly Durable & Comfortable</li>
                <li class="mb-2"><i class="bi bi-check-circle-fill text-success me-2"></i> Modern Fashion Trend</li>
              </ul>
              
              <div class="d-flex gap-3 mt-auto flex-wrap">
                <button class="btn btn-success btn-lg px-4 flex-grow-1 rounded-pill shadow-sm transition-hover fw-bold" onclick="addToCart(${p.id})">
                  <i class="bi bi-cart-plus me-2"></i> Add to Cart
                </button>
                <a href="products.html" class="btn btn-outline-dark btn-lg px-4 rounded-pill transition-hover fw-bold">
                  <i class="bi bi-arrow-left me-2"></i> Back to Shop
                </a>
              </div>
              
            </div>
          </div>
        </div>`;
}


function printBill() {
    const cart = getCart();
    if (!cart.length) { alert("Cart is empty"); return; }
    let win = window.open("", "_blank");
    win.document.write(`<html><body><h2>Fashion Hub Invoice</h2><hr>`);
    cart.forEach(i => win.document.write(`<p>${i.name} x ${i.qty} = Rs ${i.price * i.qty}</p>`));
    win.document.write(`<hr><h3>Total: Rs ${cart.reduce((a, b) => a + (b.price * b.qty), 0)}</h3></body></html>`);
    win.print();
}


document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
    loadCartPage();
    loadProductDetails();

    if (document.getElementById("product-list")) {
        let cat = new URLSearchParams(window.location.search).get("category");
        if (cat) {
            filterProducts(cat);
        } else {
            filterProducts("all");
        }
    }


    window.addEventListener("storage", (e) => {
        if (e.key === "cart") {
            updateCartCount();
            if (document.getElementById("cart-list")) loadCartPage();
        }
    });
});

function processCheckout(event) {
    event.preventDefault();

    const cart = getCart();
    if (cart.length === 0) {
        alert("Your cart is empty! Please add some products before checking out.");
        window.location.href = "products.html";
        return;
    }

    let alertBox = document.getElementById('checkoutAlert');
    alertBox.classList.remove('d-none');

    document.getElementById('checkoutForm').reset();

    saveCart([]);
    updateCartCount();

    window.scrollTo({ top: 0, behavior: 'smooth' });
}