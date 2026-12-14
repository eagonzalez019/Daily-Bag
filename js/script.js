// ======================Nombre: Abril Gonzalez ===========================//
// ==================Asignatura: Programación y diseño ====================//

// Este archivo contiene el código de Javascript del 
// proyecto Daily Bag, que es un desarrollo web
// para la venta de diferentes estilos de bolsas.

// primero vamos a darle movimiento al carrusel

const carouselTrack = document.getElementById('carouselTrack');
const slides = document.querySelectorAll('.carousel-slide');
const prevButton = document.getElementById('carouselPrev');
const nextButton = document.getElementById('carouselNext');
const dotsContainer = document.getElementById('carouselDots');




let currentSlide = 0;
let autoPlay;


if (carouselTrack && slides.length && dotsContainer) {
  slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.classList.add("carousel-dot");


    if (index === 0) {
        dot.classList.add("active");
    }


    dot.addEventListener("click", () => {
        currentSlide = index;
        updateCarousel();
        restartAutoPlay();
    });


    dotsContainer.appendChild(dot);
  });
}


const dots = document.querySelectorAll(".carousel-dot");


function updateCarousel() {
    if (!carouselTrack) return;
    carouselTrack.style.transform = `translateX(-${currentSlide * 100}%) `;


    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentSlide);
    });
}


function nextSlide() {
    currentSlide++;


    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }


    updateCarousel();
}


function previousSlide() {
    currentSlide--;


    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }


    updateCarousel();
}


if (nextButton) {
  nextButton.addEventListener("click", () => {
    nextSlide();
    restartAutoPlay();
  });
}


if (prevButton) {
  prevButton.addEventListener("click", () => {
    previousSlide();
    restartAutoPlay();
  });
}


function startAutoPlay() {
    if (!carouselTrack || !slides.length) return;
    autoPlay = setInterval(nextSlide, 4000);
}


function restartAutoPlay() {
    clearInterval(autoPlay);
    startAutoPlay();
}


startAutoPlay();

