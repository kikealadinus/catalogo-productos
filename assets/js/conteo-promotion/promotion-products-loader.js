// CONFIGURACIÓN SEGURA - DATOS PÚBLICOS
const PROMOTION_PRODUCTS_CONFIG = {
// Información pública de la tienda
storeInfo: {
    name: "Tienda Online",
    currency: "Bs",
    currencySymbol: "Bs"
},

// PRODUCTOS CON DESCUENTOS
products: [
    {
    id: 'promo-1',
    name: 'Cartera de Cuero Genuino',
    category: 'Accesorios Premium',
    image: 'product-1.webp',
    priceOriginal: 580,
    pricePromo: 400,
    badges: ['Remate', 'Premium'],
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
    badges: ['Profesional', 'Alta calidad'],
    features: ['Grafito premium', 'No quiebra fácil'],
    rating: 4.3,
    reviews: 28
    },
    {
    id: 'promo-3',
    name: 'Camisa Casual Premium',
    category: 'Ropa Masculina',
    image: 'product-3.webp',
    priceOriginal: 120,
    pricePromo: 60,
    badges: ['Formal', 'Algodón Orgánico'],
    features: ['100% algodón', 'Planchado permanente', 'Talles exactos'],
    rating: 4.6,
    reviews: 67
    },
    {
    id: 'promo-4',
    name: 'Zapatos Deportivos Running',
    category: 'Calzado Deportivo',
    image: 'product-4.webp',
    priceOriginal: 300,
    pricePromo: 150,
    badges: ['Running', 'Ultra Livianos'],
    features: ['Amortiguación air', 'Material transpirable', 'Suela antideslizante'],
    rating: 4.7,
    reviews: 89
    }
],

// CONFIGURACIÓN TÉCNICA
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

    // VALIDACIÓN SEGURA DE PRODUCTOS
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

    // VALIDACIÓN SEGURA DE PRECIOS
    isValidPrice(price) {
        return typeof price === 'number' && price > 0 && price < 1000000 && Number.isInteger(price);
    }

    // CÁLCULO SEGURO DE DESCUENTOS
    calculateDiscount(original, promo) {
        if (original <= 0 || promo >= original) return 0;
        const discount = ((original - promo) / original) * 100;
        return Math.max(0, Math.min(100, Math.round(discount)));
    }

    // SANITIZACIÓN DE TEXTO (Anti-XSS)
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

    // GENERACIÓN SEGURA DE ESTRELLAS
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

    // GENERACIÓN SEGURA DE HTML
    generateSecureProductHTML(product) {
        // Validar producto primero
        const errors = this.validateProduct(product);
        if (errors.length > 0) {
            //console.warn(`Producto ${product.id} inválido:`, errors);
            return this.getErrorProductHTML(product.id);
        }

        // Cálculos seguros
        const discount = this.calculateDiscount(product.priceOriginal, product.pricePromo);
        const savings = product.priceOriginal - product.pricePromo;

        // Sanitizar todos los textos
        const safeName = this.sanitizeText(product.name);
        const safeCategory = this.sanitizeText(product.category);
        const safeImage = this.sanitizeText(product.image);

        /* console.log(`🔍 Debug - Producto ${product.id}:`, {
            badges: product.badges,
            discount: discount
        }); */

        return `
            <div class="col-lg-3 col-md-6 mb-4" data-product-id="${product.id}">
                <div class="promotion-product-card">
                    <!-- IMAGEN SEGURA -->
                    <div class="promotion-product-image">
                        <img src="${this.config.settings.imagePath}${safeImage}"
                            alt="${safeName}"
                            class="img-fluid"
                            loading="lazy"
                            onerror="this.src='assets/img/placeholder.jpg'">
                        
                        <!-- BADGES SEGUROS - LADO IZQUIERDO -->
                        <div class="product-badges-left promotion-badges-container custom-badges-wrapper">
                            ${product.badges.map((badge, index) => 
                            `<span class="product-badge promotion-single-badge custom-single-badge badge-${index}">${this.sanitizeText(badge)}</span>`
                            ).join("")}
                        </div>

                        <!-- PORCENTAJE DE DESCUENTO - LADO DERECHO -->
                        <div class="discount-badge-container promotion-discount-container custom-discount-wrapper">
                            <span class="discount-badge promotion-discount-badge custom-discount-badge">-${discount}%</span>
                        </div>
                    </div>

                    <!-- INFORMACIÓN SEGURA -->
                    <div class="promotion-product-info">
                    <div class="product-header">
                        <h6 class="product-name">${safeName}</h6>
                        <span class="product-category">${safeCategory}</span>
                    </div>

                    <!-- PRECIOS SEGUROS -->
                    <div class="price-section">
                        <div class="price-comparison">
                        <span class="original-price">${this.config.storeInfo.currencySymbol} ${product.priceOriginal}</span>
                        <span class="promo-price">${this.config.storeInfo.currencySymbol} ${product.pricePromo}</span>
                        </div>
                        <div class="savings-info">
                        <span class="savings-amount">Ahorras: ${this.config.storeInfo.currencySymbol} ${savings}</span>
                        </div>
                    </div>

                    <!-- RATING SEGURO -->
                    <div class="product-rating">
                        <div class="stars">
                        ${this.generateSecureStarRating(product.rating)}
                        </div>
                        <span class="rating-count">${product.reviews} reseñas</span>
                    </div>

                    <!-- CARACTERÍSTICAS SEGURAS -->
                    <div class="product-features">
                        ${product.features.map(feature => 
                        `<span class="feature-tag">${this.sanitizeText(feature)}</span>`
                        ).join("")}
                    </div>

                    <!-- BOTÓN WHATSAPP -->
                    <div class="product-actions">
                        <button class="btn btn-success btn-whatsapp"
                        onclick="secureProductsLoader.shareProductWhatsApp('${product.id}')"
                        data-product-id="${product.id}">
                        <i class="bi bi-whatsapp"></i> Consultar por WhatsApp
                        </button>
                    </div>
                    </div>
                </div>
            </div>
            `;
        }

    // COMPARTIR PRODUCTO POR WHATSAPP - VERSIÓN MEJORADA
    shareProductWhatsApp(productId) {
        const product = this.config.products.find(p => p.id === productId);
        if (!product) {
            //console.error('Producto no encontrado');
            return;
        }

        const discount = this.calculateDiscount(product.priceOriginal, product.pricePromo);
        const savings = product.priceOriginal - product.pricePromo;
        
        // Mensaje más completo y profesional
        const message = `¡Hola! 👋 Estoy interesado/a en el producto:%0A%0A` +
                        `🏷️ *${this.sanitizeText(product.name)}*%0A` +
                        `📂 Categoría: ${this.sanitizeText(product.category)}%0A` +
                        `💰 *Precios:*%0A` +
                        `   • Original: ${this.config.storeInfo.currencySymbol} ${product.priceOriginal}%0A` +
                        `   • Promoción: ${this.config.storeInfo.currencySymbol} ${product.pricePromo}%0A` +
                        `   • Descuento: ${discount}%25%0A` +
                        `   • Ahorras: ${this.config.storeInfo.currencySymbol} ${savings}%0A%0A` +
                        `⭐ Calificación: ${product.rating}/5 (${product.reviews} reseñas)%0A%0A` +
                        `🔧 *Características:*%0A` +
                        product.features.map(feature => `   • ${this.sanitizeText(feature)}`).join('%0A') + `%0A%0A` +
                        `¿Podrías darme más información sobre disponibilidad y formas de pago? ¡Gracias! 😊`;

        const phoneNumber = ''; // Aquí puedes agregar un número específico si lo deseas
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
        
        window.open(whatsappUrl, '_blank');
    }

    // CARGA SEGURA DE PRODUCTOS
    loadSecureProducts() {
        const container = document.querySelector('.featured-products-row');
        if (!container) {
        //console.error('Contenedor no encontrado');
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
            .join("");

        this.initialized = true;
        //console.log(`✔ ${validProducts.length} productos cargados seguramente`);
        return true;
        } catch (error) {
            //console.error('Error cargando productos:', error);
            container.innerHTML = this.getErrorMessage();
            return false;
        }
    }

    // MENSAJES DE ERROR SEGUROS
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
}

// INICIALIZACIÓN SEGURA GLOBAL
let secureProductsLoader;

function initSecureProductsLoader() {
if (typeof SecureProductsLoader === 'undefined') {
    //console.error('SecureProductsLoader no está definido');
    return null;
}

secureProductsLoader = new SecureProductsLoader();

// Esperar a que el DOM esté listo
if (document.readyState === "loading") {
    document.addEventListener('DOMContentLoaded', () => {
    secureProductsLoader.loadSecureProducts();
    });
} else {
    secureProductsLoader.loadSecureProducts();
}

return secureProductsLoader;
}

// INICIALIZAR AUTOMÁTICAMENTE
initSecureProductsLoader();