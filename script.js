// script.js - KOHA Badminton Store - JAVASCRIPT CHUNG CHO TẤT CẢ TRANG
// ĐÃ CẬP NHẬT: Lưu giỏ hàng vào localStorage, số tài khoản 3668132005 - NGUYEN DANG KHOA

// Product Data với đường dẫn ảnh local và thông số kỹ thuật
const products = [
    // YONEX (8)
    { 
        id: 'y1', 
        name: 'Nanoflare 800', 
        brand: 'Yonex', 
        price: 4350000, 
        desc: 'siêu nhẹ, công lực',
        image: 'images/yonex/nanoflare800.jpg',
        specs: {
            weight: '4U (83g)',
            balance: 'Đầu nhẹ',
            stiffness: 'Cứng',
            maxTension: '28 lbs',
            material: 'HM Graphite + NANOFLARE',
            madeIn: 'Japan'
        }
    },
    { 
        id: 'y2', 
        name: 'Astrox 99 Pro', 
        brand: 'Yonex', 
        price: 5200000, 
        desc: 'tấn công thượng thừa',
        image: 'images/yonex/astrox99-pro.jpg',
        specs: {
            weight: '3U (88g)',
            balance: 'Đầu nặng',
            stiffness: 'Rất cứng',
            maxTension: '29 lbs',
            material: 'HM Graphite + VOLUME CUT',
            madeIn: 'Japan'
        }
    },
    { 
        id: 'y3', 
        name: 'Astrox 77', 
        brand: 'Yonex', 
        price: 3750000, 
        desc: 'cân bằng, dễ chơi',
        image: 'images/yonex/astrox77.jpg',
        specs: {
            weight: '4U (83g)',
            balance: 'Cân bằng',
            stiffness: 'Trung bình',
            maxTension: '27 lbs',
            material: 'Graphite + Tungsten',
            madeIn: 'Taiwan'
        }
    },
    { 
        id: 'y4', 
        name: 'Arcsaber 11 Pro', 
        brand: 'Yonex', 
        price: 4150000, 
        desc: 'điêu luyện lưới',
        image: 'images/yonex/arcsaber11-pro.jpg',
        specs: {
            weight: '4U (83g)',
            balance: 'Hơi nặng đầu',
            stiffness: 'Cứng',
            maxTension: '28 lbs',
            material: 'HM Graphite + POCKETING BOOSTER',
            madeIn: 'Japan'
        }
    },
    { 
        id: 'y5', 
        name: 'Nanoflare 700', 
        brand: 'Yonex', 
        price: 2980000, 
        desc: 'tốc độ, chinh phục',
        image: 'images/yonex/nanoflare700.jpg',
        specs: {
            weight: '5U (78g)',
            balance: 'Đầu nhẹ',
            stiffness: 'Trung bình',
            maxTension: '26 lbs',
            material: 'Graphite + NANOFLARE',
            madeIn: 'Taiwan'
        }
    },
    { 
        id: 'y6', 
        name: 'Astrox 88D Pro', 
        brand: 'Yonex', 
        price: 4950000, 
        desc: 'chuyên công cầu',
        image: 'images/yonex/astrox88d-pro.jpg',
        specs: {
            weight: '4U (83g)',
            balance: 'Đầu nặng',
            stiffness: 'Cứng',
            maxTension: '28 lbs',
            material: 'HM Graphite + VOLUME CUT',
            madeIn: 'Japan'
        }
    },
    { 
        id: 'y7', 
        name: 'Duora Z-Strike', 
        brand: 'Yonex', 
        price: 5400000, 
        desc: 'hổ báo, uy lực',
        image: 'images/yonex/duora-z-strike.jpg',
        specs: {
            weight: '3U (88g)',
            balance: 'Đầu nặng',
            stiffness: 'Rất cứng',
            maxTension: '29 lbs',
            material: 'HM Graphite + NANOMETRIC',
            madeIn: 'Japan'
        }
    },
    { 
        id: 'y8', 
        name: 'Voltric LD Force', 
        brand: 'Yonex', 
        price: 3600000, 
        desc: 'cảm giác đặc biệt',
        image: 'images/yonex/voltric-ld-force.jpg',
        specs: {
            weight: '4U (83g)',
            balance: 'Đầu nặng',
            stiffness: 'Cứng',
            maxTension: '27 lbs',
            material: 'Graphite + Tungsten',
            madeIn: 'Taiwan'
        }
    },
    
    // LINING (7)
    { 
        id: 'l1', 
        name: 'Aeronaut 7000', 
        brand: 'Lining', 
        price: 4700000, 
        desc: 'công nghệ turbo',
        image: 'images/lining/aeronaut7000.jpg',
        specs: {
            weight: '3U (87g)',
            balance: 'Cân bằng',
            stiffness: 'Cứng',
            maxTension: '30 lbs',
            material: 'Carbon + Aerotec',
            madeIn: 'China'
        }
    },
    { 
        id: 'l2', 
        name: 'Turbo Charging 75', 
        brand: 'Lining', 
        price: 3900000, 
        desc: 'nhanh nhạy',
        image: 'images/lining/turbo-charging75.jpg',
        specs: {
            weight: '4U (82g)',
            balance: 'Đầu nhẹ',
            stiffness: 'Trung bình',
            maxTension: '28 lbs',
            material: 'Carbon + Bionic',
            madeIn: 'China'
        }
    },
    { 
        id: 'l3', 
        name: 'Windstorm 72', 
        brand: 'Lining', 
        price: 2290000, 
        desc: 'nhẹ, phông thủ',
        image: 'images/lining/windstorm72.jpg',
        specs: {
            weight: '5U (75g)',
            balance: 'Đầu nhẹ',
            stiffness: 'Mềm',
            maxTension: '26 lbs',
            material: 'Carbon',
            madeIn: 'China'
        }
    },
    { 
        id: 'l4', 
        name: 'Woods N80-II', 
        brand: 'Lining', 
        price: 6250000, 
        desc: 'siêu cứng, siêu mạnh',
        image: 'images/lining/woods-n80-ii.jpg',
        specs: {
            weight: '3U (88g)',
            balance: 'Đầu nặng',
            stiffness: 'Rất cứng',
            maxTension: '32 lbs',
            material: 'Carbon + Nanotechnology',
            madeIn: 'China'
        }
    },
    { 
        id: 'l5', 
        name: 'Halbertec 9000', 
        brand: 'Lining', 
        price: 5050000, 
        desc: 'cân bằng lực',
        image: 'images/lining/halbertec9000.jpg',
        specs: {
            weight: '4U (83g)',
            balance: 'Cân bằng',
            stiffness: 'Cứng',
            maxTension: '29 lbs',
            material: 'Carbon + Halbertec',
            madeIn: 'China'
        }
    },
    { 
        id: 'l6', 
        name: 'BladeX 700', 
        brand: 'Lining', 
        price: 2850000, 
        desc: 'linh hoạt',
        image: 'images/lining/bladex700.jpg',
        specs: {
            weight: '4U (82g)',
            balance: 'Cân bằng',
            stiffness: 'Trung bình',
            maxTension: '27 lbs',
            material: 'Carbon',
            madeIn: 'China'
        }
    },
    { 
        id: 'l7', 
        name: 'Aeronaut 8000', 
        brand: 'Lining', 
        price: 4350000, 
        desc: 'dẻo dai, cảm ứng',
        image: 'images/lining/aeronaut8000.jpg',
        specs: {
            weight: '3U (87g)',
            balance: 'Hơi nặng đầu',
            stiffness: 'Cứng',
            maxTension: '28 lbs',
            material: 'Carbon + Aerotec',
            madeIn: 'China'
        }
    },
    
    // VICTOR (7)
    { 
        id: 'v1', 
        name: 'Thrustor K 220', 
        brand: 'Victor', 
        price: 2550000, 
        desc: 'giá tốt, tập luyện',
        image: 'images/victor/thrustor-k220.jpg',
        specs: {
            weight: '4U (83g)',
            balance: 'Cân bằng',
            stiffness: 'Trung bình',
            maxTension: '26 lbs',
            material: 'Graphite',
            madeIn: 'Taiwan'
        }
    },
    { 
        id: 'v2', 
        name: 'Auraspeed 90K', 
        brand: 'Victor', 
        price: 4950000, 
        desc: 'tốc độ giật',
        image: 'images/victor/auraspeed90k.jpg',
        specs: {
            weight: '3U (87g)',
            balance: 'Đầu nhẹ',
            stiffness: 'Cứng',
            maxTension: '28 lbs',
            material: 'Graphite + TR+',
            madeIn: 'Taiwan'
        }
    },
    { 
        id: 'v3', 
        name: 'Brave Sword 12', 
        brand: 'Victor', 
        price: 3150000, 
        desc: 'kinh điển công thủ',
        image: 'images/victor/brave-sword12.jpg',
        specs: {
            weight: '4U (82g)',
            balance: 'Cân bằng',
            stiffness: 'Trung bình',
            maxTension: '27 lbs',
            material: 'Graphite + Nanotechnology',
            madeIn: 'Taiwan'
        }
    },
    { 
        id: 'v4', 
        name: 'Drive X 10M', 
        brand: 'Victor', 
        price: 3680000, 
        desc: 'ổn định, kiểm soát',
        image: 'images/victor/drive-x10m.jpg',
        specs: {
            weight: '4U (83g)',
            balance: 'Hơi nặng đầu',
            stiffness: 'Trung bình',
            maxTension: '27 lbs',
            material: 'Graphite + Nanotechnology',
            madeIn: 'Taiwan'
        }
    },
    { 
        id: 'v5', 
        name: 'Hypernano X-900', 
        brand: 'Victor', 
        price: 4420000, 
        desc: 'bật đập mạnh',
        image: 'images/victor/hypernano-x900.jpg',
        specs: {
            weight: '4U (83g)',
            balance: 'Đầu nặng',
            stiffness: 'Cứng',
            maxTension: '28 lbs',
            material: 'Graphite + Hypernano',
            madeIn: 'Taiwan'
        }
    },
    { 
        id: 'v6', 
        name: 'Thrustor F Enhanced', 
        brand: 'Victor', 
        price: 3990000, 
        desc: 'hỗ trợ lực',
        image: 'images/victor/thrustor-f-enhanced.jpg',
        specs: {
            weight: '4U (82g)',
            balance: 'Đầu nặng',
            stiffness: 'Cứng',
            maxTension: '27 lbs',
            material: 'Graphite + TR+',
            madeIn: 'Taiwan'
        }
    },
    { 
        id: 'v7', 
        name: 'Light Fighter 7000', 
        brand: 'Victor', 
        price: 1900000, 
        desc: 'siêu nhẹ, nữ',
        image: 'images/victor/light-fighter7000.jpg',
        specs: {
            weight: '6U (70g)',
            balance: 'Đầu nhẹ',
            stiffness: 'Mềm',
            maxTension: '24 lbs',
            material: 'Graphite',
            madeIn: 'Taiwan'
        }
    },
    
    // MIZUNO (8)
    { 
        id: 'm1', 
        name: 'JPX 8.5', 
        brand: 'Mizuno', 
        price: 3450000, 
        desc: 'cao cấp Nhật',
        image: 'images/mizuno/jpx-85.jpg',
        specs: {
            weight: '4U (83g)',
            balance: 'Cân bằng',
            stiffness: 'Cứng',
            maxTension: '27 lbs',
            material: 'Graphite + Miflon',
            madeIn: 'Japan'
        }
    },
    { 
        id: 'm2', 
        name: 'Fortius 30', 
        brand: 'Mizuno', 
        price: 3990000, 
        desc: 'nhanh, chính xác',
        image: 'images/mizuno/fortius30.jpg',
        specs: {
            weight: '4U (82g)',
            balance: 'Đầu nhẹ',
            stiffness: 'Trung bình',
            maxTension: '26 lbs',
            material: 'Graphite + AITech',
            madeIn: 'Japan'
        }
    },
    { 
        id: 'm3', 
        name: 'Altius 01 Feel', 
        brand: 'Mizuno', 
        price: 5150000, 
        desc: 'flex mềm dễ đánh',
        image: 'images/mizuno/altius01-feel.jpg',
        specs: {
            weight: '4U (83g)',
            balance: 'Cân bằng',
            stiffness: 'Mềm',
            maxTension: '25 lbs',
            material: 'Graphite + Kokutou',
            madeIn: 'Japan'
        }
    },
    { 
        id: 'm4', 
        name: 'Wave Claw 2', 
        brand: 'Mizuno', 
        price: 4290000, 
        desc: 'kiểm soát lưới',
        image: 'images/mizuno/wave-claw2.jpg',
        specs: {
            weight: '4U (83g)',
            balance: 'Hơi nặng đầu',
            stiffness: 'Cứng',
            maxTension: '27 lbs',
            material: 'Graphite + Wave Technology',
            madeIn: 'Japan'
        }
    },
    { 
        id: 'm5', 
        name: 'JPX Ltd', 
        brand: 'Mizuno', 
        price: 5750000, 
        desc: 'limited, cứng',
        image: 'images/mizuno/jpx-ltd.jpg',
        specs: {
            weight: '3U (87g)',
            balance: 'Đầu nặng',
            stiffness: 'Rất cứng',
            maxTension: '29 lbs',
            material: 'Graphite + Miflon',
            madeIn: 'Japan'
        }
    },
    { 
        id: 'm6', 
        name: 'Fortius 11 Quick', 
        brand: 'Mizuno', 
        price: 3500000, 
        desc: 'phản xạ nhanh',
        image: 'images/mizuno/fortius11-quick.jpg',
        specs: {
            weight: '5U (78g)',
            balance: 'Đầu nhẹ',
            stiffness: 'Trung bình',
            maxTension: '25 lbs',
            material: 'Graphite',
            madeIn: 'Japan'
        }
    },
    { 
        id: 'm7', 
        name: 'Altius 02 Tour', 
        brand: 'Mizuno', 
        price: 4800000, 
        desc: 'all-round',
        image: 'images/mizuno/altius02-tour.jpg',
        specs: {
            weight: '4U (83g)',
            balance: 'Cân bằng',
            stiffness: 'Trung bình',
            maxTension: '26 lbs',
            material: 'Graphite + Kokutou',
            madeIn: 'Japan'
        }
    },
    { 
        id: 'm8', 
        name: 'Chrono 4U', 
        brand: 'Mizuno', 
        price: 2900000, 
        desc: 'đột phá',
        image: 'images/mizuno/chrono4u.jpg',
        specs: {
            weight: '4U (82g)',
            balance: 'Cân bằng',
            stiffness: 'Trung bình',
            maxTension: '26 lbs',
            material: 'Graphite',
            madeIn: 'Japan'
        }
    }
];

