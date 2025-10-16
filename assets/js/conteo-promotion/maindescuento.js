// assets/js/main.js - SCRIPT ORQUESTADOR SEGURO

// ✅ CONFIGURACIÓN SEGURA
const PROMOTION_CONFIG = {
    loadDelay: 1500, // ms antes de cargar productos
    maxRetries: 3,
    retryDelay: 1000
};

class SecurePromotionOrchestrator {
    constructor() {
        this.initialized = false;
        this.productsLoaded = false;
        this.retryCount = 0;
    }

    // ✅ INICIALIZACIÓN SEGURA
    init() {
        if (this.initialized) {
            //console.warn('⚠️ Orchestrator ya inicializado');
            return;
        }

        //console.log('🚀 Inicializando sistema seguro de promociones...');
        
        // Usar evento seguro
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.startSequence());
        } else {
            this.startSequence();
        }

        this.initialized = true;
    }

    // ✅ SECUENCIA SEGURA DE INICIALIZACIÓN
    startSequence() {
        try {
            // 1. COUNTDOWN PRIMERO (más crítico)
            this.initCountdown();
            
            // 2. PRODUCTOS DESPUÉS (con delay)
            setTimeout(() => {
                this.checkAndLoadProducts();
            }, PROMOTION_CONFIG.loadDelay);
            
        } catch (error) {
            //console.error('❌ Error en secuencia de inicio:', error);
            this.handleInitError(error);
        }
    }

    // ✅ INICIALIZACIÓN SEGURA DE COUNTDOWN
    initCountdown() {
        // Intentar con función mejorada primero
        if (typeof initEnhancedCountdowns === 'function') {
            initEnhancedCountdowns();
            //console.log('✅ Countdown mejorado inicializado');
            return true;
        }
        
        // Fallback: función básica
        if (typeof initCountdownTimers === 'function') {
            initCountdownTimers();
            //console.log('✅ Countdown básico inicializado');
            return true;
        }
        
        //console.warn('⚠️ No se encontró función de countdown');
        return false;
    }

    // ✅ VERIFICAR Y CARGAR PRODUCTOS SEGURO
    checkAndLoadProducts() {
        const isActive = this.checkPromotionStatus();
        
        if (isActive) {
            //console.log('🎯 Promoción ACTIVA - Cargando productos...');
            this.loadProductsWithRetry();
        } else {
            //console.log('⏸️ Promoción INACTIVA - Ocultando productos');
            this.hideProductsSafely();
        }
    }

    // ✅ VERIFICACIÓN SEGURA DE ESTADO
    checkPromotionStatus() {
        // Método 1: Manager seguro si existe
        if (window.promotionManager && typeof window.promotionManager.getStatus === 'function') {
            const status = window.promotionManager.getStatus();
            //console.log('📊 Estado desde manager:', status);
            return status;
        }
        
        // Método 2: Verificación por countdown
        const countdownElement = document.querySelector('.countdown, [data-count]');
        if (countdownElement) {
            return this.checkCountdownStatus(countdownElement);
        }
        
        // Método 3: Fallback - asumir activo si no hay countdown
        //console.warn('⚠️ No se puede verificar estado - asumiendo activo');
        return true;
    }

    // ✅ VERIFICAR ESTADO POR COUNTDOWN
    checkCountdownStatus(element) {
        try {
            const dateString = element.getAttribute('data-count');
            if (!dateString) return true;
            
            // Sanitizar y parsear fecha
            const safeDateString = dateString.replace(/[^0-9\/\-: ]/g, '');
            const endDate = new Date(safeDateString.replace(/\//g, '-'));
            
            if (isNaN(endDate.getTime())) {
                //console.error('❌ Fecha inválida en countdown');
                return true; // Fallback: mostrar productos
            }
            
            const isActive = new Date() < endDate;
            //console.log('📅 Estado por countdown:', isActive ? 'ACTIVO' : 'INACTIVO');
            return isActive;
            
        } catch (error) {
            //console.error('❌ Error verificando countdown:', error);
            return true; // Fallback: mostrar productos
        }
    }

    // ✅ CARGA SEGURA CON REINTENTOS
    loadProductsWithRetry() {
        if (this.productsLoaded) {
            //console.log('✅ Productos ya cargados');
            return;
        }

        const success = this.tryLoadProducts();
        
        if (!success && this.retryCount < PROMOTION_CONFIG.maxRetries) {
            this.retryCount++;
            //console.log(`🔄 Reintento ${this.retryCount} en ${PROMOTION_CONFIG.retryDelay}ms`);
            
            setTimeout(() => {
                this.loadProductsWithRetry();
            }, PROMOTION_CONFIG.retryDelay);
        }
    }

    // ✅ INTENTAR CARGAR PRODUCTOS
    tryLoadProducts() {
        try {
            // ✅ CORREGIDO: Usar el nombre correcto del loader seguro
            if (typeof initSecureProductsLoader === 'function') {
                const loader = initSecureProductsLoader();
                if (loader && loader.loadSecureProducts()) {
                    this.productsLoaded = true;
                    //console.log('✅ Productos seguros cargados correctamente');
                    return true;
                }
            }
            
            // ✅ ALTERNATIVA: Cargador original (si existe)
            if (typeof initPromotionProductsLoader === 'function') {
                const loader = initPromotionProductsLoader();
                if (loader && loader.loadProducts()) {
                    this.productsLoaded = true;
                    //console.log('✅ Productos originales cargados');
                    return true;
                }
            }
            
            //console.error('❌ No se encontró loader de productos válido');
            this.showProductsError();
            return false;
            
        } catch (error) {
            //console.error('❌ Error cargando productos:', error);
            return false;
        }
    }

    // ✅ OCULTAR PRODUCTOS DE FORMA SEGURA
    hideProductsSafely() {
        const containers = [
            '.featured-products-row',
            '.promotion-products',
            '[data-products-container]'
        ];
        
        containers.forEach(selector => {
            const element = document.querySelector(selector);
            if (element) {
                element.style.display = 'none';
                // Limpiar contenido de forma segura
                setTimeout(() => {
                    if (element.parentNode) {
                        element.innerHTML = '<div class="text-center p-4"><p>Promoción finalizada</p></div>';
                    }
                }, 100);
            }
        });
    }

    // ✅ MANEJO SEGURO DE ERRORES
    handleInitError(error) {
        //console.error('💥 Error crítico en orchestrator:', error);
        
        // Mostrar error amigable al usuario
        this.showUserFriendlyError();
        
        // Intentar cargar productos de todos modos (fallback)
        setTimeout(() => {
            this.tryLoadProducts();
        }, 2000);
    }

    // ✅ MOSTRAR ERROR AMIGABLE
    showUserFriendlyError() {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'alert alert-warning text-center mt-3';
        errorDiv.innerHTML = `
            <h5>⚠️ Sistema temporalmente no disponible</h5>
            <p>Estamos teniendo dificultades técnicas. Por favor, intenta recargar la página.</p>
            <button class="btn btn-sm btn-outline-primary" onclick="window.location.reload()">
                Recargar Página
            </button>
        `;
        
        const container = document.querySelector('.featured-products-row, .promotion-products');
        if (container) {
            container.innerHTML = '';
            container.appendChild(errorDiv);
            container.style.display = 'block';
        }
    }

    // ✅ ERROR ESPECÍFICO PARA PRODUCTOS
    showProductsError() {
        const container = document.querySelector('.featured-products-row');
        if (!container) return;
        
        container.innerHTML = `
            <div class="col-12">
                <div class="alert alert-danger text-center">
                    <h5>📦 Error cargando productos</h5>
                    <p>No pudimos cargar los productos en este momento.</p>
                    <button class="btn btn-sm btn-outline-danger" onclick="window.secureOrchestrator.retryLoadProducts()">
                        Reintentar
                    </button>
                </div>
            </div>
        `;
        container.style.display = 'block';
    }

    // ✅ API PARA REINTENTO MANUAL
    retryLoadProducts() {
        this.retryCount = 0;
        this.productsLoaded = false;
        this.loadProductsWithRetry();
    }

    // ✅ VERIFICAR ESTADO DEL SISTEMA
    getSystemStatus() {
        return {
            initialized: this.initialized,
            productsLoaded: this.productsLoaded,
            retryCount: this.retryCount,
            promotionActive: this.checkPromotionStatus(),
            countdownAvailable: !!document.querySelector('.countdown, [data-count]'),
            secureLoaderAvailable: typeof initSecureProductsLoader === 'function',
            originalLoaderAvailable: typeof initPromotionProductsLoader === 'function'
        };
    }
}

// ✅ INICIALIZACIÓN GLOBAL SEGURA
let secureOrchestrator;

function initSecurePromotionSystem() {
    if (typeof SecurePromotionOrchestrator === 'undefined') {
        //console.error('❌ SecurePromotionOrchestrator no disponible');
        return null;
    }

    try {
        secureOrchestrator = new SecurePromotionOrchestrator();
        secureOrchestrator.init();
        return secureOrchestrator;
    } catch (error) {
        //console.error('❌ Error inicializando sistema seguro:', error);
        return null;
    }
}

// ✅ INICIALIZACIÓN AUTOMÁTICA SEGURA
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSecurePromotionSystem);
} else {
    setTimeout(initSecurePromotionSystem, 100);
}

