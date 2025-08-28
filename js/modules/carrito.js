

// Variables del carrito
let carrito = new Map();

// ===== Funciones para el carrito =====

/**
 * Agregar un producto al carrito
 * @param {Object} producto - Producto a agregar
 */
function agregarAlCarrito(producto) {
    // Verificar si el producto ya existe en el carrito
    const existente = carrito.get(producto.id);
    
    if (existente) {
        // Si ya existe, aumentar la cantidad
        existente.quantity++;
    } else {
        // Si es nuevo, agregarlo con cantidad 1
        carrito.set(producto.id, { ...producto, quantity: 1 });
    }
    
    // Guardar en localStorage y actualizar pantalla
    guardarCarritoEnStorage();
    actualizarDisplayCarrito();
    mostrarToast(`${producto.title} agregado al carrito`, 'success');
}

/**
 * Remover un producto del carrito
 * @param {number} idProducto - ID del producto a remover
 */
function removerDelCarrito(idProducto) {
    carrito.delete(idProducto);
    guardarCarritoEnStorage();
    actualizarDisplayCarrito();
    mostrarToast('Producto removido del carrito', 'info');
}

/**
 * Actualizar la cantidad de un producto en el carrito
 * @param {number} idProducto - ID del producto
 * @param {number} nuevaCantidad - Nueva cantidad
 */
function actualizarCantidad(idProducto, nuevaCantidad) {
    if (nuevaCantidad <= 0) {
        // Si la cantidad es 0 o menor, remover el producto
        removerDelCarrito(idProducto);
    } else {
        // Actualizar la cantidad
        const item = carrito.get(idProducto);
        if (item) {
            item.quantity = nuevaCantidad;
            guardarCarritoEnStorage();
            actualizarDisplayCarrito();
        }
    }
}

/**Agregar un descuento al carrito */

function descuento{
    
    const descuentoCarrito = document.getElementById('cartDiscount')
    const totalDescuento = document.getElementById('totalAmountDiscount')

    let porcentajeDescuento = Range(0.00, 0.10)
    if (montoTotal) montoTotal.textContent = `$${total.toFixed(2)}` 


}

/**
 * Vaciar completamente el carrito
 */
function vaciarCarrito() {
    carrito.clear();
    guardarCarritoEnStorage();
    actualizarDisplayCarrito();
    mostrarToast('Carrito vaciado', 'info');
}

/**
 * Obtener el total del carrito
 * @returns {number} Total del carrito
 */
function obtenerTotalCarrito() {
    return Array.from(carrito.values()).reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);
}

/**
 * Obtener la cantidad total de items en el carrito
 * @returns {number} Cantidad total de items
 */
function obtenerCantidadItemsCarrito() {
    return Array.from(carrito.values()).reduce((count, item) => {
        return count + item.quantity;
    }, 0);
}

// ===== Funciones para la guardar en localStorage =====

/**
 * Guardar el carrito en localStorage
 */
function guardarCarritoEnStorage() {
    try {
        const datosCarrito = Array.from(carrito.entries());
        localStorage.setItem('shopping_cart', JSON.stringify(datosCarrito));
    } catch (error) {
        console.error('Error al guardar carrito:', error);
    }
}

/**
 * Cargar el carrito desde localStorage
 */
function cargarCarritoDelStorage() {
    try {
        const datos = localStorage.getItem('shopping_cart');
        if (datos) {
            carrito = new Map(JSON.parse(datos));
        }
        actualizarDisplayCarrito();
    } catch (error) {
        console.error('Error al cargar carrito:', error);
        carrito = new Map(); // Resetear si hay error
    }
}

// ===== Funciones para la experiencia usuario punto=====

/**
 * Actualizar toda la interfaz del carrito
 */
function actualizarDisplayCarrito() {
    // Actualizar contadores y totales
    actualizarContadoresCarrito();
    
    // Actualizar contenido del carrito
    actualizarContenidoCarrito();
}

/**
 * Actualizar contadores y totales del carrito
 */
function actualizarContadoresCarrito() {
    const contadorCarrito = document.getElementById('cartCount');
    const contadorItemsCarrito = document.getElementById('cartItemsCount');
    const montoTotal = document.getElementById('totalAmount');
    const botonPagar = document.getElementById('checkoutBtn');
    
    const cantidadItems = obtenerCantidadItemsCarrito();
    const total = obtenerTotalCarrito();
    
    // Actualizar contadores
    if (contadorCarrito) contadorCarrito.textContent = cantidadItems;
    if (contadorItemsCarrito) contadorItemsCarrito.textContent = cantidadItems;
    if (montoTotal) montoTotal.textContent = `$${total.toFixed(2)}`;
    
    // Habilitar/deshabilitar botón de pago
    if (botonPagar) botonPagar.disabled = carrito.size === 0;
}

/**
 * Actualizar el contenido visual del carrito
 */
function actualizarContenidoCarrito() {
    const contenidoCarrito = document.getElementById('cartContent');
    if (!contenidoCarrito) return;
    
    // Si el carrito está vacío, mostrar mensaje
    if (carrito.size === 0) {
        contenidoCarrito.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Tu carrito está vacío</p>
            </div>
        `;
        return;
    }
    
    // Crear HTML para cada item del carrito
    const htmlItems = Array.from(carrito.entries()).map(([id, item]) => {
        return crearItemCarrito(id, item);
    }).join('');
    
    contenidoCarrito.innerHTML = htmlItems;
}

/**
 * Crear el HTML para un item del carrito
 * @param {number} id - ID del producto
 * @param {Object} item - Datos del item
 * @returns {string} HTML del item
 */
function crearItemCarrito(id, item) {
    return `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.title}" class="cart-item-image">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="actualizarCantidad(${id}, ${item.quantity - 1})">-</button>
                    <input type="number" class="quantity-input" value="${item.quantity}" min="1" 
                        onchange="actualizarCantidad(${id}, parseInt(this.value))">
                    <button class="quantity-btn" onclick="actualizarCantidad(${id}, ${item.quantity + 1})">+</button>
                </div>
            </div>
            <button class="cart-item-remove" onclick="removerDelCarrito(${id})">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
}

// ===== FUNCIONES DE NAVEGACIÓN =====

/**
 * Abrir el sidebar del carrito
 */
function abrirCarrito() {
    const sidebarCarrito = document.getElementById('cartSidebar');
    const overlayCarrito = document.getElementById('cartOverlay');
    
    if (sidebarCarrito && overlayCarrito) {
        sidebarCarrito.classList.add('open');
        overlayCarrito.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

/**
 * Cerrar el sidebar del carrito
 */
function cerrarCarrito() {
    const sidebarCarrito = document.getElementById('cartSidebar');
    const overlayCarrito = document.getElementById('cartOverlay');
    
    if (sidebarCarrito && overlayCarrito) {
        sidebarCarrito.classList.remove('open');
        overlayCarrito.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ===== Exportar funciones para el punto de modularidad =====

// Exportar funciones para uso en otros módulos
window.carritoModule = {
    agregarAlCarrito,
    removerDelCarrito,
    actualizarCantidad,
    vaciarCarrito,
    obtenerTotalCarrito,
    obtenerCantidadItemsCarrito,
    guardarCarritoEnStorage,
    cargarCarritoDelStorage,
    actualizarDisplayCarrito,
    abrirCarrito,
    cerrarCarrito,
    carrito // Variable del carrito para acceso externo
};
