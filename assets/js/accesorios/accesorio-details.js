(function () {
    const $ = (s) => document.querySelector(s);
    const $all = (s) => Array.from(document.querySelectorAll(s));

    function getParam(name) {
        return new URLSearchParams(window.location.search).get(name);
    }

    function formatPrice(v) {
        return `Bs ${v.toFixed(2)}`;
    }

    function calcDiscount(original, price) {
        if (!original || original <= price) return { percent: 0, saved: 0 };
        const saved = original - price;
        const percent = Math.round((saved / original) * 100);
        return { percent, saved };
    }

    function renderStars(rating) {
        return Array.from({ length: 5 }, (_, i) =>
        i < rating
            ? '<i class="bi bi-star-fill text-warning"></i>'
            : '<i class="bi bi-star text-warning"></i>'
        ).join("");
    }

    document.addEventListener("DOMContentLoaded", () => {
        const id = getParam("id");
        const product = accesorios.find((p) => p.id === id);

        if (!product) {
            alert("Producto no encontrado");
            location.href = "categoria.html";
            return;
        }

        // ============ GALERÍA PRINCIPAL ACCESORIOS ============
        const basePath = "../../assets/img/productos/accesorios/";
        const mainImage = $("#main-product-image");
        const thumbContainer = $(".thumbnail-grid");

        const gallery =
        product.gallery && product.gallery.length
            ? product.gallery
            : [product.image];

        // Imagen principal
        mainImage.src = basePath + gallery[0];
        mainImage.setAttribute("data-zoom", basePath + gallery[0]);

        // Miniaturas
        thumbContainer.innerHTML = gallery
        .map(
            (img, i) => `
            <img src="${basePath + img}" 
                class="img-fluid thumbnail-item ${i === 0 ? "active" : ""}" 
                data-index="${i}"
                style="width:80px; height:70px; object-fit:cover; border-radius:6px; cursor:pointer; border:2px solid ${
                i === 0 ? "#0d6efd" : "transparent"
                };">
        `
        )
        .join("");

        // Evento click en thumbnails
        $all(".thumbnail-item").forEach((thumb, i) => {
            thumb.addEventListener("click", () => {
                mainImage.src = basePath + gallery[i];
                mainImage.setAttribute("data-zoom", basePath + gallery[i]);
                $all(".thumbnail-item").forEach(
                (t) => (t.style.border = "2px solid transparent")
                );
                thumb.style.border = "2px solid #FD0D0DFF";
            });
        });

        // ============ INFORMACIÓN PRINCIPAL ============
        $(".product-name").textContent = product.name;
        $(".badge-category").textContent = product.category || "Accesorios";
        $(".stars").innerHTML = renderStars(product.rating);
        $(".review-text").textContent = `(${product.reviews} reseñas)`;

        // Precios
        const priceEl = $(".sale-price");
        const regularEl = $(".regular-price");
        const savingsWrap = $(".savings-info");
        const saveAmount = $(".save-amount");
        const discountPercent = $(".discount-percent");

        const { percent, saved } = calcDiscount(
            product.originalPrice, 
            product.price
        );

        priceEl.textContent = formatPrice(product.price);

        if (product.originalPrice > product.price) {
            regularEl.textContent = formatPrice(product.originalPrice);
            regularEl.style.display = "inline-block";
            savingsWrap.style.display = "block";
            saveAmount.textContent = `Ahorra ${formatPrice(saved)}`;
            discountPercent.textContent = `${percent}% OFF`;
        } else {
            regularEl.style.display = "none";
            savingsWrap.style.display = "none";
        }

        // Descripción corta (visible junto al precio)
        $(".product-description").innerHTML = `<p>${product.descriptionShort}</p>`;

        // ============ DESCRIPCIÓN LARGA ============
        const descContainer = $(".overview-content");

         if (Array.isArray(product.descriptionLong)) {
        // Si es un array, formateamos cada párrafo
        const formattedParagraphs = product.descriptionLong
            .map(
            (p) => `
            <div class="d-flex align-items-start mb-2">
                <i class="bi bi-box-fill text-primary me-2 mt-1"></i>
                <p class="mb-1 flex-grow-1">${p}</p>
            </div>
            `
            )
            .join("");
        descContainer.innerHTML = formattedParagraphs;
        } else if (typeof product.descriptionLong === "string") {
            // Si es texto plano, mostramos un solo párrafo
            descContainer.innerHTML = `<p>${product.descriptionLong}</p>`;
        }

        // ============ KEY HIGHLIGHTS ============
        const highlightContainer = $("#highlight-container");

        // Si el producto tiene highlights personalizados:
        if (product.highlights && product.highlights.length) {
        highlightContainer.innerHTML = product.highlights
            .map(
            (h) => `
            <div class="highlight-card text-center p-3">
                <i class="bi ${h.icon} fs-1 mb-3"></i>
                <h5 class="fw-semibold">${h.title}</h5>
                <p class="small text-muted mb-0">${h.text}</p>
            </div>`
            )
            .join("");
        } else {
            // Ejemplo por defecto si no hay datos definidos
            highlightContainer.innerHTML = `
                <div class="highlight-card text-center p-3">
                    <i class="bi bi-battery-charging fs-2 text-primary mb-3"></i>
                    <h5 class="fw-semibold">Long Battery</h5>
                    <p class="small text-muted mb-0">Excepteur sint occaecat cupidatat non proident</p>
                    </div>
                    <div class="highlight-card text-center p-3">
                    <i class="bi bi-wifi fs-2 text-primary mb-3"></i>
                    <h5 class="fw-semibold">Wireless Tech</h5>
                    <p class="small text-muted mb-0">Duis aute irure dolor in reprehenderit in voluptate</p>
                    </div>
                    <div class="highlight-card text-center p-3">
                    <i class="bi bi-volume-up fs-2 text-primary mb-3"></i>
                    <h5 class="fw-semibold">Superior Audio</h5>
                    <p class="small text-muted mb-0">Ut enim ad minima veniam quis nostrum exercitationem</p>
                </div>
            `;
        }

        // ============ DETALLES TÉCNICOS ============
        const techContainer = $("#tech-groups-container");

        // Si el producto tiene grupos de detalles
        if (product.technicalGroups && product.technicalGroups.length) {
        techContainer.innerHTML = product.technicalGroups
            .map(
            (group) => `
                <div class="col-md-6">
                <div class="tech-group">
                    <h4>${group.title}</h4>
                    <div class="spec-table">
                    ${Object.entries(group.specs)
                        .map(
                        ([key, value]) => `
                            <div class="spec-row">
                            <span class="spec-name">${key}</span>
                            <span class="spec-value">${value}</span>
                            </div>`
                        )
                        .join("")}
                    </div>
                </div>
                </div>`
            )
            .join("");
        } else if (product.technicalDetails) {
        // Si solo tiene un objeto plano (retrocompatibilidad)
        const table = Object.entries(product.technicalDetails)
            .map(
            ([key, value]) => `
                <div class="col-md-6">
                <div class="tech-group">
                    <div class="spec-table">
                    <div class="spec-row">
                        <span class="spec-name">${key}</span>
                        <span class="spec-value">${value}</span>
                    </div>
                    </div>
                </div>
                </div>`
            )
            .join("");
        techContainer.innerHTML = table;
        } else {
            techContainer.innerHTML = `<p class="text-muted">No hay detalles técnicos disponibles.</p>`;
        }

        // ============ COLORES ============
        if (product.hasColors && product.colors?.length) {
        const colorsHTML = product.colors
            .map(
            (c) =>
                `<span class="color-dot" style="background:${c};display:inline-block;width:40px;height:40px;border-radius:50%;border:1px solid #ccc;cursor:pointer;margin-right:5px;"></span>`
            )
            .join("");
        const colorSection = document.createElement("div");
            colorSection.className = "mt-2";
            colorSection.innerHTML = `
                <div class="small text-muted mb-3">Colores disponibles:</div>
                ${colorsHTML}
            `;
            $(".product-description").appendChild(colorSection);

            $all(".color-dot").forEach((dot) =>
                dot.addEventListener("click", () => {
                    $all(".color-dot").forEach((d) => (d.style.outline = "none"));
                    dot.style.outline = "2px solid #000";
                })
            );
        }

        // ============ BOTONES NAVEGACIÓN GALERÍA ============
        const prevBtn = $(".prev-image");
        const nextBtn = $(".next-image");
        let currentIndex = 0;

        prevBtn.addEventListener("click", () => {
            currentIndex = (currentIndex - 1 + gallery.length) % gallery.length;
            mainImage.src = basePath + gallery[currentIndex];
        });

        nextBtn.addEventListener("click", () => {
            currentIndex = (currentIndex + 1) % gallery.length;
            mainImage.src = basePath + gallery[currentIndex];
        });

        // ============ LOG DE CARGA ============
        //console.log(`🧩 Accesorios cargado: ${product.name}`);
    });
})();