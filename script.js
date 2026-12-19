const form = document.getElementById("itemForm");
const itemList = document.getElementById("itemList");
const searchInput = document.getElementById("searchInput");
const matchMessage = document.getElementById("matchMessage");

let items = JSON.parse(localStorage.getItem("campusItems")) || [];

function saveItems() {
    localStorage.setItem("campusItems", JSON.stringify(items));
}

function checkMatches(newItem) {
    const matches = items.filter(item =>
        item.type !== newItem.type &&
        item.location.toLowerCase() ===
        newItem.location.toLowerCase()
    );

    if (matches.length > 0) {
        matchMessage.textContent =
            "Possible matching item found at this location!";
    } else {
        matchMessage.textContent = "";
    }
}

function displayItems(filter = "All", search = "") {
    itemList.innerHTML = "";

    const filteredItems = items.filter(item => {
        const matchesFilter =
            filter === "All" || item.type === filter;

        const matchesSearch =
            item.name.toLowerCase().includes(search.toLowerCase()) ||
            item.location.toLowerCase().includes(search.toLowerCase());

        return matchesFilter && matchesSearch;
    });

    if (filteredItems.length === 0) {
        itemList.innerHTML = "<p>No items reported yet.</p>";
        return;
    }

    filteredItems.forEach(item => {
        const card = document.createElement("div");
        card.className = "item-card";

        card.innerHTML = `
            <h3>${item.name}</h3>
            <p>Location: ${item.location}</p>
            <p>Type: ${item.type}</p>
            <p>Description: ${item.description}</p>
        `;

        itemList.appendChild(card);
    });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const newItem = {
        name: document.getElementById("itemName").value.trim(),
        location: document.getElementById("itemLocation").value.trim(),
        type: document.getElementById("itemType").value,
        description: document.getElementById("itemDescription").value.trim()
    };

    checkMatches(newItem);

    items.push(newItem);
    saveItems();

    form.reset();
    displayItems();

    alert("Your item has been reported successfully!");
});

searchInput.addEventListener("input", function() {
    displayItems("All", searchInput.value);
});

document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", function() {
        const filter = this.dataset.filter;
        displayItems(filter, searchInput.value);
    });
});

displayItems();