export function validateForm(form) {
    let isValid = true;


    const nameInput = form.querySelector('#name');
    const nameError = form.querySelector('#name-error');
    if (!nameInput.value.trim()) {
        nameError.classList.remove('hidden');
        isValid = false;
    } else {
        nameError.classList.add('hidden');
    }


    const emailInput = form.querySelector('#email');
    const emailError = form.querySelector('#email-error');
    const emailRegex = new RegExp(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
        emailError.classList.remove('hidden');
        isValid = false;
    } else {
        emailError.classList.add('hidden');
    }


    const phoneInput = form.querySelector('#phone');
    const phoneError = form.querySelector('#phone-error');

    const phoneRegex = new RegExp(/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/im);
    if (phoneInput.value.trim() && !phoneRegex.test(phoneInput.value.trim())) {
        phoneError.classList.remove('hidden');
        isValid = false;
    } else {
        phoneError.classList.add('hidden');
    }


    const messageInput = form.querySelector('#message');
    const messageError = form.querySelector('#message-error');
    if (!messageInput.value.trim()) {
        messageError.classList.remove('hidden');
        isValid = false;
    } else {
        messageError.classList.add('hidden');
    }

    return isValid;
}
