// assets/js/countdown-enhanced.js
class EnhancedCountdown {
    constructor(countDownItem) {
        this.element = countDownItem;
        this.endDate = this.parsePlantillaDate(countDownItem.getAttribute('data-count'));
        this.timer = null;
        this.states = {
            ACTIVE: 'active',
            URGENT: 'urgent',
            CRITICAL: 'critical',
            ENDED: 'ended'
        };
        
        //console.log('🕒 Countdown inicializado para:', this.endDate);
        this.init();
    }

    // ✅ FORMATO COMPATIBLE CON LA PLANTILLA ORIGINAL: "2025/09/23 23:59:59"
    parsePlantillaDate(dateString) {
        // Formato original de la plantilla: "2025/09/23 23:59:59"
        if (dateString.includes(' ')) {
            const [datePart, timePart] = dateString.split(' ');
            const [year, month, day] = datePart.split('/');
            return new Date(`${year}-${month}-${day}T${timePart}`);
        }
        
        // Fallback para otros formatos
        return new Date(dateString.replace(/\//g, '-'));
    }

    init() {
        this.element.classList.remove(...Object.values(this.states));
        
        // ✅ VERIFICACIÓN INMEDIATA DEL ESTADO
        this.checkInitialState();
        
        // Iniciar actualización continua (solo si está activo)
        if (this.isPromotionActive()) {
            this.timer = setInterval(() => this.update(), 1000);
            this.update(); // Primera actualización inmediata
        } else {
            this.handleEnd(); // Promoción ya terminó
        }
    }

    isPromotionActive() {
        const now = new Date().getTime();
        const timeleft = this.endDate - now;
        return timeleft > 0;
    }

    checkInitialState() {
        const isActive = this.isPromotionActive();
        //console.log('📊 Estado inicial de promoción:', isActive ? 'ACTIVA' : 'TERMINADA');
        
        this.togglePromotionProducts(isActive);
        this.togglePromotionSection(isActive);
    }

    update() {
        const now = new Date().getTime();
        const timeleft = this.endDate - now;

        if (timeleft <= 0) {
            this.handleEnd();
            return;
        }

        this.calculateAndDisplay(timeleft);
        this.updateState(timeleft);
    }

    calculateAndDisplay(timeleft) {
        const days = Math.floor(timeleft / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeleft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeleft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeleft % (1000 * 60)) / 1000);

        // ✅ COMPATIBLE CON SELECTORES ORIGINALES
        this.updateElement('.count-days', days);
        this.updateElement('.count-hours', hours);
        this.updateElement('.count-minutes', minutes);
        this.updateElement('.count-seconds', seconds);
    }

    updateElement(selector, value) {
        const element = this.element.querySelector(selector);
        if (element) {
            element.textContent = value.toString().padStart(2, '0');
        }
    }

    updateState(timeleft) {
        const hoursLeft = Math.floor(timeleft / (1000 * 60 * 60));

        this.element.classList.remove(this.states.URGENT, this.states.CRITICAL);

        if (hoursLeft < 24) {
            this.element.classList.add(this.states.URGENT);
        }
        if (hoursLeft < 1) {
            this.element.classList.add(this.states.CRITICAL);
        }

        // ✅ MANTENER PRODUCTOS VISIBLES MIENTRAS ESTÉ ACTIVO
        this.togglePromotionProducts(true);
    }

    // ✅ CONTROL DE PRODUCTOS MEJORADO
    togglePromotionProducts(show) {
        const productsRow = document.querySelector('.featured-products-row');
        if (productsRow) {
            if (show) {
                productsRow.style.display = 'flex';
                productsRow.style.opacity = '1';
                //console.log('📦 Productos de promoción MOSTRADOS');
            } else {
                productsRow.style.display = 'none';
                productsRow.style.opacity = '0';
                //console.log('📦 Productos de promoción OCULTADOS');
            }
        }
    }

    togglePromotionSection(show) {
        const promotionSection = this.element.closest('.call-to-action');
        if (promotionSection) {
            promotionSection.classList.toggle('promotion-active', show);
            promotionSection.classList.toggle('promotion-ended', !show);
        }
    }

    handleEnd() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
        
        this.element.classList.add(this.states.ENDED);
        
        // ✅ MOSTRAR "00" EN EL COUNTDOWN
        this.updateElement('.count-days', 0);
        this.updateElement('.count-hours', 0);
        this.updateElement('.count-minutes', 0);
        this.updateElement('.count-seconds', 0);
        
        this.showEndedMessage();
        this.disableActionButtons();
        this.togglePromotionProducts(false);
        
        //console.log('🎯 Promoción finalizada. Productos ocultados.');
    }

    showEndedMessage() {
        // Solo mostrar mensaje si no hay contenido de countdown
        this.element.innerHTML = `
            <div class="countdown-ended">
                <div class="ended-icon">⏰</div>
                <h3>Oferta Finalizada</h3>
                <p>¡Gracias por participar! Próximamente nuevas ofertas.</p>
            </div>
        `;
    }

