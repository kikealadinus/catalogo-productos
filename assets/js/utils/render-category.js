document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("best-sellers-container");
  if (!container) return;

    // Generar dinámicamente las tarjetas
    container.innerHTML = categories.bestSellers.map(category => {
        const stars = renderStars(category.rating);
        return `
            <div class="col-lg-3 col-md-4 col-6 d-flex align-items-stretch">
                <div class="product-item" data-slug="${category.categorySlug}">
                    <div class="product-img position-relative overflow-hidden">
                        <img src="assets/img/categorias/${category.image}" 
                            alt="${category.name}" 
                            class="img-fluid w-100 rounded" loading="lazy">

                        ${category.badge ? `<span class="product-badge">${category.badge}</span>` : ""}
                    </div>

                    <div class="product-info text-center mt-3">
                        <a href="partials/${category.categorySlug}/categoria.html" 
                        class="category-link text-decoration-none text-primary fw-medium d-block mb-2">
                        ${category.category}
                        </a>
                        <h6 class="product-title fw-semibold">${category.name}</h6>
                        <div class="product-rating text-warning">${stars}</div>
                    </div>
                </div>
            </div>
        `;
    }).join("");

  // Evento click → redirige a la categoría
  container.addEventListener("click", (e) => {
        const card = e.target.closest(".product-item");
        if (card) {
        const slug = card.dataset.slug;
        window.location.href = `partials/${slug}/categoria.html`;
        }
    });
});

// Función auxiliar para mostrar estrellas
function renderStars(rating) {
    let html = "";
    for (let i = 1; i <= 5; i++) {
        html += i <= rating
        ? '<i class="bi bi-star-fill"></i>'
        : '<i class="bi bi-star"></i>';
    }
    return html;
}