// DOM Elements (chung)
const cartItemsList = document.getElementById('cartItemsList');
const cartCountSpan = document.getElementById('cartCount');
const cartTotalSpan = document.getElementById('cartTotal');
const openCartBtn = document.getElementById('openCartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const overlay = document.getElementById('overlay');
const checkoutBtn = document.getElementById('checkoutBtn');
const paymentModal = document.getElementById('paymentModal');
const successModal = document.getElementById('successModal');
const bankOptions = document.querySelectorAll('.bank-option');
const confirmPayment = document.getElementById('confirmPayment');
const cancelPayment = document.getElementById('cancelPayment');
const closeSuccess = document.getElementById('closeSuccess');
const paymentAmount = document.getElementById('paymentAmount');
const paidAmount = document.getElementById('paidAmount');
const orderNumber = document.getElementById('orderNumber');
const selectedBank = document.getElementById('selectedBank');
const paymentTime = document.getElementById('paymentTime');
const accountNumber = document.getElementById('accountNumber');
const accountName = document.getElementById('accountName');
const branch = document.getElementById('branch');

// Product Modal Elements
const productModal = document.getElementById('productModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalProductImage = document.getElementById('modalProductImage');
const modalProductBrand = document.getElementById('modalProductBrand');
const modalProductName = document.getElementById('modalProductName');
const modalProductDesc = document.getElementById('modalProductDesc');
const modalProductPrice = document.getElementById('modalProductPrice');
const modalProductSpecs = document.getElementById('modalProductSpecs');
const modalAddToCart = document.getElementById('modalAddToCart');

// State
let cart = [];
let selectedBankValue = null;
let currentProduct = null;

// ===== HÀM LƯU VÀ ĐỌC GIỎ HÀNG TỪ LOCALSTORAGE =====

// Đọc giỏ hàng từ localStorage khi khởi tạo
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('kohaCart');
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
        } catch (e) {
            console.error('Lỗi đọc giỏ hàng:', e);
            cart = [];
        }
    } else {
        cart = [];
    }
}

