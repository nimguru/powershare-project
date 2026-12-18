
document.addEventListener("DOMContentLoaded", () => {

    // Automatically update footer year
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // Show or hide passwords
    document.querySelectorAll("[data-toggle-password]").forEach(button => {

        button.addEventListener("click", () => {

            const inputId = button.dataset.togglePassword;
            const passwordInput = document.getElementById(inputId);

            if (!passwordInput) return;

            const isPassword = passwordInput.type === "password";

            passwordInput.type = isPassword ? "text" : "password";
            button.textContent = isPassword ? "Hide" : "Show";

        });

    });


    // Registration form
    const registerForm = document.getElementById("registerForm");

    if (registerForm) {

        registerForm.addEventListener("submit", event => {

            event.preventDefault();

            const password = document.getElementById("password").value;
            const confirmPassword = document.getElementById("confirmPassword").value;
            const message = document.getElementById("registerMessage");

            message.className = "form-message";

            if (password !== confirmPassword) {

                message.textContent = "Passwords do not match.";
                message.classList.add("error");

                return;
            }

            message.textContent =
                "Registration form validated successfully. Backend registration will be connected later.";

            message.classList.add("success");

        });

    }


    // Login form
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", event => {

            event.preventDefault();

            const message = document.getElementById("loginMessage");

            message.className = "form-message success";

            message.textContent =
                "Login form validated successfully. Backend authentication will be connected later.";

        });

    }


    // Forgot password demo
    const forgotPassword = document.getElementById("forgotPassword");

    if (forgotPassword) {

        forgotPassword.addEventListener("click", event => {

            event.preventDefault();

            alert("Password recovery will be implemented when the backend is connected.");

        });

    }

});
