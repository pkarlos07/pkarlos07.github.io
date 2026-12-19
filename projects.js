const filters = document.querySelector(".project-filters");
const filterButtons = filters.querySelectorAll("button[data-filter]");
const items = document.querySelectorAll("#projects article[data-category]");

filters.hidden = false;

filters.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");
    if (!button) return;

    const category = button.dataset.filter;
    for (const filterButton of filterButtons) {
        filterButton.setAttribute(
            "aria-pressed",
            String(filterButton === button),
        );
    }
    for (const item of items) {
        item.hidden =
            category !== "all" && item.dataset.category !== category;
    }
});
