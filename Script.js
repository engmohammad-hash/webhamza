// ============================================
// موقع مطبعة بنر - JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    console.log('بنر - الموقع جاهز');

    // تهيئة الأحداث
    initHeaderSearch();
    initProductsSearch();
    initSmoothAnimations();
});

// ============================================
// القائمة المتنقلة للجوال
// ============================================
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) {
        mobileMenu.classList.toggle('active');
    }
}

// ============================================
// البحث في الهيدر (الصفحة الرئيسية)
// ============================================
function initHeaderSearch() {
    const headerSearchInput = document.getElementById('headerSearch');
    if (headerSearchInput) {
        headerSearchInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                headerSearchRedirect();
            }
        });
    }
}

/**
 * توجيه البحث من الهيدر إلى صفحة المنتجات
 * إذا كنا في الصفحة الرئيسية، ننتقل لصفحة المنتجات مع نص البحث
 * إذا كنا في صفحة المنتجات، نبحث مباشرة
 */
function headerSearchRedirect() {
    const headerSearchInput = document.getElementById('headerSearch');
    if (!headerSearchInput) return;

    const query = headerSearchInput.value.trim();
    if (!query) return;

    // تحقق إذا كنا في صفحة المنتجات
    const isProductsPage = window.location.pathname.includes('products');

    if (isProductsPage) {
        // نحن في صفحة المنتجات، نبحث مباشرة
        const productsSearchInput = document.getElementById('productsSearch');
        if (productsSearchInput) {
            productsSearchInput.value = query;
            searchProducts(query);
        }
    } else {
        // ننتقل لصفحة المنتجات مع نص البحث
        window.location.href = 'products.html?search=' + encodeURIComponent(query);
    }
}

// ============================================
// البحث في صفحة المنتجات
// ============================================
function initProductsSearch() {
    // تحقق من وجود معامل بحث في الرابط
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search');

    if (searchQuery) {
        const productsSearchInput = document.getElementById('productsSearch');
        if (productsSearchInput) {
            productsSearchInput.value = searchQuery;
            searchProducts(searchQuery);
        }
    }
}

/**
 * وظيفة البحث في المنتجات
 * تخفي البطاقات التي لا تطابق نص البحث
 * @param {string} query - نص البحث
 */
function searchProducts(query) {
    const productsGrid = document.getElementById('productsGrid');
    const noResults = document.getElementById('noResults');
    const searchResultsText = document.getElementById('searchResultsText');

    if (!productsGrid) return;

    const cards = productsGrid.querySelectorAll('.product-card');
    const searchText = query.trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach(function (card) {
        const productName = card.getAttribute('data-name') || '';
        const nameText = productName.toLowerCase();

        if (!searchText || nameText.includes(searchText)) {
            card.style.display = '';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });

    // عرض أو إخفاء رسالة عدم وجود نتائج
    if (noResults) {
        noResults.style.display = visibleCount === 0 && searchText ? 'block' : 'none';
    }

    // تحديث نص نتائج البحث
    if (searchResultsText) {
        if (searchText) {
            searchResultsText.textContent = 'تم العثور على ' + visibleCount + ' منتج';
        } else {
            searchResultsText.textContent = '';
        }
    }
}

// ============================================
// حركات الظهور التدريجي
// ============================================
function initSmoothAnimations() {
    // مراقبة ظهور العناصر عند التمرير
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // مراقبة بطاقات المنتجات وبطاقات الجودة
        const animatedElements = document.querySelectorAll('.product-card, .quality-card');
        animatedElements.forEach(function (el, index) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.5s ease ' + (index * 0.08) + 's, transform 0.5s ease ' + (index * 0.08) + 's';
            observer.observe(el);
        });
    }
}