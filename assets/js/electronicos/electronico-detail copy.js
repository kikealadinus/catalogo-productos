// Este script carga dinámicamente el producto seleccionado en el detalle
// siguiendo la estructura original del template NiceShop.
(function(){
    const $ = s => document.querySelector(s);
    const $all = s => Array.from(document.querySelectorAll(s));

    function getParam(name){
        return new URLSearchParams(window.location.search).get(name);
    }

    function formatPrice(v){ 
        return `${v} Bs`; 
    }

    /* function calcDiscount(original, price){
        if(!original || original <= price) return 0;
        return Math.round(((original-price)/original)*100);
    }  */
    function calcDiscount(original, price) {
        if (!original || original <= price) return { percent: 0, saved: 0 };
        const saved = original - price;
        const percent = Math.round((saved / original) * 100);
        return { percent, saved };
    }

    function renderStars(rating){
        return Array.from({length:5},(_,i) => 
            i < rating
                ? '<i class="bi bi-star-fill text-warning"></i>'
                : '<i class="bi bi-star text-warning"></i>'
        ).join('');
    }

    document.addEventListener('DOMContentLoaded', () => {
        const id = getParam('id');
        const p = electronicos.find(x=>x.id===id);
        
        if(!p){ alert('Producto no encontrado'); location.href='categoria.html'; return;}

        $('#bc-product-name').textContent = p.name;
        $('#product-name').textContent = p.name;
        $('#rating-stars').innerHTML = renderStars(p.rating);
        $('#reviews-count').textContent = `(${p.reviews} reseñas)`;
        $('#short-description').textContent = p.descriptionLong.slice(0,100)+'...';

        const disc = calcDiscount(p.originalPrice,p.price);
        $('#price-current').textContent = formatPrice(p.price);
        if(p.originalPrice>p.price){
        $('#price-old').textContent = formatPrice(p.originalPrice);
        $('#discount-badge').style.display='inline-block';
        $('#discount-badge').textContent=`-${disc}%`;
        }

        if(p.badge){
        $('#badge-wrap').innerHTML = `<span class="product-badge">${p.badge}</span>`;
        }

        // colores
        if(p.hasColors && p.colors.length){
        const wrap = $('#colors-wrap');
        wrap.innerHTML = `<div class="small text-muted mb-1">Colores disponibles:</div>`;
        p.colors.forEach((c,i)=>{
            const el = document.createElement('span');
            el.className='color-dot'+(i===0?' selected':'');
            el.style.background=c;
            wrap.appendChild(el);
            el.addEventListener('click',()=>{
            $all('.color-dot').forEach(x=>x.classList.remove('selected'));
            el.classList.add('selected');
            });
        });
        }

        $('#sku-stock').textContent = `${p.brand ? 'Marca: '+p.brand+' · ' : ''}Stock: ${p.stock || '—'}`;

        // Galería
        const mainImg = $('#main-image');
        const thumbs = $('#gallery-thumbs');
        const base='../../assets/img/productos/electronicos/';
        const imgs = p.gallery && p.gallery.length ? p.gallery : [p.image];
        mainImg.src=base+imgs[0];
        thumbs.innerHTML='';
        imgs.forEach((img,i)=>{
        const el=document.createElement('img');
        el.src=base+img;
        el.className='thumb'+(i===0?' active':'');
        el.addEventListener('click',()=>{
            mainImg.src=el.src;
            $all('.thumb').forEach(t=>t.classList.remove('active'));
            el.classList.add('active');
        });
        thumbs.appendChild(el);
        });

        // Descripción y detalles técnicos
        $('#description-body').innerHTML = `<p>${p.descriptionLong}</p>`;
        if(p.technicalDetails){
        const table = Object.entries(p.technicalDetails).map(([k,v])=>`
            <tr><td class="text-muted">${k}</td><td>${v}</td></tr>`).join('');
        $('#tech-body').innerHTML=`<table class="table table-sm">${table}</table>`;
        }

        // Cantidad
        const qty=$('#qty-input');
        $('#qty-increase').onclick=()=>qty.value++;
        $('#qty-decrease').onclick=()=>qty.value=Math.max(1,qty.value-1);

        // Botones
        $('#btn-add-cart').onclick=()=>{
        alert('Agregado al carrito');
        };
        $('#btn-fav').onclick=()=>{
        alert('Añadido a favoritos');
        };

        // Productos relacionados
        const relContainer = $('#related-products');
        const related = electronicos.filter(x=>x.id!==p.id).slice(0,3);
        relContainer.innerHTML = related.map(r=>`
        <div class="col-lg-4 col-md-6 col-12">
            <div class="product-item text-center">
            <img src="${base+r.image}" class="img-fluid rounded mb-2" alt="${r.name}">
            <h6 class="fw-semibold">${r.name}</h6>
            <div class="text-warning">${renderStars(r.rating)}</div>
            <div class="text-primary fw-bold">${formatPrice(r.price)}</div>
            <button class="btn btn-sm btn-outline-primary mt-2" onclick="location.href='detalle-electronico.html?id=${r.id}'">Ver detalle</button>
            </div>
        </div>
        `).join('');
    });
})();
