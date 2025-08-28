// ===== APLICACIÓN PRINCIPAL - TIENDA ONLINE =====

// Variables globales para filtros
let filtros = {
    busqueda: '',
    categoria: '',
    rating: '',
    ordenar: ''
};

// Variable para el debounce de búsqueda
let tiempoBusqueda;

// ===== FUNCIÓN PRINCIPAL DE INICIALIZACIÓN =====

/**
 * Función principal que inicializa toda la aplicación, esto es para que se cargue todo
 */
async function inicializarApp() {
    try {
        console.log(' Iniciando ');
        
        // 1. Cargar productos desde la API
        if (window.productosModule && window.productosModule.cargarProductos) {
            await window.productosModule.cargarProductos();
        }
        
        // 2. Configurar todos los event listeners
        if (window.eventosModule && window.eventosModule.configurarEventListeners) {
            window.eventosModule.configurarEventListeners();
        }
        
        // 3. Cargar carrito guardado
        if (window.carritoModule && window.carritoModule.cargarCarritoDelStorage) {
            window.carritoModule.cargarCarritoDelStorage();
        }
        
        // 4. Verificar si hay usuario logueado
        if (window.authModule && window.authModule.verificarLoginGuardado) {
            window.authModule.verificarLoginGuardado();
        }
        
        // 5. Inicializar funcionalidades extra
        if (window.extraFeaturesModule && window.extraFeaturesModule.inicializarFuncionalidadesExtra) {
            window.extraFeaturesModule.inicializarFuncionalidadesExtra();
        }
        
        console.log(' todo bien, si cargo todo ');
        
    } catch (error) {
        console.error(' Error al cargar todo:', error);
        if (window.utilsModule && window.utilsModule.mostrarToast) {
            window.utilsModule.mostrarToast('Error al cargar todo', 'error');
        }
    }
}

// ===== FUNCIONES NECESARIAS PARA HTML/EVENTOS =====

/**
 * Función para manejar la búsqueda con debounce
 * @param {string} terminoBusqueda - Término de búsqueda
 */
function manejarBusqueda(terminoBusqueda) {
    clearTimeout(tiempoBusqueda);
    tiempoBusqueda = setTimeout(() => {
        filtros.busqueda = terminoBusqueda;
        if (window.productosModule && window.productosModule.aplicarFiltros) {
            window.productosModule.aplicarFiltros();
        }
    }, 300);
}

/**
 * Mostrar modal de registro
 */
function mostrarRegistro() {
    if (window.authModule && window.authModule.mostrarRegistro) {
        window.authModule.mostrarRegistro();
    }
}

/**
 * Mostrar recuperación de contraseña
 */
function mostrarRecuperarPassword() {
    if (window.authModule && window.authModule.mostrarRecuperarPassword) {
        window.authModule.mostrarRecuperarPassword();
    }
}

/**
 * Mostrar login
 */
function mostrarLogin() {
    if (window.authModule && window.authModule.mostrarLogin) {
        window.authModule.mostrarLogin();
    }
}

/**
 * Cerrar todos los modales
 */
function cerrarTodosLosModales() {
    if (window.authModule && window.authModule.cerrarTodosLosModales) {
        window.authModule.cerrarTodosLosModales();
    }
}

/**
 * Procesar login
 */
function procesarLogin(e) {
    if (window.authModule && window.authModule.procesarLogin) {
        window.authModule.procesarLogin(e);
    }
}

/**
 * Procesar registro
 */
function procesarRegistro(e) {
    if (window.authModule && window.authModule.procesarRegistro) {
        window.authModule.procesarRegistro(e);
    }
}

/**
 * Procesar recuperación
 */
function procesarRecuperacion(e) {
    if (window.authModule && window.authModule.procesarRecuperacion) {
        window.authModule.procesarRecuperacion(e);
    }
}

/**
 * Cerrar sesión
 */
function cerrarSesion() {
    if (window.authModule && window.authModule.cerrarSesion) {
        window.authModule.cerrarSesion();
    }
}

/**
 * Agregar producto al carrito
 */
function agregarAlCarrito(producto) {
    if (window.carritoModule && window.carritoModule.agregarAlCarrito) {
        window.carritoModule.agregarAlCarrito(producto);
    }
}

/**
 * Remover del carrito
 */
function removerDelCarrito(idProducto) {
    if (window.carritoModule && window.carritoModule.removerDelCarrito) {
        window.carritoModule.removerDelCarrito(idProducto);
    }
}

/**
 * Actualizar cantidad
 */
function actualizarCantidad(idProducto, nuevaCantidad) {
    if (window.carritoModule && window.carritoModule.actualizarCantidad) {
        window.carritoModule.actualizarCantidad(idProducto, nuevaCantidad);
    }
}

/**
 * Abrir carrito
 */
function abrirCarrito() {
    if (window.carritoModule && window.carritoModule.abrirCarrito) {
        window.carritoModule.abrirCarrito();
    }
}

/**
 * Cerrar carrito
 */
function cerrarCarrito() {
    if (window.carritoModule && window.carritoModule.cerrarCarrito) {
        window.carritoModule.cerrarCarrito();
    }
}

/**
 * Vaciar carrito
 */
function vaciarCarrito() {
    if (window.carritoModule && window.carritoModule.vaciarCarrito) {
        window.carritoModule.vaciarCarrito();
    }
}

/**
 * Mostrar modal de producto
 */
function mostrarModalProducto(producto) {
    if (window.productosModule && window.productosModule.mostrarModalProducto) {
        window.productosModule.mostrarModalProducto(producto);
    }
}

/**
 * Cerrar modal de producto
 */
function cerrarModalProducto() {
    if (window.productosModule && window.productosModule.cerrarModalProducto) {
        window.productosModule.cerrarModalProducto();
    }
}

// ===== INICIALIZACIÓN =====

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {
    console.log(' DOM cargado');
    inicializarApp();
});

// ===== Exportaciones globales necesarias, ojo que si falta algo se rompe todo  =====

// Solo exportar las funciones que se usan desde HTML o eventos, si falta rompe el funcionamiento
window.inicializarApp = inicializarApp;
window.manejarBusqueda = manejarBusqueda;
window.mostrarRegistro = mostrarRegistro;
window.mostrarRecuperarPassword = mostrarRecuperarPassword;
window.mostrarLogin = mostrarLogin;
window.cerrarTodosLosModales = cerrarTodosLosModales;
window.procesarLogin = procesarLogin;
window.procesarRegistro = procesarRegistro;
window.procesarRecuperacion = procesarRecuperacion;
window.cerrarSesion = cerrarSesion;
window.agregarAlCarrito = agregarAlCarrito;
window.removerDelCarrito = removerDelCarrito;
window.actualizarCantidad = actualizarCantidad;
window.abrirCarrito = abrirCarrito;
window.cerrarCarrito = cerrarCarrito;
window.vaciarCarrito = vaciarCarrito;
window.mostrarModalProducto = mostrarModalProducto;
window.cerrarModalProducto = cerrarModalProducto;
