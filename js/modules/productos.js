// ===== MÓDULO DE PRODUCTOS =====

// Variables de productos
let productos = [];
let productosFiltrados = [];
let categorias = [];

// ===== FUNCIONES DE CARGA DE PRODUCTOS =====

/**
 * Cargar productos desde la API de FakeStore
 */
async function cargarProductos() {
    try {
        // Mostrar loading
        document.getElementById('loading').style.display = 'block';
        
        // Hacer petición a la API
        const respuesta = await fetch('https://fakestoreapi.com/products');
        
        if (!respuesta.ok) {
            throw new Error(`Error HTTP! estado: ${respuesta.status}`);
        }
        
        // Guardar productos y preparar filtros
        productos = await respuesta.json();
        productosFiltrados = [...productos];
        categorias = [...new Set(productos.map(p => p.category))].sort();
        
        // Configurar filtro de categorías
        configurarFiltroCategorias();
        
        // Ocultar loading y mostrar productos
        document.getElementById('loading').style.display = 'none';
        actualizarContadorProductos();
        renderizarProductos();
        
        // Mostrar productos destacados si está disponible
        if (window.extraFeaturesModule && window.extraFeaturesModule.mostrarProductosDestacados) {
            window.extraFeaturesModule.mostrarProductosDestacados();
        }
        
    } catch (error) {
        console.error('Error al cargar productos:', error);
        document.getElementById('loading').style.display = 'none';
        mostrarToast('Error al cargar productos: ' + error.message, 'error');
    }
}

/**
 * Configurar las opciones del filtro de categorías
 */
function configurarFiltroCategorias() {
    const filtroCategoria = document.getElementById('categoryFilter');
    if (!filtroCategoria) return;
    
    // Limpiar opciones existentes
    filtroCategoria.innerHTML = '<option value="">Todas las categorías</option>';
    
    // Agregar cada categoría
    categorias.forEach(cat => {
        const opcion = document.createElement('option');
        opcion.value = cat;
        opcion.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
        filtroCategoria.appendChild(opcion);
    });
}

// ===== FUNCIONES DE FILTRADO =====

/**
 * Aplicar todos los filtros seleccionados
 */
function aplicarFiltros() {
    // Filtrar productos según los criterios seleccionados
    productosFiltrados = productos.filter(producto => {
        // 1. Filtro de búsqueda por texto
        if (filtros.busqueda) {
            const terminoBusqueda = filtros.busqueda.toLowerCase().trim();
            const coincideTitulo = producto.title.toLowerCase().includes(terminoBusqueda);
            const coincideDescripcion = producto.description.toLowerCase().includes(terminoBusqueda);
            
            // Si no coincide ni en título ni en descripción, excluir el producto
            if (!coincideTitulo && !coincideDescripcion) {
                return false;
            }
        }
        
        // 2. Filtro por categoría
        if (filtros.categoria && producto.category !== filtros.categoria) {
            return false;
        }
        
        // 3. Filtro por precio (si está configurado)
        if (window.extraFeaturesModule && window.extraFeaturesModule.filtroPrecio) {
            const filtroPrecio = window.extraFeaturesModule.filtroPrecio;
            if (filtroPrecio.min > 0 && producto.price < filtroPrecio.min) {
                return false;
            }
            if (filtroPrecio.max < 1000 && producto.price > filtroPrecio.max) {
                return false;
            }
        }
        
        // Si pasa todos los filtros, incluir el producto
        return true;
    });
    
    // Aplicar ordenamiento si se seleccionó alguno
    if (filtros.ordenar) {
        ordenarProductos();
    }
    
    // Actualizar la interfaz
    actualizarContadorProductos();
    renderizarProductos();
}

/**
 * Ordenar productos según el criterio seleccionado
 */
function ordenarProductos() {
    productosFiltrados.sort((a, b) => {
        switch (filtros.ordenar) {
            case 'price-asc':    // Precio: Menor a Mayor
                return a.price - b.price;
            case 'price-desc':   // Precio: Mayor a Menor
                return b.price - a.price;
            case 'name-asc':     // Nombre: A-Z
                return a.title.localeCompare(b.title);
            case 'name-desc':    // Nombre: Z-A
                return b.title.localeCompare(a.title);

            default:
                return 0; // Sin ordenar
        }
    });
}

