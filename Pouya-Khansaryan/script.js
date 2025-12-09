document.addEventListener('DOMContentLoaded', () => {
    // DOM Element Selection
    const form = document.getElementById('registrationForm');
    const usernameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const successMessage = document.getElementById('successMessage');

    // Helper: Select specific error container based on input ID
    const getErrorElement = (inputElement) => {
        return document.getElementById(`${inputElement.id}Error`);
    };

    // Helper: Set error message
    const setError = (inputElement, message) => {
        const errorElement = getErrorElement(inputElement);
        errorElement.textContent = message;
        inputElement.style.borderColor = 'red';
    };

    // Helper: Clear specific error
    const clearError = (inputElement) => {
        const errorElement = getErrorElement(inputElement);
        errorElement.textContent = '';
        inputElement.style.borderColor = '#ccc'; // Reset border color
    };

    // Helper: Clear all messages (errors and success)
    const clearAllMessages = () => {
        const errors = document.querySelectorAll('.error');
        errors.forEach(div => div.textContent = '');
        
        [usernameInput, emailInput, passwordInput].forEach(input => {
            input.style.borderColor = '#ccc';
        });
        
        successMessage.textContent = '';
    };

    // --- Validation Logic ---

    // Regex Explanation for Email:
    // ^            : Start of string
    // [^\s@]+      : One or more characters that are NOT whitespace or @
    // @            : The @ symbol
    // [^\s@]+      : Domain name (no whitespace or @)
    // \.           : A literal dot
    // [^\s@]+      : TLD (no whitespace or @)
    // $            : End of string
    const isValidEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    // Regex Explanation for Password:
    // ^            : Start of string
    // (?=.*[A-Z])  : Positive Lookahead - Ensure at least one Uppercase letter exists
    // (?=.*\d)     : Positive Lookahead - Ensure at least one Digit (0-9) exists
    // .            : Any character
    // {8,}         : Length of at least 8 characters
    // $            : End of string
    const isValidPassword = (password) => {
        const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
        return passwordRegex.test(password);
    };

    // --- Main Event Handler ---

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Stop form from submitting to server
        clearAllMessages(); // Reset state

        let isValid = true;

        // 1. Validate Username
        // Trim whitespace to prevent "   " from being a valid name
        const usernameValue = usernameInput.value.trim();
        if (usernameValue.length < 5) {
            setError(usernameInput, "Username must be at least 5 characters long.");
            isValid = false;
        }

        // 2. Validate Email
        const emailValue = emailInput.value.trim();
        if (emailValue === '') {
            setError(emailInput, "Email is required.");
            isValid = false;
        } else if (!isValidEmail(emailValue)) {
            setError(emailInput, "Please enter a valid email address.");
            isValid = false;
        }

        // 3. Validate Password
        const passwordValue = passwordInput.value;
        if (passwordValue === '') {
            setError(passwordInput, "Password is required.");
            isValid = false;
        } else if (!isValidPassword(passwordValue)) {
            setError(passwordInput, "Password must be 8+ chars, with 1 uppercase letter and 1 number.");
            isValid = false;
        }

        // 4. Final Success Check
        if (isValid) {
            successMessage.textContent = "Registration Successful!";
            form.reset(); // Clear the form inputs
        }
    });
});