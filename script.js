/* ========== DATA & STATE ========== */
let cart = [];
let currentCategory = null;

const products = [
  {
    name: "Võ phục vải Sọc",
    category: "Trang Phục Phong Trào",
    image: "images/vải sọc.jpg",
    type: "size",
    options: [
      { label: "100cm", value: "100", price: 150000 },
      { label: "110cm", value: "110", price: 155000 },
      { label: "120cm", value: "120", price: 160000 },
      { label: "130cm", value: "130", price: 165000 },
      { label: "140cm", value: "140", price: 170000 },
      { label: "150cm", value: "150", price: 175000 },
      { label: "160cm", value: "160", price: 180000 },
      { label: "170cm", value: "170", price: 185000 },
      { label: "180cm", value: "180", price: 190000 },
      { label: "190cm", value: "190", price: 195000 },
    ],
  },
  {
    name: "Võ phục vải Kaki",
    category: "Trang Phục Phong Trào",
    image: "images/vải kaki.jpg",
    type: "size",
    options: [
      { label: "100cm", value: "100", price: 150000 },
      { label: "110cm", value: "110", price: 155000 },
      { label: "120cm", value: "120", price: 160000 },
      { label: "130cm", value: "130", price: 165000 },
      { label: "140cm", value: "140", price: 170000 },
      { label: "150cm", value: "150", price: 175000 },
      { label: "160cm", value: "160", price: 180000 },
      { label: "170cm", value: "170", price: 185000 },
      { label: "180cm", value: "180", price: 190000 },
      { label: "190cm", value: "190", price: 195000 },
    ],
  },
  {
    name: "Võ phục vải Kim Cương",
    category: "Trang Phục Phong Trào",
    image: "images/vải kim cương.jpg",
    type: "size",
    options: [
      { label: "100cm", value: "100", price: 190000 },
      { label: "110cm", value: "110", price: 195000 },
      { label: "120cm", value: "120", price: 200000 },
      { label: "130cm", value: "130", price: 210000 },
      { label: "140cm", value: "140", price: 215000 },
      { label: "150cm", value: "150", price: 220000 },
      { label: "160cm", value: "160", price: 225000 },
      { label: "170cm", value: "170", price: 230000 },
      { label: "180cm", value: "180", price: 235000 },
      { label: "190cm", value: "190", price: 240000 },
    ],
  },
  {
    name: "Võ phục MOOTO KIM CƯƠNG",
    category: "Trang Phục Đai Đen",
    image: "images/Mooto kim cương.jpg",
    type: "size",
    // === ĐÃ THÊM TRƯỜNG 'collar' CHO VÕ PHỤC ĐAI ĐEN ===
    collar: [
      { label: "Cổ Đen", value: "Cổ Đen" },
      { label: "Cổ Đỏ Đen", value: "Cổ Đỏ Đen" },
    ],
    // ====================================================
    options: [
      { label: "120cm", value: "120", price: 450000 },
      { label: "130cm", value: "130", price: 450000 },
      { label: "140cm", value: "140", price: 450000 },
      { label: "150cm", value: "150", price: 450000 },
      { label: "160cm", value: "160", price: 450000 },
      { label: "170cm", value: "170", price: 450000 },
      { label: "180cm", value: "180", price: 450000 },
      { label: "190cm", value: "190", price: 450000 },
    ],
  },
  {
    name: "Võ phục KWON SỌC VAI",
    category: "Trang Phục Đai Đen",
    image: "images/kwon sọc vai.jpg",
    type: "size",
    // === ĐÃ THÊM TRƯỜNG 'collar' CHO VÕ PHỤC ĐAI ĐEN ===
    collar: [
      { label: "Cổ Đen", value: "Cổ Đen" },
      { label: "Cổ Đỏ Đen", value: "Cổ Đỏ Đen" },
    ],
    // ====================================================
    options: [
      { label: "140cm", value: "140", price: 380000 },
      { label: "150cm", value: "150", price: 380000 },
      { label: "160cm", value: "160", price: 380000 },
      { label: "170cm", value: "170", price: 380000 },
      { label: "180cm", value: "180", price: 380000 },
    ],
  },
  {
    name: "Võ phục MOOTO FULL ĐEN",
    category: "Trang Phục Đai Đen",
    image: "images/mootofull.jpg",
    type: "size",
    // === ĐÃ THÊM TRƯỜNG 'collar' CHO VÕ PHỤC ĐAI ĐEN ===
    collar: [
      { label: "Cổ Đen", value: "Cổ Đen" },
      { label: "Cổ Đỏ Đen", value: "Cổ Đỏ Đen" },
    ],
    // ====================================================
    options: [
      { label: "140cm", value: "140", price: 380000 },
      { label: "150cm", value: "150", price: 380000 },
      { label: "160cm", value: "160", price: 380000 },
      { label: "170cm", value: "170", price: 380000 },
      { label: "180cm", value: "180", price: 380000 },
    ],
  },
  {
    name: "Võ phục Quyền ADDIAS ",
    category: "Trang Phục Đai Đen",
    image: "images/quyenaddias.jpg",
    type: "size",
    // === ĐÃ THÊM TRƯỜNG 'collar' CHO VÕ PHỤC ĐAI ĐEN ===
    collar: [
      { label: "Cổ Đen", value: "Cổ Đen" },
      { label: "Cổ Đỏ Đen", value: "Cổ Đỏ Đen" },
    ],
    // ====================================================
    options: [
      { label: "140cm", value: "140", price: 480000 },
      { label: "150cm", value: "150", price: 480000 },
      { label: "160cm", value: "160", price: 480000 },
      { label: "170cm", value: "170", price: 480000 },
      { label: "180cm", value: "180", price: 480000 },
    ],
  },
  {
    name: "Võ phục Quyền MOOTO ",
    category: "Trang Phục Đai Đen",
    image: "images/quyenmooto.jpg",
    type: "size",
    // === ĐÃ THÊM TRƯỜNG 'collar' CHO VÕ PHỤC ĐAI ĐEN ===
    collar: [
      { label: "Cổ Đen", value: "Cổ Đen" },
      { label: "Cổ Đỏ Đen", value: "Cổ Đỏ Đen" },
    ],
    // ====================================================
    options: [
      { label: "140cm", value: "140", price: 480000 },
      { label: "150cm", value: "150", price: 480000 },
      { label: "160cm", value: "160", price: 480000 },
      { label: "170cm", value: "170", price: 480000 },
      { label: "180cm", value: "180", price: 480000 },
    ],
  },

  {
    name: "Võ phục JICALICU",
    category: "Trang Phục Đai Đen",
    image: "images/jicalicu.jpg",
    type: "size",
    // === ĐÃ THÊM TRƯỜNG 'collar' CHO VÕ PHỤC ĐAI ĐEN ===
    collar: [
      { label: "Cổ Đen", value: "Cổ Đen" },
      { label: "Cổ Đỏ Đen", value: "Cổ Đỏ Đen" },
    ],
    // ====================================================
    options: [
      { label: "130cm", value: "130", price: 450000 },
      { label: "140cm", value: "140", price: 450000 },
      { label: "150cm", value: "150", price: 450000 },
      { label: "160cm", value: "160", price: 450000 },
      { label: "170cm", value: "170", price: 450000 },
      { label: "180cm", value: "180", price: 450000 },
      { label: "190cm", value: "190", price: 450000 },
    ],
  },
  {
    name: "Võ phục Quyền KWON",
    category: "Trang Phục Đai Đen",
    image: "images/quyenkwon.jpg",
    type: "size",
    // === ĐÃ THÊM TRƯỜNG 'collar' CHO VÕ PHỤC ĐAI ĐEN ===
    collar: [
      { label: "Cổ Đen", value: "Cổ Đen" },
      { label: "Cổ Đỏ Đen", value: "Cổ Đỏ Đen" },
    ],
    // ====================================================
    options: [
      { label: "110cm", value: "110", price: 380000 },
      { label: "120cm", value: "120", price: 380000 },
      { label: "130cm", value: "130", price: 380000 },
      { label: "140cm", value: "140", price: 380000 },
      { label: "150cm", value: "150", price: 380000 },
      { label: "160cm", value: "160", price: 380000 },
      { label: "170cm", value: "170", price: 380000 },
      { label: "180cm", value: "180", price: 380000 },
      { label: "190cm", value: "190", price: 380000 },
    ],
  },
  {
    name: "Võ phục ADDIAS SIÊU NHẸ",
    category: "Trang Phục Đai Đen",
    image: "images/addias.jpg",
    type: "size",
    // === ĐÃ THÊM TRƯỜNG 'collar' CHO VÕ PHỤC ĐAI ĐEN ===
    collar: [
      { label: "Cổ Đen", value: "Cổ Đen" },
      { label: "Cổ Đỏ Đen", value: "Cổ Đỏ Đen" },
    ],
    // ====================================================
    options: [
      { label: "120cm", value: "120", price: 700000 },
      { label: "130cm", value: "130", price: 700000 },
      { label: "140cm", value: "140", price: 700000 },
      { label: "150cm", value: "150", price: 700000 },
      { label: "160cm", value: "160", price: 700000 },
      { label: "170cm", value: "170", price: 700000 },
      { label: "180cm", value: "180", price: 700000 },
      { label: "190cm", value: "190", price: 700000 },
    ],
  },
  {
    name: "Võ phục KWON TÀ DÀI",
    category: "Trang Phục Đai Đen",
    image: "images/kwontadai.jpg",
    type: "size",
    // === ĐÃ THÊM TRƯỜNG 'collar' CHO VÕ PHỤC ĐAI ĐEN ===
    collar: [
      { label: "Cổ Đen", value: "Cổ Đen" },
      { label: "Cổ Đỏ Đen", value: "Cổ Đỏ Đen" },
    ],
    // ====================================================
    options: [
      { label: "110cm", value: "110", price: 500000 },
      { label: "120cm", value: "120", price: 500000 },
      { label: "130cm", value: "130", price: 500000 },
      { label: "140cm", value: "140", price: 500000 },
      { label: "150cm", value: "150", price: 500000 },
      { label: "160cm", value: "160", price: 500000 },
      { label: "170cm", value: "170", price: 500000 },
      { label: "180cm", value: "180", price: 500000 },
      { label: "190cm", value: "190", price: 500000 },
    ],
  },
  {
    name: "Võ phục KWON KIM CƯƠNG SIÊU NHẸ",
    category: "Trang Phục Đai Đen",
    image: "images/kwonluoinhe.jpg",
    type: "size",
    // === ĐÃ THÊM TRƯỜNG 'collar' CHO VÕ PHỤC ĐAI ĐEN ===
    collar: [
      { label: "Cổ Đen", value: "Cổ Đen" },
      { label: "Cổ Đỏ Đen", value: "Cổ Đỏ Đen" },
    ],
    // ====================================================
    options: [
      { label: "120cm", value: "120", price: 550000 },
      { label: "130cm", value: "130", price: 550000 },
      { label: "140cm", value: "140", price: 550000 },
      { label: "150cm", value: "150", price: 550000 },
      { label: "160cm", value: "160", price: 550000 },
      { label: "170cm", value: "170", price: 550000 },
      { label: "180cm", value: "180", price: 550000 },
    ],
  },
  {
    name: "BHTC KWON",
    price: 250000,
    category: "Dụng Cụ – Phụ Kiện",
    image: "images/kwon.jpg",
    type: "size",
    options: [
      { label: "S", value: "S" },
      { label: "M", value: "M" },
      { label: "L", value: "L" },
      { label: "XL", value: "XL" },
    ],
  },
  {
    name: "GĂNG TAY KWON",
    price: 250000,
    category: "Dụng Cụ – Phụ Kiện",
    image: "images/kwontay.jpg",
    type: "size",
    options: [
      { label: "S", value: "S" },
      { label: "M", value: "M" },
      { label: "L", value: "L" },
      { label: "XL", value: "XL" },
    ],
  },
  {
    name: "GIÁP KWON",
    price: 220000,
    category: "Dụng Cụ – Phụ Kiện",
    image: "images/giapkwon.jpg",
    type: "size",
    options: [
      { label: "S", value: "S" },
      { label: "M", value: "M" },
      { label: "L", value: "L" },
      { label: "XL", value: "XL" },
    ],
  },
  {
    name: "GIÁP CHẤM BI",
    price: 205000,
    category: "Dụng Cụ – Phụ Kiện",
    image: "images/giapbi.jpg",
    type: "size",
    options: [
      { label: "S", value: "S" },
      { label: "M", value: "M" },
      { label: "L", value: "L" },
      { label: "XL", value: "XL" },
    ],
  },
  {
    name: "NÓN KWON",
    price: 300000,
    category: "Dụng Cụ – Phụ Kiện",
    image: "images/non.jpg",
    type: "size",
    collar: [
      { label: "Màu xanh", value: "Màu xanh" },
      { label: "Màu đỏ", value: "Màu đỏ" },
    ],
    options: [
      { label: "S", value: "S" },
      { label: "M", value: "M" },
      { label: "L", value: "L" },
      { label: "XL", value: "XL" },
    ],
  },
  {
    name: "VỢT KWON",
    price: 130000,
    category: "Dụng Cụ – Phụ Kiện",
    image: "images/votkwon.jpg",
    type: "size",
    options: [
      { label: "S", value: "S" },
      { label: "M", value: "M" },
      { label: "L", value: "L" },
      { label: "XL", value: "XL" },
    ],
  },
  {
    name: "BẢO VỆ MU CHÂN KWON",
    price: 150000,
    category: "Dụng Cụ – Phụ Kiện",
    image: "images/muchan.jpg",
    type: "size",
    options: [
      { label: "S", value: "S" },
      { label: "M", value: "M" },
      { label: "L", value: "L" },
      { label: "XL", value: "XL" },
    ],
  },
  {
    name: "BHTC MOOTO",
    price: 550000,
    category: "Dụng Cụ – Phụ Kiện",
    image: "images/moto.jpg",
    type: "size",
    options: [
      { label: "S", value: "S" },
      { label: "M", value: "M" },
      { label: "L", value: "L" },
      { label: "XL", value: "XL" },
    ],
  },
  {
    name: "GĂNG TAY MOOTO",
    price: 350000,
    category: "Dụng Cụ – Phụ Kiện",
    image: "images/mototay.jpg",
    type: "size",
    options: [
      { label: "S", value: "S" },
      { label: "M", value: "M" },
      { label: "L", value: "L" },
      { label: "XL", value: "XL" },
    ],
  },
  {
    name: "Đai Taekwondo",
    price: 25000,
    category: "Dụng Cụ – Phụ Kiện",
    image: "images/đai.jpg",
    type: "color",
    options: [
      { label: "Trắng", value: "Trắng" },
      { label: "Vàng", value: "Vàng" },
      { label: "Xanh", value: "Xanh" },
      { label: "Đỏ", value: "Đỏ" },
      { label: "Cam", value: "Cam" },
      { label: "Tím", value: "Tím" },
    ],
  },
];

