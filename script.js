// Modal elements
const loginModal = document.getElementById('loginModal');
const contactModal = document.getElementById('contactModal');
const loginBtn = document.getElementById('loginBtn');
const loginForm = document.getElementById('loginForm');
const contactForm = document.getElementById('contactForm');

// Get all close buttons
const closeButtons = document.querySelectorAll('.close');

// Event: Open Login Modal
loginBtn.addEventListener('click', () => {
    loginModal.classList.add('active');
});

// Event: Close modals
closeButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.target.closest('.modal').classList.remove('active');
    });
});

// Event: Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.classList.remove('active');
    }
    if (e.target === contactModal) {
        contactModal.classList.remove('active');
    }
});

// Validation Functions
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

function validateName(name) {
    return name.trim().length >= 3;
}

function validateMessage(message) {
    return message.trim().length >= 10;
}

// Login Form Validation
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Clear previous errors
    document.getElementById('emailError').textContent = '';
    document.getElementById('passwordError').textContent = '';
    
    // Get values
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    let isValid = true;
    
    // Validate email
    const emailInput = document.getElementById('email');
    if (!email) {
        document.getElementById('emailError').textContent = 'El correo es requerido';
        emailInput.classList.add('error-input');
        isValid = false;
    } else if (!validateEmail(email)) {
        document.getElementById('emailError').textContent = 'Correo inválido';
        emailInput.classList.add('error-input');
        isValid = false;
    } else {
        emailInput.classList.remove('error-input');
    }
    
    // Validate password
    const passwordInput = document.getElementById('password');
    if (!password) {
        document.getElementById('passwordError').textContent = 'La contraseña es requerida';
        passwordInput.classList.add('error-input');
        isValid = false;
    } else if (!validatePassword(password)) {
        document.getElementById('passwordError').textContent = 'La contraseña debe tener mínimo 6 caracteres';
        passwordInput.classList.add('error-input');
        isValid = false;
    } else {
        passwordInput.classList.remove('error-input');
    }
    
    // If valid, submit
    if (isValid) {
        alert('¡Inicio de sesión exitoso!\nBienvenido ' + email);
        loginForm.reset();
        loginModal.classList.remove('active');
        // Aquí puedes enviar los datos al servidor
    }
});

// Contact Form Validation (Yellow Modal)
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Clear previous errors
    document.getElementById('nameError').textContent = '';
    document.getElementById('contactEmailError').textContent = '';
    document.getElementById('messageError').textContent = '';
    
    // Get values
    const name = document.getElementById('name').value;
    const contactEmail = document.getElementById('contactEmail').value;
    const message = document.getElementById('message').value;
    
    let isValid = true;
    
    // Validate name
    const nameInput = document.getElementById('name');
    if (!name) {
        document.getElementById('nameError').textContent = 'El nombre es requerido';
        nameInput.classList.add('error-input');
        isValid = false;
    } else if (!validateName(name)) {
        document.getElementById('nameError').textContent = 'El nombre debe tener mínimo 3 caracteres';
        nameInput.classList.add('error-input');
        isValid = false;
    } else {
        nameInput.classList.remove('error-input');
    }
    
    // Validate email
    const emailInput = document.getElementById('contactEmail');
    if (!contactEmail) {
        document.getElementById('contactEmailError').textContent = 'El correo es requerido';
        emailInput.classList.add('error-input');
        isValid = false;
    } else if (!validateEmail(contactEmail)) {
        document.getElementById('contactEmailError').textContent = 'Correo inválido';
        emailInput.classList.add('error-input');
        isValid = false;
    } else {
        emailInput.classList.remove('error-input');
    }
    
    // Validate message
    const messageInput = document.getElementById('message');
    if (!message) {
        document.getElementById('messageError').textContent = 'El mensaje es requerido';
        messageInput.classList.add('error-input');
        isValid = false;
    } else if (!validateMessage(message)) {
        document.getElementById('messageError').textContent = 'El mensaje debe tener mínimo 10 caracteres';
        messageInput.classList.add('error-input');
        isValid = false;
    } else {
        messageInput.classList.remove('error-input');
    }
    
    // If valid, submit
    if (isValid) {
        alert('¡Mensaje enviado exitosamente!\nNos contactaremos pronto a ' + contactEmail);
        contactForm.reset();
        contactModal.classList.remove('active');
        // Aquí puedes enviar los datos al servidor
    }
});

// Real-time validation while typing
document.getElementById('email').addEventListener('input', function() {
    if (this.value && validateEmail(this.value)) {
        this.classList.remove('error-input');
        document.getElementById('emailError').textContent = '';
    }
});

document.getElementById('password').addEventListener('input', function() {
    if (this.value && validatePassword(this.value)) {
        this.classList.remove('error-input');
        document.getElementById('passwordError').textContent = '';
    }
});

document.getElementById('name').addEventListener('input', function() {
    if (this.value && validateName(this.value)) {
        this.classList.remove('error-input');
        document.getElementById('nameError').textContent = '';
    }
});

document.getElementById('contactEmail').addEventListener('input', function() {
    if (this.value && validateEmail(this.value)) {
        this.classList.remove('error-input');
        document.getElementById('contactEmailError').textContent = '';
    }
});

document.getElementById('message').addEventListener('input', function() {
    if (this.value && validateMessage(this.value)) {
        this.classList.remove('error-input');
        document.getElementById('messageError').textContent = '';
    }
});

// Abrir modal de contacto desde el footer
document.addEventListener('DOMContentLoaded', function() {
    const footerEmail = document.querySelector('.email');
    if (footerEmail) {
        footerEmail.style.cursor = 'pointer';
        footerEmail.addEventListener('click', () => {
            contactModal.classList.add('active');
        });
    }
});
