// Función que genera la tarjeta HTML de cada producto electrónico

function renderElectronicoCard(product) {
    const stars = renderStars(product.rating);
    const colors = product.hasColors ? renderColors(product.colors) : "";

  return `
        <div class="col-lg-3 col-md-4 col-6 d-flex align-items-stretch">
            <div class="product-item" data-id="${product.id}">
                <div class="product-img position-relative overflow-hidden">
                <img src="../../assets/img/productos/electronicos/${product.image}" 
                    alt="${product.name}" class="img-fluid w-100 rounded" loading="lazy">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
                </div>

                <div class="product-info text-center mt-3">
                <h6 class="product-title fw-semibold">${product.name}</h6>
                <div class="product-rating text-warning mb-2">${stars}</div>
                <div class="product-price">
                    <span class=" fw-bold">${product.price} Bs</span>
                    ${product.originalPrice ? `<span class="text-muted text-decoration-line-through ms-2">${product.originalPrice} Bs</span>` : ""}
                </div>
                ${colors}
                </div>
            </div>
        </div>
    `;
}

// Renderizado de estrellas según la valoración
function renderStars(rating) {
    let html = "";
    for (let i = 1; i <= 5; i++) {
        html += i <= rating
        ? '<i class="bi bi-star-fill"></i>'
        : '<i class="bi bi-star"></i>';
    }
    return html;
}

// Renderizado de los colores disponibles
function renderColors(colors) {
  return `
        <div class="product-colors mt-2 d-flex justify-content-center gap-2">
        ${colors.map(c => `<span class="color-dot" style="background-color:${c};"></span>`).join('')}
        </div>
    `;
}
