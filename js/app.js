// Nusa Tani - Application JavaScript

// Data Komoditas
const commodities = [
    {
        id: 1,
        name: 'Jahe',
        description: 'Jahe merah berkualitas tinggi dari petani lokal. Cocok untuk bumbu masakan dan obat tradisional.',
        basePrice: 25000,
        image: 'https://images.unsplash.com/photo-1615485925763-867862f80a7a?w=400&h=300&fit=crop',
        category: 'rempah',
        available: true
    },
    {
        id: 2,
        name: 'Kencur',
        description: 'Kencur segar aromatik, perfect untuk jamu dan bumbu dapur tradisional.',
        basePrice: 30000,
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop',
        category: 'rempah',
        available: true
    },
    {
        id: 3,
        name: 'Jagung',
        description: 'Jagung manis pilihan, dipanen langsung dari lahan petani mitra kami.',
        basePrice: 8000,
        image: 'https://images.unsplash.com/photo-1551754555-cdc8c3ae8e1b?w=400&h=300&fit=crop',
        category: 'serealia',
        available: true
    },
    {
        id: 4,
        name: 'Beras',
        description: 'Beras putih premium, pulen dan berkualitas dari sawah Indonesia.',
        basePrice: 12000,
        image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop',
        category: 'serealia',
        available: true
    },
    {
        id: 5,
        name: 'Singkong',
        description: 'Singkong segar berkualitas, cocok untuk berbagai olahan makanan tradisional.',
        basePrice: 6000,
        image: 'https://images.unsplash.com/photo-1603048297172-c92544798d5e?w=400&h=300&fit=crop',
        category: 'umbi',
        available: true
    },
    {
        id: 6,
        name: 'Lada',
        description: 'Lada hitam dan putih pilihan, rempah nusantara berkualitas ekspor.',
        basePrice: 45000,
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop',
        category: 'rempah',
        available: true
    },
    {
        id: 7,
        name: 'Kunyit',
        description: 'Kunyit segar organik, kaya kurkumin untuk kesehatan dan bumbu masakan.',
        basePrice: 20000,
        image: 'https://images.unsplash.com/photo-1615485500704-8e99099928b3?w=400&h=300&fit=crop',
        category: 'rempah',
        available: true
    },
    {
        id: 8,
        name: 'Kemiri',
        description: 'Kemiri berkualitas untuk bumbu masakan dan perawatan rambut alami.',
        basePrice: 35000,
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop',
        category: 'rempah',
        available: true
    }
];

// Penjelasan perubahan harga berdasarkan berita/kondisi pasar
const priceExplanations = {
    jahe: {
        up: [
            'Permintaan meningkat menjelang musim hujan karena khasiat penghangat tubuh',
            'Panen berkurang akibat cuaca ekstrem di beberapa daerah',
            'Ekspor jahe ke luar negeri meningkat signifikan',
            'Adanya serangan hama di sentra produksi jahe Jawa Tengah'
        ],
        down: [
            'Panen raya jahe di beberapa wilayah menyebabkan oversupply',
            'Impor jahe dari negara tetangga meningkatkan persaingan',
            'Permintaan menurun pasca musim hujan'
        ],
        stable: [
            'Pasokan dan permintaan seimbang di pasar domestik',
            'Stabilitas harga terjaga berkat distribusi yang baik'
        ]
    },
    kencur: {
        up: [
            'Meningkatnya permintaan industri jamu tradisional',
            'Cuaca buruk mengganggu distribusi dari sentra produksi',
            'Panen terlambat karena perubahan iklim'
        ],
        down: [
            'Panen serentak di Jawa Timur dan Jawa Tengah',
            'Distribusi lancar dari daerah produsen'
        ],
        stable: [
            'Ketersediaan stok mencukupi kebutuhan pasar'
        ]
    },
    jagung: {
        up: [
            'Permintaan dari industri pakan ternak meningkat',
            'Kekeringan mengurangi hasil panen di beberapa daerah',
            'Harga jagung internasional naik mempengaruhi pasar domestik'
        ],
        down: [
            'Panen raya jagung di Sulawesi dan Jawa',
            'Impor jagung untuk pakan ternak diterima'
        ],
        stable: [
            'Produksi dalam negeri mencukupi kebutuhan'
        ]
    },
    beras: {
        up: [
            'Menjelang hari raya, permintaan beras meningkat tajam',
            'Cuaca ekstrem mengganggu masa tanam padi',
            'Kenaikan harga pupuk mempengaruhi biaya produksi'
        ],
        down: [
            'Panen raya padi di berbagai wilayah',
            'Pemerintah melakukan operasi pasar'
        ],
        stable: [
            'Cadangan beras nasional aman',
            'Distribusi beras berjalan lancar'
        ]
    },
    singkong: {
        up: [
            'Permintaan dari industri tepung tapioka meningkat',
            'Alih fungsi lahan singkong ke komoditas lain'
        ],
        down: [
            'Panen melimpah di sentra produksi singkong',
            'Permintaan stabil tanpa lonjakan signifikan'
        ],
        stable: [
            'Keseimbangan pasokan dan permintaan terjaga'
        ]
    },
    lada: {
        up: [
            'Permintaan ekspor lada Indonesia meningkat',
            'Cuaca buruk di Lampung affecting produksi',
            'Stock lada di pasaran menipis'
        ],
        down: [
            'Panen ladaブラック di Bangka Belitung melimpah',
            'Kompetisi dengan lada Vietnam di pasar global'
        ],
        stable: [
            'Harga lada stabil di tingkat petani'
        ]
    },
    kunyit: {
        up: [
            'Tren hidup sehat meningkatkan permintaan kunyit',
            'Industri suplemen kesehatan membutuhkan lebih banyak kunyit',
            'Gangguan distribusi akibat cuaca'
        ],
        down: [
            'Panen kunyit bersamaan di beberapa provinsi',
            'Stok kunyit melimpah di pasar tradisional'
        ],
        stable: [
            'Pasokan kunyit cukup untuk memenuhi kebutuhan'
        ]
    },
    kemiri: {
        up: [
            'Permintaan dari industri kosmetik tradisional meningkat',
            'Hasil panen kemiri berkurang karena cuaca',
            'Ekspor kemiri ke Timur Tengah meningkat'
        ],
        down: [
            'Panen kemiri di Sulawesi Tenggara melimpah',
            'Substitusi dengan bahan lain di industri'
        ],
        stable: [
            'Ketersediaan kemiri di pasar cukup stabil'
        ]
    }
};

