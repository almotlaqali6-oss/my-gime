// LocalStorage & Setup
let products = JSON.parse(localStorage.getItem('ah_products')) || [];
let userCoins = parseInt(localStorage.getItem('laith_coins')) || 150;

function updateCoinsDisplay() {
    const el = document.getElementById('userCoinBalance');
    if (el) el.innerText = userCoins;
    localStorage.setItem('laith_coins', userCoins);
}

// Render Products Grid
function renderProducts(items) {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    const visibleItems = items.filter(p => !p.hidden);

    if (visibleItems.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">لا توجد ألعاب مضافة حالياً.</p>`;
        return;
    }

    visibleItems.forEach(product => {
        grid.innerHTML += `
            <div class="product-card" onclick="launchLocalGame(${product.id})" style="cursor: pointer;">
                <div class="card-img-container">
                    <img src="${product.img}" class="card-img" alt="${product.title}">
                    ${product.featured ? `<span class="featured-badge"><i class="fa-solid fa-star"></i> مميز</span>` : ''}
                </div>
                <div class="card-body">
                    <div class="card-title">${product.title}</div>
                    <div class="card-desc">${product.desc || 'لا يوجد وصف.'}</div>
                    <div class="card-footer">
                        <span class="price">
                            ${product.price === 0 ? 'مجاناً' : `<span class="price-coin"><i class="fa-solid fa-coins"></i> ${product.coinPrice}</span>`}
                        </span>
                        <button class="btn-buy">
                            <i class="fa-solid fa-play"></i> تشغيل
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}

// Launch Game Uploaded From Desktop
function launchLocalGame(id) {
    const product = products.find(p => p.id === id);
    if (product && product.gameData) {
        const win = window.open();
        win.document.write(`
            <html lang="ar" dir="rtl">
            <head>
                <title>${product.title}</title>
                <style>
                    body, html { margin:0; padding:0; height:100%; overflow:hidden; background:#000; }
                    iframe { width:100%; height:100%; border:none; }
                </style>
            </head>
            <body>
                <iframe src="${product.gameData}"></iframe>
            </body>
            </html>
        `);
    } else {
        alert("ملف اللعبة غير متوفر!");
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    updateCoinsDisplay();
    renderProducts(products);

    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const filtered = products.filter(p => p.title.toLowerCase().includes(query));
            renderProducts(filtered);
        });
    }

    document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const cat = btn.getAttribute('data-category');
            if (cat === 'all') {
                renderProducts(products);
            } else {
                const filtered = products.filter(p => p.category === cat);
                renderProducts(filtered);
            }
        });
    });
});