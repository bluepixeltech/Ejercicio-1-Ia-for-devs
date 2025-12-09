// Este archivo debe contener la lógica JavaScript para validar el formulario.

const localStorageKey = 'registeredUsers';

// --- Funciones de Gestión de Errores y UI ---

/**
 * Limpia todos los mensajes de error y el mensaje de éxito.
 */
function clearErrors() {
    document.getElementById('usernameError').textContent = '';
    document.getElementById('emailError').textContent = '';
    document.getElementById('passwordError').textContent = '';
    document.getElementById('successMessage').textContent = '';
    document.getElementById('successMessage').style.color = 'green';
}

/**
 * Muestra un mensaje de error en el div correspondiente.
 * @param {string} fieldId - El ID base del campo (e.g., 'username').
 * @param {string} message - El mensaje de error a mostrar.
 */
function displayError(fieldId, message) {
    document.getElementById(fieldId + 'Error').textContent = message;
}

// --- Funciones de Gestión de Datos (Simulación CSV/Base de Datos) ---

/**
 * Carga el array de usuarios registrados desde localStorage.
 * @returns {Array<Object>} Lista de usuarios.
 */
function loadUsers() {
    const usersJson = localStorage.getItem(localStorageKey);
    try {
        return usersJson ? JSON.parse(usersJson) : [];
    } catch (e) {
        console.error("Error al parsear usuarios desde localStorage:", e);
        return [];
    }
}

/**
 * Guarda el array de usuarios en localStorage.
 * @param {Array<Object>} users - Lista de usuarios a guardar.
 */
function saveUsers(users) {
    localStorage.setItem(localStorageKey, JSON.stringify(users));
}

/**
 * Simulación de cifrado de contraseña (usando Base64).
 * En un entorno real, se usaría una función de hashing como Argon2 o bcrypt.
 * @param {string} password - Contraseña en texto plano.
 * @returns {string} Contraseña cifrada (Base64).
 */
function encryptPassword(password) {
    return btoa(password);
}

/**
 * Registra un nuevo usuario en la lista y la guarda.
 * @param {string} username - Nombre de usuario.
 * @param {string} email - Email.
 * @param {string} password - Contraseña en texto plano.
 */
function registerUser(username, email, password) {
    const users = loadUsers();
    const encryptedPassword = encryptPassword(password);

    const newUser = {
        username: username,
        email: email,
        password: encryptedPassword // Almacenada cifrada
    };

    users.push(newUser);
    saveUsers(users);
}

// --- Funciones de Validación Específicas ---

/**
 * Valida el campo Nombre de Usuario.
 * NOTA: La validación de unicidad por nombre de usuario fue ELIMINADA.
 * @param {string} username - Valor del campo.
 * @param {Array<Object>} users - Lista de usuarios existentes (solo por compatibilidad, no se usa para unicidad aquí).
 * @returns {boolean} True si es válido.
 */
function validateUsername(username, users) {
    let isValid = true;

    if (username.trim() === '') {
        displayError('username', 'El nombre de usuario es obligatorio.');
        isValid = false;
    } else if (username.length < 5) {
        displayError('username', 'Debe tener al menos 5 caracteres.');
        isValid = false;
    }
    // La verificación de unicidad por username ha sido eliminada según el nuevo requisito.

    return isValid;
}

/**
 * Valida el campo Email.
 * **CORRECCIÓN:** Se añadió la validación de unicidad para el email.
 * @param {string} email - Valor del campo.
 * @param {Array<Object>} users - Lista de usuarios existentes.
 * @returns {boolean} True si es válido.
 */
function validateEmail(email, users) {
    let isValid = true;
    // Regex simple para email (requiere al menos un carácter, @, y un dominio)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.trim() === '') {
        displayError('email', 'El email es obligatorio.');
        isValid = false;
    } else if (!emailRegex.test(email)) {
        displayError('email', 'El formato del email no es válido.');
        isValid = false;
    } else if (users.some(user => user.email === email)) { // **NUEVA VERIFICACIÓN DE UNICIDAD**
        displayError('email', 'Este email ya está registrado.');
        isValid = false;
    }

    return isValid;
}

/**
 * Valida el campo Contraseña.
 * @param {string} password - Valor del campo.
 * @returns {boolean} True si es válido.
 */
function validatePassword(password) {
    let isValid = true;

    if (password === '') {
        displayError('password', 'La contraseña es obligatoria.');
        isValid = false;
    } else if (password.length < 8) {
        displayError('password', 'Debe tener al menos 8 caracteres.');
        isValid = false;
    } else if (!/[A-Z]/.test(password)) {
        displayError('password', 'Debe contener al menos una letra mayúscula.');
        isValid = false;
    } else if (!/[0-9]/.test(password)) {
        displayError('password', 'Debe contener al menos un número.');
        isValid = false;
    }

    return isValid;
}

// --- Función de Validación Principal ---

function validateForm() {
    // 1. Obtener valores
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // 2. Cargar usuarios existentes para la validación de unicidad
    const users = loadUsers();

    // 3. Ejecutar validaciones (asegurar que se ejecuten todas)
    // Se pasa 'users' a validateEmail para la nueva comprobación de unicidad
    let isUsernameValid = validateUsername(username, users);
    let isEmailValid = validateEmail(email, users);
    let isPasswordValid = validatePassword(password);

    // 4. Determinar si el formulario es válido
    return isUsernameValid && isEmailValid && isPasswordValid;
}


// --- Inicialización y Manejo del Evento de Envío ---

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Previene el envío por defecto del formulario

        clearErrors(); // Limpia mensajes anteriores

        const isFormValid = validateForm();

        if (isFormValid) {
            // Obtener valores nuevamente para el registro
            const username = document.getElementById('username').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            // Registrar y guardar usuario
            registerUser(username, email, password);

            // Mostrar éxito y limpiar formulario
            document.getElementById('successMessage').textContent = '¡Registro exitoso! Usuario guardado (simulado en localStorage).';
            form.reset();
        } else {
            document.getElementById('successMessage').textContent = '⚠️ Por favor, corrige los errores en el formulario.';
            document.getElementById('successMessage').style.color = 'red';
        }
    });
});