const NO_IMAGE_PATH = "images/no-image.jpg";

/* ========== BOOTSTRAP ========== */
document.addEventListener("DOMContentLoaded", () => {
  loadCart();
  setupEventListeners();
  setupDarkMode();
  resetProductDisplay();
});

/* ========== EVENTS ========== */
function setupEventListeners() {
  const checkoutBtn = document.querySelector(".checkout-button");
  if (checkoutBtn) checkoutBtn.addEventListener("click", placeOrder);

  // Toggle danh mục
  document.querySelectorAll(".category-btn").forEach((button) => {
    button.addEventListener("click", (event) => {
      const category = event.target.dataset.category;
      if (category === currentCategory) {
        resetProductDisplay();
        event.target.classList.remove("active");
        currentCategory = null;
      } else {
        renderProducts(category);
        document
          .querySelectorAll(".category-btn")
          .forEach((btn) => btn.classList.remove("active"));
        event.target.classList.add("active");
        currentCategory = category;
      }
    });
  });

  // Click / change trong khu vực sản phẩm & giỏ hàng
  document.querySelector(".product-grid").addEventListener("click", (event) => {
    if (event.target.classList.contains("add-to-cart-btn")) {
      const productDiv = event.target.closest(".product");
      const productName = productDiv.dataset.name;
      const sizeSelect = productDiv.querySelector(".size-select");
      // === LẤY THÊM TÙY CHỌN CỔ (COLLAR) ===
      const collarSelect = productDiv.querySelector(".collar-select");
      // ======================================
      const qtyInput = productDiv.querySelector(".qty-input");
      const productData = products.find((p) => p.name === productName);

      let finalPrice = productData.price;
      let size = sizeSelect.value;
      // === LẤY GIÁ TRỊ CỔ ===
      let collar = collarSelect ? collarSelect.value : "";
      // =======================

      if (!size) {
        alert("Vui lòng chọn size/màu trước khi thêm vào giỏ!");
        return;
      }
      // === KIỂM TRA BẮT BUỘC CHỌN CỔ NẾU CÓ TÙY CHỌN ===
      if (collarSelect && !collar) {
        alert("Vui lòng chọn loại cổ trước khi thêm vào giỏ!");
        return;
      }
      // ================================================

      const selectedOption = productData.options.find(
        (opt) => opt.value === size
      );
      if (selectedOption && selectedOption.price) {
        finalPrice = selectedOption.price;
      } else if (selectedOption && productData.price) {
        finalPrice = productData.price;
      }

      // === TẠO MÔ TẢ GỘP (NAME + COLLAR) ===
      const itemDescription = collar
        ? `${productName} (${collar})`
        : productName;
      // ======================================

      // === TRUYỀN ITEMDESCRIPTION VÀO HÀM ADDOCART ===
      addToCart(itemDescription, finalPrice, size, parseInt(qtyInput.value));
      // ==============================================
    }
  });

  document
    .querySelector(".product-grid")
    .addEventListener("change", (event) => {
      if (event.target.classList.contains("size-select"))
        updatePrice(event.target);
    });

  document.getElementById("cartTable").addEventListener("click", (event) => {
    if (event.target.classList.contains("remove-item-btn")) {
      const index = event.target.dataset.index;
      removeItem(index);
    }
  });

  document.getElementById("cartTable").addEventListener("change", (event) => {
    if (event.target.classList.contains("qty-input-cart")) {
      const index = event.target.dataset.index;
      updateQty(index, event.target.value);
    }
  });
}

