// Mock content used throughout the static prototype; it is not loaded from a database.
// Sample project records used by the discovery and detail views.
const projects = [
{
  id: 1,
  title: "Paint a calmer hallway",
  category: "Decor",
  difficulty: "Beginner",
  cost: 68,
  time: 3,
  likes: 128,
  saved: false,
  image: "website images/calmer hallway.jpg",
  description: "A weekend refresh using warm white paint, a peg rail and second-hand storage.",
  materials: ["Low-VOC paint (£28)", "Peg rail (£22)", "Brushes and filler (£18)"]
},
{
  id: 2,
  title: "Build a compact herb garden",
  category: "Garden",
  difficulty: "Beginner",
  cost: 25,
  time: 2,
  likes: 104,
  saved: false,
  image: "website images/compact herb garden.jpg",
  description: "Start a sunny windowsill garden with low-cost pots and easy-to-grow herbs.",
  materials: ["Herb seedlings (£12)", "Pots (£8)", "Compost (£5)"]
},
{
  id: 3,
  title: "Stop a draughty front door",
  category: "Maintenance",
  difficulty: "Beginner",
  cost: 18,
  time: 1,
  likes: 181,
  saved: false,
  image: "website images/draughty door.jpg",
  description: "A simple weatherstrip and threshold check that can make a noticeable difference.",
  materials: ["Weatherstrip (£10)", "Threshold seal (£8)"]
},
{
  id: 4,
  title: "Make floating book shelves",
  category: "DIY",
  difficulty: "Intermediate",
  cost: 45,
  time: 4,
  likes: 96,
  saved: false,
  image: "website images/floating book shelf.jpg",
  description: "A measured, wall-safe shelving project. Check your wall type and use suitable fixings.",
  materials: ["Timber (£25)", "Fixings (£12)", "Finish (£8)"]
},
{
  id: 5,
  title: "Refresh tired cabinet handles",
  category: "Kitchen",
  difficulty: "Beginner",
  cost: 32,
  time: 2,
  likes: 74,
  saved: false,
  image: "website images/cabinet handles.png",
  description: "A low-disruption kitchen update with a straightforward measuring checklist.",
  materials: ["8 handles (£24)", "Screws (£4)", "Measuring tape (£4)"]
},
{
  id: 6,
  title: "Clean and revive patio slabs",
  category: "Cleaning",
  difficulty: "Beginner",
  cost: 20,
  time: 3,
  likes: 89,
  saved: false,
  image: "website images/cleaning patio slabs.jpg",
  description: "A gentle cleaning routine that avoids harsh chemicals near planting areas.",
  materials: ["Stiff brush (£8)", "Patio cleaner (£12)"]
},
{
  id: 7,
  title: "Fit easy-grip bathroom storage",
  category: "Bathroom",
  difficulty: "Intermediate",
  cost: 54,
  time: 3,
  likes: 66,
  saved: false,
  image: "website images/bathroom storage.jpg",
  description: "Make everyday bathroom items easier to reach with sensible wall-safe storage.",
  materials: ["Shelf (£28)", "Fixings (£10)", "Baskets (£16)"]
},
{
  id: 8,
  title: "Create under-stair storage",
  category: "Storage",
  difficulty: "Intermediate",
  cost: 70,
  time: 5,
  likes: 111,
  saved: false,
  image: "website images/under stair storage.jpg",
  description: "Use labelled baskets and modular units to turn an overlooked space into useful storage.",
  materials: ["Modular units (£50)", "Baskets (£15)", "Labels (£5)"]
},
{
  id: 9,
  title: "Seal a leaky window",
  category: "Maintenance",
  difficulty: "Beginner",
  cost: 14,
  time: 1,
  likes: 142,
  saved: false,
  image: "website images/leaky windows.jpg",
  description: "An inexpensive check of seals and gaps before colder weather arrives.",
  materials: ["Window seal (£9)", "Cleaning cloth (£5)"]
},
{
  id: 10,
  title: "Add a safer entrance rail",
  category: "Accessibility",
  difficulty: "Intermediate",
  cost: 38,
  time: 2,
  likes: 83,
  saved: false,
  image: "website images/entrance rail.jpg",
  description: "A secure rail can improve confidence and stability at a step or entrance.",
  materials: ["Handrail (£26)", "Fixings (£12)"]
},
{
  id: 11,
  title: "Brighten a room with a feature wall",
  category: "Decor",
  difficulty: "Beginner",
  cost: 42,
  time: 3,
  likes: 92,
  saved: false,
  image: "website images/feature wall.jpg",
  description: "Add a fresh focal point with a carefully planned accent wall and low-odour paint.",
  materials: ["Paint (£28)", "Masking tape (£6)", "Roller and tray (£8)"]
},
{
  id: 12,
  title: "Build a simple window planter",
  category: "Garden",
  difficulty: "Intermediate",
  cost: 36,
  time: 4,
  likes: 77,
  saved: false,
  image: "website images/window planter.jpg",
  description: "Make a compact planter for herbs or flowers, with drainage to keep roots healthy.",
  materials: ["Planter timber (£20)", "Liner (£6)", "Compost and plants (£10)"]
}
];
// Show a short status message after an action.
function toast(message) {
  const element = document.querySelector("#toast");
  if (!element) return;
  element.textContent = message;
  element.classList.add("visible");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => element.classList.remove("visible"), 3200);
}
// Filter, sort and render project cards; card actions update the in-memory sample data.
// F03 KEYWORD SEARCH: matches the words typed into #search-input against each project's title, category and description.
const grid = document.querySelector("#project-grid");
const filters = {
  search: document.querySelector("#search-input"),
  category: document.querySelector("#category-filter"),
  difficulty: document.querySelector("#difficulty-filter"),
  sort: document.querySelector("#sort-select")
};
function renderProjects() {
  if (!grid) return;
  let list = projects.filter((project) => {
    const words = `${project.title} ${project.category} ${project.description}`.toLowerCase();
    return words.includes(filters.search.value.toLowerCase()) && (filters.category.value === "all" || project.category === filters.category.value) && (filters.difficulty.value === "all" || project.difficulty === filters.difficulty.value);
  });
  if (filters.sort.value === "cost-low") list.sort((a, b) => a.cost - b.cost);
  if (filters.sort.value === "time-short") list.sort((a, b) => a.time - b.time);
  if (filters.sort.value === "popular") list.sort((a, b) => b.likes - a.likes);
  document.querySelector("#results-summary").textContent = `Showing ${list.length} project${list.length === 1 ? "" : "s"}.`;
  grid.innerHTML = list.map((p) => `<article class="project-card"><img src="${p.image}" alt="${p.title}" /><div class="project-card-content"><span class="tag">${p.category.toUpperCase()} · ${p.difficulty}</span><h3>${p.title}</h3><p class="meta">£${p.cost} · about ${p.time} hour${p.time === 1 ? "" : "s"} · ${p.likes} helpful votes</p><div class="card-actions"><a class="button button-small" href="project.html?id=${p.id}">View project</a><button class="button button-small button-outline" data-like="${p.id}">Helpful</button><button class="button button-small button-outline" data-save="${p.id}">${p.saved ? "Saved" : "Save"}</button></div></div></article>`).join("");
}
if (grid) {
  Object.values(filters).forEach((control) => control.addEventListener("input", renderProjects));
  document.querySelector("#clear-filters").addEventListener("click", () => {
    filters.search.value = "";
    filters.category.value = "all";
    filters.difficulty.value = "all";
    filters.sort.value = "popular";
    renderProjects();
  });
  grid.addEventListener("click", (event) => {
    const id = Number(event.target.dataset.like || event.target.dataset.save);
    if (!id) return;
    const p = projects.find((item) => item.id === id);
    if (event.target.dataset.like) {
      p.likes += 1;
      toast(`Marked “${p.title}” as helpful.`);
    }
  if (event.target.dataset.save) {
      p.saved = !p.saved;
      toast(p.saved ? "Project saved in this browser." : "Project removed from saved items.");
    }
  renderProjects();
  });
  renderProjects();
}
// Build the selected project page and wire up its photo gallery.
const detail = document.querySelector("#project-detail");
if (detail) {
  const id = Number(new URLSearchParams(window.location.search).get("id")) || 1;
  const p = projects.find((item) => item.id === id) || projects[0];
  const gallery = [p.image, "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80"];
  let imageIndex = 0;
  detail.innerHTML = `<p class="eyebrow">${p.category} · ${p.difficulty}</p><h1>${p.title}</h1><img id="gallery-image" class="detail-image" src="${gallery[0]}" alt="${p.title} project gallery image" /><div class="gallery-controls"><button class="button button-small button-outline" id="previous-image" type="button">Previous photo</button><span id="gallery-count" aria-live="polite">1 of ${gallery.length}</span><button class="button button-small button-outline" id="next-image" type="button">Next photo</button></div><p class="hero-copy">${p.description}</p><div class="detail-grid"><section><h2>Materials</h2><ul>${p.materials.map((item) => `<li>${
    item
  }</li>`).join("")}</ul></section><section><h2>Project plan</h2><p><strong>Estimated cost:</strong> £${p.cost}</p><p><strong>Estimated time:</strong> ${p.time} hour${p.time === 1 ? "" : "s"}</p><p><strong>Difficulty:</strong> ${p.difficulty}</p></section></div><a class="button" href="index.html">Back to projects</a>`;
  const changeImage = (direction) => {
    imageIndex = (imageIndex + direction + gallery.length) % gallery.length;
    document.querySelector("#gallery-image").src = gallery[imageIndex];
    document.querySelector("#gallery-count").textContent = `${imageIndex + 1} of ${gallery.length}`;
  };
  document.querySelector("#previous-image").addEventListener("click", () => changeImage(-1));
  document.querySelector("#next-image").addEventListener("click", () => changeImage(1));
}
// Escape user-entered text before inserting it into generated HTML.
function escapeHtml(value) {
  const el = document.createElement("div");
  el.textContent = value;
  return el.innerHTML;
}
// Community forms show session-only feedback and contributions.
const tipForm = document.querySelector("#tip-form");
if (tipForm) tipForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!tipForm.checkValidity()) return tipForm.reportValidity();
  const title = document.querySelector("#tip-title").value;
  const category = document.querySelector("#tip-category").value;
  const body = document.querySelector("#tip-body").value;
  document.querySelector("#tip-message").textContent = "Your tip has been added below for this browser session.";
  document.querySelector("#tip-results").innerHTML = `<article class="question-card"><span class="tag">${escapeHtml(category).toUpperCase()} · YOUR CONTRIBUTION</span><h3>${escapeHtml(title)}</h3><p>${escapeHtml(body)}</p></article>`;
  tipForm.reset();
});
const answerForm = document.querySelector("#answer-form");
if (answerForm) answerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.querySelector("#answer-input");
  if (!input.checkValidity()) return input.reportValidity();
  const answer = document.createElement("p");
  answer.className = "answer";
  answer.innerHTML = `<strong>You:</strong> ${escapeHtml(input.value)}`;
  document.querySelector("#answers").append(answer);
  input.value = "";
  toast("Your answer has been added for this browser session.");
});
// Update the visible width of the before image as the slider moves.
const comparisonSlider = document.querySelector("#comparison-slider");
if (comparisonSlider) comparisonSlider.addEventListener("input", (event) => {
  document.querySelector(".comparison-before").style.width = `${event.target.value}%`;
});
// Handle prototype contact and preference forms locally in the browser.
const contactForm = document.querySelector("#contact-form");
if (contactForm) contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.checkValidity()) return contactForm.reportValidity();
  document.querySelector("#contact-status").textContent = "Thanks — your feedback has been received in this prototype.";
  contactForm.reset();
});
const preferenceForm = document.querySelector("#preference-form");
if (preferenceForm) preferenceForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const messages = {
    budget: "To save money, start with draught-proofing: it costs little and takes about an hour.", garden: "For your garden, the compact herb project is an affordable weekend starting point.", comfort: "For a cosier room, a hallway colour refresh offers a big visual change for a modest budget."
  };
  document.querySelector("#recommendation-text").textContent = messages[document.querySelector("#interest-select").value];
});
// Validate the demo sign-in and registration forms.
document.querySelectorAll(".demo-auth-form").forEach((form) => form.addEventListener("submit", (event) => {
  event.preventDefault();
  const password = form.querySelector('input[type="password"]');
  const confirmation = form.querySelector(".confirm-password");
  if (!form.checkValidity()) return form.reportValidity();
  if (confirmation && password.value !== confirmation.value) {
    confirmation.setCustomValidity("Passwords must match.");
    form.reportValidity();
    confirmation.setCustomValidity("");
    return;
  }
  form.querySelector(".form-message").textContent = "Demo form validated. No account has been created.";
  form.reset();
}));
// Expand the small-screen navigation and close it after a link is chosen.
const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");
if (menu && nav) {
  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", open);
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  }));
}