// ===== Funciones para la barrita de buscar =====

/**
 * Manejar la búsqueda con debounce para optimizar rendimiento
 * @param {string} terminoBusqueda - Término de búsqueda
 */
function manejarBusqueda(terminoBusqueda) {
    // Limpiar el temporizador anterior
    clearTimeout(tiempoBusqueda);
    
    // Establecer un nuevo temporizador para evitar búsquedas excesivas
    tiempoBusqueda = setTimeout(() => {
        filtros.busqueda = terminoBusqueda;
        aplicarFiltros();

    }, 300); // 300ms de retraso
}


// ===== Funciones para que muestre las cosas =====

/**
 * Renderizar todos los productos filtrados en la pantalla
 */
function renderizarProductos() {
    const grid = document.getElementById('productsGrid');
    const sinProductos = document.getElementById('noProducts');
    
    // Verificar que los elementos existan
    if (!grid || !sinProductos) return;
    
    // Si no hay productos filtrados, mostrar mensaje
    if (productosFiltrados.length === 0) {
        grid.style.display = 'none';
        sinProductos.style.display = 'block';
        return;
    }
    
    // Mostrar grid de productos
    grid.style.display = 'grid';
    sinProductos.style.display = 'none';
    
    // Crear HTML para cada producto
    const htmlProductos = productosFiltrados.map(producto => {
        return crearTarjetaProducto(producto);
    }).join('');
    
    grid.innerHTML = htmlProductos;
}

/**
 * Crear la tarjeta HTML para un producto, no tocar, o bueno rezar si se toca que no explote
 * @param {Object} producto - Datos del producto
 * @returns {string} HTML de la tarjeta
 */