/* ========== UI HELPERS ========== */
function resetProductDisplay() {
  const productGrid = document.querySelector(".product-grid");
  productGrid.innerHTML = `<p class="initial-message">Vui lòng chọn một danh mục để xem sản phẩm.</p>`;
}

function setupDarkMode() {
  const toggleButton = document.getElementById("mode-toggle");
  const body = document.body;
  const currentMode = localStorage.getItem("mode") || "light";

  if (currentMode === "dark") {
    body.classList.add("dark-mode");
    toggleButton.textContent = "☀";
  } else {
    body.classList.remove("dark-mode");
    toggleButton.textContent = "🌙";
  }

  toggleButton.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    let mode = "light";
    if (body.classList.contains("dark-mode")) {
      mode = "dark";
      toggleButton.textContent = "☀";
    } else {
      toggleButton.textContent = "🌙";
    }
    localStorage.setItem("mode", mode);
  });
}

/* ========== PRODUCTS ========== */
// === ĐÃ SỬA HÀM RENDERPRODUCTS ĐỂ HIỂN THỊ TÙY CHỌN CỔ ===
function renderProducts(category) {
  const productGrid = document.querySelector(".product-grid");
  productGrid.innerHTML = "";

  const filteredProducts = products.filter((p) => p.category === category);

  if (filteredProducts.length === 0) {
    productGrid.innerHTML = `<p class="initial-message">Không có sản phẩm nào trong danh mục này.</p>`;
    return;
  }

  filteredProducts.forEach((product) => {
    const productDiv = document.createElement("div");
    productDiv.className = "product";
    productDiv.dataset.name = product.name;

    // TẠO DROPDOWN SIZE/MÀU (type)
    let optionsHtml = `<option value="">--Chọn ${
      product.type === "size" ? "size" : "màu"
    }--</option>`;
    optionsHtml += product.options
      .map(
        (opt) =>
          `<option value="${opt.value}" data-price="${
            opt.price || product.price || ""
          }">${opt.label}</option>`
      )
      .join("");

    // TẠO DROPDOWN CỔ (collar) NẾU CÓ
    let collarHtml = "";
    if (product.collar) {
      let collarOptions = product.collar
        .map((opt) => `<option value="${opt.value}">${opt.label}</option>`)
        .join("");

      collarHtml = `
            <label>Loại Cổ:
                <select class="collar-select">
                    <option value="">--Chọn loại cổ--</option>
                    ${collarOptions}
                </select>
            </label>
        `;
    }

    let priceDisplayInitial = "";
    let displayStyle = "none";

    if (product.price && !product.options.some((opt) => opt.price)) {
      priceDisplayInitial = `Giá: ${product.price.toLocaleString()}đ`;
      displayStyle = "block";
    }

    productDiv.innerHTML = `
      <img src="${product.image || NO_IMAGE_PATH}" alt="${
      product.name
    }" onerror="this.onerror=null;this.src='${NO_IMAGE_PATH}';"/>
      <strong>${product.name}</strong><br />
      
      ${collarHtml} <label>${product.type === "size" ? "Size" : "Màu"}:
        <select class="size-select">
          ${optionsHtml}
        </select>
      </label>
      <span class="price-display" style="display: ${displayStyle}">${priceDisplayInitial}</span>
      <label>Số lượng:
        <input type="number" class="qty-input" value="1" min="1" />
      </label>
      <button class="add-to-cart-btn">Thêm vào giỏ</button>
    `;
    productGrid.appendChild(productDiv);
  });
}
// =========================================================================

