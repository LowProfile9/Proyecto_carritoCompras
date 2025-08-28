// ===== MÓDULO DE LOGIN =====

// Variables del sistema de login
let usuarioLogueado = null;
let recordarDatos = false;

// ===== FUNCIONES DE VERIFICACIÓN =====

/**
 * Verificar si hay un usuario logueado guardado
 */
function verificarLoginGuardado() {
    // Verificar si hay datos guardados del usuario
    const usuario = localStorage.getItem('usuario');
    const password = localStorage.getItem('password');
    const recordar = localStorage.getItem('recordarDatos');
    
    // Si hay datos del usuario, hacer login automático
    // No importa si marca "recordar datos" o no, la sesión igual va a persistir
    if (usuario && password) {
        usuarioLogueado = usuario;
        recordarDatos = recordar === 'true';
        mostrarUsuarioEnHeader();
    }
}

/**
 * Verificar si el usuario está logueado
 * @returns {boolean} true si está logueado, false si no
 */
function estaLogueado() {
    return usuarioLogueado !== null;
}

/**
 * Verificar si el usuario está logueado para pagar
 * @returns {boolean} true si está logueado, false si no
 */
function verificarLoginParaPago() {
    if (!usuarioLogueado) {
        if (window.utilsModule) {
            window.utilsModule.mostrarToast('Debe iniciar sesión para continuar con la compra', 'error');
        }
        mostrarLogin();
        return false;
    }
    return true;
}

// ===== Desde aqui se manejan los modal, las cartas flotantes y el login =====

/**
 * Mostrar el modal de login
 */
function mostrarLogin() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        document.getElementById('estado').textContent = 'Esperando ingreso...';
    }
}

/**
 * Mostrar el modal de registro
 */
