// ===== MÓDULO DE EVENTOS =====

// ===== FUNCIONES PRINCIPALES DE CONFIGURACIÓN =====

/**
 * Configurar todo coso para los eventos
 */
function configurarEventListeners() {
    // Configurar eventos de búsqueda y filtros
    configurarEventosBusqueda();
    
    // Configurar eventos del carrito
    configurarEventosCarrito();
    
    // Configurar eventos de modales
    configurarEventosModales();
    
    // Configurar eventos del sistema de login
    configurarEventosLogin();
    
    // Configurar eventos de teclado
    configurarEventosTeclado();
}

// ===== Funciones para los eventos de búsqueda =====

/**
 * Configurar eventos de búsqueda y filtros
 */
function configurarEventosBusqueda() {
    const inputBusqueda = document.getElementById('searchInput');
    const filtroCategoria = document.getElementById('categoryFilter');
    const filtroRating = document.getElementById('ratingFilter');
    const filtroOrdenar = document.getElementById('sortFilter');
    
    // Eventos del input de búsqueda
    if (inputBusqueda) {
        inputBusqueda.addEventListener('input', e => manejarBusqueda(e.target.value));
        inputBusqueda.addEventListener('keydown', e => {
            if (e.key === 'Enter') {
                e.preventDefault();
                manejarBusqueda(inputBusqueda.value);
            }
        });

    }
    
    // Eventos de filtros

    
    if (filtroCategoria) {
        filtroCategoria.addEventListener('change', e => {
            filtros.categoria = e.target.value;
            aplicarFiltros();
        });
    }
    
    if (filtroRating) {
        filtroRating.addEventListener('change', e => {
            filtros.rating = e.target.value;
            aplicarFiltros();
        });
    }
    
    if (filtroOrdenar) {
        filtroOrdenar.addEventListener('change', e => {
            filtros.ordenar = e.target.value;
            aplicarFiltros();
        });
    }
}

// ===== Funciones para los eventos del carrito =====

/**
 * Configurar eventos del carrito de compras
 */
function configurarEventosCarrito() {
    const botonCarrito = document.getElementById('cartToggle');
    const botonCerrarCarrito = document.getElementById('closeCart');
    const overlayCarrito = document.getElementById('cartOverlay');
    const botonVaciarCarrito = document.getElementById('clearCartBtn');
    const botonPagar = document.getElementById('checkoutBtn');
    
    
    if (botonCarrito) botonCarrito.addEventListener('click', abrirCarrito);
    if (botonCerrarCarrito) botonCerrarCarrito.addEventListener('click', cerrarCarrito);
    if (overlayCarrito) overlayCarrito.addEventListener('click', cerrarCarrito);
    if (botonVaciarCarrito) botonVaciarCarrito.addEventListener('click', vaciarCarrito);
    if (botonPagar) botonPagar.addEventListener('click', () => {
        if (window.authModule && window.authModule.manejarPago) {
            window.authModule.manejarPago();
        }
    });
}

// ===== Funciones para los eventos de modales =====

/**
 * Configurar eventos de modales de productos
 */
function configurarEventosModales() {
    const cerrarModal = document.getElementById('closeModal');
    const modalProducto = document.getElementById('productModal');
    
    if (cerrarModal) cerrarModal.addEventListener('click', cerrarModalProducto);
    
    if (modalProducto) {
        modalProducto.addEventListener('click', e => {
            if (e.target.id === 'productModal') {
                cerrarModalProducto();
            }
        });
    }
}

// ===== Funciones para los eventos de login =====

/**
 * Configurar eventos del sistema de login
 */
function configurarEventosLogin() {
    // Asignar escuchadores de eventos a los formularios
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const forgotForm = document.getElementById('forgotForm');
    
    if (loginForm) loginForm.addEventListener('submit', procesarLogin);
    if (registerForm) registerForm.addEventListener('submit', procesarRegistro);
    if (forgotForm) forgotForm.addEventListener('submit', procesarRecuperacion);
    
    // Event listeners para cerrar modales de login
    const cerrarLoginModal = document.getElementById('closeLoginModal');
    const cerrarRegisterModal = document.getElementById('closeRegisterModal');
    const cerrarForgotModal = document.getElementById('closeForgotModal');
    
    if (cerrarLoginModal) cerrarLoginModal.addEventListener('click', cerrarTodosLosModales);
    if (cerrarRegisterModal) cerrarRegisterModal.addEventListener('click', cerrarTodosLosModales);
    if (cerrarForgotModal) cerrarForgotModal.addEventListener('click', cerrarTodosLosModales);
    
    // Cerrar modales al hacer clic fuera
    const modalesLogin = ['loginModal', 'registerModal', 'forgotModal'];
    modalesLogin.forEach(id => {
        const modal = document.getElementById(id);
        if (modal) {
            modal.addEventListener('click', e => {
                if (e.target.id === id) {
                    cerrarTodosLosModales();
                }
            });
        }
    });
}

