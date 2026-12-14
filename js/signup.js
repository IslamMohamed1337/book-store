document.getElementById("btn").addEventListener("click", function () {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value;
  let nameError = document.getElementById("nameError");
  let emailError = document.getElementById("emailError");
  let passwordError = document.getElementById("passwordError");
  let valid = true;

  nameError.innerText = "";
  emailError.innerText = "";
  passwordError.innerText = "";

  if (name.length < 3) {
    nameError.innerText = "Name must be at least 3 letters.";
    valid = false;
  }

  if (!email.includes("@") || !email.includes(".")) {
    emailError.innerText = "Please enter a valid email.";
    valid = false;
  }

  if (password.length < 6) {
    passwordError.innerText = "Password must be at least 6 characters.";
    valid = false;
  }

  if (valid) {
    alert("Account created. Please login.");
    window.location.href = "login.html";
  }
});
