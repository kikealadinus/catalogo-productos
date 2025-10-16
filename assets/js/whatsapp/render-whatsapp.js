// =============================================
// 🛡️ SECURE WHATSAPP SHARER - SEGURO
// =============================================

class SecureWhatsAppSharer {
    constructor() {
        this.config = {
            // ✅ NÚMERO SEGURO - SOLO USO INTERNO
            whatsappNumber: this.getSecureWhatsAppNumber(),
            storeName: "Tienda HyM Online",
            maxMessageLength: 1000
        };
        
        this.init();
    }

    // ✅ OBTENER NÚMERO DE FORMA SEGURA
    getSecureWhatsAppNumber() {
        // Método 1: Desde atributo data- en el HTML (recomendado)
        const dataNumber = document.querySelector('[data-whatsapp-number]')?.dataset.whatsappNumber;
        if (dataNumber && this.isValidWhatsAppNumber(dataNumber)) {
            return this.cleanNumber(dataNumber);
        }
        
        // Método 2: Variable global segura
        if (typeof window.SECURE_WHATSAPP_NUMBER !== 'undefined' && 
            this.isValidWhatsAppNumber(window.SECURE_WHATSAPP_NUMBER)) {
            return this.cleanNumber(window.SECURE_WHATSAPP_NUMBER);
        }
        
        // Método 3: Fallback (debes configurar esto)
        const fallback = "59176139406"; // ⚠️ CONFIGURA ESTE NÚMERO
        console.warn('Usando número de WhatsApp por defecto - Configura el número real');
        return this.cleanNumber(fallback);
    }

    // ✅ VALIDACIÓN SEGURA DE NÚMEROS
    isValidWhatsAppNumber(number) {
        const clean = this.cleanNumber(number);
        return clean.length >= 10 && 
               clean.length <= 15 && 
               /^\d+$/.test(clean) &&
               !clean.startsWith('0') && // No debe empezar con 0
               !clean.includes('+');     // No debe incluir +
    }

    // ✅ LIMPIAR NÚMERO
    cleanNumber(number) {
        return String(number).replace(/\D/g, '');
    }

    // ✅ INICIALIZACIÓN SEGURA
    init() {
        this.bindSecureEvents();
        this.validateConfiguration();
    }

    // ✅ VALIDAR CONFIGURACIÓN
    validateConfiguration() {
        if (!this.isValidWhatsAppNumber(this.config.whatsappNumber)) {
            console.error('❌ Número de WhatsApp inválido:', this.config.whatsappNumber);
            this.showConfigError();
            return false;
        }
        
        //console.log('✅ WhatsApp Sharer configurado correctamente');
        return true;
    }

    // ✅ EVENTOS SEGUROS
    bindSecureEvents() {
        document.addEventListener('click', (e) => {
            this.handleSecureClick(e);
        });
    }

    // ✅ MANEJO SEGURO DE CLICKS
    handleSecureClick(e) {
        const whatsappBtn = e.target.closest('.btn-whatsapp, [data-whatsapp-action]');
        
        if (whatsappBtn) {
            e.preventDefault();
            e.stopPropagation();
            
            const productId = this.getSecureProductId(whatsappBtn);
            if (productId && this.isValidProductId(productId)) {
                this.shareProduct(productId);
            } else {
                this.shareGeneralInquiry();
            }
        }
    }

    // ✅ OBTENER ID DE PRODUCTO SEGURO
    getSecureProductId(element) {
        // Método 1: Desde data attribute
        const dataId = element.getAttribute('data-product-id');
        if (dataId && this.isValidProductId(dataId)) {
            return dataId;
        }
        
        // Método 2: Desde el onclick
        const onclick = element.getAttribute('onclick');
        if (onclick) {
            const match = onclick.match(/shareProduct\('([a-zA-Z0-9\-_]+)'\)/);
            if (match && this.isValidProductId(match[1])) {
                return match[1];
            }
        }
        
        return null;
    }

    // ✅ VALIDACIÓN SEGURA DE IDs
    isValidProductId(id) {
        return typeof id === 'string' && 
               /^[a-zA-Z0-9\-_]+$/.test(id) && 
               id.length >= 3 && 
               id.length <= 50;
    }

    // ✅ COMPARTIR PRODUCTO SEGURO
    shareProduct(productId) {
        if (!this.isValidProductId(productId)) {
            this.showError('ID de producto inválido');
            return;
        }

        const productData = this.getSecureProductData(productId);
        if (!productData) {
            this.showError('Producto no encontrado');
            return;
        }

        const message = this.generateSecureMessage(productData);
        this.openSecureWhatsApp(message);
    }

    // ✅ OBTENER DATOS SEGUROS DEL PRODUCTO
    getSecureProductData(productId) {
        // Método 1: Desde el DOM de forma segura
        const productElement = document.querySelector(`[data-product-id="${this.sanitizeHTML(productId)}"]`);
        if (productElement) {
            return this.extractSecureDataFromDOM(productElement);
        }
        
        // Método 2: Desde productsLoader si está disponible
        if (typeof secureProductsLoader !== 'undefined') {
            const product = secureProductsLoader.config.products.find(p => p.id === productId);
            if (product) {
                return this.sanitizeProductData(product);
            }
        }
        
        return null;
    }

