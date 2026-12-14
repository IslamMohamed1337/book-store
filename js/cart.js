let buttons = document.querySelectorAll(".remove");
let total = document.getElementById("total");
let message = document.getElementById("message");
let confirmButton = document.getElementById("confirm");

function updateTotal() {
  let items = document.querySelectorAll(".cart-item");
  let sum = 0;

  for (let i = 0; i < items.length; i++) {
    sum += Number(items[i].getAttribute("data-price"));
  }

  total.innerText = sum;

  if (items.length === 0) {
    message.innerText = "Your cart is empty.";
    confirmButton.classList.add("d-none");
  }
}

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    buttons[i].parentElement.remove();
    updateTotal();
  });
}

confirmButton.addEventListener("click", function () {
  alert("Your purchase is confirmed.");
  document.getElementById("list").innerHTML = "";
  updateTotal();
});
