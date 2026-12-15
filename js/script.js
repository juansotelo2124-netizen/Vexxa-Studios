const NUMERO_WHATSAPP = "+573223914243";

const GUIA_TALLAS_DEFAULT = "https://i.ibb.co/N0Tkfjz/tallas.jpg";

// "etiqueta" es el cartelito que se ve sobre la foto (SWEET, DARK, ESSENTIAL...).
// Si no la pones, se usa la categoría.
const productos = [
       {
        id: 1,
        nombre: "Short n’ Sweet",
        categoria: "camisetas",
        precio: "$90.000 COP",
        descripcion: "Calidad pesada, textura suave y un color que destaca.",
        tipos: ["Boxy Fit", "Crop Top"],
        tallas: ["S", "M", "L", "XL"],
        imagenes: [
            "https://i.ibb.co/YT1VH02S/7d43ef2f-96a8-4b1d-a7f6-782a752382e6.webp",
            "https://i.ibb.co/pv4qPbSY/7eea0799-5b18-4e5d-b269-dcf462f9f11c.webp"
        ],
        imagenesDetalle: [
            "https://i.ibb.co/YT1VH02S/7d43ef2f-96a8-4b1d-a7f6-782a752382e6.webp",
            "https://i.ibb.co/pv4qPbSY/7eea0799-5b18-4e5d-b269-dcf462f9f11c.webp"
        ],
        imagenGuiaTallas: GUIA_TALLAS_DEFAULT,
        imgIndex: 0,
        modalImgIndex: 0
    },   
        {
        id: 2,
        nombre: "Rematch",
        categoria: "camisetas",
        precio: "$90.000 COP",
        descripcion: "La camiseta Rematch llega con un peso de 360g puro algodón que redefine el concepto de calidad y durabilidad.",
        tipos: ["Boxy Fit", "Crop Top"],
        tallas: ["S", "M", "L", "XL"],
        imagenes: [
            "https://i.ibb.co/LdxKBBY7/eb74220c-d483-4d38-9da3-f205a31de9de.jpg",
            "https://i.ibb.co/KvbTYVy/0da14b18-e5be-4e77-b6bc-3c98ac195e43.jpg"
        ],
        imagenesDetalle: [
            "https://i.ibb.co/LdxKBBY7/eb74220c-d483-4d38-9da3-f205a31de9de.jpg",
            "https://i.ibb.co/KvbTYVy/0da14b18-e5be-4e77-b6bc-3c98ac195e43.jpg"
        ],
        imagenGuiaTallas: GUIA_TALLAS_DEFAULT,
        imgIndex: 0,
        modalImgIndex: 0
    },

];

let productoSeleccionado = null;
let tipoSeleccionado = "";
let tallaSeleccionada = "";

// Todos los enlaces de WhatsApp de la página (header y sección de contacto)
document.querySelectorAll('[data-wa]').forEach(a => {
    a.href = `https://wa.me/${NUMERO_WHATSAPP}?text=Hola%20VEXXA%20STUDIOS,%20quiero%20más%20información.`;
});

// Header transparente arriba, sólido al hacer scroll
const header = document.getElementById('site-header');
function actualizarHeader() {
    header.classList.toggle('scrolled', window.scrollY > 40);
}
window.addEventListener('scroll', actualizarHeader, { passive: true });
actualizarHeader();

function cargarProductos(lista) {
    const grid = document.getElementById('grid-productos');
    let html = "";

    lista.forEach(prod => {
        html += `
            <article class="card">
                <div class="card-media">
                    <span class="card-tag">${prod.etiqueta || prod.categoria}</span>

                    <button class="card-arrow izq" onclick="cambiarImagen(${prod.id}, -1)" aria-label="Foto anterior">
                        <i class="fas fa-chevron-left"></i>
                    </button>

                    <img id="img-prod-${prod.id}" src="${prod.imagenes[prod.imgIndex]}" alt="${prod.nombre}" onclick="abrirModal(${prod.id})">

                    <button class="card-arrow der" onclick="cambiarImagen(${prod.id}, 1)" aria-label="Foto siguiente">
                        <i class="fas fa-chevron-right"></i>
                    </button>
                </div>

                <div class="card-info">
                    <div class="card-datos">
                        <h3 class="card-nombre">${prod.nombre}</h3>
                        <p class="card-precio">${prod.precio}</p>
                    </div>
                    <button class="card-btn" onclick="abrirModal(${prod.id})">Pedir</button>
                </div>
            </article>
        `;
    });

    grid.innerHTML = html;
}

function cambiarImagen(prodId, direccion) {
    const prod = productos.find(p => p.id === prodId);
    prod.imgIndex += direccion;

    if (prod.imgIndex < 0) {
        prod.imgIndex = prod.imagenes.length - 1;
    } else if (prod.imgIndex >= prod.imagenes.length) {
        prod.imgIndex = 0;
    }

    const imgElement = document.getElementById(`img-prod-${prod.id}`);
    imgElement.classList.remove('anim-slide-left', 'anim-slide-right');
    void imgElement.offsetWidth;
    imgElement.classList.add(direccion > 0 ? 'anim-slide-left' : 'anim-slide-right');

    imgElement.src = prod.imagenes[prod.imgIndex];
}

