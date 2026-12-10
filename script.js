
// ضع رقم واتسابك هنا بكود مصر ومن غير +
const WHATSAPP_NUMBER = "201507228456";
// بيانات المنتجات
const products = [
  {
    id: 1,
    name: "تيشيرت رجالي أسود",
    category: "رجالي",
    price: 350,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
  },
  {
    id: 2,
    name: "جاكيت رجالي",
    category: "رجالي",
    price: 850,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600"
  },
  {
    id: 3,
    name: "فستان حريمي",
    category: "حريمي",
    price: 650,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600"
  },
  {
    id: 4,
    name: "حذاء رياضي",
    category: "أحذية",
    price: 950,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
  },
  {
    id: 5,
    name: "قميص رجالي",
    category: "رجالي",
    price: 500,
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600"
  },
  {
    id: 6,
    name: "حقيبة حريمي",
    category: "حريمي",
    price: 700,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
  },
  {
    id: 7,
    name: "حذاء كلاسيك",
    category: "أحذية",
    price: 1100,
    image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=600"
  },
  {
    id: 8,
    name: "بلوفر حريمي",
    category: "حريمي",
    price: 550,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600"
  }
];

let cart = JSON.parse(localStorage.getItem("styleCart")) || [];
let favorites = JSON.parse(localStorage.getItem("styleFavorites")) || [];
let currentCategory = "الكل";

const productsGrid = document.getElementById("productsGrid");
const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");

// عرض المنتجات
function renderProducts() {
  const search = document.getElementById("searchInput").value.toLowerCase();

  const filtered = products.filter(product => {
    const matchesCategory =
      currentCategory === "الكل" || product.category === currentCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  productsGrid.innerHTML = filtered.map(product => `
    <div class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <button class="favorite ${favorites.includes(product.id) ? "active" : ""}"
          onclick="toggleFavorite(${product.id})">
          ♥
        </button>
      </div>

      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.category}</p>
        <div class="price">${product.price} جنيه</div>
        <button class="add-cart" onclick="addToCart(${product.id})">
          أضف إلى السلة +
        </button>
      </div>
    </div>
  `).join("");

  if (filtered.length === 0) {
    productsGrid.innerHTML = "<p>مفيش منتجات مطابقة لبحثك.</p>";
  }
}

// إضافة للسلة
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  renderCart();
  alert("تمت إضافة المنتج للسلة ❤️");
}

// المفضلة
function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(item => item !== id);
  } else {
    favorites.push(id);
  }

  localStorage.setItem("styleFavorites", JSON.stringify(favorites));
  renderProducts();
}

// حفظ السلة
function saveCart() {
  localStorage.setItem("styleCart", JSON.stringify(cart));
}

// عرض السلة
function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = total;

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>السلة فارغة حالياً 🛒</p>";
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>${item.price} جنيه</p>

        <div class="quantity">
          <button onclick="changeQuantity(${item.id}, 1)">+</button>
          <span>${item.quantity}</span>
          <button onclick="changeQuantity(${item.id}, -1)">-</button>
          <button class="remove-item" onclick="removeItem(${item.id})">حذف</button>
        </div>
      </div>
    </div>
  `).join("");
}

// تعديل الكمية
function changeQuantity(id, amount) {
  const item = cart.find(p => p.id === id);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    removeItem(id);
    return;
  }

  saveCart();
  renderCart();
}

// حذف منتج
function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  renderCart();
}

// فتح وإغلاق السلة
function openCart() {
  cartPanel.classList.add("active");
  overlay.classList.add("active");
}

function closeCart() {
  cartPanel.classList.remove("active");
  overlay.classList.remove("active");
}

// إتمام الطلب على واتساب
function checkoutWhatsApp() {
  if (cart.length === 0) {
    alert("السلة فارغة!");
    return;
  }

  const customerName = prompt("اكتب اسمك لإتمام الطلب:");

  if (!customerName || !customerName.trim()) {
    alert("من فضلك اكتب اسمك.");
    return;
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  let message = `🛍️ طلب جديد من STYLE HOUSE\n\n`;
  message += `👤 اسم العميل: ${customerName.trim()}\n\n`;
  message += `📦 تفاصيل الطلب:\n`;

  cart.forEach((item, index) => {
    message += `\n${index + 1}. ${item.name}\n`;
    message += `الكمية: ${item.quantity}\n`;
    message += `سعر القطعة: ${item.price} جنيه\n`;
    message += `الإجمالي: ${item.price * item.quantity} جنيه\n`;
  });

  message += `\n💰 إجمالي الطلب: ${total} جنيه\n`;
  message += `شكراً لاختياركم STYLE HOUSE ❤️`;

  const whatsappURL =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");
}

// التصنيفات
document.querySelectorAll(".category").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".category.active").classList.remove("active");
    button.classList.add("active");
    currentCategory = button.dataset.category;
    renderProducts();
  });
});

// البحث
document.getElementById("searchInput").addEventListener("input", renderProducts);

// الأحداث
document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
document.getElementById("checkoutBtn").addEventListener("click", checkoutWhatsApp);
overlay.addEventListener("click", closeCart);

document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("navbar").classList.toggle("active");
});

document.querySelectorAll(".navbar a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navbar").classList.remove("active");
  });
});

document.getElementById("contactWhatsApp").addEventListener("click", event => {
  event.preventDefault();
  window.open(`https://wa.me/${WHATSAPP_NUMBER}`, "_blank");
});

// تشغيل الموقع
renderProducts();
renderCart();
