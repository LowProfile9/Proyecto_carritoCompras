

// ===== Funciones para las notificaciones =====

/**
 * Mostrar una notificación toast en la pantalla
 * @param {string} mensaje - Mensaje a mostrar
 * @param {string} tipo - Tipo de notificación (success, error, info)
 */
function mostrarToast(mensaje, tipo = 'info') {
    const contenedor = document.getElementById('toastContainer');
    if (!contenedor) return;
    
    // Crear elemento toast
    const toast = document.createElement('div');
    toast.className = `toast ${tipo}`;
    toast.innerHTML = `
        <i class="fas fa-${getIconoTipo(tipo)}"></i>
        <span>${mensaje}</span>
    `;
    
    // Agregar al contenedor
    contenedor.appendChild(toast);
    
    // Mostrar con animación
    setTimeout(() => toast.classList.add('show'), 100);
    
    // Ocultar automáticamente después de 3 segundos
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 200);
    }, 3000);
}

/**
 * Obtener el icono correspondiente al tipo de notificación
 * @param {string} tipo - Tipo de notificación
 * @returns {string} Nombre del icono
 */
function getIconoTipo(tipo) {
    switch (tipo) {
        case 'success':
            return 'check-circle';
        case 'error':
            return 'exclamation-circle';
        case 'info':
        default:
            return 'info-circle';
    }
}

// ===== validacione, poner cuidado =====

/**
 * Validar si un string no está vacío
 * @param {string} valor - Valor a validar
 * @returns {boolean} true si es válido, false si no
 */
function validarStringNoVacio(valor) {
    return typeof valor === 'string' && valor.trim().length > 0;
}

/**
 * Validar longitud mínima de un string
 * @param {string} valor - Valor a validar
 * @param {number} longitudMinima - Longitud mínima requerida
 * @returns {boolean} true si es válido, false si no
 */
function validarLongitudMinima(valor, longitudMinima) {
    return validarStringNoVacio(valor) && valor.trim().length >= longitudMinima;
}

/**
 * Validar si dos strings son iguales
 * @param {string} valor1 - Primer valor
 * @param {string} valor2 - Segundo valor
 * @returns {boolean} true si son iguales, false si no
 */
function validarStringsIguales(valor1, valor2) {
    return validarStringNoVacio(valor1) && validarStringNoVacio(valor2) && valor1.trim() === valor2.trim();
}

// ===== Funciones para manipular el DOM, estudiar esto  =====

/**
 * Crear un elemento HTML con atributos
 * @param {string} tag - Tag del elemento
 * @param {Object} atributos - Atributos del elemento
 * @param {string} contenido - Contenido interno del elemento
 * @returns {HTMLElement} Elemento HTML creado
 */
function crearElemento(tag, atributos = {}, contenido = '') {
    const elemento = document.createElement(tag);
    
    // Agregar atributos
    Object.entries(atributos).forEach(([clave, valor]) => {
        elemento.setAttribute(clave, valor);
    });
    
    // Agregar contenido
    if (contenido) {
        elemento.innerHTML = contenido;
    }
    
    return elemento;
}

/**
 * Agregar múltiples clases a un elemento
 * @param {HTMLElement} elemento - Elemento al que agregar clases
 * @param {...string} clases - Clases CSS a agregar
 */
function agregarClases(elemento, ...clases) {
    if (elemento && elemento.classList) {
        clases.forEach(clase => {
            if (clase) elemento.classList.add(clase);
        });
    }
}

/**
 * Remover múltiples clases de un elemento
 * @param {HTMLElement} elemento - Elemento del que remover clases
 * @param {...string} clases - Clases CSS a remover
 */
function removerClases(elemento, ...clases) {
    if (elemento && elemento.classList) {
        clases.forEach(clase => {
            if (clase) elemento.classList.remove(clase);
        });
    }
}

// ===== Funciones para el formato de las cosas =====

/**
 * Formatear precio con formato de moneda
 * @param {number} precio - Precio a formatear
 * @param {string} moneda - Símbolo de moneda (por defecto $)
 * @returns {string} Precio formateado
 */
function formatearPrecio(precio, moneda = '$') {
    if (typeof precio !== 'number' || isNaN(precio)) {
        return `${moneda}0.00`;
    }
    return `${moneda}${precio.toFixed(2)}`;
}

/**
 * Formatear número con separadores de miles
 * @param {number} numero - Número a formatear
 * @returns {string} Número formateado
 */
function formatearNumero(numero) {
    if (typeof numero !== 'number' || isNaN(numero)) {
        return '0';
    }
    return numero.toLocaleString();
}

