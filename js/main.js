// Lab 7: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here. (I used ChatGPT to check if I met all the requirements for the lab. If there was a section where my code was not working, I asked it to help me understand what I did wrong.)

// PART B: CHANGE THE PAGE
// - Set the h1 (#pageTitle) text to a title of your choice.
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe Menu";

// - Hide note button (#noteBtn): toggle the class d-none on #note,
//   change the button text between "Hide note" and "Show note",
//   and update aria-expanded.
const noteBtn = document.querySelector("#noteBtn");
const note = document.querySelector("#note");

noteBtn.addEventListener("click", function() {
    note.classList.toggle("d-none");

    if (note.classList.contains("d-none")) {
        noteBtn.textContent = "Show note";
        noteBtn.setAttribute("aria-expanded", "false");
    } else {
        noteBtn.textContent = "Hide note";
        noteBtn.setAttribute("aria-expanded", "true");
    }
});


// - Dark mode button (#themeBtn): switch data-bs-theme on <html>
//   between "light" and "dark", change its text, and update aria-pressed.
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", function() {
    const html = document.documentElement;

    if (html.getAttribute("data-bs-theme") === "dark") {
        html.setAttribute("data-bs-theme", "light");
        themeBtn.textContent = "Dark mode";
        themeBtn.setAttribute("aria-pressed", "false");
    } else {
        html.setAttribute("data-bs-theme", "dark");
        themeBtn.textContent = "Light mode";
        themeBtn.setAttribute("aria-pressed", "true");
    }
});



// PART C: CARDS FROM THE ARRAY
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.
function priceLabel(price) {
    if (price === 0) {
        return "Free";
    } else if (price < 5) {
        return "Under $5";
    } else {
        return "$" + price;
    }
}

// Keeping track of saved items.
const savedItems = [];

// - cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".
function cardHTML(item) {
    return `
        <div class="col-12 md:col-6 lg:col-4">
            <div class="card h-100">
                <div class="card-body">
                    <h5>${item.title}</h5>
                    <p>${item.category}</p>
                    <p>${priceLabel(item.price)}</p>
                    <button class="save-btn" data-id="${item.id}" aria-pressed="false">
                        Save
                    </button>
                </div>
            </div>
        </div>
    `;
}


// - Draw the cards into #tourList with map and join.
const tourList = document.querySelector("#tourList");
tourList.innerHTML = items.map(cardHTML).join("");

// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.
tourList.addEventListener("click", function(event) {
    const button = event.target.closest(".save-btn");

    if (button) {
        const id = Number(button.dataset.id);

        if (savedItems.includes(id)) {
            const index = savedItems.indexOf(id);
            savedItems.splice(index, 1);
        } else {
            savedItems.push(id);
        }

        button.classList.toggle("is-saved", savedItems.includes(id));

        button.textContent = savedItems.includes(id) ? "Saved" : "Save";

        button.setAttribute("aria-pressed", savedItems.includes(id));

        document.querySelector("#savedCount").textContent = savedItems.length;
    }
});

// PART D: FILTER AND SEARCH
// - Two state variables: activeCategory and query.
let activeCategory = "All";
let query = "";

// - One update() function: filter the items, draw them, update #count.
function update() {
    const filteredItems = items.filter(function(item) {
        const matchesCategory = activeCategory === "All" || item.category === activeCategory;
        const matchesSearch = item.title.toLowerCase().includes(query.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    tourList.innerHTML = filteredItems.map(cardHTML).join("");

    if (filteredItems.length === 0) {
        tourList.innerHTML = "<p>No items found.</p>";
    }

    document.querySelector("#count").textContent =
        "Showing " + filteredItems.length + " of " + items.length + " items";
}

// - Category buttons (.filter-btn) set activeCategory, move is-active and aria-pressed.
document.querySelectorAll(".filter-btn").forEach(function(button) {
    button.addEventListener("click", function() {
        activeCategory = button.dataset.category;

        document.querySelectorAll(".filter-btn").forEach(function(btn) {
            btn.classList.remove("is-active");
            btn.setAttribute("aria-pressed", "false");
        });

        button.classList.add("is-active");
        button.setAttribute("aria-pressed", "true");

        update();
    });
});

// - #searchBox (input event) sets query. Ignore capital letters.
const searchBox = document.querySelector("#searchBox");

searchBox.addEventListener("input", function() {
    query = searchBox.value.toLowerCase();
    update();
});

// - #count shows "Showing 3 of 8 items". If nothing matches, show a message.

update();