// Clasificador de productos//
const productosdailybag = [
    {
      id: 1,
      nombre: "Bolsas Rosa Glam",
      categoria: "hombro",
      image:"img/h1.jpg",
      etiqueta: "Favorita del mes",
      descripcion: "Bolsa rosa con diseño brillante, perfecta para darle un toque femenino y elegante a tu outfit.",
      precio: 499
    },
    {
      id: 2,
      nombre: "Bolsa Pink Chic",
      categoria: "hombro",
      image:"img/h2.jpg",
      etiqueta: "Estilo elegante",
      descripcion: "Bolsa en tono rosa con detalles oscuros, ideal para combinar con looks casuales y elegantes.",
      precio: 549
    },
    {
      id: 3,
      nombre: "Bolsa Beige Luxury",
      categoria: "hombro",
      etiqueta: "Más vendida",
      image:"img/h3.jpg",
      descripcion: "Bolsa beige con detalles delicados y un diseño sofisticado para cualquier ocasión.",
      precio: 599
    },
    {
      id: 4,
      nombre: "Bolsa Burgundy",
      categoria: "hombro",
      etiqueta: "Nueva colección",
       image:"img/h4.jpg",
      descripcion: "Bolsa color vino con estampado floral, ideal para destacar con un estilo único y femenino",
      precio: 459
    },
    {
      id: 5,
      nombre: "Bolsa Black Classic",
      categoria: "hombro",
      etiqueta: "Básico imprescindible",
       image:"img/h5.jpg",
      descripcion: "Bolsa negra de diseño minimalista, perfecta para complementar cualquier outfit.",
      precio: 499
    },
    {
      id: 6,
      nombre: "Bolsa White Elegance",
      categoria: "hombro",
      etiqueta: "Estilo favorito",
       image:"img/h6.jpg",
      descripcion: "Bolsa blanca con diseño estructurado y elegante, ideal para un look moderno y sofisticado.",
      precio: 579
    },
    {
      id: 7,
      nombre: "Bolsa White Croc Ring",
      categoria: "mano",
      etiqueta: "Nuevo ingreso",
       image:"img/man1.jpg",
      descripcion: "Bolsa tipo pouch en tono amarillo mantequilla de acabado suave con asa rígida circular dorada, perfecta para dar un toque fresco y chic.",
      precio: 579
    },
    {
      id: 8,
      nombre: "Bolsa White Elegance",
      categoria: "mano",
      etiqueta: "Estilo favorito",
      image:"img/mano2.jpg",
      descripcion: "Bolsa blanca con textura tipo cocodrilo, silueta curva minimalista y asa de aro metálico dorado para un look moderno y sofisticado.",
      precio: 599
    },
    {
      id: 9,
      nombre: "Bolsa Taupe Knot",
      categoria: "mano",
      etiqueta: "Tendencia",
       image:"img/m3.jpg",
      descripcion: "Bolsa en tono taupe con acabado tejido estilo trenzado y detalle de nudo en el asa, ideal para un estilo casual elegante y versátil.",
      precio: 589
    },
    {
      id: 10,
      nombre: "Bolsa Pink Oval Glam",
      categoria: "mano",
      etiqueta: "Edición especial",
      image:"img/m4.jpg",
      descripcion: "Bolsa de mano en tono rosa pastel con textura delicada, asa rígida ovalada en dorado y cadena fina para eventos especiales.",
      precio: 599
    },
    {
      id: 11,
      nombre: "Clutch Golden Pleat",
      categoria: "mano",
      etiqueta: "Más vendido",
      image:"img/mano5.jpg",
      descripcion: "Clutch dorado de acabado metálico con diseño plisado tipo nube y broche superior, el complemento ideal para fiestas y looks de noche.",
      precio: 629
    },
    {
      id: 12,
      nombre: "Bolsa Boho Seashell",
      categoria: "mano",
      etiqueta: "Destacado",
       image:"img/m6.jpg",
      descripcion: "Bolsa de mano en forma de abanico con aplicaciones nacaradas brillantes y asa circular de madera, perfecta para eventos de día o vacaciones.",
      precio: 649
    },
    {
      id: 13,
      nombre: "Bolsa Pink Studs Suede",
      categoria: "tote",
      etiqueta: "Tendencia",
       image:"img/tote1.jpg",
      descripcion: "Bolsa tote en tono rosa pastel de textura tipo gamuza con ojillos metálicos plateados en los bordes, ideal para un look urbano y femenino.",
      precio: 679
    },
    {
      id: 14,
      nombre: "Bolsa Olive Sculpted Suede",
      categoria: "tote",
      etiqueta: "Estilo favorito",
       image:"img/tot2.jpg",
      descripcion: "Bolsa tote amplia en tono verde olivo con acabado tipo gamuza, silueta arquitectónica de corte en V y asas anchas integradas para mayor comodidad.",
      precio: 729
    },
    {
      id: 15,
      nombre: "Bolsa Butter Eyelets",
      categoria: "tote",
      etiqueta: "Nuevo ingreso",
       image:"img/tote3.jpg",
      descripcion: "Bolsa tote en tono amarillo mantequilla con bolsillo frontal, detalles de ojillos metálicos plateados y diseño ligero perfecto para el día a día.",
      precio: 689
    },
    {
      id: 16,
      nombre: "Bolsa Black Rock Studs",
      categoria: "tote",
      etiqueta: "Más vendido",
       image:"img/tote4.jpg",
      descripcion: "Bolsa negra de acabado liso decorada con estoperoles plateados al frente y en el asa, perfecta para darle un toque moderno y audaz a cualquier outfit.",
      precio: 699
    },
    {
      id: 17,
      nombre: "Bolsa Silver Star",
      categoria: "tote",
      etiqueta: "Edición especial",
       image:"img/tote5.jpg",
      descripcion: "Bolsa tote con original silueta de estrella en acabado perlado plateado, amplia y ligera para destacar con un estilo creativo y vanguardista.",
      precio: 659
    },
    {
      id: 18,
      nombre: "Bolsa Polka Dot Bow",
      categoria: "tote",
      etiqueta: "Destacado",
       image:"img/tot6.jpg",
      descripcion: "Bolsa tote en tono crema texturizado con estampado de lunares vino, ribetes en contraste y moño frontal decorativo para un aire retro chic.",
      precio: 649
    },
  ];

  // filtro para los productos, etc//
  const gridProductos = document.getElementById("latona-grid");
const botonesCategoria = document.querySelectorAll(".category-pill");


const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-latona");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartClear = document.getElementById("cart-clear");
const cartCheckout = document.getElementById("cart-checkout");


let carrito = [];

try {
  const carritoGuardado = JSON.parse(localStorage.getItem("dailybag-carrito"));
  if (Array.isArray(carritoGuardado)) {
    carrito = carritoGuardado;
  }
} catch (error) {
  carrito = [];
}

let categoriaActual = "todos";


