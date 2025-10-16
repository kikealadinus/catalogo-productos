// Inicialización de la categoría Accesorios

document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("product-container");
    if (!container) return;

    // Renderizar productos
    container.innerHTML = accesorios.map(renderAccesorioCard).join("");

    // Evento: redirigir a detalle del producto
    container.addEventListener("click", (e) => {
        const card = e.target.closest(".product-item");
        if (card) {
        const productId = card.dataset.id;
        window.location.href = `detalle-accesorio.html?id=${productId}`;
        }
    });
});