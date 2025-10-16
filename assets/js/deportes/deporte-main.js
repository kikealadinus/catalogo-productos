// Inicialización de la categoría Electrónicos

document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("product-container");
    if (!container) return;

    // Renderizar productos
    container.innerHTML = deportes.map(renderDeporteCard).join("");

    // Evento: redirigir a detalle del producto
    container.addEventListener("click", (e) => {
        const card = e.target.closest(".product-item");
        if (card) {
        const productId = card.dataset.id;
        window.location.href = `detalle-deporte.html?id=${productId}`;
        }
    });
});