/* ========== PRICE / CART ========== */
function updatePrice(selectElement) {
  const productDiv = selectElement.closest(".product");
  const priceDisplay = productDiv.querySelector(".price-display");
  const productName = productDiv.dataset.name;
  const productData = products.find((p) => p.name === productName);
  const selectedOption = selectElement.options[selectElement.selectedIndex];
  const selectedValue = selectedOption.value;

  if (selectedValue) {
    const price = selectedOption.getAttribute("data-price");
    if (price) {
      priceDisplay.textContent = `Giá: ${parseInt(price).toLocaleString()}đ`;
      priceDisplay.style.display = "block";
    } else if (productData.price) {
      priceDisplay.textContent = `Giá: ${productData.price.toLocaleString()}đ`;
      priceDisplay.style.display = "block";
    } else {
      priceDisplay.textContent = "";
      priceDisplay.style.display = "none";
    }
  } else {
    if (productData.price && !productData.options.some((opt) => opt.price)) {
      priceDisplay.textContent = `Giá: ${productData.price.toLocaleString()}đ`;
      priceDisplay.style.display = "block";
    } else {
      priceDisplay.textContent = "";
      priceDisplay.style.display = "none";
    }
  }
}

function addToCart(name, price, size, qty) {
  // Logic kiểm tra đã được chuyển lên setupEventListeners
  if (qty <= 0 || isNaN(qty)) {
    alert("Số lượng phải lớn hơn 0!");
    return;
  }

  let found = false;
  // SỬA: Kiểm tra tên sản phẩm đã bao gồm chi tiết cổ (nếu có)
  for (let item of cart) {
    if (item.name === name && item.size === size) {
      item.qty += qty;
      found = true;
      break;
    }
  }
  if (!found) cart.push({ name, price, size, qty });

  saveCart();
  renderCart();
  showToast("Đã thêm vào giỏ hàng");

  // Hiệu ứng bounce cho khối giỏ hàng
  const cartEl = document.querySelector(".cart");
  if (cartEl) {
    cartEl.classList.add("animate");
    setTimeout(() => cartEl.classList.remove("animate"), 500);
  }
}

