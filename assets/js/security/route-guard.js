/**
 * ==========================================================
 * FRONTEND ROUTE GUARD EXTENDIDO (Versión 2.0)
 * ==========================================================
 * - Valida rutas y parámetros de productos.
 * - Importa dinámicamente el archivo de configuración correcto.
 * - Registra intentos no autorizados en localStorage (solo informativo).
 * ==========================================================
 */

(async function () {
    const LOG_KEY = "kmtech_security_log";

    // ---------- Función auxiliar: registrar eventos ----------
    function registerSecurityEvent(type, message) {
        const logs = JSON.parse(localStorage.getItem(LOG_KEY) || "[]");
        logs.push({
            type,
            message,
            path: window.location.pathname,
            params: window.location.search,
            date: new Date().toLocaleString(),
        });
        localStorage.setItem(LOG_KEY, JSON.stringify(logs.slice(-50))); // Máximo 50 registros
    }

    // ---------- Configuración de rutas válidas ----------
    const categoryConfigs = {
        accesorios:      "../../js/accesorios/accesorio-config.js",
        cargadores:      "../../js/cargadres/cargador-config.js",
        deportes:        "../../js/deportes/deporte-config.js",
        electronicos:    "../../js/electronicos/electronico-config.js",
        fisioterapias:   "../../js/fisioterapias/fisioterapia-config.js",
        herramientas:    "../../js/herramientas/herramienta-config.js",
        hogar:           "../../js/hogar/hogar-config.js",
        "moda-bellezas": "../../js/modabelleza/modabelleza-config.js",
    };

    // ---------- Detectar categoría ----------
    const currentPath = window.location.pathname.toLowerCase();
    let currentCategory = null;

    for (const key of Object.keys(categoryConfigs)) {
        if (currentPath.includes(`/partials/${key}/`)) {
            currentCategory = key;
            break;
        }
    }

    if (!currentCategory) {
        registerSecurityEvent("RUTA_INVÁLIDA", "Intento de acceso a ruta no autorizada.");
        alert("⚠️ No tienes permiso para acceder a esta ruta.");
        window.location.href = "../../../index.html";
        return;
    }

    // ---------- Validar parámetro ID ----------
    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id");

    if (productId) {
        try {
        const configModule = await import(categoryConfigs[currentCategory]);
        const allProducts =
            configModule.categories?.bestSellers ||
            configModule.products ||
            [];

        const validIds = allProducts.map((p) => p.id);

        if (!validIds.includes(productId)) {
            registerSecurityEvent(
            "ID_INVÁLIDO",
            `ID "${productId}" no pertenece a la categoría "${currentCategory}".`
            );
            alert("🚫 ID inválido o manipulado. No tienes permiso para acceder a este contenido.");
            window.location.href = "../../../index.html";
            return;
        }
        } catch (err) {
        registerSecurityEvent("ERROR_CONFIG", `Error al cargar configuración: ${err.message}`);
        alert("❌ Error al validar los datos de esta ruta.");
        window.location.href = "../../../index.html";
        return;
        }
    }

    // ---------- Limpieza de logs antiguos (opcional cada carga) ----------
    const logs = JSON.parse(localStorage.getItem(LOG_KEY) || "[]");
    if (logs.length > 50) localStorage.setItem(LOG_KEY, JSON.stringify(logs.slice(-50)));
})();
