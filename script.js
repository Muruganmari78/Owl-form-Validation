const form = document.getElementById("signupForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let isValid = true;

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    const successMessage = document.getElementById("successMessage");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9]{10}$/;

    document.querySelectorAll(".error").forEach(el => el.textContent = "");
    successMessage.textContent = "";

    if (name.value.trim() === "") {
        name.nextElementSibling.textContent = "Name is required";
        isValid = false;
    }

    if (!emailPattern.test(email.value)) {
        email.nextElementSibling.textContent = "Enter valid email";
        isValid = false;
    }

    if (!phonePattern.test(phone.value)) {
        phone.nextElementSibling.textContent = "Enter valid 10-digit phone";
        isValid = false;
    }

    if (password.value.length < 6) {
        password.nextElementSibling.textContent = "Password must be at least 6 characters";
        isValid = false;
    }

    if (password.value !== confirmPassword.value) {
        confirmPassword.nextElementSibling.textContent = "Passwords do not match";
        isValid = false;
    }

    if (isValid) {
        successMessage.textContent = "Registration Successful!";
        form.reset();
    }
});
