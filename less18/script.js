let form = document.querySelector('#register-form');
let userName = document.querySelector('#username');
let email = document.querySelector('#email');
let password = document.querySelector('#password');
let confirmPassword = document.querySelector('#confirm-password');
let terms = document.querySelector('#terms');
let result = document.querySelector('#result');
let togglePassword = document.querySelector('#toggle-password');

function showError(input, errorSelector, message) {
    input.classList.remove('valid');
    input.classList.add('invalid');
    input.setAttribute('aria-invalid', 'true');

    const errorEl = document.querySelector(errorSelector);
    if (errorEl) {
        errorEl.textContent = message;
    }
    return false;
}

function showSuccess(input, errorSelector) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    input.setAttribute('aria-invalid', 'false');

    const errorEl = document.querySelector(errorSelector);
    if (errorEl) {
        errorEl.textContent = '';
    }
    return true;
}

function clearResult() {
    if (result) {
        result.textContent = '';
    }
}

function validateName() {
    if (userName.value.trim().length < 2) {
        return showError(userName, '#username-error', "Ім'я має містити мінімум 2 символи");
    }
    return showSuccess(userName, '#username-error');
}

function validateEmail() {
    const value = email.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (value === '') {
        return showError(email, '#email-error', 'Введіть email');
    }
    if (!emailPattern.test(value)) {
        return showError(email, '#email-error', 'Введіть коректний email');
    }
    return showSuccess(email, '#email-error');
}

function validatePassword() {
    if (password.value.trim().length < 8) {
        return showError(password, '#pass-error', 'Пароль — мінімум 8 символів');
    }
    return showSuccess(password, '#pass-error');
}

function validateConfirmPassword() {
    if (confirmPassword.value.trim() === '' || confirmPassword.value !== password.value) {
        return showError(confirmPassword, '#confirm-error', 'Паролі не співпадають');
    }
    return showSuccess(confirmPassword, '#confirm-error');
}

function validateTerms() {
    if (!terms.checked) {
        return showError(terms, '#field-error', 'Потрібно погодитись з умовами');
    }
    return showSuccess(terms, '#field-error');
}

form.addEventListener('submit', function (event) {
    event.preventDefault();
    clearResult();

    const nameOK = validateName();
    const emailOK = validateEmail();
    const passwordOK = validatePassword();
    const confirmOK = validateConfirmPassword();
    const termsOK = validateTerms();

    if (nameOK && emailOK && passwordOK && confirmOK && termsOK) {
        if (result) {
            result.textContent = `Вітаємо, ${userName.value.trim()}! Форму успішно заповнено!`;
        }
    } else {
        const firstInvalid = form.querySelector('.invalid');
        if (firstInvalid) {
            firstInvalid.focus();
        }
    }
});

userName.addEventListener('input', function () {
    clearResult();
    validateName();
});

email.addEventListener('input', function () {
    clearResult();
    validateEmail();
});

password.addEventListener('input', function () {
    clearResult();
    validatePassword();
    if (confirmPassword.value !== '') {
        validateConfirmPassword();
    }
});

confirmPassword.addEventListener('input', function () {
    clearResult();
    validateConfirmPassword();
});

terms.addEventListener('change', function () {
    clearResult();
    validateTerms();
});

if (togglePassword) {
    togglePassword.addEventListener('click', function () {
        if (password.type === 'password') {
            password.type = 'text';
        } else {
            password.type = 'password';
        }
    });
}