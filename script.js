document.addEventListener('DOMContentLoaded', function() {
    const elements = {
        loginForm: document.getElementById('loginForm'),
        registerForm: document.getElementById('registerForm'),
        loginFormWrapper: document.getElementById('login-form'),
        registerFormWrapper: document.getElementById('register-form'),
        userPanel: document.getElementById('user-panel'),
        showRegisterLink: document.getElementById('show-register'),
        showLoginLink: document.getElementById('show-login'),
        logoutBtn: document.getElementById('logoutBtn'),
        userNameSpan: document.getElementById('userName'),
        loginMessage: document.getElementById('loginMessage'),
        registerMessage: document.getElementById('registerMessage')
    };

    function switchToLogin() {
        elements.registerFormWrapper.classList.remove('active');
        elements.loginFormWrapper.classList.add('active');
        clearMessages();
    }

    function switchToRegister() {
        elements.loginFormWrapper.classList.remove('active');
        elements.registerFormWrapper.classList.add('active');
        clearMessages();
    }

    function showMessage(element, text, type) {
        element.textContent = text;
        element.className = `message ${type}`;
    }

    function clearMessages() {
        elements.loginMessage.className = 'message';
        elements.registerMessage.className = 'message';
    }

    elements.registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('registerName').value,
            email: document.getElementById('registerEmail').value,
            password: document.getElementById('registerPassword').value,
            confirmPassword: document.getElementById('confirmPassword').value
        };
        
        if (formData.password !== formData.confirmPassword) {
            showMessage(elements.registerMessage, 'Пароли не совпадают', 'error');
            return;
        }
        
        if (formData.password.length < 6) {
            showMessage(elements.registerMessage, 'Пароль должен быть не менее 6 символов', 'error');
            return;
        }
        
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        
        if (users.some(user => user.email === formData.email)) {
            showMessage(elements.registerMessage, 'Этот email уже используется', 'error');
            return;
        }
        
        users.push({
            name: formData.name,
            email: formData.email,
            password: formData.password
        });
        
        localStorage.setItem('users', JSON.stringify(users));
        showMessage(elements.registerMessage, 'Регистрация успешна! Можете войти.', 'success');
        elements.registerForm.reset();
        
        setTimeout(switchToLogin, 1500);
    });

    elements.loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            showUserPanel(user);
        } else {
            showMessage(elements.loginMessage, 'Неверный email или пароль', 'error');
        }
    });

    function showUserPanel(user) {
        elements.loginFormWrapper.classList.remove('active');
        elements.registerFormWrapper.classList.remove('active');
        elements.userPanel.classList.add('active');
        elements.userNameSpan.textContent = user.name;
    }

    elements.logoutBtn.addEventListener('click', function() {
        localStorage.removeItem('currentUser');
        elements.userPanel.classList.remove('active');
        switchToLogin();
        elements.loginForm.reset();
    });

    elements.showRegisterLink.addEventListener('click', function(e) {
        e.preventDefault();
        switchToRegister();
    });

    elements.showLoginLink.addEventListener('click', function(e) {
        e.preventDefault();
        switchToLogin();
    });

    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (currentUser) {
        showUserPanel(currentUser);
    } else {
        switchToLogin();
    }
});