// Lưu giỏ hàng vào localStorage
function saveCartToStorage() {
    localStorage.setItem('kohaCart', JSON.stringify(cart));
}

// ===== KẾT THÚC HÀM LOCALSTORAGE =====

// Format tiền
function formatMoney(vnd) {
    return vnd.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + '₫';
}

// Hiển thị notification
function showNotification(message, isSuccess = true) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <i class="fas ${isSuccess ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
}

// Render sản phẩm (trang products)
function renderProducts() {
    const productContainer = document.getElementById('productContainer');
    const noProducts = document.getElementById('noProducts');
    
    if (!productContainer) return;
    
    const brandBtns = document.querySelectorAll('.brand-btn');
    const searchInput = document.getElementById('searchInput');
    
    let currentBrand = 'all';
    let searchTerm = '';
    
    // Xử lý sự kiện lọc brand
    if (brandBtns) {
        brandBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                brandBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentBrand = btn.dataset.brand;
                filterAndRender();
            });
        });
    }
    
    // Xử lý sự kiện tìm kiếm
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchTerm = e.target.value;
            filterAndRender();
        });
    }
    
    function filterAndRender() {
        const filtered = products.filter(p => {
            const matchBrand = currentBrand === 'all' || p.brand === currentBrand;
            const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                               p.brand.toLowerCase().includes(searchTerm.toLowerCase());
            return matchBrand && matchSearch;
        });

        if (filtered.length === 0) {
            productContainer.innerHTML = '';
            if (noProducts) noProducts.classList.remove('hidden');
        } else {
            if (noProducts) noProducts.classList.add('hidden');
            
            productContainer.innerHTML = filtered.map(p => `
                <div class="product-card" data-id="${p.id}">
                    <div class="product-img">
                        <img src="${p.image}" alt="${p.name}" onerror="this.onerror=null; this.src='images/default-racket.jpg';">
                        <span class="badge-brand">${p.brand}</span>
                        <div class="product-icon">
                            <i class="fas fa-table-tennis-paddle-ball"></i>
                        </div>
                    </div>
                    <div class="card-content">
                        <div class="product-title">${p.name} <span>${p.brand}</span></div>
                        <div class="product-desc">${p.desc}</div>
                        <div class="price-add">
                            <div class="price">${formatMoney(p.price)}</div>
                            <button class="add-to-cart" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}" data-brand="${p.brand}">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');

            document.querySelectorAll('.add-to-cart').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    addToCart({
                        id: btn.dataset.id,
                        name: btn.dataset.name,
                        price: parseInt(btn.dataset.price),
                        brand: btn.dataset.brand
                    });
                });
            });

            document.querySelectorAll('.product-card').forEach(card => {
                card.addEventListener('click', (e) => {
                    if (e.target.closest('.add-to-cart')) return;
                    const product = products.find(p => p.id === card.dataset.id);
                    if (product) openProductModal(product);
                });
            });
        }
    }
    
    filterAndRender();
}

// Mở modal chi tiết sản phẩm
function openProductModal(product) {
    if (!productModal) return;
    
    currentProduct = product;
    modalProductImage.src = product.image;
    modalProductImage.alt = product.name;
    modalProductBrand.textContent = product.brand;
    modalProductName.textContent = product.name;
    modalProductDesc.textContent = product.desc;
    modalProductPrice.textContent = formatMoney(product.price);
    
    const specs = product.specs;
    modalProductSpecs.innerHTML = `
        <div class="spec-item"><span class="spec-label">Trọng lượng</span><span class="spec-value">${specs.weight}</span></div>
        <div class="spec-item"><span class="spec-label">Điểm cân bằng</span><span class="spec-value">${specs.balance}</span></div>
        <div class="spec-item"><span class="spec-label">Độ cứng đũng</span><span class="spec-value">${specs.stiffness}</span></div>
        <div class="spec-item"><span class="spec-label">Lực căng tối đa</span><span class="spec-value">${specs.maxTension}</span></div>
        <div class="spec-item"><span class="spec-label">Chất liệu</span><span class="spec-value">${specs.material}</span></div>
        <div class="spec-item"><span class="spec-label">Sản xuất tại</span><span class="spec-value">${specs.madeIn}</span></div>
    `;
    
    productModal.classList.add('show');
    overlay.classList.add('active');
}

// Đóng modal chi tiết
function closeProductModal() {
    if (!productModal) return;
    productModal.classList.remove('show');
    overlay.classList.remove('active');
    currentProduct = null;
}

// Thêm vào giỏ từ modal
function addToCartFromModal() {
    if (currentProduct) {
        addToCart({
            id: currentProduct.id,
            name: currentProduct.name,
            price: currentProduct.price,
            brand: currentProduct.brand
        });
        closeProductModal();
    }
}

// Thêm vào giỏ - ĐÃ CẬP NHẬT LƯU VÀO STORAGE
function addToCart(product) {
    cart.push(product);
    saveCartToStorage(); // Lưu vào localStorage
    updateCartUI();
    showNotification('Đã thêm vào giỏ hàng!');
}

// Xóa khỏi giỏ - ĐÃ CẬP NHẬT LƯU VÀO STORAGE
function removeFromCart(index) {
    cart.splice(index, 1);
    saveCartToStorage(); // Lưu vào localStorage
    updateCartUI();
    showNotification('Đã xóa sản phẩm!');
}

// Cập nhật giỏ hàng
function updateCartUI() {
    if (!cartCountSpan || !cartItemsList || !cartTotalSpan) return;
    
    cartCountSpan.innerText = cart.length;

    if (cart.length === 0) {
        cartItemsList.innerHTML = '<div style="padding: 1rem; text-align: center; color: #5f7a5f;">Giỏ hàng đang trống</div>';
        if (checkoutBtn) checkoutBtn.disabled = true;
    } else {
        cartItemsList.innerHTML = cart.map((item, idx) => `
            <li class="cart-item">
                <div class="cart-item-info">${item.name} <span style="font-size:0.85rem; color: #2f5f2f;">${item.brand}</span></div>
                <div><span class="cart-item-price">${formatMoney(item.price)}</span>
                <button class="remove-item" data-index="${idx}"><i class="fas fa-trash-can"></i></button></div>
            </li>
        `).join('');
        if (checkoutBtn) checkoutBtn.disabled = false;
    }

    const total = cart.reduce((acc, i) => acc + i.price, 0);
    cartTotalSpan.innerText = formatMoney(total);

    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            removeFromCart(parseInt(btn.dataset.index));
        });
    });
}

// Mở payment modal
function openPaymentModal() {
    if (!paymentModal) return;
    if (cart.length === 0) {
        showNotification('Giỏ hàng trống!', false);
        return;
    }
    
    const total = cart.reduce((acc, i) => acc + i.price, 0);
    if (paymentAmount) paymentAmount.innerText = formatMoney(total);
    
    if (bankOptions) bankOptions.forEach(opt => opt.classList.remove('selected'));
    selectedBankValue = null;
    if (confirmPayment) confirmPayment.disabled = true;
    
    paymentModal.classList.remove('hidden');
    overlay.classList.add('active');
    if (cartSidebar) cartSidebar.classList.remove('open');
}

// Đóng payment modal
function closePaymentModal() {
    if (!paymentModal) return;
    paymentModal.classList.add('hidden');
    overlay.classList.remove('active');
}

// Xử lý thanh toán thành công - ĐÃ CẬP NHẬT XÓA GIỎ HÀNG KHỎI STORAGE
function processPayment() {
    const total = cart.reduce((acc, i) => acc + i.price, 0);
    const bank = document.querySelector('.bank-option.selected span')?.innerText || 'Vietcombank';
    const now = new Date();
    const timeString = now.toLocaleString('vi-VN');
    const orderId = 'KOHA' + Math.floor(Math.random() * 10000) + now.getTime().toString().slice(-4);

    if (orderNumber) orderNumber.innerText = '#' + orderId;
    if (selectedBank) selectedBank.innerText = bank;
    if (paidAmount) paidAmount.innerText = formatMoney(total);
    if (paymentTime) paymentTime.innerText = timeString;

    cart = [];
    saveCartToStorage(); // Xóa giỏ hàng khỏi localStorage

    updateCartUI();

    if (paymentModal) paymentModal.classList.add('hidden');
    if (successModal) successModal.classList.remove('hidden');
    
    showNotification('Thanh toán thành công!');
}

// Đóng success modal
function closeSuccessModal() {
    if (!successModal) return;
    successModal.classList.add('hidden');
    overlay.classList.remove('active');
}

// Đóng cart
function closeCart() {
    if (!cartSidebar) return;
    cartSidebar.classList.remove('open');
    overlay.classList.remove('active');
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Đọc giỏ hàng từ localStorage khi tải trang
    loadCartFromStorage();
    
    if (openCartBtn) {
        openCartBtn.addEventListener('click', () => {
            if (cartSidebar) cartSidebar.classList.add('open');
            if (overlay) overlay.classList.add('active');
        });
    }
    
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
    
    if (overlay) {
        overlay.addEventListener('click', () => {
            closeCart();
            closePaymentModal();
            closeProductModal();
        });
    }
    
    if (checkoutBtn) checkoutBtn.addEventListener('click', openPaymentModal);
    if (closeModalBtn) closeModalBtn.addEventListener('click', closeProductModal);
    if (modalAddToCart) modalAddToCart.addEventListener('click', addToCartFromModal);
    
    // BANK SELECTION - ĐÃ CẬP NHẬT SỐ TÀI KHOẢN VÀ TÊN CHỦ TÀI KHOẢN
    if (bankOptions) {
        bankOptions.forEach(opt => {
            opt.addEventListener('click', () => {
                bankOptions.forEach(o => o.classList.remove('selected'));
                opt.classList.add('selected');
                selectedBankValue = opt.dataset.bank;
                
                // CẬP NHẬT SỐ TÀI KHOẢN - TẤT CẢ NGÂN HÀNG ĐỀU LÀ 3668132005
                if (accountNumber) accountNumber.innerText = '3668132005';
                
                // CẬP NHẬT TÊN CHỦ TÀI KHOẢN - NGUYEN DANG KHOA
                if (accountName) accountName.innerText = 'NGUYEN DANG KHOA';
                
                // Cập nhật chi nhánh theo ngân hàng (giữ nguyên)
                const bankName = opt.querySelector('span')?.innerText;
                if (branch) {
                    switch(bankName) {
                        case 'Vietcombank': branch.innerText = 'Chi nhánh Thăng Long'; break;
                        case 'Techcombank': branch.innerText = 'Chi nhánh Hội sở'; break;
                        case 'BIDV': branch.innerText = 'Chi nhánh Hoàn Kiếm'; break;
                        case 'VietinBank': branch.innerText = 'Chi nhánh Ba Đình'; break;
                        case 'MB Bank': branch.innerText = 'Chi nhánh Cầu Giấy'; break;
                        case 'VPBank': branch.innerText = 'Chi nhánh Đống Đa'; break;
                        default: branch.innerText = 'Hội sở chính';
                    }
                }
                
                if (confirmPayment) confirmPayment.disabled = false;
            });
        });
    }
    
    if (confirmPayment) confirmPayment.addEventListener('click', processPayment);
    if (cancelPayment) cancelPayment.addEventListener('click', closePaymentModal);
    if (closeSuccess) closeSuccess.addEventListener('click', closeSuccessModal);
    
    if (document.getElementById('productContainer')) renderProducts();
    
    // Cập nhật giỏ hàng sau khi đọc từ storage
    updateCartUI();
});
// ===== CODE CHO TRANG PHỤ KIỆN =====
// Dữ liệu phụ kiện với thông tin chi tiết
const accessories = [
    // GIÀY (shoes)
    { 
        id: 'a1', 
        name: 'Yonex 65Z3', 
        brand: 'Yonex', 
        price: 2450000, 
        category: 'shoes', 
        image: 'images/accessories/shoes/yonex-65z.jpg',
        desc: 'Giày cầu lông cao cấp dòng 65Z thế hệ thứ 3 với công nghệ Power Cushion+ và đế giày bám sân tốt.',
        requiresSize: true,
        requiresColor: true,
        details: {
            sizes: ['36', '37', '38', '39', '40', '41', '42', '43', '44'],
            colors: ['Trắng/Đỏ', 'Trắng/Xanh', 'Đen/Vàng'],
            material: 'Lưới thoáng khí + Da tổng hợp',
            technology: 'Power Cushion+, Toe Assist Shape',
            weight: '250g (size 40)',
            sole: 'Cao su không trượt'
        }
    },
    { 
        id: 'a2', 
        name: 'Victor A920', 
        brand: 'Victor', 
        price: 1890000, 
        category: 'shoes', 
        image: 'images/accessories/shoes/victor-a920.jpg',
        desc: 'Giày cầu lông Victor A920 với thiết kế năng động, đệm giày êm ái và độ bám tốt trên mọi mặt sân.',
        requiresSize: true,
        requiresColor: true,
        details: {
            sizes: ['37', '38', '39', '40', '41', '42', '43'],
            colors: ['Trắng/Xanh', 'Đen/Đỏ', 'Xám/Cam'],
            material: 'Da tổng hợp + Lưới',
            technology: 'EnergyMax 3.0, V-Durable Sole',
            weight: '265g (size 41)',
            sole: 'Cao su năng lượng'
        }
    },
    { 
        id: 'a3', 
        name: 'Li-Ning Ranger', 
        brand: 'Lining', 
        price: 2150000, 
        category: 'shoes', 
        image: 'images/accessories/shoes/ling-ranger.jpg',
        desc: 'Giày cầu lông Li-Ning Ranger với công nghệ đệm Bounse+ và đế giày chống trơn trượt.',
        requiresSize: true,
        requiresColor: true,
        details: {
            sizes: ['36', '37', '38', '39', '40', '41', '42', '43', '44'],
            colors: ['Trắng/Vàng', 'Đen/Xanh', 'Đỏ/Đen'],
            material: 'Dệt kim kỹ thuật cao',
            technology: 'Bounse+, ProBar Loc',
            weight: '255g (size 40)',
            sole: 'Cao su bám sân'
        }
    },
    
    // QUẦN ÁO (clothes)
    { 
        id: 'a4', 
        name: 'Áo Yonex 12034', 
        brand: 'Yonex', 
        price: 550000, 
        category: 'clothes', 
        image: 'images/accessories/clothes/yonex-jersey-red.jpg',
        desc: 'Áo thi đấu Yonex chính hãng với chất liệu thoáng mát, thấm hút mồ hôi tốt.',
        requiresSize: true,
        requiresColor: true,
        details: {
            sizes: ['S', 'M', 'L', 'XL', 'XXL'],
            colors: ['Đỏ', 'Xanh dương', 'Đen', 'Trắng'],
            material: '100% Polyester',
            technology: 'Very Cool, Dry Technology',
            gender: 'Unisex',
            season: 'Xuân/Hè'
        }
    },
    { 
        id: 'a5', 
        name: 'Quần Victor 2024', 
        brand: 'Victor', 
        price: 480000, 
        category: 'clothes', 
        image: 'images/accessories/clothes/victor-shirt-blue.jpg',
        desc: 'Quần thể thao Victor với chất liệu co giãn 4 chiều, thấm hút mồ hôi nhanh.',
        requiresSize: true,
        requiresColor: true,
        details: {
            sizes: ['M', 'L', 'XL', 'XXL'],
            colors: ['Đen', 'Xám', 'Xanh navy'],
            material: 'Polyester + Spandex',
            technology: 'Elastic Waist, Quick Dry',
            gender: 'Nam',
            length: 'Dài'
        }
    },
    { 
        id: 'a6', 
        name: 'Áo Li-Ning Pro', 
        brand: 'Lining', 
        price: 620000, 
        category: 'clothes', 
        image: 'images/accessories/clothes/lining-polo-white.jpg',
        desc: 'Áo polo Li-Ning Pro dành cho thi đấu và tập luyện, chất liệu cao cấp.',
        requiresSize: true,
        requiresColor: true,
        details: {
            sizes: ['S', 'M', 'L', 'XL', 'XXL'],
            colors: ['Trắng', 'Đen', 'Xanh rêu'],
            material: 'Polyester + Cotton',
            technology: 'AT Dry, UV Protection',
            gender: 'Nam',
            collar: 'Polo cổ điển'
        }
    },
    
    // BAO VỢT (bags)
    { 
        id: 'a7', 
        name: 'Bao Yonex Pro 6', 
        brand: 'Yonex', 
        price: 890000, 
        category: 'bags', 
        image: 'images/accessories/bags/yonex-bag-pro.jpg',
        desc: 'Bao vợt Yonex chuyên nghiệp chứa được 6-9 cây vợt, nhiều ngăn tiện lợi.',
        requiresColor: true,
        details: {
            colors: ['Đen/Đỏ', 'Xanh/Trắng'],
            capacity: '6-9 vợt',
            compartments: '3 ngăn chính + 2 ngăn phụ',
            material: 'Polyester 600D',
            features: ['Quai đeo vai', 'Túi đựng giày riêng', 'Túi giữ nhiệt'],
            dimensions: '78 x 22 x 32 cm'
        }
    },
    { 
        id: 'a8', 
        name: 'Bao Victor Team', 
        brand: 'Victor', 
        price: 750000, 
        category: 'bags', 
        image: 'images/accessories/bags/victor-bag-team.jpg',
        desc: 'Bao vợt Victor Team thiết kế thể thao, nhiều ngăn chứa đồ.',
        requiresColor: true,
        details: {
            colors: ['Đen/Vàng', 'Xanh/Trắng'],
            capacity: '6 vợt',
            compartments: '2 ngăn chính + 1 ngăn phụ',
            material: 'Polyester 420D',
            features: ['Quai đeo vai', 'Túi lưới đựng bình nước'],
            dimensions: '75 x 20 x 30 cm'
        }
    },
    
    // CƯỚC (strings)
    { 
        id: 'a9', 
        name: 'Cước Yonex BG80', 
        brand: 'Yonex', 
        price: 180000, 
        category: 'strings', 
        image: 'images/accessories/strings/yonex-bg80.jpg',
        desc: 'Cước cầu lông Yonex BG80 - dòng cước được ưa chuộng nhất với độ bền cao và cảm giác đánh tốt.',
        requiresColor: true,
        details: {
            colors: ['Trắng', 'Đen', 'Đỏ', 'Xanh'],
            gauge: '0.68mm',
            length: '200m / cuộn',
            material: 'Lõi HMP + Vỏ bọc đặc biệt',
            feeling: 'Cứng - Cảm giác tốt',
            durability: 'Cao',
            control: 'Tốt'
        }
    },
    { 
        id: 'a10', 
        name: 'Cước Li-Ning 1', 
        brand: 'Lining', 
        price: 150000, 
        category: 'strings', 
        image: 'images/accessories/strings/lining-string.jpg',
        desc: 'Cước Li-Ning số 1 chất lượng cao, độ bền tốt, phù hợp với mọi trình độ.',
        requiresColor: true,
        details: {
            colors: ['Trắng', 'Vàng', 'Xanh'],
            gauge: '0.70mm',
            length: '200m / cuộn',
            material: 'Nylon đa sợi',
            feeling: 'Trung bình',
            durability: 'Trung bình',
            control: 'Tốt'
        }
    },
    
    // BĂNG CÁN (grips)
    { 
        id: 'a11', 
        name: 'Băng Yonex AC102', 
        brand: 'Yonex', 
        price: 90000, 
        category: 'grips', 
        image: 'images/accessories/grips/yonex-ac102.jpg',
        desc: 'Băng cán Yonex AC102 siêu thấm hút, tạo cảm giác thoải mái khi cầm vợt.',
        requiresColor: true,
        details: {
            colors: ['Trắng', 'Đen', 'Vàng', 'Xanh'],
            length: '105cm',
            width: '2.5cm',
            thickness: '0.6mm',
            material: 'Polyurethane + Cotton',
            features: ['Siêu thấm hút', 'Chống trơn', 'Dai bền'],
            package: '3 cuộn / gói'
        }
    },
    { 
        id: 'a12', 
        name: 'Băng Victor GR233', 
        brand: 'Victor', 
        price: 85000, 
        category: 'grips', 
        image: 'images/accessories/grips/victor-gr233.jpg',
        desc: 'Băng cán Victor GR233 với chất liệu mềm mại, thấm hút mồ hôi tốt.',
        requiresColor: true,
        details: {
            colors: ['Trắng', 'Đen', 'Xanh', 'Đỏ'],
            length: '110cm',
            width: '2.5cm',
            thickness: '0.7mm',
            material: 'PU cao cấp',
            features: ['Mềm mại', 'Thấm hút', 'Đàn hồi tốt'],
            package: '3 cuộn / gói'
        }
    },
    
    // KHÁC (others)
    { 
        id: 'a13', 
        name: 'Ống cầu Yonex', 
        brand: 'Yonex', 
        price: 210000, 
        category: 'others', 
        image: 'images/accessories/others/shuttlecock-yonex.jpg',
        desc: 'Cầu lông Yonex chính hãng, độ bền cao, đường bay ổn định.',
        requiresColor: false,
        details: {
            type: 'Cầu lông vũ',
            speed: ['Nhanh', 'Trung bình', 'Chậm'],
            quantity: '12 quả / ống',
            material: 'Lông vũ tự nhiên + Nút cao su',
            durability: 'Tốt',
            usage: 'Thi đấu và tập luyện'
        }
    },
    { 
        id: 'a14', 
        name: 'Bình nước thể thao', 
        brand: 'KOHA', 
        price: 120000, 
        category: 'others', 
        image: 'images/accessories/others/water-bottle.jpg',
        desc: 'Bình nước thể thao KOHA dung tích lớn, chất liệu an toàn, không BPA.',
        requiresColor: true,
        details: {
            colors: ['Xanh lá', 'Trắng', 'Đen'],
            capacity: '750ml',
            material: 'Nhựa Tritan',
            features: ['Không BPA', 'Miệng rộng dễ vệ sinh', 'Vòi uống tiện lợi'],
            temperature: '-20°C đến 90°C',
            dishwasher: 'Có thể rửa máy'
        }
    }
];

// Biến cho trang phụ kiện
let currentAccessory = null;
let selectedSize = null;
let selectedColor = null;
let accessoryQuantity = 1;

// Hàm xử lý cho trang phụ kiện
function initAccessories() {
    const accessoriesContainer = document.getElementById('accessoriesContainer');
    if (!accessoriesContainer) return;
    
    const categoryBtns = document.querySelectorAll('.category-btn');
    const accessoryModal = document.getElementById('accessoryModal');
    const closeAccessoryModalBtn = document.getElementById('closeAccessoryModalBtn');
    const modalAddToCartAccessory = document.getElementById('modalAddToCartAccessory');
    const decreaseBtn = document.getElementById('decreaseQuantity');
    const increaseBtn = document.getElementById('increaseQuantity');
    const quantityInput = document.getElementById('quantityInput');
    const selectionError = document.getElementById('selectionError');
    
    let currentCategory = 'all';

    function getCategoryName(cat) {
        const names = {
            shoes: 'Giày',
            clothes: 'Quần áo',
            bags: 'Bao vợt',
            strings: 'Cước',
            grips: 'Băng cán',
            others: 'Phụ kiện'
        };
        return names[cat] || cat;
    }

    function renderAccessories() {
        const filtered = currentCategory === 'all' 
            ? accessories 
            : accessories.filter(a => a.category === currentCategory);

        accessoriesContainer.innerHTML = filtered.map(a => {
            let specsHtml = '';
            if (a.category === 'shoes' && a.details.sizes) {
                specsHtml = `<div class="accessory-specs"><span class="accessory-spec-tag">Size: ${a.details.sizes.slice(0,3).join(', ')}...</span></div>`;
            } else if (a.category === 'clothes' && a.details.sizes) {
                specsHtml = `<div class="accessory-specs"><span class="accessory-spec-tag">Size: ${a.details.sizes.join(', ')}</span></div>`;
            } else if (a.category === 'bags' && a.details.capacity) {
                specsHtml = `<div class="accessory-specs"><span class="accessory-spec-tag">${a.details.capacity}</span></div>`;
            } else if (a.category === 'strings' && a.details.gauge) {
                specsHtml = `<div class="accessory-specs"><span class="accessory-spec-tag">${a.details.gauge}</span></div>`;
            }

            return `
                <div class="accessory-card" data-id="${a.id}">
                    <div class="accessory-img">
                        <img src="${a.image}" 
                             alt="${a.name}"
                             onerror="this.onerror=null; this.src='images/default-racket.jpg';">
                        <span class="accessory-category">${getCategoryName(a.category)}</span>
                    </div>
                    <div class="accessory-info">
                        <h3>${a.name}</h3>
                        <div class="accessory-brand">${a.brand}</div>
                        <div class="accessory-price">${formatMoney(a.price)}</div>
                        ${specsHtml}
                        <div class="accessory-actions">
                            <button class="add-to-cart-accessory" data-id="${a.id}">
                                <i class="fas fa-cart-plus"></i> Thêm vào giỏ
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        // Xử lý click trên card
        document.querySelectorAll('.accessory-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (e.target.closest('.add-to-cart-accessory')) return;
                const id = card.dataset.id;
                const accessory = accessories.find(a => a.id === id);
                if (accessory) {
                    openAccessoryModal(accessory, accessoryModal, selectionError);
                }
            });
        });

        // Xử lý click nút thêm vào giỏ trên card
        document.querySelectorAll('.add-to-cart-accessory').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = btn.dataset.id;
                const accessory = accessories.find(a => a.id === id);
                if (!accessory) return;
                
                if (accessory.requiresSize || accessory.requiresColor) {
                    openAccessoryModal(accessory, accessoryModal, selectionError);
                } else {
                    addToCart({
                        id: accessory.id,
                        name: accessory.name,
                        price: accessory.price,
                        brand: accessory.brand
                    });
                    showNotification('Đã thêm vào giỏ hàng!');
                }
            });
        });
    }

    // Lọc theo category
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            renderAccessories();
        });
    });

    // Xử lý modal
    if (closeAccessoryModalBtn) {
        closeAccessoryModalBtn.addEventListener('click', () => {
            accessoryModal.classList.remove('show');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    if (modalAddToCartAccessory) {
        modalAddToCartAccessory.addEventListener('click', () => {
            if (!currentAccessory) return;
            
            if ((currentAccessory.requiresSize && !selectedSize) || 
                (currentAccessory.requiresColor && !selectedColor)) {
                if (selectionError) selectionError.classList.add('show');
                return;
            }
            
            let productName = currentAccessory.name;
            const details = [];
            if (selectedSize) details.push(`Size: ${selectedSize}`);
            if (selectedColor) details.push(`Màu: ${selectedColor}`);
            if (details.length > 0) productName += ` (${details.join(', ')})`;
            
            for (let i = 0; i < accessoryQuantity; i++) {
                addToCart({
                    id: currentAccessory.id,
                    name: productName,
                    price: currentAccessory.price,
                    brand: currentAccessory.brand
                });
            }
            
            showNotification(`Đã thêm ${accessoryQuantity} sản phẩm vào giỏ hàng!`);
            accessoryModal.classList.remove('show');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // Xử lý số lượng
    if (decreaseBtn) {
        decreaseBtn.addEventListener('click', () => {
            if (accessoryQuantity > 1) {
                accessoryQuantity--;
                quantityInput.value = accessoryQuantity;
                decreaseBtn.disabled = accessoryQuantity <= 1;
                increaseBtn.disabled = accessoryQuantity >= 10;
            }
        });
    }

    if (increaseBtn) {
        increaseBtn.addEventListener('click', () => {
            if (accessoryQuantity < 10) {
                accessoryQuantity++;
                quantityInput.value = accessoryQuantity;
                decreaseBtn.disabled = accessoryQuantity <= 1;
                increaseBtn.disabled = accessoryQuantity >= 10;
            }
        });
    }

    renderAccessories();
}

// Hàm mở modal phụ kiện
function openAccessoryModal(accessory, modal, selectionError) {
    currentAccessory = accessory;
    selectedSize = null;
    selectedColor = null;
    accessoryQuantity = 1;
    
    const modalImage = document.getElementById('modalAccessoryImage');
    const modalCategory = document.getElementById('modalAccessoryCategory');
    const modalName = document.getElementById('modalAccessoryName');
    const modalBrand = document.getElementById('modalAccessoryBrand');
    const modalDesc = document.getElementById('modalAccessoryDesc');
    const modalPrice = document.getElementById('modalAccessoryPrice');
    const modalDetails = document.getElementById('modalAccessoryDetails');
    const sizeContainer = document.getElementById('sizeSelectorContainer');
    const sizeOptions = document.getElementById('sizeOptions');
    const colorContainer = document.getElementById('colorSelectorContainer');
    const colorOptions = document.getElementById('colorOptions');
    const quantityInput = document.getElementById('quantityInput');
    const decreaseBtn = document.getElementById('decreaseQuantity');
    const increaseBtn = document.getElementById('increaseQuantity');
    const modalAddBtn = document.getElementById('modalAddToCartAccessory');
    
    if (modalImage) modalImage.src = accessory.image;
    if (modalCategory) modalCategory.textContent = getCategoryName(accessory.category);
    if (modalName) modalName.textContent = accessory.name;
    if (modalBrand) modalBrand.textContent = accessory.brand;
    if (modalDesc) modalDesc.textContent = accessory.desc;
    if (modalPrice) modalPrice.textContent = formatMoney(accessory.price);
    
    if (sizeOptions) sizeOptions.innerHTML = '';
    if (colorOptions) colorOptions.innerHTML = '';
    
    if (accessory.requiresSize && accessory.details.sizes) {
        if (sizeContainer) sizeContainer.style.display = 'block';
        if (sizeOptions) {
            accessory.details.sizes.forEach(size => {
                const opt = document.createElement('div');
                opt.className = 'size-option';
                opt.dataset.size = size;
                opt.textContent = size;
                opt.addEventListener('click', () => {
                    document.querySelectorAll('.size-option').forEach(o => o.classList.remove('selected'));
                    opt.classList.add('selected');
                    selectedSize = size;
                    if (modalAddBtn) {
                        const canAdd = !(accessory.requiresColor && !selectedColor);
                        modalAddBtn.disabled = !canAdd;
                    }
                    if (selectionError) selectionError.classList.remove('show');
                });
                sizeOptions.appendChild(opt);
            });
        }
    } else {
        if (sizeContainer) sizeContainer.style.display = 'none';
    }
    
    if (accessory.requiresColor && accessory.details.colors) {
        if (colorContainer) colorContainer.style.display = 'block';
        if (colorOptions) {
            accessory.details.colors.forEach(color => {
                const opt = document.createElement('div');
                opt.className = 'color-option';
                opt.dataset.color = color;
                opt.textContent = color;
                opt.addEventListener('click', () => {
                    document.querySelectorAll('.color-option').forEach(o => o.classList.remove('selected'));
                    opt.classList.add('selected');
                    selectedColor = color;
                    if (modalAddBtn) {
                        const canAdd = !(accessory.requiresSize && !selectedSize);
                        modalAddBtn.disabled = !canAdd;
                    }
                    if (selectionError) selectionError.classList.remove('show');
                });
                colorOptions.appendChild(opt);
            });
        }
    } else {
        if (colorContainer) colorContainer.style.display = 'none';
    }
    
    if (quantityInput) quantityInput.value = 1;
    if (decreaseBtn) decreaseBtn.disabled = true;
    if (increaseBtn) increaseBtn.disabled = false;
    if (modalAddBtn) modalAddBtn.disabled = true;
    if (selectionError) selectionError.classList.remove('show');
    
    // Tạo HTML cho thông số chi tiết
    let detailsHtml = '';
    const d = accessory.details;
    
    if (accessory.category === 'shoes') {
        detailsHtml = `
            <h3><i class="fas fa-info-circle"></i> Thông số giày</h3>
            <div class="details-grid">
                <div class="detail-item"><span class="detail-label">Chất liệu</span><span class="detail-value">${d.material}</span></div>
                <div class="detail-item"><span class="detail-label">Công nghệ</span><span class="detail-value">${d.technology}</span></div>
                <div class="detail-item"><span class="detail-label">Trọng lượng</span><span class="detail-value">${d.weight}</span></div>
                <div class="detail-item"><span class="detail-label">Đế giày</span><span class="detail-value">${d.sole}</span></div>
            </div>
            <div class="size-chart">
                <h4>Bảng size giày</h4>
                <table class="size-table">
                    <tr><th>CM</th><th>22.5</th><th>23</th><th>23.5</th><th>24</th><th>24.5</th><th>25</th><th>25.5</th><th>26</th><th>26.5</th></tr>
                    <tr><td>Size VN</td><td>36</td><td>37</td><td>38</td><td>39</td><td>40</td><td>41</td><td>42</td><td>43</td><td>44</td></tr>
                </table>
            </div>
        `;
    } else if (accessory.category === 'clothes') {
        detailsHtml = `
            <h3><i class="fas fa-info-circle"></i> Thông số quần áo</h3>
            <div class="details-grid">
                <div class="detail-item"><span class="detail-label">Chất liệu</span><span class="detail-value">${d.material}</span></div>
                <div class="detail-item"><span class="detail-label">Công nghệ</span><span class="detail-value">${d.technology}</span></div>
                <div class="detail-item"><span class="detail-label">Đối tượng</span><span class="detail-value">${d.gender}</span></div>
            </div>
            <div class="size-chart">
                <h4>Bảng size áo</h4>
                <table class="size-table">
                    <tr><th>Size</th><th>Dài áo (cm)</th><th>Rộng vai (cm)</th><th>Ngực (cm)</th></tr>
                    <tr><td>S</td><td>66</td><td>42</td><td>96</td></tr>
                    <tr><td>M</td><td>68</td><td>44</td><td>100</td></tr>
                    <tr><td>L</td><td>70</td><td>46</td><td>104</td></tr>
                    <tr><td>XL</td><td>72</td><td>48</td><td>108</td></tr>
                    <tr><td>XXL</td><td>74</td><td>50</td><td>112</td></tr>
                </table>
            </div>
        `;
    } else {
        detailsHtml = `
            <h3><i class="fas fa-info-circle"></i> Thông tin sản phẩm</h3>
            <div class="details-grid">
                ${Object.entries(d).map(([key, value]) => {
                    if (Array.isArray(value)) {
                        return `<div class="detail-item"><span class="detail-label">${key}</span><span class="detail-value">${value.join(', ')}</span></div>`;
                    }
                    return `<div class="detail-item"><span class="detail-label">${key}</span><span class="detail-value">${value}</span></div>`;
                }).join('')}
            </div>
        `;
    }
    
    if (modalDetails) modalDetails.innerHTML = detailsHtml;
    
    if (modal) {
        modal.classList.add('show');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// Helper function
function getCategoryName(cat) {
    const names = {
        shoes: 'Giày',
        clothes: 'Quần áo',
        bags: 'Bao vợt',
        strings: 'Cước',
        grips: 'Băng cán',
        others: 'Phụ kiện'
    };
    return names[cat] || cat;
}

// Gọi hàm khởi tạo khi trang load
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('accessoriesContainer')) {
        initAccessories();
    }
});
// Export functions for other pages
window.addToCart = addToCart;
window.formatMoney = formatMoney;
window.showNotification = showNotification;