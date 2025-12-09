AI chat agent: Gemini

Prompt

# 1. Role
Act as a **Senior Front-End Developer** expert in modern **JavaScript**, **HTML5**, and **DOM manipulation**.

# 2. Source code to refactor
Your objective is to **refactor** and **improve** the following JavaScript template 'script.js':

"""
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
    });
});
"""

The **'index.html'** looks like this:

"""
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Formulario de Registro</title>
    <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        .form-group { margin-bottom: 15px; }
        label { display: block; margin-bottom: 5px; font-weight: bold; }
        input[type="text"], input[type="email"], input[type="password"] {
            width: 100%;
            padding: 8px;
            box-sizing: border-box;
            border: 1px solid #ccc;
            border-radius: 4px;
        }
        .error { color: red; font-size: 0.9em; margin-top: 5px; }
    </style>
</head>
<body>
    <h1>Registro de Usuario</h1>
    <form id="registrationForm">
        <div class="form-group">
            <label for="username">Nombre de Usuario:</label>
            <input type="text" id="username" name="username">
            <div id="usernameError" class="error"></div>
        </div>

        <div class="form-group">
            <label for="email">Email:</label>
            <input type="email" id="email" name="email">
            <div id="emailError" class="error"></div>
        </div>

        <div class="form-group">
            <label for="password">Contraseña:</label>
            <input type="password" id="password" name="password">
            <div id="passwordError" class="error"></div>
        </div>

        <button type="submit">Registrar</button>
        <div id="successMessage" class="error" style="color: green;"></div>
    </form>

    <script src="script.js"></script>
</body>
</html>
"""

# 3. Technical Requirements & Constraints
Your task is to create a functional registration form in **JavaScript** that validates the following fields before allowing submission:

## JavaScript Logic (`script.js`)
Write clean, modular code that listens for the `submit` event. You must include `event.preventDefault()` to handle the validation before submission.

**Validation Rules:**
- **Username:** Required. Minimum 5 characters. Trim whitespace before checking.
- **Email:** Required. Validate using a robust, standard Regular Expression (Regex) for email formats.
- **Password:** Required. Minimum 8 characters. Must contain at least one uppercase letter (A-Z) and one number (0-9).

**UI Feedback:**
- **On Error:** If a field is invalid, inject a clear text message into its corresponding error container. Change the text color to **Red**.
- **On Success:** If ALL fields pass validation:
  1. Hide/Clear all error messages.
  2. Display a success message ("Registration Successful!") in the `#successMessage` div.
  3. Reset the form fields.

# Output Format
Please provide the code in separate code blocks for HTML, CSS, and JS. Add comments explaining the Regex used.