    disableActionButtons() {
        const buttons = this.element.closest('.main-content')?.querySelectorAll('.btn-shop-now, .btn-view-deals');
        if (!buttons) return;

        buttons.forEach(btn => {
            btn.classList.add('btn-disabled');
            btn.style.pointerEvents = 'none';
            btn.textContent = 'Oferta Finalizada';
        });
    }

    destroy() {
        if (this.timer) {
            clearInterval(this.timer);
        }
    }
}

// ✅ INICIALIZACIÓN COMPATIBLE
function initEnhancedCountdowns() {
    const countdowns = document.querySelectorAll('.countdown');
    
    if (countdowns.length === 0) {
        //console.warn('⚠️ No se encontraron elementos .countdown');
        return;
    }

    // Detener intervalos anteriores
    if (window.countdownIntervals) {
        window.countdownIntervals.forEach(interval => clearInterval(interval));
    }
    
    if (window.countdownInstances) {
        window.countdownInstances.forEach(instance => instance.destroy());
    }

    window.countdownInstances = [];
    window.countdownIntervals = [];

    countdowns.forEach(countDownItem => {
        try {
            const instance = new EnhancedCountdown(countDownItem);
            window.countdownInstances.push(instance);
        } catch (error) {
            //console.error('❌ Error inicializando countdown:', error);
            
            // ✅ FALLBACK: Usar script original si falla
            //console.log('🔄 Intentando con script original...');
            initOriginalCountdown(countDownItem);
        }
    });

    //console.log(`✅ ${window.countdownInstances.length} countdown(s) mejorado(s) inicializado(s)`);
}

// ✅ FALLBACK CON SCRIPT ORIGINAL
function initOriginalCountdown(countDownItem) {
    function updateCountDown() {
        const timeleft = new Date(countDownItem.getAttribute('data-count')).getTime() - new Date().getTime();
        const days = Math.floor(timeleft / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeleft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeleft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeleft % (1000 * 60)) / 1000);

        const daysElement = countDownItem.querySelector('.count-days');
        const hoursElement = countDownItem.querySelector('.count-hours');
        const minutesElement = countDownItem.querySelector('.count-minutes');
        const secondsElement = countDownItem.querySelector('.count-seconds');

        if (daysElement) daysElement.innerHTML = days;
        if (hoursElement) hoursElement.innerHTML = hours;
        if (minutesElement) minutesElement.innerHTML = minutes;
        if (secondsElement) secondsElement.innerHTML = seconds;

        // ✅ CONTROL DE PRODUCTOS EN FALLBACK
        toggleProductsVisibility(timeleft > 0);
    }

    function toggleProductsVisibility(show) {
        const productsRow = document.querySelector('.featured-products-row');
        if (productsRow) {
            productsRow.style.display = show ? 'flex' : 'none';
        }
    }

    // Verificación inicial
    const initialTimeleft = new Date(countDownItem.getAttribute('data-count')).getTime() - new Date().getTime();
    toggleProductsVisibility(initialTimeleft > 0);

    // Intervalo
    updateCountDown();
    const interval = setInterval(updateCountDown, 1000);
    window.countdownIntervals.push(interval);
}

// ✅ FUNCIÓN PARA CAMBIAR FECHA FÁCILMENTE
function setPromotionDate(newDateString) {
    // Formato: "2025/09/26 23:59:59"
    if (window.countdownInstances && window.countdownInstances.length > 0) {
        const instance = window.countdownInstances[0];
        
        // Destruir instancia anterior
        instance.destroy();
        
        // Actualizar atributo en HTML
        instance.element.setAttribute('data-count', newDateString);
        
        // Crear nueva instancia
        const newInstance = new EnhancedCountdown(instance.element);
        window.countdownInstances[0] = newInstance;
        
        //console.log('🔄 Fecha de promoción actualizada:', newDateString);
    } else {
        //console.error('❌ No hay instancias de countdown activas');
    }
}

// ✅ DETECCIÓN AUTOMÁTICA DE CAMBIOS EN data-count
function setupDataCountObserver() {
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === 'attributes' && mutation.attributeName === 'data-count') {
                //console.log('🔍 data-count modificado, reiniciando countdown...');
                initEnhancedCountdowns();
            }
        });
    });

    const countdownElement = document.querySelector('.countdown');
    if (countdownElement) {
        observer.observe(countdownElement, { attributes: true });
    }
}

// ✅ INICIALIZACIÓN COMPLETA
document.addEventListener('DOMContentLoaded', function() {
    //console.log('🚀 Inicializando sistema de countdown mejorado...');
    initEnhancedCountdowns();
    setupDataCountObserver();
    
    // ✅ DEBUG: Verificar estado en consola
    window.checkPromotionStatus = function() {
        if (window.countdownInstances && window.countdownInstances.length > 0) {
            const instance = window.countdownInstances[0];
            const isActive = instance.isPromotionActive();
            //console.log('📊 Estado promoción:', isActive ? 'ACTIVA' : 'TERMINADA');
            //console.log('📅 Fecha final:', instance.endDate);
            return isActive;
        }
        return null;
    };
});

// ✅ API PÚBLICA
window.promotionManager = {
    setDate: setPromotionDate,
    getStatus: () => window.countdownInstances?.[0]?.isPromotionActive(),
    restart: initEnhancedCountdowns
};