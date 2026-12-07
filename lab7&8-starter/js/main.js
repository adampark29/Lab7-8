const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe - Student Menu";

const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

noteBtn.addEventListener("click", function () {
  const isHidden = note.classList.toggle("d-none");
  if (isHidden) {
    noteBtn.textContent = "Show note";
  } else {
    noteBtn.textContent = "Hide note";
  }
  noteBtn.setAttribute("aria-expanded", String(!isHidden));
});

const themeBtn = document.querySelector("#themeBtn");
const html = document.documentElement;

themeBtn.addEventListener("click", function () {
  const isDark = html.getAttribute("data-bs-theme") === "dark";
  if (isDark) {
    html.setAttribute("data-bs-theme", "light");
    themeBtn.textContent = "Dark mode";
  } else {
    html.setAttribute("data-bs-theme", "dark");
    themeBtn.textContent = "Light mode";
  }
  themeBtn.setAttribute("aria-pressed", String(!isDark));
});

function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  } else {
    return `$${price}`;
  }
}

function cardHTML(item) {
  return `
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100">
        <div class="card-body">
          <h2 class="h5 card-title">${item.title}</h2>
          <p>${item.category}</p>
          <p>${priceLabel(item.price)}</p>
          <button type="button" class="btn btn-outline-primary save-btn"
            data-id="${item.id}" aria-pressed="false">Save</button>
        </div>
      </div>
    </div>`;
}

const tourList = document.querySelector("#tourList");
const savedCount = document.querySelector("#savedCount");
const count = document.querySelector("#count");
tourList.innerHTML = items.map(cardHTML).join("");
count.textContent = `${items.length} items`;
savedCount.setAttribute("role", "status");

tourList.addEventListener("click", function (event) {
  const button = event.target.closest(".save-btn");
  if (!button) {
    return;
  }
  const isSaved = button.classList.toggle("is-saved");
  if (isSaved) {
    button.textContent = "Saved";
  } else {
    button.textContent = "Save";
  }
  button.setAttribute("aria-pressed", String(isSaved));
  savedCount.textContent = tourList.querySelectorAll(".save-btn.is-saved").length;
});