/**
 * Formatear fecha en formato legible
 * @param {Date|string} fecha - Fecha a formatear
 * @returns {string} Fecha formateada
 */
function formatearFecha(fecha) {
    try {
        const fechaObj = new Date(fecha);
        if (isNaN(fechaObj.getTime())) {
            return 'Fecha inválida';
        }
        return fechaObj.toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    } catch (error) {
        return 'Fecha inválida';
    }
}

// ===== Funciones para los arrays =====

/**
 * Filtrar array por múltiples criterios
 * @param {Array} array - Array a filtrar
 * @param {Object} criterios - Objeto con criterios de filtrado
 * @returns {Array} Array filtrado
 */
function filtrarArray(array, criterios) {
    return array.filter(item => {
        return Object.entries(criterios).every(([clave, valor]) => {
            if (valor === undefined || valor === null || valor === '') {
                return true; // No aplicar filtro si no hay valor
            }
            
            if (typeof valor === 'string') {
                return item[clave] && item[clave].toLowerCase().includes(valor.toLowerCase());
            }
            
            if (typeof valor === 'number') {
                return item[clave] === valor;
            }
            
            return item[clave] === valor;
        });
    });
}

/**
 * Ordenar array por múltiples criterios
 * @param {Array} array - Array a ordenar
 * @param {Array} criterios - Array de criterios de ordenamiento
 * @returns {Array} Array ordenado
 */
function ordenarArray(array, criterios) {
    return array.sort((a, b) => {
        for (const criterio of criterios) {
            const { clave, orden = 'asc' } = criterio;
            
            if (a[clave] < b[clave]) {
                return orden === 'asc' ? -1 : 1;
            }
            if (a[clave] > b[clave]) {
                return orden === 'asc' ? 1 : -1;
            }
        }
        return 0;
    });
}

// ===== Funciones para el localStorage =====

/**
 * Guardar objeto en localStorage de forma segura
 * @param {string} clave - Clave para guardar
 * @param {*} valor - Valor a guardar
 * @returns {boolean} true si se guardó correctamente, false si no
 */
function guardarEnStorage(clave, valor) {
    try {
        localStorage.setItem(clave, JSON.stringify(valor));
        return true;
    } catch (error) {
        console.error(`Error al guardar en localStorage (${clave}):`, error);
        return false;
    }
}

/**
 * Cargar objeto desde localStorage de forma segura
 * @param {string} clave - Clave a cargar
 * @param {*} valorPorDefecto - Valor por defecto si no existe
 * @returns {*} Valor cargado o valor por defecto
 */
function cargarDesdeStorage(clave, valorPorDefecto = null) {
    try {
        const valor = localStorage.getItem(clave);
        return valor ? JSON.parse(valor) : valorPorDefecto;
    } catch (error) {
        console.error(`Error al cargar desde localStorage (${clave}):`, error);
        return valorPorDefecto;
    }
}

/**
 * Remover item del localStorage de forma segura
 * @param {string} clave - Clave a remover
 * @returns {boolean} true si se removió correctamente, false si no
 */
function removerDeStorage(clave) {
    try {
        localStorage.removeItem(clave);
        return true;
    } catch (error) {
        console.error(`Error al remover de localStorage (${clave}):`, error);
        return false;
    }
}

// ===== Funciones para el debounce, esta cosa es para que no se haga una peticion cada vez que se escribe en la barrita de buscar =====

/**
 * Crear una función con debounce
 * @param {Function} funcion - Función a ejecutar
 * @param {number} delay - Delay en milisegundos
 * @returns {Function} Función con debounce
 */
function crearDebounce(funcion, delay) {
    let timeoutId;
    
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            funcion.apply(this, args);
        }, delay);
    };
}



// Exportar funciones para uso en otros módulos
window.utilsModule = {
    // Notificaciones
    mostrarToast,
    getIconoTipo,
    
    // Validaciones
    validarStringNoVacio,
    validarLongitudMinima,
    validarStringsIguales,
    
    // DOM
    crearElemento,
    agregarClases,
    removerClases,
    
    // Formato
    formatearPrecio,
    formatearNumero,
    formatearFecha,
    
    // Arrays
    filtrarArray,
    ordenarArray,
    
    // LocalStorage
    guardarEnStorage,
    cargarDesdeStorage,
    removerDeStorage,
    
    // Debounce, esta cosa es para que no se haga una peticion cada vez que se escribe en la barrita de buscar
    crearDebounce
};