function cambiarImagenModal(direccion) {
    if (!productoSeleccionado) return;

    productoSeleccionado.modalImgIndex += direccion;

    if (productoSeleccionado.modalImgIndex < 0) {
        productoSeleccionado.modalImgIndex = productoSeleccionado.imagenesDetalle.length - 1;
    } else if (productoSeleccionado.modalImgIndex >= productoSeleccionado.imagenesDetalle.length) {
        productoSeleccionado.modalImgIndex = 0;
    }

    const imgModal = document.getElementById('modal-img');
    imgModal.classList.remove('anim-slide-left', 'anim-slide-right');
    void imgModal.offsetWidth;
    imgModal.classList.add(direccion > 0 ? 'anim-slide-left' : 'anim-slide-right');

    imgModal.src = productoSeleccionado.imagenesDetalle[productoSeleccionado.modalImgIndex];
    actualizarContadorModal();
}

function actualizarContadorModal() {
    if (!productoSeleccionado) return;
    const total = productoSeleccionado.imagenesDetalle.length;
    const actual = productoSeleccionado.modalImgIndex + 1;
    document.getElementById('modal-counter').innerText = `${actual}/${total}`;
}

function filtrarProductos(cat, btn) {
    document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('activo'));
    if (btn) btn.classList.add('activo');

    if (cat === 'todos') {
        cargarProductos(productos);
    } else {
        cargarProductos(productos.filter(p => p.categoria === cat));
    }
}

function abrirModal(id) {
    productoSeleccionado = productos.find(p => p.id === id);
    tipoSeleccionado = productoSeleccionado.tipos[0]; // Boxy Fit por defecto
    tallaSeleccionada = productoSeleccionado.tallas[0]; // S por defecto
    productoSeleccionado.modalImgIndex = 0;

    document.getElementById('modal-img').src = productoSeleccionado.imagenesDetalle[0];
    document.getElementById('modal-categoria').innerText = productoSeleccionado.categoria;
    document.getElementById('modal-titulo').innerText = productoSeleccionado.nombre;
    document.getElementById('modal-precio').innerText = productoSeleccionado.precio;
    document.getElementById('modal-desc').innerText = productoSeleccionado.descripcion;

    document.getElementById('modal-guia-img').src = productoSeleccionado.imagenGuiaTallas || GUIA_TALLAS_DEFAULT;

    actualizarContadorModal();
    renderizarTipos();
    renderizarTallas();
    actualizarBotonWA();

    document.getElementById('modal-producto').classList.remove('hidden');
    document.getElementById('modal-card').scrollTop = 0;
    document.body.style.overflow = 'hidden'; // evita que la página se mueva detrás del modal
}

function cerrarModal() {
    document.getElementById('modal-producto').classList.add('hidden');
    document.body.style.overflow = '';
}

function cerrarModalFuera(e) {
    if (e.target.id === 'modal-producto') {
        cerrarModal();
    }
}

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        cerrarModal();
    }
});

// Renderizado de botones para Tipo/Estilo (Boxy Fit / Crop Top)
function renderizarTipos() {
    const contTipos = document.getElementById('modal-tipos');
    contTipos.innerHTML = "";

    productoSeleccionado.tipos.forEach(tipo => {
        const esActivo = tipo === tipoSeleccionado;
        const claseBtn = esActivo
            ? "bg-red-700 text-white font-bold border-red-500 shadow-lg shadow-red-950/40"
            : "bg-black/60 text-gray-300 border-white/10 hover:border-white/30";

        contTipos.innerHTML += `
            <button onclick="seleccionarTipo('${tipo}')" class="px-5 py-2 border rounded-xl transition-all text-sm ${claseBtn}">
                ${tipo}
            </button>
        `;
    });
}

function seleccionarTipo(tipo) {
    tipoSeleccionado = tipo;
    renderizarTipos();
    actualizarBotonWA();
}

// Renderizado de botones de Talla
function renderizarTallas() {
    const contTallas = document.getElementById('modal-tallas');
    contTallas.innerHTML = "";

    productoSeleccionado.tallas.forEach(talla => {
        const esActiva = talla === tallaSeleccionada;
        const claseBtn = esActiva
            ? "bg-red-700 text-white font-bold border-red-500 shadow-lg shadow-red-950/40"
            : "bg-black/60 text-gray-300 border-white/10 hover:border-white/30";

        contTallas.innerHTML += `
            <button onclick="seleccionarTalla('${talla}')" class="px-5 py-2 border rounded-xl transition-all text-sm ${claseBtn}">
                ${talla}
            </button>
        `;
    });
}

function seleccionarTalla(talla) {
    tallaSeleccionada = talla;
    renderizarTallas();
    actualizarBotonWA();
}

function actualizarBotonWA() {
    const mensaje = encodeURIComponent(
        `¡Hola VEXXA STUDIOS! Quiero pedir la siguiente prenda:\n\n` +
        `*Prenda:* ${productoSeleccionado.nombre}\n` +
        `*Estilo:* ${tipoSeleccionado}\n` +
        `*Talla:* ${tallaSeleccionada}\n` +
        `*Precio:* ${productoSeleccionado.precio}\n\n` +
        `¿Tienen disponibilidad para envío?`
    );
    document.getElementById('btn-pedir-wa').href = `https://wa.me/${NUMERO_WHATSAPP}?text=${mensaje}`;
}

cargarProductos(productos);