// Berita Pertanian
const agriculturalNews = [
    {
        id: 1,
        title: 'Harga Jahe Naik 15% Akibat Permintaan Ekspor Meningkat',
        excerpt: 'Petani jahe di Jawa Tengah menikmati kenaikan harga seiring meningkatnya permintaan dari pasar internasional, terutama dari Jepang dan Korea Selatan.',
        date: '2024-01-15',
        source: 'Kompas Pertanian',
        image: 'https://images.unsplash.com/photo-1625246333195-f81961d5ae4e?w=400&h=300&fit=crop',
        category: 'harga'
    },
    {
        id: 2,
        title: 'Panen Raya Jagung di Sulawesi Selatan, Harga Stabil',
        excerpt: 'Ribuan hektar lahan jagung di Sulsel memasuki masa panen. Produksi diperkirakan mencapai 500 ribu ton, cukup untuk memenuhi kebutuhan regional.',
        date: '2024-01-14',
        source: 'Detik Agro',
        image: 'https://images.unsplash.com/photo-1551754555-cdc8c3ae8e1b?w=400&h=300&fit=crop',
        category: 'panen'
    },
    {
        id: 3,
        title: 'Kementan Luncurkan Program Bantuan Bibit Unggulan untuk Petani',
        excerpt: 'Kementerian Pertanian meluncurkan program bantuan bibit unggul gratis untuk 100 ribu petani di seluruh Indonesia guna meningkatkan produktivitas.',
        date: '2024-01-13',
        source: 'Antara News',
        image: 'https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?w=400&h=300&fit=crop',
        category: 'kebijakan'
    },
    {
        id: 4,
        title: 'Ekspor Lada Indonesia Tembus 50 Ribu Ton di Tahun 2024',
        excerpt: 'Badan Pusat Statistik mencatat ekspor lada Indonesia mencapai 50 ribu ton pada tahun lalu, dengan nilai devisa lebih dari USD 200 juta.',
        date: '2024-01-12',
        source: 'Bisnis Indonesia',
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop',
        category: 'ekspor'
    },
    {
        id: 5,
        title: 'Teknologi Smart Farming Bantu Petani Tingkatkan Hasil Panen',
        excerpt: 'Penerapan teknologi IoT dan sensor tanah membantu petani memantau kondisi lahan secara real-time, meningkatkan efisiensi dan hasil panen hingga 30%.',
        date: '2024-01-11',
        source: 'Tech in Asia',
        image: 'https://images.unsplash.com/photo-1625246333195-f81961d5ae4e?w=400&h=300&fit=crop',
        category: 'teknologi'
    },
    {
        id: 6,
        title: 'Cuaca Ekstrem Ancam Produksi Beras di Jawa Barat',
        excerpt: 'BMKG memperingatkan cuaca ekstrem berpotensi mengganggu masa tanam padi di Jawa Barat. Petani diminta waspada dan menyesuaikan jadwal tanam.',
        date: '2024-01-10',
        source: 'Tempo',
        image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop',
        category: 'cuaca'
    }
];

