const form = document.getElementById("signupForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("input-name").value.trim();
    const email = document.getElementById("input-email").value.trim();
    const password = document.getElementById("input-password").value.trim();

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");
    const successMessage = document.getElementById("successMessage");

    nameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    successMessage.textContent = "";

    let isValid = true;

    if (!name) {
        nameError.textContent = "Name is required";
        isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
        emailError.textContent = "Email is required";
        isValid = false;
    } else if (!emailRegex.test(email)) {
        emailError.textContentc = "Enter a valid email";
        isValid = false;
    }

    if (!password) {
        passwordError.textContent = "password is required";
        isValid = false;
    } else if (password.lengthc < 6) {
        passwordError.textContent = "password must be atleast at 6 character";
        isValid = false;
    }

    if (!isValid) return;

    // save to localStorage
    let names = JSON.parse(localStorage.getItem("names")) || [];
    names.push({ name, email, password });
    localStorage.setItem("names", JSON.stringify(names));

    form.reset();
    successMessage.textContent = "Sign Up Successfully!";

    setTimeout(() => {
        successMessage.textContent = "";
    }, 9000);
});

