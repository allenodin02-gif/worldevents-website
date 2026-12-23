const events = [
  {
    country: "Switzerland",
    title: "Swiss Alps Winter Festival",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1000&q=85",
    description: "Switzerland is famous for its Alps, beautiful mountain villages, and winter scenery. This event design highlights the country's strong connection to alpine tourism and snow experiences.",
    details: "Visitors can enjoy mountain scenery, seasonal activities, local food, and the atmosphere of an alpine winter celebration. Check official local tourism sources for current event dates."
  },
  {
    country: "Lapland",
    title: "Northern Lights Experience",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1000&q=85",
    description: "Lapland is famous for the Northern Lights, snowy landscapes, and Arctic experiences. Visitors often travel there for the chance to see the colorful aurora in the winter sky.",
    details: "The aurora is a natural phenomenon, not a scheduled show. Visibility depends on weather, darkness, and solar activity, so sightings cannot be guaranteed."
  },
  {
    country: "Japan",
    title: "Cherry Blossom Festival",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=85",
    description: "Japan is famous for cherry blossoms, which are strongly connected with spring, nature, and seasonal traditions. Parks and streets become popular viewing places during bloom season.",
    details: "Hanami is the tradition of enjoying cherry blossoms. Bloom timing varies by region and year, so travelers should check local forecasts before planning."
  },
  {
    country: "China",
    title: "Chinese New Year",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=85",
    description: "Chinese New Year is famous for colorful decorations, family gatherings, traditional performances, and festive celebrations. It is one of the most important traditional celebrations in Chinese culture.",
    details: "Celebrations can include family reunions, special meals, lantern displays, and cultural performances. Customs vary across regions and communities."
  },
  {
    country: "Canada",
    title: "Winter Carnival",
    image: "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?auto=format&fit=crop&w=1000&q=85",
    description: "Canada is known for its long, snowy winters, and winter carnivals showcase that environment through snow activities, ice displays, and seasonal celebrations.",
    details: "Canadian winter festivals may feature ice sculptures, outdoor activities, performances, and seasonal food. Dates and activities differ by city."
  },
  {
    country: "Australia",
    title: "Sydney New Year Celebration",
    image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1000&q=85",
    description: "Australia is famous for its Sydney Harbour celebrations, especially the large New Year fireworks display. The harbour, Opera House, and city skyline create a memorable event setting.",
    details: "Sydney's New Year's Eve celebration is held around the harbour. Public viewing areas, transport arrangements, and access rules can change each year."
  }
];

const eventGrid = document.getElementById("eventGrid");
const filterList = document.getElementById("filterList");
const emptyMessage = document.getElementById("emptyMessage");
const modal = document.getElementById("eventModal");

function renderEvents(country = "All") {
  const filteredEvents = country === "All"
    ? events
    : events.filter(event => event.country === country);

  eventGrid.innerHTML = "";

  filteredEvents.forEach(event => {
    const card = document.createElement("article");
    card.className = "event-card";
    card.innerHTML = `
      <div class="card-image-wrap">
        <img class="card-image" src="${event.image}" alt="${event.country} scenery" loading="lazy">
        <span class="country-badge">${event.country}</span>
      </div>
      <div class="card-content">
        <span class="card-country">${event.country}</span>
        <h3>${event.title}</h3>
        <p class="description">${event.description}</p>
        <button class="details-button" type="button">View Event Details →</button>
      </div>
    `;

    card.querySelector(".details-button").addEventListener("click", () => openDetails(event));
    eventGrid.appendChild(card);
  });

  emptyMessage.hidden = filteredEvents.length !== 0;
}

function openDetails(event) {
  document.getElementById("modalImage").src = event.image;
  document.getElementById("modalImage").alt = `${event.country} event`;
  document.getElementById("modalCountry").textContent = event.country;
  document.getElementById("modalTitle").textContent = event.title;
  document.getElementById("modalDescription").textContent = event.description;
  document.getElementById("modalExtra").textContent = event.details;
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeDetails() {
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

filterList.addEventListener("click", event => {
  const button = event.target.closest(".filter-button");
  if (!button) return;

  document.querySelectorAll(".filter-button").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  renderEvents(button.dataset.country);
});

document.getElementById("modalClose").addEventListener("click", closeDetails);
modal.addEventListener("click", event => {
  if (event.target.matches("[data-close-modal]")) closeDetails();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.getAttribute("aria-hidden") === "false") closeDetails();
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

renderEvents();