// ✅ API GLOBAL SEGURA PARA DEBUG
window.SecurePromotionDebug = {
    status: () => secureOrchestrator?.getSystemStatus(),
    retry: () => secureOrchestrator?.retryLoadProducts(),
    forceLoad: () => secureOrchestrator?.tryLoadProducts(),
    
    // Diagnóstico completo
    diagnose: function() {
        //console.group('🔍 DIAGNÓSTICO SEGURO DEL SISTEMA');
        
        if (!secureOrchestrator) {
            //console.error('❌ Orchestrator no inicializado');
        } else {
            const status = this.status();
            //console.log('📊 Estado:', status);
        }
        
        //console.log('🔧 Loaders disponibles:');
        //console.log('  - Secure:', typeof initSecureProductsLoader);
        //console.log('  - Original:', typeof initPromotionProductsLoader);
        //console.log('  - Countdown:', typeof initEnhancedCountdowns);
        
        //console.log('🎯 Elementos en DOM:');
        //console.log('  - Products container:', !!document.querySelector('.featured-products-row'));
        //console.log('  - Countdown element:', !!document.querySelector('.countdown'));
        
        //console.groupEnd();
    }
};

// ✅ COMPATIBILIDAD CON CÓDIGO EXISTENTE
// Mantener funciones globales antiguas para compatibilidad
window.checkPromotionStatusAndLoad = function() {
    //console.warn('⚠️ Usando función legacy - migrar a SecurePromotionDebug');
    if (secureOrchestrator) {
        secureOrchestrator.checkAndLoadProducts();
    }
};

window.debugPromotionSystem = function() {
    //console.warn('⚠️ Usando debug legacy - migrar a SecurePromotionDebug.diagnose()');
    SecurePromotionDebug.diagnose();
};