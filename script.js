// DARK MODE
function toggleMode() {
  document.body.classList.toggle("light-mode");
}

// SEARCH
let search = document.getElementById("searchInput");
if (search) {
  search.addEventListener("keyup", function () {
    let filter = this.value.toLowerCase();
    let cards = document.querySelectorAll("#courseList .card");

    cards.forEach(card => {
      let text = card.innerText.toLowerCase();
      card.style.display = text.includes(filter) ? "block" : "none";
    });
  });
}

// FORM VALIDATION
function validateForm() {
  let email = document.querySelector("input[type='email']").value;

  if (!email.includes("@")) {
    alert("Invalid email");
    return false;
  }

  alert("Application submitted!");
  return true;
}