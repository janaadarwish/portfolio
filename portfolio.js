const icon = (name) => {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "icon");
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
  use.setAttribute("href", "#i-" + name);
  svg.append(use);
  return svg;
};

const element = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};

const header = document.querySelector(".site-header");
const menu = document.querySelector(".menu-toggle");
const closeMenu = () => {
  header.classList.remove("is-open");
  menu.setAttribute("aria-expanded", "false");
};
menu.addEventListener("click", () => {
  const open = header.classList.toggle("is-open");
  menu.setAttribute("aria-expanded", String(open));
});
header.querySelectorAll("nav a, .header-actions a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const themeButton = document.querySelector(".theme-toggle");
function updateThemeButton() {
  const dark = document.documentElement.dataset.theme === "dark";
  themeButton.querySelector("span").textContent = dark ? "☀" : "☾";
  themeButton.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
}
themeButton.addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem("jana-theme", theme); } catch {}
  updateThemeButton();
});
updateThemeButton();

const progress = document.querySelector(".scroll-progress");
const navLinks = [...document.querySelectorAll("#main-nav a")];
const navSections = navLinks.map((link) => document.querySelector(link.getAttribute("href")));
let scrollFrame = 0;
function updateProgress() {
  const height = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = "scaleX(" + (height > 0 ? window.scrollY / height : 0) + ")";
  let current = -1;
  navSections.forEach((section, index) => {
    if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.3) current = index;
  });
  navLinks.forEach((link, index) => {
    if (index === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  scrollFrame = 0;
}
window.addEventListener("scroll", () => {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateProgress);
}, { passive: true });
window.addEventListener("resize", updateProgress);
updateProgress();

function projectVisual(category, index) {
  const visual = element("div", "project-visual visual-" + category + " visual-tone-" + (index % 3));
  visual.setAttribute("aria-hidden", "true");
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 240 110");
  const drawings = {
    web: '<rect x="43" y="13" width="154" height="83" rx="5"/><path d="M43 32h154M55 23h2m7 0h2m7 0h2M57 45h50v37H57zm62 0h64m-64 11h50m-50 11h58m-58 11h35"/>',
    ml: '<path d="M53 76 91 34l37 40 37-45 26 29M53 76l75-2 37-45M91 34l74-5M91 34l100 24"/><circle cx="53" cy="76" r="8"/><circle cx="91" cy="34" r="9"/><circle cx="128" cy="74" r="9"/><circle cx="165" cy="29" r="9"/><circle cx="191" cy="58" r="8"/>',
    other: '<path d="m120 12 49 26-49 27-49-27 49-26Zm-49 26v30l49 28 49-28V38m-49 27v31M87 30l49 27"/>'
  };
  svg.innerHTML = drawings[category] || drawings.other;
  visual.append(svg, element("span", "visual-index", "0" + (index + 1)));
  return visual;
}

function projectCard(project, index) {
  const card = element("article", "project-card");
  card.append(projectVisual(project.category || "other", index));
  const top = element("div", "project-top");
  const tags = element("div", "tags");
  project.tags.forEach((tag) => tags.append(element("span", "tag", tag)));
  top.append(tags, element("span", "project-number", String(index + 1).padStart(2, "0")));
  const link = element("a", "project-link", "View project ");
  link.href = project.url;
  link.setAttribute("aria-label", "View " + project.title + " on GitHub");
  link.append(icon("arrow"));
  card.append(top, element("h3", "", project.title), element("p", "", project.description), link);
  return card;
}

// Alternate categories in the overview while keeping each category's own order.
const groups = ["web", "ml", "other"].map((category) =>
  portfolioData.projects.filter((project) => (project.category || "other") === category)
);
const projects = [];
for (let index = 0; index < Math.max(...groups.map((group) => group.length)); index++) {
  groups.forEach((group) => { if (group[index]) projects.push(group[index]); });
}
const projectGrid = document.querySelector("#project-grid");
const projectButton = document.querySelector("#more-projects");
const filters = document.querySelectorAll("[data-filter]");
const projectCount = document.querySelector("#project-count");
let activeFilter = "all";
let allProjects = false;
function renderProjects() {
  const filtered = projects.filter((project) => activeFilter === "all" || project.category === activeFilter);
  const visible = allProjects ? filtered : filtered.slice(0, 6);
  projectGrid.replaceChildren(...visible.map(projectCard));
  projectCount.textContent = "Showing " + visible.length + " of " + filtered.length + " projects";
  projectButton.hidden = filtered.length <= 6;
  projectButton.textContent = allProjects ? "Show fewer projects" : "Show all projects";
  projectButton.setAttribute("aria-expanded", String(allProjects));
}
filters.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    allProjects = false;
    filters.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    renderProjects();
  });
});
projectButton.addEventListener("click", () => {
  allProjects = !allProjects;
  renderProjects();
});
renderProjects();

const experienceList = document.querySelector("#experience-list");
portfolioData.experience.forEach((role, index) => {
  const item = element("article", "experience-item");
  const meta = element("div", "experience-meta");
  meta.append(element("span", "experience-date", role.dates), element("span", "tag", role.type));
  item.append(meta, element("h3", "", role.title), element("p", "experience-company", role.company));
  if (role.location) item.append(element("p", "experience-location", role.location));
  item.setAttribute("data-number", String(index + 1).padStart(2, "0"));
  experienceList.append(item);
});