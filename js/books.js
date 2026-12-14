let books = document.querySelectorAll(".book");
let search = document.getElementById("search");
let category = document.getElementById("category");
let noResults = document.getElementById("noResults");
function filterBooks() {
  let text = search.value.toLowerCase();
  let found = 0;

  for (let i = 0; i < books.length; i++) {
    let title = books[i].querySelector(".card-title").innerText.toLowerCase();
    let type = books[i].getAttribute("data-category");

    if (title.includes(text) && (category.value === "all" || category.value === type)) {
      books[i].classList.remove("d-none");
      found++;
    } else {
      books[i].classList.add("d-none");
    }
  }

  if (found === 0) {
    noResults.classList.remove("d-none");
  } else {
    noResults.classList.add("d-none");
  }
}

search.addEventListener("input", filterBooks);
category.addEventListener("change", filterBooks);

for (let i = 0; i < books.length; i++) {
  let button = books[i].querySelector(".buy");

  button.addEventListener("click", function () {
    button.disabled = true;
    button.innerText = "Added to cart";
  });
}
