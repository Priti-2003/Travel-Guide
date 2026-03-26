
// SEARCH
const searchInput = document.getElementById("search-input");

searchInput.addEventListener("keyup", function () {
  const value = searchInput.value.toLowerCase();
  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    const title = card.querySelector("h3").innerText.toLowerCase();

    if (title.includes(value)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});

// WISHLIST
let count = 0;
const countEl = document.getElementById("count");

document.querySelectorAll(".wish").forEach(btn => {
  btn.addEventListener("click", () => {
    count++;
    countEl.innerText = count;
    btn.style.color = "red";
  });
});

// MODAL
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");

document.querySelectorAll(".view").forEach(btn => {
  btn.addEventListener("click", () => {

    const card = btn.closest(".card");

    const title = card.querySelector("h3").innerText;
    const desc = card.querySelector("p").innerText;

    const days = card.getAttribute("data-days");
    const budget = card.getAttribute("data-budget");
    const tips = card.getAttribute("data-tips");

    document.getElementById("modal-title").innerText = title;
    document.getElementById("modal-desc").innerText = desc;
    document.getElementById("modal-days").innerText = days;
    document.getElementById("modal-budget").innerText = budget;
    document.getElementById("modal-tips").innerText = tips;

    document.getElementById("modal").style.display = "flex";
  });
});

// CLOSE MODAL
document.getElementById("close").onclick = () => {
  modal.style.display = "none";
};

window.onclick = (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
};

// USER SESSION
const userSection = document.getElementById("user-section");
const user = localStorage.getItem("loggedInUser");

if (user) {
  userSection.innerHTML = `
    <span>Hi, ${user}</span>
    <button onclick="logout()">Logout</button>
  `;
} else {
  userSection.innerHTML = `<a href="login.html">Login</a>`;
}

// LOGOUT
function logout() {
  localStorage.removeItem("loggedInUser");
  location.reload();
}
// SCROLL ANIMATION
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

document.querySelectorAll(".card").forEach(card => {
  observer.observe(card);
});