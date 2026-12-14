document.getElementById("btn").addEventListener("click", function () {
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value;
  let emailError = document.getElementById("emailError");
  let passwordError = document.getElementById("passwordError");
  let valid = true;

  emailError.innerText = "";
  passwordError.innerText = "";

  if (!email.includes("@") || !email.includes(".")) {
    emailError.innerText = "Please enter a valid email.";
    valid = false;
  }

  if (password.length < 6) {
    passwordError.innerText = "Password must be at least 6 characters.";
    valid = false;
  }

  if (valid) {
    alert("Login successful.");
    window.location.href = "index.html";
  }
});