// State Management
let currentPrices = {};
let priceHistory = {};

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initializePrices();
    renderCommodities();
    renderMarketTable();
    renderNews();
    
    // Auto refresh prices every 30 seconds
    setInterval(refreshPrices, 30000);
});

// Initialize Prices with Random Variations
function initializePrices() {
    commodities.forEach(commodity => {
        const variation = (Math.random() - 0.5) * 0.2; // ±10% variation
        const price = Math.floor(commodity.basePrice * (1 + variation));
        const previousPrice = commodity.basePrice;
        const change = ((price - previousPrice) / previousPrice) * 100;
        
        currentPrices[commodity.id] = {
            current: price,
            previous: previousPrice,
            change: change,
            trend: change > 0 ? 'up' : (change < 0 ? 'down' : 'stable')
        };
        
        priceHistory[commodity.id] = [previousPrice, price];
    });
}

// Generate Price Explanation
function getPriceExplanation(commodityName, trend) {
    const explanations = priceExplanations[commodityName.toLowerCase()];
    if (!explanations) return 'Perubahan harga normal karena fluktuasi pasar';
    
    const trendExplanations = explanations[trend] || explanations['stable'];
    const randomIndex = Math.floor(Math.random() * trendExplanations.length);
    return trendExplanations[randomIndex];
}

