const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const successMsg = document.getElementById("successMsg");

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();

  let email = emailInput.value.trim();
  let password = passwordInput.value.trim();

  emailError.textContent = "";
  passwordError.textContent = "";
  successMsg.textContent = "";

  let valid = true;
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (email === "" || !email.match(emailPattern)) {
    emailError.textContent = "Enter valid email";
    valid = false;
  }

  if (password.length < 6) {
    passwordError.textContent = "Min 6 characters required";
    valid = false;
  }

  if (valid) {
    successMsg.textContent = "Login Successful ";
  }
});
