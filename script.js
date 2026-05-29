const form = document.getElementById("signup-form");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");
const errorMessage = document.querySelector(".error-message");

form.addEventListener("submit", function (e) {
    if (password.value !== confirmPassword.value) {
        e.preventDefault();
        errorMessage.textContent = "ACCESS DENIED: Passwords do not match.";
        confirmPassword.style.border = "2px solid red";
    } else {
        errorMessage.textContent = "";
        alert("ACCESS GRANTED");
    }
});