function crearTarjetaProducto(producto) {
    // Esto es para que si no hay imagen, se muestre algo almenos
    const imagenFallback = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjFmNWY5Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk0YTNhOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlbiBubyBkaXNwb25pYmxlPC90ZXh0Pjwvc3ZnPg==';
    
    return `
        <div class="product-card" onclick="mostrarModalProducto(${JSON.stringify(producto).replace(/"/g, '&quot;')})">
            <img src="${producto.image}" alt="${producto.title}" class="product-image" 
                 onerror="this.src='${imagenFallback}'">
            <div class="product-info">
                <h3 class="product-title">${producto.title}</h3>
                <p class="product-category">${producto.category}</p>
                <div class="product-rating">${generarCalificacionEstrellas(producto.rating)}</div>
                <div class="product-price">$${producto.price.toFixed(2)}</div>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="event.stopPropagation(); agregarAlCarrito(${JSON.stringify(producto).replace(/"/g, '&quot;')})">
                        <i class="fas fa-cart-plus"></i> Agregar al Carrito
                    </button>
                    <button class="btn btn-secondary" onclick="event.stopPropagation(); mostrarModalProducto(${JSON.stringify(producto).replace(/"/g, '&quot;')})">
                        <i class="fas fa-eye"></i> Ver Detalles
                    </button>
                    <button class="btn btn-wishlist wishlist-btn" data-product-id="${producto.id}" onclick="event.stopPropagation(); toggleWishlist(${producto.id})">
                        <i class="far fa-heart"></i>
                    </button>
                    <button class="btn btn-compare" onclick="event.stopPropagation(); toggleComparacion(${producto.id})">
                        <i class="fas fa-balance-scale"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

/**
 * Generar la representación visual de estrellas para el rating
 * @param {Object} calificacion - Objeto con rate y count
 * @returns {string} HTML de las estrellas
 */
function generarCalificacionEstrellas(calificacion) {
    if (!calificacion || !calificacion.rate) {
        return '<span class="rating-text">Sin calificación</span>';
    }
    
    const estrellas = '★'.repeat(Math.floor(calificacion.rate)) + '☆'.repeat(5 - Math.floor(calificacion.rate));
    return `
        <div class="star-rating">${estrellas}</div>
        <span class="rating-text">${calificacion.rate.toFixed(1)} (${calificacion.count})</span>
    `;
}

// ===== Funciones para que se vea el contador de productos =====

/**
 * Actualizar el contador de productos mostrados
 */
function actualizarContadorProductos() {
    const contador = document.getElementById('productsCount');
    if (!contador) return;
    
    if (filtros.busqueda.trim()) {
        contador.textContent = `${productosFiltrados.length} resultados para "${filtros.busqueda}"`;
    } else if (productosFiltrados.length === productos.length) {
        contador.textContent = `${productos.length} productos disponibles`;
    } else {
        contador.textContent = `${productosFiltrados.length} de ${productos.length} productos`;
    }
}

// ===== Funciones para que se vea el modal de los productos =====

/**
 * Mostrar el modal con detalles del producto
 * @param {Object} producto - Producto a mostrar
 */
function mostrarModalProducto(producto) {
    const modal = document.getElementById('productModal');
    const cuerpoModal = document.getElementById('modalBody');
    
    if (!modal || !cuerpoModal) return;
    
    // Incrementar contador de visitas si está disponible
    if (window.extraFeaturesModule && window.extraFeaturesModule.incrementarVisitas) {
        window.extraFeaturesModule.incrementarVisitas(producto.id);
    }
    
    // Agregar a últimos vistos si está disponible
    if (window.extraFeaturesModule && window.extraFeaturesModule.agregarUltimoVisto) {
        window.extraFeaturesModule.agregarUltimoVisto(producto);
    }
    
    // Obtener contador de visitas
    let contadorVisitasHTML = '';
    if (window.extraFeaturesModule && window.extraFeaturesModule.obtenerVisitas) {
        const visitas = window.extraFeaturesModule.obtenerVisitas(producto.id);
        contadorVisitasHTML = `<div class="visitas-contador">Visitas: ${visitas}</div>`;
    }
    
    // Obtener stock si está disponible
    let stockHTML = '';
    if (window.extraFeaturesModule && window.extraFeaturesModule.notificacionesStock) {
        const stock = window.extraFeaturesModule.notificacionesStock.get(producto.id);
        if (stock) {
            stockHTML = `<div class="stock-info">Stock disponible: ${stock} unidades</div>`;
        }
    }
    
    cuerpoModal.innerHTML = `
        <img src="${producto.image}" alt="${producto.title}" class="modal-product-image">
        <h2 class="modal-product-title">${producto.title}</h2>
        <p class="modal-product-category">${producto.category}</p>
        <div class="modal-product-price">$${producto.price.toFixed(2)}</div>
        <p class="modal-product-description">${producto.description}</p>
        <div class="modal-product-rating">${generarCalificacionEstrellas(producto.rating)}</div>
        ${contadorVisitasHTML}
        ${stockHTML}
        <div class="modal-actions">
            <button class="btn btn-primary" onclick="agregarAlCarrito(${JSON.stringify(producto).replace(/"/g, '&quot;')}); cerrarModalProducto()">
                <i class="fas fa-cart-plus"></i> Agregar al Carrito
            </button>
            <button class="btn btn-wishlist" onclick="toggleWishlist(${producto.id})">
                <i class="${window.extraFeaturesModule && window.extraFeaturesModule.estaEnWishlist(producto.id) ? 'fas' : 'far'} fa-heart"></i> 
                ${window.extraFeaturesModule && window.extraFeaturesModule.estaEnWishlist(producto.id) ? 'En Favoritos' : 'Agregar a Favoritos'}
            </button>
        </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

/**
 * Cerrar el modal del producto
 */
function cerrarModalProducto() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ===== Exportar funciones para el punto de modularidad =====

// Exportar funciones para uso en otros módulos
window.productosModule = {
    cargarProductos,
    aplicarFiltros,
    ordenarProductos,
    manejarBusqueda,
    renderizarProductos,
    crearTarjetaProducto,
    generarCalificacionEstrellas,
    actualizarContadorProductos,
    mostrarModalProducto,
    cerrarModalProducto,
    productos,
    productosFiltrados,
    categorias
};