// 1. Renderizar productos según la categoría seleccionada
function renderizarProductos(categoria) {
  if (!gridProductos) return;


  const productosFiltrados =
    categoria === "todos"
      ? productosdailybag
      : productosdailybag.filter((item) => item.categoria === categoria);


  if (productosFiltrados.length === 0) {
    gridProductos.innerHTML = `<p class="cart-empty">No hay productos disponibles en esta categoría.</p>`;
    return;
  }


  gridProductos.innerHTML = productosFiltrados
    .map((producto) => {
      // Usa la imagen personalizada de tu carpeta o una por defecto si aún no la asignas
      const rutaImagen = producto.image || "img/logo.png";


      return `
        <article class="product-card">
          <div class="product-card__img-wrap">
            <img
              class="product-card__img"
              src="${rutaImagen}"
              alt="${producto.nombre}"
              loading="lazy"
            />
            <span class="product-card__badge">${producto.etiqueta}</span>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${producto.nombre}</h3>
            <p class="product-card__desc">${producto.descripcion}</p>
            <div class="product-card__footer">
              <span class="product-card__price">$${producto.precio} MXN</span>
              <button
                class="btn-add-cart"
                type="button"
                onclick="agregarAlCarrito(${producto.id})"
              >
                <i class="fa-solid fa-plus" aria-hidden="true"></i> Agregar
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}


// 2. Eventos para los botones de categorías
botonesCategoria.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesCategoria.forEach((btn) => {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-selected", "false");
    });


    boton.classList.add("is-active");
    boton.setAttribute("aria-selected", "true");


    categoriaActual = boton.dataset.category;
    renderizarProductos(categoriaActual);
  });
});


// 3. Funciones del carrito de compras
function abrirCarrito() {
  if (!cartDrawer) return;
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  if (cartBackdrop) cartBackdrop.hidden = false;
  if (cartTrigger) cartTrigger.setAttribute("aria-expanded", "true");
  document.body.classList.add("cart-open");
}


function cerrarCarrito() {
  if (!cartDrawer) return;
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  if (cartBackdrop) cartBackdrop.hidden = true;
  if (cartTrigger) cartTrigger.setAttribute("aria-expanded", "false");
  document.body.classList.remove("cart-open");
}


function agregarAlCarrito(idProducto) {
  const producto = productosdailybag.find((item) => item.id === idProducto);
  if (!producto) return;


  const existente = carrito.find((item) => item.id === idProducto);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      ...producto,
      image: producto.image || "img/logo.png",
      cantidad: 1
    });
  }


  actualizarCarritoUI();
  abrirCarrito();
}


function cambiarCantidad(idProducto, delta) {
  const item = carrito.find((prod) => prod.id === idProducto);
  if (!item) return;


  item.cantidad += delta;
  if (item.cantidad <= 0) {
    eliminarDelCarrito(idProducto);
    return;
  }


  actualizarCarritoUI();
}


function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((item) => item.id !== idProducto);
  actualizarCarritoUI();
}


function actualizarCarritoUI() {
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );


  if (cartCount) cartCount.textContent = totalUnidades;
  if (cartTotal) cartTotal.textContent = `$${totalPrecio} MXN`;

  localStorage.setItem("dailybag-carrito", JSON.stringify(carrito));


  if (!cartItemsContainer) return;


  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p class="cart-empty">Tu carrito está vacío. Agrega productos desde el menú.</p>`;
    return;
  }


  cartItemsContainer.innerHTML = carrito
    .map(
      (item) => `
      <div class="cart-item">
        <img
          class="cart-item__thumb"
          src="${item.image}"
          alt="${item.nombre}"
        />
        <div class="cart-item__info">
          <h4>${item.nombre}</h4>
          <p>$${item.precio} MXN c/u &middot; Subtotal: $${item.precio * item.cantidad} MXN</p>
        </div>
        <div class="cart-item__controls">
          <button
            class="qty-btn"
            type="button"
            aria-label="Disminuir cantidad"
            onclick="cambiarCantidad(${item.id}, -1)"
          >-</button>
          <span>${item.cantidad}</span>
          <button
            class="qty-btn"
            type="button"
            aria-label="Aumentar cantidad"
            onclick="cambiarCantidad(${item.id}, 1)"
          >+</button>
          <button
            class="cart-remove-btn"
            type="button"
            aria-label="Eliminar producto"
            onclick="eliminarDelCarrito(${item.id})"
          >
            <i class="fa-solid fa-trash" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    `
    )
    .join("");
}


// 4. Eventos de apertura, cierre, vaciado y compra
if (cartTrigger) cartTrigger.addEventListener("click", abrirCarrito);
if (cartClose) cartClose.addEventListener("click", cerrarCarrito);
if (cartBackdrop) cartBackdrop.addEventListener("click", cerrarCarrito);

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") cerrarCarrito();
});


if (cartClear) {
  cartClear.addEventListener("click", () => {
    carrito = [];
    actualizarCarritoUI();
  });
}


if (cartCheckout) {
  cartCheckout.addEventListener("click", () => {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío. Agrega al menos un producto.");
      return;
    }

    const total = carrito.reduce(
      (suma, item) => suma + item.precio * item.cantidad,
      0
    );

    let compras = [];
    try {
      const historialGuardado = JSON.parse(localStorage.getItem("dailybag-compras"));
      if (Array.isArray(historialGuardado)) compras = historialGuardado;
    } catch (error) {
      compras = [];
    }

    compras.push({
      id: Date.now(),
      fecha: new Date().toISOString(),
      productos: carrito.map((item) => ({
        id: item.id,
        nombre: item.nombre,
        cantidad: item.cantidad,
        precio: item.precio,
        subtotal: item.precio * item.cantidad
      })),
      total
    });

    localStorage.setItem("dailybag-compras", JSON.stringify(compras));

    alert(`¡Gracias por tu pedido en Daily Bag! Total registrado: $${total} MXN`);
    carrito = [];
    actualizarCarritoUI();
    cerrarCarrito();
  });
}


// Inicializar catálogo y carrito al cargar la página
renderizarProductos(categoriaActual);
actualizarCarritoUI();