/* RENDER CART: giữ table nhưng footer là 1 ô chứa "Tổng cộng: XXXđ" (1 dòng) */
function renderCart() {
  const table = document.getElementById("cartTable");
  let tableHTML = `
    <thead>
      <tr>
        <th>Sản phẩm</th>
        <th>Size/Màu</th>
        <th>Số lượng</th>
        <th>Thành tiền</th>
        <th>Xóa</th>
      </tr>
    </thead>
    <tbody>
  `;
  let total = 0;

  if (cart.length === 0) {
    tableHTML += `<tr><td colspan="5">Giỏ hàng trống.</td></tr>`;
  } else {
    cart.forEach((item, index) => {
      tableHTML += `<tr>
        <td>${item.name}</td>
        <td>${item.size}</td>
        <td><input type="number" class="qty-input-cart" data-index="${index}" value="${
        item.qty
      }" min="1"></td>
        <td>${(item.price * item.qty).toLocaleString()}đ</td>
        <td><button class="remove-item-btn" data-index="${index}">🗑</button></td>
      </tr>`;
      total += item.price * item.qty;
    });
  }

  tableHTML += `
    </tbody>
    <tfoot>
      <tr class="cart-total-row">
        <td colspan="5">Tổng cộng: ${total.toLocaleString()}đ</td>
      </tr>
    </tfoot>
  `;
  table.innerHTML = tableHTML;
}