// Render Commodities Grid
function renderCommodities() {
    const grid = document.getElementById('commoditiesGrid');
    grid.innerHTML = '';
    
    commodities.forEach(commodity => {
        const priceData = currentPrices[commodity.id];
        const card = document.createElement('div');
        card.className = 'col-lg-3 col-md-6';
        card.innerHTML = `
            <div class="commodity-card">
                <div class="commodity-image">
                    <img src="${commodity.image}" alt="${commodity.name}">
                    ${commodity.available ? '<span class="commodity-badge">Tersedia</span>' : ''}
                </div>
                <div class="commodity-content">
                    <h3 class="commodity-title">${commodity.name}</h3>
                    <p class="commodity-description">${commodity.description}</p>
                    <div class="commodity-price">
                        Rp ${priceData.current.toLocaleString('id-ID')} <small>/ kg</small>
                    </div>
                    <button class="btn btn-buy" onclick="openBuyModal(${commodity.id})">
                        <i class="fas fa-shopping-cart me-2"></i>Beli Sekarang
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Render Market Table
function renderMarketTable() {
    const tableBody = document.getElementById('marketTable');
    tableBody.innerHTML = '';
    
    commodities.forEach(commodity => {
        const priceData = currentPrices[commodity.id];
        const changePercent = priceData.change.toFixed(1);
        const explanation = getPriceExplanation(commodity.name, priceData.trend);
        
        let changeClass = 'price-stable';
        let trendIcon = '<i class="fas fa-minus trend-icon"></i>';
        
        if (priceData.trend === 'up') {
            changeClass = 'price-up';
            trendIcon = '<i class="fas fa-arrow-up trend-icon"></i>';
        } else if (priceData.trend === 'down') {
            changeClass = 'price-down';
            trendIcon = '<i class="fas fa-arrow-down trend-icon"></i>';
        }
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${commodity.name}</strong></td>
            <td>Rp ${priceData.current.toLocaleString('id-ID')}</td>
            <td class="${changeClass}">
                ${trendIcon} ${Math.abs(changePercent)}%
            </td>
            <td>
                ${priceData.trend === 'up' ? '<span class="badge bg-danger">Naik</span>' : 
                  priceData.trend === 'down' ? '<span class="badge bg-success">Turun</span>' : 
                  '<span class="badge bg-secondary">Stabil</span>'}
            </td>
            <td class="explanation-text">${explanation}</td>
            <td>
                <button class="btn btn-success btn-buy-sm" onclick="openBuyModal(${commodity.id})">
                    <i class="fas fa-shopping-cart me-1"></i>Beli
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Render News
function renderNews() {
    const newsGrid = document.getElementById('newsGrid');
    newsGrid.innerHTML = '';
    
    agriculturalNews.forEach(news => {
        const date = new Date(news.date).toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        const card = document.createElement('div');
        card.className = 'col-lg-4 col-md-6';
        card.innerHTML = `
            <div class="news-card">
                <div class="news-image">
                    <img src="${news.image}" alt="${news.title}">
                </div>
                <div class="news-content">
                    <div class="news-date">
                        <i class="far fa-calendar-alt me-2"></i>${date}
                    </div>
                    <h3 class="news-title">${news.title}</h3>
                    <p class="news-excerpt">${news.excerpt}</p>
                    <div class="news-source">
                        <i class="far fa-newspaper me-2"></i>${news.source}
                    </div>
                </div>
            </div>
        `;
        newsGrid.appendChild(card);
    });
}

// Refresh Prices
function refreshPrices() {
    commodities.forEach(commodity => {
        const currentPrice = currentPrices[commodity.id].current;
        const variation = (Math.random() - 0.5) * 0.1; // ±5% variation
        const newPrice = Math.floor(currentPrice * (1 + variation));
        const previousPrice = currentPrices[commodity.id].previous;
        const change = ((newPrice - previousPrice) / previousPrice) * 100;
        
        currentPrices[commodity.id] = {
            current: newPrice,
            previous: previousPrice,
            change: change,
            trend: change > 0 ? 'up' : (change < 0 ? 'down' : 'stable')
        };
        
        priceHistory[commodity.id].push(newPrice);
        if (priceHistory[commodity.id].length > 10) {
            priceHistory[commodity.id].shift();
        }
    });
    
    renderCommodities();
    renderMarketTable();
    
    // Show notification
    showNotification('Harga berhasil diperbarui!');
}

// Open Buy Modal
function openBuyModal(productId) {
    const commodity = commodities.find(c => c.id === productId);
    const priceData = currentPrices[productId];
    
    document.getElementById('buyProductId').value = productId;
    document.getElementById('buyProductName').textContent = commodity.name;
    document.getElementById('buyPrice').value = `Rp ${priceData.current.toLocaleString('id-ID')} / kg`;
    document.getElementById('buyQuantity').value = 1;
    
    calculateTotal();
    
    const buyModal = new bootstrap.Modal(document.getElementById('buyModal'));
    buyModal.show();
}

// Calculate Total Price
function calculateTotal() {
    const productId = parseInt(document.getElementById('buyProductId').value);
    const quantity = parseInt(document.getElementById('buyQuantity').value) || 0;
    const priceData = currentPrices[productId];
    
    const total = priceData.current * quantity;
    document.getElementById('buyTotal').value = `Rp ${total.toLocaleString('id-ID')}`;
}

// Submit Order
function submitOrder() {
    const form = document.getElementById('buyForm');
    
    // Simple validation
    const requiredFields = ['buyerName', 'buyerEmail', 'buyerPhone', 'buyerAddress'];
    let isValid = true;
    
    requiredFields.forEach(field => {
        const element = document.getElementById(field);
        if (!element.value.trim()) {
            element.classList.add('is-invalid');
            isValid = false;
        } else {
            element.classList.remove('is-invalid');
        }
    });
    
    if (!isValid) {
        alert('Mohon lengkapi semua data yang diperlukan!');
        return;
    }
    
    // Simulate order submission
    const productId = parseInt(document.getElementById('buyProductId').value);
    const quantity = parseInt(document.getElementById('buyQuantity').value);
    const commodity = commodities.find(c => c.id === productId);
    
    console.log('Order submitted:', {
        product: commodity.name,
        quantity: quantity,
        buyer: {
            name: document.getElementById('buyerName').value,
            email: document.getElementById('buyerEmail').value,
            phone: document.getElementById('buyerPhone').value,
            address: document.getElementById('buyerAddress').value
        }
    });
    
    // Close buy modal
    const buyModal = bootstrap.Modal.getInstance(document.getElementById('buyModal'));
    buyModal.hide();
    
    // Show success modal
    const successModal = new bootstrap.Modal(document.getElementById('successModal'));
    successModal.show();
    
    // Reset form
    form.reset();
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'alert alert-success position-fixed top-0 end-0 m-3';
    notification.style.zIndex = '9999';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('shadow');
    } else {
        navbar.classList.remove('shadow');
    }
});

// Form submission prevention (for demo)
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', function(e) {
        if (!this.id.includes('buyForm')) {
            e.preventDefault();
            alert('Fitur ini akan tersedia segera!');
        }
    });
});