    // ✅ EXTRACCIÓN SEGURA DESDE DOM
    extractSecureDataFromDOM(element) {
        try {
            const data = {
                id: element.getAttribute('data-product-id') || 'unknown',
                name: this.sanitizeText(element.querySelector('.product-name')?.textContent || 'Producto'),
                category: this.sanitizeText(element.querySelector('.product-category')?.textContent || 'General'),
                originalPrice: this.sanitizeText(element.querySelector('.original-price')?.textContent || ''),
                promoPrice: this.sanitizeText(element.querySelector('.promo-price')?.textContent || ''),
                discount: this.sanitizeText(element.querySelector('.discount-badge')?.textContent || ''),
                rating: this.sanitizeText(element.querySelector('.rating-count')?.textContent || '0')
            };
            
            // Validar datos mínimos
            if (!data.name || data.name === 'Producto') {
                return null;
            }
            
            return data;
        } catch (error) {
            console.error('Error extrayendo datos del DOM:', error);
            return null;
        }
    }

    // ✅ SANITIZACIÓN DE DATOS
    sanitizeProductData(product) {
        return {
            id: this.sanitizeText(product.id),
            name: this.sanitizeText(product.name),
            category: this.sanitizeText(product.category),
            originalPrice: product.priceOriginal,
            promoPrice: product.pricePromo,
            discount: secureProductsLoader ? 
                secureProductsLoader.calculateDiscount(product.priceOriginal, product.pricePromo) + '%' : '0%',
            rating: product.rating,
            features: Array.isArray(product.features) ? 
                product.features.map(f => this.sanitizeText(f)) : []
        };
    }

    // ✅ GENERACIÓN SEGURA DE MENSAJE
    generateSecureMessage(productData) {
        const safeName = this.sanitizeText(productData.name);
        const safeCategory = this.sanitizeText(productData.category);
        
        // Limitar longitud del mensaje
        const message = `¡Hola ${this.config.storeName}! 👋

Me interesa este producto:

🏷️ *${safeName}*
📁 ${safeCategory}

💰 *PRECIO PROMOCIONAL*
💲 ${productData.promoPrice || 'Consultar'} Bs
${productData.discount ? `🎯 ${productData.discount} de descuento` : ''}

Por favor, necesito saber:
• 📦 Disponibilidad
• 🚚 Costo de envío
• 💳 Métodos de pago

¡Quedo atento a su respuesta! ¡Gracias! 😊`;

        return message.substring(0, this.config.maxMessageLength);
    }

    // ✅ CONSULTA GENERAL SEGURA
    shareGeneralInquiry() {
        const message = `¡Hola ${this.config.storeName}! 👋

Me interesa conocer más sobre sus productos y servicios.

Por favor, necesito información sobre:
• 📦 Productos disponibles
• 🚚 Políticas de envío
• 💳 Métodos de pago
• ⭐ Promociones vigentes

¡Quedo atento a su respuesta! ¡Gracias! 😊`;

        this.openSecureWhatsApp(message);
    }

    // ✅ APERTURA SEGURA DE WHATSAPP
    openSecureWhatsApp(message) {
        if (!this.validateConfiguration()) {
            this.showError('Servicio no disponible');
            return;
        }

        try {
            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://api.whatsapp.com/send?phone=${this.config.whatsappNumber}&text=${encodedMessage}`;
            
            // Abrir en nueva pestaña de forma segura
            const newWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
            
            if (!newWindow) {
                this.showError('Por favor permite ventanas emergentes para WhatsApp');
                return;
            }
            
            // Tracking seguro
            this.trackSecureShare();
            
        } catch (error) {
            //console.error('Error abriendo WhatsApp:', error);
            this.showError('Error al conectar con WhatsApp');
        }
    }

    // ✅ SANITIZACIÓN DE TEXTO (Anti-XSS)
    sanitizeText(text) {
        if (typeof text !== 'string') return '';
        
        return text
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#x27;')
            .replace(/\//g, '&#x2F;')
            .replace(/[^\w\s\u00C0-\u024F\u1E00-\u1EFF\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF\-.,!?@#$%&*()+=\[\]{}|:;]/gi, '')
            .substring(0, 200);
    }

    // ✅ SANITIZACIÓN HTML
    sanitizeHTML(html) {
        const temp = document.createElement('div');
        temp.textContent = html;
        return temp.innerHTML;
    }

    // ✅ TRACKING SEGURO
    trackSecureShare() {
        //console.log('📤 Compartido por WhatsApp de forma segura');
        // Aquí puedes agregar analytics seguro
    }

    // ✅ MANEJO SEGURO DE ERRORES
    showError(message) {
        const safeMessage = this.sanitizeText(message);
        
        // Mostrar notificación segura
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #dc3545;
            color: white;
            padding: 15px;
            border-radius: 5px;
            z-index: 10000;
            max-width: 300px;
        `;
        notification.textContent = safeMessage;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 5000);
    }

    /* showConfigError() {
        console.error('❌ Configuración de WhatsApp incorrecta');
        console.info('ℹ️ Configura el número en tu HTML:');
        console.info('<div data-whatsapp-number="59112345678"></div>');
        console.info('ℹ️ O define: window.SECURE_WHATSAPP_NUMBER = "59112345678"');
    } */
}

// ✅ INICIALIZACIÓN SEGURA GLOBAL
let secureWhatsApp;

function initSecureWhatsAppSharer() {
    if (typeof SecureWhatsAppSharer === 'undefined') {
        console.error('SecureWhatsAppSharer no está definido');
        return null;
    }

    secureWhatsApp = new SecureWhatsAppSharer();
    return secureWhatsApp;
}

// ✅ INICIALIZACIÓN AUTOMÁTICA
document.addEventListener('DOMContentLoaded', function() {
    initSecureWhatsAppSharer();
});

// ✅ API SEGURA GLOBAL
window.SecureWhatsAppAPI = {
    shareProduct: (productId) => secureWhatsApp?.shareProduct(productId),
    shareInquiry: () => secureWhatsApp?.shareGeneralInquiry(),
    validateNumber: (number) => secureWhatsApp?.isValidWhatsAppNumber(number)
};