/* Cập nhật số lượng */
function updateQty(index, newQty) {
  const parsed = parseInt(newQty);
  cart[index].qty = isNaN(parsed) || parsed <= 0 ? 1 : parsed;
  saveCart();
  renderCart();
}

/* XÓA - có xác nhận */
function removeItem(index) {
  const idx = parseInt(index);
  if (!confirm("Bạn có chắc chắn muốn xóa sản phẩm này khỏi giỏ hàng?")) return;
  cart.splice(idx, 1);
  saveCart();
  renderCart();
}

/* ========== PLACE ORDER (morph + yin-yang + gửi dữ liệu) ========== */
function placeOrder() {
  if (cart.length === 0) {
    alert("Giỏ hàng trống!");
    return;
  }

  const customerName = document.getElementById("customerName").value;
  if (!customerName) {
    alert("Vui lòng nhập Họ và Tên!");
    return;
  }

  // Nút đặt hàng (existing .checkout-button)
  const orderBtn = document.querySelector(".checkout-button");
  if (orderBtn) {
    orderBtn.disabled = true;
    orderBtn.classList.remove("success");
    orderBtn.classList.add("loading");
    // chèn yin-yang spinner element
    orderBtn.innerHTML = '<span class="btn-spinner" aria-hidden="true"></span>';
  }

  // Hiển thị overlay popup xử lý
  document.getElementById("overlay").style.display = "flex";
  const countdown = document.getElementById("countdown");
  const orderResult = document.getElementById("orderResult");
  countdown.innerHTML =
    '<h2 style="color: #FFC107;">🚀 Đang gửi yêu cầu...</h2>';
  orderResult.innerHTML = "";

  const googleSheetUrl =
    "https://script.google.com/macros/s/AKfycbyvk8Gyd7BzbCK29BMeam6UshXGdOoZ3-0oQWEj_jYNzvHmqKpZ2-TPLMtbP1JfkCWg9w/exec";

  const orderData = {
    customerName: customerName,
    cart: cart,
    total: cart.reduce((sum, item) => sum + item.price * item.qty, 0),
  };

  // Gửi dữ liệu (giữ mode: "no-cors" như bạn đang dùng)
  fetch(googleSheetUrl, {
    method: "POST",
    mode: "no-cors",
    cache: "no-cache",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(orderData),
  })
    .then(() => {
      // nút: loading -> success
      if (orderBtn) {
        orderBtn.classList.remove("loading");
        orderBtn.classList.add("success");
        orderBtn.innerHTML = "✅";
      }

      // Hiển thị kết quả ngay lập tức (giữ logic gốc)
      let result =
        "<div class='success' style='font-size: 28px; color: #2e7d32; font-weight: bold;'>✅ ĐẶT HÀNG THÀNH CÔNG!</div><br>";
      result += "<h4>Thông tin người đặt:</h4>";
      result += `<p><strong>Tên:</strong> ${customerName}</p>`;
      result += "<h4>Chi tiết đơn hàng:</h4>";
      result +=
        "<table border='1' style='width:100%; border-collapse:collapse;'><thead><tr><th>Sản phẩm</th><th>Size/Màu</th><th>SL</th><th>Thành tiền</th></tr></thead><tbody>";
      let total = 0;
      cart.forEach((item) => {
        result += `<tr><td>${item.name}</td><td>${item.size}</td><td>${
          item.qty
        }</td><td>${(item.price * item.qty).toLocaleString()}đ</td></tr>`;
        total += item.price * item.qty;
      });
      result += `</tbody><tfoot><tr><td colspan='3' style='text-align:right;font-weight:bold;'>Tổng cộng:</td><td><b>${total.toLocaleString()}đ</b></td></tr></tfoot></table>`;

      countdown.innerHTML = "";
      orderResult.innerHTML = result;

      // Reset giỏ hàng + form
      cart = [];
      saveCart();
      renderCart();
      document.getElementById("customerName").value = "";

      document
        .querySelectorAll(".category-btn")
        .forEach((btn) => btn.classList.remove("active"));
      resetProductDisplay();
      currentCategory = null;

      // Giữ trạng thái check 1.5s rồi trả nút về mặc định
      setTimeout(() => {
        if (orderBtn) {
          orderBtn.classList.remove("success");
          orderBtn.disabled = false;
          orderBtn.innerHTML = '<span class="btn-label">Đặt hàng</span>';
        }
      }, 1500);

      // Ẩn overlay sau 4s
      setTimeout(() => {
        document.getElementById("overlay").style.display = "none";
      }, 4000);
    })
    .catch((error) => {
      console.error("❌ Lỗi khi gửi dữ liệu:", error);
      countdown.innerHTML =
        "<h2 style='color: #d32f2f;'>❌ LỖI KẾT NỐI! Vui lòng thử lại.</h2>";
      orderResult.innerHTML = "";

      // trả nút về trạng thái ban đầu
      if (orderBtn) {
        orderBtn.classList.remove("loading");
        orderBtn.disabled = false;
        orderBtn.innerHTML = '<span class="btn-label">Đặt hàng</span>';
      }

      setTimeout(() => {
        document.getElementById("overlay").style.display = "none";
      }, 3000);
    });
}

/* ========== STORAGE ========== */
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}
function loadCart() {
  const data = localStorage.getItem("cart");
  if (data) cart = JSON.parse(data);
  renderCart();
}

/* ========== UTIL ========== */
function showToast(msg) {
  const t = document.createElement("div");
  t.className = "toast";
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2000);
}