function mostrarRegistro() {
    // Cerrar login y mostrar registro
    cerrarTodosLosModales();
    const modal = document.getElementById('registerModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

/**
 * Mostrar el modal de recuperación de contraseña
 */
function mostrarRecuperarPassword() {
    // Cerrar login y mostrar recuperación
    cerrarTodosLosModales();
    const modal = document.getElementById('forgotModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

/**
 * Cerrar todos los modales de autenticación
 */
function cerrarTodosLosModales() {
    const modales = ['loginModal', 'registerModal', 'forgotModal'];
    modales.forEach(id => {
        const modal = document.getElementById(id);
        if (modal) {
            modal.classList.remove('active');
        }
    });
    document.body.style.overflow = '';
}

// ===== Funciones para ver si el usuario esta logueado o no =====

/**
 * Mostrar información del usuario en el header
 */
function mostrarUsuarioEnHeader() {
    const headerControls = document.querySelector('.header-controls');
    if (headerControls && usuarioLogueado) {
        // Solo agregar si no existe ya
        if (!document.getElementById('userInfo')) {
            const userInfo = document.createElement('div');
            userInfo.className = 'user-info';
            userInfo.id = 'userInfo';
            userInfo.innerHTML = `
                <div class="user-welcome">
                    <span class="user-name">Hola, ${usuarioLogueado}</span>
                    <button class="logout-btn" onclick="cerrarSesion()">
                        <i class="fas fa-sign-out-alt"></i>
                        Cerrar
                    </button>
                </div>
            `;
            headerControls.insertBefore(userInfo, headerControls.firstChild);
        }
    }
}

/**
 * Cerrar sesión del usuario
 */
function cerrarSesion() {
    // Limpiar variables
    usuarioLogueado = null;
    recordarDatos = false;
    
    // Limpiar datos del localStorage
    localStorage.removeItem('usuario');
    localStorage.removeItem('password');
    localStorage.removeItem('recordarDatos');
    
    // Quitar información del usuario del header
    const userInfo = document.getElementById('userInfo');
    if (userInfo) {
        userInfo.remove();
    }
    
    if (window.utilsModule) {
        window.utilsModule.mostrarToast('Sesión cerrada exitosamente', 'info');
    }
}

// ===== Funciones para procesar los formularios de login, registro y recuperación de contraseña =====

/**
 * Procesar el formulario de login
 * @param {Event} e - Evento del formulario
 */
function procesarLogin(e) {
    e.preventDefault();
    
    // Obtener datos del formulario
    const usuario = document.getElementById('usuario').value.trim();
    const password = document.getElementById('password').value.trim();
    const recordar = document.getElementById('recordarDatos').checked;

    // Verificar credenciales - CUALQUIER USUARIO Y CONTRASEÑA FUNCIONA, literal hasta una letra
    // Solo se mira que no este vacio   
    if (usuario.length > 0 && password.length > 0) {
        // Login exitoso
        usuarioLogueado = usuario;
        recordarDatos = recordar;
        
        // guardar la sesión en localStorage para persistencia
        localStorage.setItem('usuario', usuario);
        localStorage.setItem('password', password);
        localStorage.setItem('recordarDatos', recordar ? 'true' : 'false');
        
        // Actualizar interfaz y continuar
        mostrarUsuarioEnHeader();
        cerrarTodosLosModales();
        if (window.utilsModule) {
            window.utilsModule.mostrarToast(`¡Bienvenido ${usuario}!`, 'success');
        }
        
        // Procesar el pago después de 1 segundo
        setTimeout(() => {
            // Procesar el pago directamente (ya está logueado)
            const total = window.carritoModule ? window.carritoModule.obtenerTotalCarrito() : 0;
            const cantidadItems = window.carritoModule ? window.carritoModule.obtenerCantidadItemsCarrito() : 0;
            
            // Mostrar confirmación y limpiar carrito
            if (window.utilsModule) {
                window.utilsModule.mostrarToast(`¡Compra exitosa! Total: $${total.toFixed(2)} (${cantidadItems} productos)`, 'success');
            }
            if (window.carritoModule) {
                window.carritoModule.vaciarCarrito();
                window.carritoModule.cerrarCarrito();
            }
        }, 1000);
    } else {
        // Login fallido
        document.getElementById('estado').textContent = 'Usuario o contraseña incorrectos';
        if (window.utilsModule) {
            window.utilsModule.mostrarToast('Usuario o contraseña incorrectos', 'error');
        }
    }
}

/**
 * Procesar el formulario de registro
 * @param {Event} e - Evento del formulario
 */
function procesarRegistro(e) {
    e.preventDefault();
    
    // Obtener datos del formulario
    const usuario = document.getElementById('newUser').value.trim();
    const password = document.getElementById('newPassword').value.trim();
    const confirmPassword = document.getElementById('confirmPassword').value.trim();

    // Validaciones
    if (password !== confirmPassword) {
        if (window.utilsModule) {
            window.utilsModule.mostrarToast('Las contraseñas no coinciden', 'error');
        }
        return;
    }

    if (usuario.length < 1) {
        if (window.utilsModule) {
            window.utilsModule.mostrarToast('El usuario no puede estar vacío', 'error');
        }
        return;
    }

    if (password.length < 1) {
        if (window.utilsModule) {
            window.utilsModule.mostrarToast('La contraseña no puede estar vacía', 'error');
        }
        return;
    }

    // Crear cuenta exitosamente
    localStorage.setItem('usuario', usuario);
    localStorage.setItem('password', password);
    
    if (window.utilsModule) {
        window.utilsModule.mostrarToast('Cuenta creada exitosamente. Ahora puedes iniciar sesión.', 'success');
    }
    
    // Cambiar al modal de login después de 1 segundo
    setTimeout(() => {
        mostrarLogin();
    }, 1000);
}

/**
 * cosa para recuperar la contraseña, no se usa
 * @param {Event} e - Evento del formulario
 */
function procesarRecuperacion(e) {
    e.preventDefault();
    
    const usuario = document.getElementById('recoveryUser').value.trim();
    const usuarioGuardado = localStorage.getItem('usuario');
    const passwordGuardado = localStorage.getItem('password');
    
    // CUALQUIER USUARIO FUNCIONA - Mostrar mensaje genérico
    if (usuario.length > 0) {
        // Simular recuperación exitosa
        if (window.utilsModule) {
            window.utilsModule.mostrarToast(`Se han enviado instrucciones de recuperación a ${usuario}`, 'success');
        }
        setTimeout(() => {
            mostrarLogin();
        }, 2000);
    } else {
        if (window.utilsModule) {
            window.utilsModule.mostrarToast('Por favor ingresa un nombre de usuario', 'error');
        }
    }
}

// ===== Funciones para el pago xd =====

/**
 * Manejar el proceso de pago con verificación de login
 */
function manejarPago() {
    // Verificar si el usuario está logueado
    if (!verificarLoginParaPago()) {
        return; // Si no está logueado, se muestra el modal de login
    }
    
    // Procesar el pago
    const total = window.carritoModule ? window.carritoModule.obtenerTotalCarrito() : 0;
    const cantidadItems = window.carritoModule ? window.carritoModule.obtenerCantidadItemsCarrito() : 0;
    
    // Mostrar confirmación y limpiar carrito
    if (window.utilsModule) {
        window.utilsModule.mostrarToast(`¡Compra exitosa! Total: $${total.toFixed(2)} (${cantidadItems} productos)`, 'success');
    }
    if (window.carritoModule) {
        window.carritoModule.vaciarCarrito();
        window.carritoModule.cerrarCarrito();
    }
}

// ===== Exportar funciones para el punto de modularidad =====

// Exportar funciones para uso en otros módulos
window.authModule = {
    verificarLoginGuardado,
    verificarLoginParaPago,
    estaLogueado,
    mostrarLogin,
    mostrarRegistro,
    mostrarRecuperarPassword,
    cerrarTodosLosModales,
    mostrarUsuarioEnHeader,
    cerrarSesion,
    procesarLogin,
    procesarRegistro,
    procesarRecuperacion,
    manejarPago,
    usuarioLogueado,
    recordarDatos
};
