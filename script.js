const filterButtons = document.querySelectorAll(".filters button");
const categoryItems = document.querySelectorAll("#menuGrid .menu-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const selectedFilter = button.dataset.filter;

    categoryItems.forEach((item) => {
      const matches =
        selectedFilter === "all" || item.dataset.category === selectedFilter;
      item.style.display = matches ? "" : "none";
    });
  });
});

const orderForm = document.getElementById("orderForm");
const messageEl = document.getElementById("message");

if (orderForm && messageEl) {
  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const category = document.getElementById("cakeCategory").value;
    const portion = document.getElementById("portion").value.trim();
    const eventDateValue = document.getElementById("eventDate").value;
    const notes = document.getElementById("notes").value.trim();

    if (!eventDateValue) {
      messageEl.textContent = "Please choose an event date.";
      return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [year, month, day] = eventDateValue.split("-").map(Number);
    const chosenDate = new Date(year, month - 1, day);
    const msPerDay = 1000 * 60 * 60 * 24;
    const daysAhead = Math.round((chosenDate - today) / msPerDay);

    if (daysAhead < 5) {
      messageEl.textContent =
        "Please select a date at least 5–6 days in advance so we can bake and decorate your order fresh.";
      return;
    }

    const formattedDate = chosenDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

    const escapeHtml = (str) =>
      str
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");

    const safeName = escapeHtml(name);
    const safeCategory = escapeHtml(category);
    const safePortion = escapeHtml(portion);
    const notesPart = notes ? `<br>Notes: ${escapeHtml(notes)}.` : "";

    messageEl.innerHTML =
      `Thank you, ${safeName}! Your enquiry for ${safeCategory} (${safePortion}) on ${formattedDate} has been noted.${notesPart}` +
      `<br>We will revert back to you soon to confirm availability and customisation details.`;
    orderForm.reset();
  });
}