// ===== Funciones para los eventos de teclado =====

/**
 * Configurar eventos de teclado (teclas especiales)
 */
function configurarEventosTeclado() {
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            cerrarCarrito();
            cerrarModalProducto();
            cerrarTodosLosModales();
        }
    });
}

// ===== Funciones para los eventos específicos =====

/**
 * Configurar eventos de navegación por teclado
 */
function configurarEventosNavegacion() {
    // Navegación por tab en formularios
    document.addEventListener('keydown', e => {
        if (e.key === 'Tab') {
            // Aquí puedes agregar lógica para navegación personalizada por tab
            // Por ejemplo, saltar campos deshabilitados o crear flujos específicos
        }
    });
    
    // Navegación por flechas en listas
    document.addEventListener('keydown', e => {
        const elementosActivos = document.querySelectorAll('.product-card, .cart-item');
        const elementoActivo = document.activeElement;
        
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            navegarPorElementos(elementosActivos, elementoActivo, e.key === 'ArrowDown');
        }
    });
}

/**
 * Navegar por elementos usando teclas de flecha
 * @param {NodeList} elementos - Lista de elementos navegables
 * @param {HTMLElement} elementoActual - Elemento actualmente enfocado
 * @param {boolean} haciaAbajo - true para ir hacia abajo, false para ir hacia arriba
 */
function navegarPorElementos(elementos, elementoActual, haciaAbajo) {
    if (!elementos.length) return;
    
    let indiceActual = -1;
    
    // Encontrar el índice del elemento actual
    for (let i = 0; i < elementos.length; i++) {
        if (elementos[i] === elementoActual) {
            indiceActual = i;
            break;
        }
    }
    
    // Calcular el siguiente índice
    let siguienteIndice;
    if (haciaAbajo) {
        siguienteIndice = indiceActual < elementos.length - 1 ? indiceActual + 1 : 0;
    } else {
        siguienteIndice = indiceActual > 0 ? indiceActual - 1 : elementos.length - 1;
    }
    
    // Enfocar el siguiente elemento
    if (siguienteIndice >= 0 && siguienteIndice < elementos.length) {
        elementos[siguienteIndice].focus();
    }
}

/**
 * Configurar eventos de accesibilidad
 */
function configurarEventosAccesibilidad() {
    // Mejorar navegación por teclado para elementos clickeables
    const elementosClickeables = document.querySelectorAll('.product-card, .btn, .cart-item');
    
    elementosClickeables.forEach(elemento => {
        elemento.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                elemento.click();
            }
        });
        
        // Agregar atributos de accesibilidad
        if (!elemento.getAttribute('tabindex')) {
            elemento.setAttribute('tabindex', '0');
        }
        
        if (!elemento.getAttribute('role')) {
            elemento.setAttribute('role', 'button');
        }
    });
}

// ===== Funciones para la limpieza =====

/**
 * Limpiar todos los event listeners (útil para testing o recarga)
 */
function limpiarEventListeners() {
    // Esta función es útil para testing o cuando necesites recargar la aplicación
    // En una aplicación real, normalmente no necesitas limpiar event listeners
    
    console.log('Event listeners limpiados');
}

// ===== Exportar funciones para el punto de modularidad =====

// Exportar funciones para uso en otros módulos
window.eventosModule = {
    // Configuración principal
    configurarEventListeners,
    
    // Configuración específica
    configurarEventosBusqueda,
    configurarEventosCarrito,
    configurarEventosModales,
    configurarEventosLogin,
    configurarEventosTeclado,
    configurarEventosNavegacion,
    configurarEventosAccesibilidad,
    
    // Utilidades
    limpiarEventListeners,
    navegarPorElementos
};
