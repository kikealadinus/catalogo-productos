// =============================================
// 🛡️ PROMOTION PRODUCTS LOADER - SEGURO
// =============================================

// ✅ CONFIGURACIÓN SEGURA - DATOS PÚBLICOS
const PROMOTION_PRODUCTS_CONFIG = {
    // Información pública de la tienda
    storeInfo: {
        name: "Tienda HyM Online",
        currency: "Bs",
        currencySymbol: "Bs"
    },

    // ✅ PRODUCTOS CON DESCUENTOS
    products: [
        {
            id: 'promo-1',
            name: 'Cartera de Cuero Genuino',
            category: 'Accesorios Premium',
            image: 'product-1.webp',
            priceOriginal: 580,
            pricePromo: 400,
            badges: ['🔥 Remate', '💎 Premium'],
            features: ['Cuero 100% genuino', 'Hecho a mano', 'Garantía 1 año'],
            rating: 4.8,
            reviews: 42
        },
        {
            id: 'promo-2',
            name: 'Lápiz de Carbón Profesional',
            category: 'Materiales de Arte',
            image: 'product-2.webp', 
            priceOriginal: 25,
            pricePromo: 20,
            badges: ['🎨 Profesional', '✏️ Alta calidad'],
            features: ['Grafito premium', 'No quiebra fácil'],
            rating: 4.3,
            reviews: 28
        },
        {
            id: 'promo-3',
            name: 'Camisa Casual Premium',
            category: 'Ropa Masculina',
            image: 'product-3.webp',
            priceOriginal: 120,    // Precio real
            pricePromo: 60,        // Precio promocional (50% descuento)
            badges: ['👔 Formal', '🌿 Algodón Orgánico'],
            features: ['100% algodón', 'Planchado permanente', 'Talles exactos'],
            rating: 4.6,
            reviews: 67,
            productUrl: 'producto-detalle.html?id=promo-3'
        },
        {
            id: 'promo-4',
            name: 'Zapatos Deportivos Running',
            category: 'Calzado Deportivo',
            image: 'product-4.webp',
            priceOriginal: 300,    // Precio real
            pricePromo: 150,       // Precio promocional (50% descuento)
            badges: ['🏃‍♂️ Running', '👟 Ultra Livianos'],
            features: ['Amortiguación air', 'Material transpirable', 'Suela antideslizante'],
            rating: 4.7,
            reviews: 89,
            productUrl: 'producto-detalle.html?id=promo-4'
        }
    ],

    // ✅ CONFIGURACIÓN TÉCNICA
    settings: {
        imagePath: 'assets/img/product/',
        maxProducts: 4,
        allowedImageExtensions: ['webp', 'jpg', 'jpeg', 'png']
    }
};

class SecureProductsLoader {
    constructor() {
        this.config = PROMOTION_PRODUCTS_CONFIG;
        this.initialized = false;
    }

    // ✅ VALIDACIÓN SEGURA DE PRODUCTOS
    validateProduct(product) {
        const errors = [];
        
        // Validar ID seguro
        if (!product.id || !/^[a-z0-9\-]+$/.test(product.id)) {
            errors.push('ID de producto inválido');
        }
        
        // Validar precios seguros
        if (!this.isValidPrice(product.priceOriginal) || !this.isValidPrice(product.pricePromo)) {
            errors.push('Precios inválidos');
        }
        
        // Validar descuento razonable
        const discount = this.calculateDiscount(product.priceOriginal, product.pricePromo);
        if (discount < 5 || discount > 95) {
            errors.push('Descuento fuera de rango permitido');
        }
        
        // Validar nombre seguro
        if (!product.name || product.name.length > 100) {
            errors.push('Nombre de producto inválido');
        }
        
        return errors;
    }

    // ✅ VALIDACIÓN SEGURA DE PRECIOS
    isValidPrice(price) {
        return typeof price === 'number' && 
               price > 0 && 
               price < 1000000 && 
               Number.isInteger(price);
    }

    // ✅ CALCULO SEGURO DE DESCUENTOS
    calculateDiscount(original, promo) {
        if (original <= 0 || promo >= original) return 0;
        const discount = ((original - promo) / original) * 100;
        return Math.max(0, Math.min(100, Math.round(discount)));
    }

