const passwordInput = document.getElementById('password');
const strengthText = document.getElementById('strength-text');

passwordInput.addEventListener('input', () => {
    const val = passwordInput.value;
    let strength = 0;

    if (val.length >= 6) strength++;
    if (/[A-Z]/.test(val)) strength++;
    if (/[0-9]/.test(val)) strength++;
    if (/[^A-Za-z0-9]/.test(val)) strength++;

    if (val.length === 0) {
        strengthText.textContent = '';
    } else if (strength <= 1) {
        strengthText.textContent = '🔴 Weak Password';
        strengthText.style.color = 'red';
    } else if (strength === 2 || strength === 3) {
        strengthText.textContent = '🟠 Medium Password';
        strengthText.style.color = 'orange';
    } else {
        strengthText.textContent = '🟢 Strong Password';
        strengthText.style.color = 'green';
    }
});