    // ✅ SANITIZACIÓN DE TEXTO (Anti-XSS)
    sanitizeText(text) {
        if (typeof text !== 'string') return '';
        
        // Eliminar caracteres peligrosos
        return text
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#x27;')
            .replace(/\//g, '&#x2F;')
            .substring(0, 500); // Limitar longitud
    }

    // ✅ SANITIZACIÓN DE HTML
    sanitizeHTML(html) {
        const temp = document.createElement('div');
        temp.textContent = html;
        return temp.innerHTML;
    }

    // ✅ GENERACIÓN SEGURA DE ESTRELLAS
    generateSecureStarRating(rating) {
        const safeRating = Math.max(0, Math.min(5, parseFloat(rating) || 0));
        let stars = '';
        
        for (let i = 1; i <= 5; i++) {
            if (i <= Math.floor(safeRating)) {
                stars += '<i class="bi bi-star-fill"></i>';
            } else if (i === Math.ceil(safeRating) && safeRating % 1 >= 0.3) {
                stars += '<i class="bi bi-star-half"></i>';
            } else {
                stars += '<i class="bi bi-star"></i>';
            }
        }
        return stars;
    }

    // ✅ GENERACIÓN SEGURA DE HTML
    generateSecureProductHTML(product) {
        // Validar producto primero
        const errors = this.validateProduct(product);
        if (errors.length > 0) {
            console.warn(`Producto ${product.id} inválido:`, errors);
            return this.getErrorProductHTML(product.id);
        }

        // Cálculos seguros
        const discount = this.calculateDiscount(product.priceOriginal, product.pricePromo);
        const savings = product.priceOriginal - product.pricePromo;

        // Sanitizar todos los textos
        const safeName = this.sanitizeText(product.name);
        const safeCategory = this.sanitizeText(product.category);
        const safeImage = this.sanitizeText(product.image);

        return `
            <div class="col-lg-3 col-md-6 mb-4" data-product-id="${product.id}">
                <div class="promotion-product-card">
                    <!-- IMAGEN SEGURA -->
                    <div class="promotion-product-image">
                        <a href="#" class="product-image-link" onclick="secureProductsLoader.viewProduct('${product.id}'); return false;">
                            <img src="${this.config.settings.imagePath}${safeImage}" 
                                 alt="${safeName}" 
                                 class="img-fluid"
                                 loading="lazy"
                                 onerror="this.src='assets/img/placeholder.jpg'">
                            <div class="image-overlay">
                                <span class="view-details">Ver Detalles</span>
                            </div>
                        </a>
                        
                        <!-- BADGES SEGUROS -->
                        <div class="product-badges">
                            ${product.badges.map(badge => 
                                `<span class="product-badge">${this.sanitizeHTML(badge)}</span>`
                            ).join('')}
                            <span class="discount-badge">-${discount}%</span>
                        </div>
                    </div>

                    <!-- INFORMACIÓN SEGURA -->
                    <div class="promotion-product-info">
                        <div class="product-header">
                            <h6 class="product-name">
                                <a href="#" onclick="secureProductsLoader.viewProduct('${product.id}'); return false;">
                                    ${safeName}
                                </a>
                            </h6>
                            <span class="product-category">${safeCategory}</span>
                        </div>

                        <!-- PRECIOS SEGUROS -->
                        <div class="price-section">
                            <div class="price-comparison">
                                <span class="original-price">${product.priceOriginal} ${this.config.storeInfo.currencySymbol}</span>
                                <span class="promo-price">${product.pricePromo} ${this.config.storeInfo.currencySymbol}</span>
                            </div>
                            <div class="savings-info">
                                <span class="savings-amount">Ahorras: ${savings} ${this.config.storeInfo.currencySymbol}</span>
                            </div>
                        </div>

                        <!-- RATING SEGURO -->
                        <div class="product-rating">
                            <div class="stars">
                                ${this.generateSecureStarRating(product.rating)}
                            </div>
                            <span class="rating-count">(${product.reviews} reseñas)</span>
                        </div>

                        <!-- CARACTERÍSTICAS SEGURAS -->
                        <div class="product-features">
                            ${product.features.map(feature => 
                                `<span class="feature-tag">✓ ${this.sanitizeText(feature)}</span>`
                            ).join('')}
                        </div>

                        <!-- BOTONES SEGUROS -->
                        <div class="product-actions">
                            <button class="btn btn-primary btn-view" 
                                    onclick="secureProductsLoader.viewProduct('${product.id}')">
                                Ver Detalles
                            </button>
                            <button class="btn btn-success btn-whatsapp" 
                                    onclick="secureWhatsApp.shareProduct('${product.id}')"
                                    data-product-id="${product.id}">
                                <i class="bi bi-whatsapp"></i> Consultar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // ✅ MANEJO SEGURO DE EVENTOS
    viewProduct(productId) {
        // Validar ID seguro
        if (!this.isValidProductId(productId)) {
            this.showError('Producto no válido');
            return;
        }
        
        const product = this.config.products.find(p => p.id === productId);
        if (product) {
            // En un sistema real, redirigiría a página de detalles
            this.showProductModal(product);
        }
    }

    // ✅ VALIDACIÓN DE IDs SEGUROS
    isValidProductId(id) {
        return typeof id === 'string' && 
               /^[a-z0-9\-]+$/.test(id) && 
               id.length <= 50;
    }

    // ✅ CARGA SEGURA DE PRODUCTOS
    loadSecureProducts() {
        const container = document.querySelector('.featured-products-row');
        if (!container) {
            console.error('Contenedor no encontrado');
            return false;
        }

        try {
            const validProducts = this.config.products
                .slice(0, this.config.settings.maxProducts)
                .filter(product => this.validateProduct(product).length === 0);

            if (validProducts.length === 0) {
                container.innerHTML = this.getErrorMessage();
                return false;
            }

            container.innerHTML = validProducts
                .map(product => this.generateSecureProductHTML(product))
                .join('');

            this.initialized = true;
            console.log(`✅ ${validProducts.length} productos cargados seguramente`);
            return true;

        } catch (error) {
            console.error('Error cargando productos:', error);
            container.innerHTML = this.getErrorMessage();
            return false;
        }
    }

    // ✅ MENSAJES DE ERROR SEGUROS
    getErrorMessage() {
        return `
            <div class="col-12">
                <div class="alert alert-warning text-center">
                    <i class="bi bi-exclamation-triangle"></i>
                    <h5>Productos no disponibles</h5>
                    <p>Estamos actualizando nuestro catálogo. Intenta nuevamente en unos minutos.</p>
                </div>
            </div>
        `;
    }

    getErrorProductHTML(productId) {
        return `
            <div class="col-12">
                <div class="alert alert-danger">
                    Producto ${this.sanitizeText(productId)} no disponible
                </div>
            </div>
        `;
    }

    // ✅ MODAL SEGURO (para detalles)
    showProductModal(product) {
        // Implementación segura de modal
        const modalHTML = `
            <div class="modal fade" id="productModal" tabindex="-1">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">${this.sanitizeText(product.name)}</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <p><strong>Categoría:</strong> ${this.sanitizeText(product.category)}</p>
                            <p><strong>Precio:</strong> ${product.pricePromo} ${this.config.storeInfo.currencySymbol}</p>
                            <button class="btn btn-success w-100" onclick="secureWhatsApp.shareProduct('${product.id}')">
                                <i class="bi bi-whatsapp"></i> Consultar por WhatsApp
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Aquí iría la lógica para mostrar el modal
        console.log('Mostrar detalles de:', product.name);
    }

    showError(message) {
        // Mostrar error de forma segura
        const safeMessage = this.sanitizeText(message);
        console.error('Error:', safeMessage);
    }
}

// ✅ INICIALIZACIÓN SEGURA GLOBAL
let secureProductsLoader;

function initSecureProductsLoader() {
    if (typeof SecureProductsLoader === 'undefined') {
        console.error('SecureProductsLoader no está definido');
        return null;
    }

    secureProductsLoader = new SecureProductsLoader();
    
    // Esperar a que el DOM esté listo
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            secureProductsLoader.loadSecureProducts();
        });
    } else {
        secureProductsLoader.loadSecureProducts();
    }
    
    return secureProductsLoader;
}

// ✅ INICIALIZAR AUTOMÁTICAMENTE
initSecureProductsLoader();