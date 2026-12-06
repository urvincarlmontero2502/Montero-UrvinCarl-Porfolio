const DATA_URL = "data/portfolio.json";

const state = {
  data: null,
  selectedCategory: "All",
  searchQuery: "",
};

const els = {
  statusBanner: document.getElementById("status-banner"),
  statusMessage: document.getElementById("status-message"),
  portfolioContent: document.getElementById("portfolio-content"),
  brandName: document.getElementById("brand-name"),
  primaryNav: document.getElementById("primary-nav"),
  themeToggle: document.getElementById("theme-toggle"),
  heroRole: document.getElementById("hero-role"),
  heroName: document.getElementById("hero-name"),
  heroTagline: document.getElementById("hero-tagline"),
  heroCta: document.getElementById("hero-cta"),
  heroImage: document.getElementById("hero-image"),
  aboutHeading: document.getElementById("about-heading"),
  aboutIntro: document.getElementById("about-intro"),
  aboutBackground: document.getElementById("about-background"),
  aboutInterests: document.getElementById("about-interests"),
  aboutGoals: document.getElementById("about-goals"),
  skillsGrid: document.getElementById("skills-grid"),
  projectFilters: document.getElementById("project-filters"),
  projectSearch: document.getElementById("project-search"),
  projectsGrid: document.getElementById("projects-grid"),
  projectsEmpty: document.getElementById("projects-empty"),
  educationList: document.getElementById("education-list"),
  contactLocation: document.getElementById("contact-location"),
  contactEmail: document.getElementById("contact-email"),
  socialLinks: document.getElementById("social-links"),
  footerText: document.getElementById("footer-text"),
  backToTop: document.getElementById("back-to-top"),
  navLinks: Array.from(document.querySelectorAll(".nav-link")),
};

function showLoadingState() {
  els.statusBanner.classList.remove("hidden", "is-error");
  els.portfolioContent.classList.add("hidden");
  els.statusMessage.textContent = "Loading portfolio data...";
}

function showErrorState(error) {
  els.statusBanner.classList.remove("hidden");
  els.statusBanner.classList.add("is-error");
  els.portfolioContent.classList.add("hidden");
  els.statusMessage.textContent = `Unable to load portfolio data (${error.message}). Please verify that data/portfolio.json exists and is valid JSON.`;
}

function showLoadedState() {
  els.statusBanner.classList.add("hidden");
  els.portfolioContent.classList.remove("hidden");
}

function renderPersonalAndHero(info) {
  document.title = info.siteTitle || `${info.fullName} | Portfolio`;
  if (els.brandName) {
    els.brandName.textContent = info.fullName;
  }
  els.heroRole.textContent = info.role;
  els.heroName.textContent = info.fullName;
  els.heroTagline.textContent = info.tagline;
  els.heroCta.textContent = info.ctaLabel;
  els.heroCta.setAttribute("href", info.ctaLink || "#projects");
  els.heroImage.src = info.profileImage;
  els.heroImage.alt = info.profileAlt || `${info.fullName} profile photo`;
  els.footerText.textContent =
    info.copyright || `© ${new Date().getFullYear()} ${info.fullName}`;
}

function renderAbout(about) {
  els.aboutHeading.textContent = about.heading || "About Me";
  els.aboutIntro.textContent = about.introduction;
  els.aboutBackground.textContent = about.background;
  els.aboutGoals.textContent = about.goals;

  els.aboutInterests.innerHTML = "";
  (about.interests || []).forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    els.aboutInterests.appendChild(li);
  });
}

function renderSkills(skills) {
  els.skillsGrid.innerHTML = "";

  skills.forEach((group) => {
    const card = document.createElement("article");
    card.className = "card";

    const heading = document.createElement("h3");
    heading.className = "skill-category-title";
    heading.textContent = group.category;

    const list = document.createElement("ul");
    list.className = "tag-list";

    (group.items || []).forEach((skillName) => {
      const li = document.createElement("li");
      li.className = "tag";
      li.textContent = skillName;
      list.appendChild(li);
    });

    card.append(heading, list);
    els.skillsGrid.appendChild(card);
  });
}

function renderProjectFilters(projects) {
  const categories = [
    "All",
    ...new Set(projects.map((p) => p.category).filter(Boolean)),
  ];
  els.projectFilters.innerHTML = "";

  categories.forEach((category) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-secondary";
    btn.textContent = category;
    const isSelected = state.selectedCategory === category;
    btn.setAttribute("aria-pressed", String(isSelected));

    btn.addEventListener("click", () => {
      state.selectedCategory = category;
      renderProjectFilters(projects);
      renderProjects(projects);
    });

    els.projectFilters.appendChild(btn);
  });
}

function renderProjects(projects) {
  const query = state.searchQuery.trim().toLowerCase();

  const filtered = projects.filter((project) => {
    const matchesCategory =
      state.selectedCategory === "All" ||
      project.category === state.selectedCategory;
    const techText = (project.technologies || []).join(" ").toLowerCase();
    const matchesQuery =
      !query ||
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query) ||
      techText.includes(query);
    return matchesCategory && matchesQuery;
  });

  els.projectsGrid.innerHTML = "";
  els.projectsEmpty.classList.toggle("hidden", filtered.length > 0);

  filtered.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const img = document.createElement("img");
    img.className = "project-img";
    img.src = project.image;
    img.alt = project.imageAlt || project.title;

    const body = document.createElement("div");
    body.className = "project-body";

    const title = document.createElement("h3");
    title.className = "project-title";
    title.textContent = project.title;

    const desc = document.createElement("p");
    desc.className = "project-desc";
    desc.textContent = project.description;

    const techList = document.createElement("ul");
    techList.className = "tag-list";
    (project.technologies || []).forEach((tech) => {
      const tag = document.createElement("li");
      tag.className = "tag";
      tag.textContent = tech;
      techList.appendChild(tag);
    });

    const link = document.createElement("a");
    link.className = "btn btn-primary project-link";
    link.href = project.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "View Project";

    body.append(title, desc, techList, link);
    card.append(img, body);
    els.projectsGrid.appendChild(card);
  });
}

function renderEducation(education) {
  els.educationList.innerHTML = "";

  education.forEach((entry) => {
    const item = document.createElement("article");
    item.className = "card";

    const header = document.createElement("div");
    header.className = "edu-header";

    const inst = document.createElement("h3");
    inst.className = "edu-title";
    inst.textContent = entry.institution;

    const period = document.createElement("span");
    period.className = "edu-period";
    period.textContent = entry.period;

    header.append(inst, period);

    const program = document.createElement("p");
    program.className = "edu-program";
    program.textContent = entry.program;

    const desc = document.createElement("p");
    desc.className = "edu-desc";
    desc.textContent = entry.description;

    item.append(header, program, desc);
    els.educationList.appendChild(item);
  });
}

function createSocialIcon(label = "") {
  const key = label.trim().toLowerCase();
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("class", "social-icon");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");

  if (key.includes("github")) {
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute(
      "d",
      "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",
    );
    const path2 = document.createElementNS(svgNS, "path");
    path2.setAttribute("d", "M9 18c-4.51 2-5-2-7-2");
    svg.append(path, path2);
    return svg;
  }

  if (key.includes("linkedin")) {
    const rect = document.createElementNS(svgNS, "rect");
    rect.setAttribute("width", "18");
    rect.setAttribute("height", "18");
    rect.setAttribute("x", "3");
    rect.setAttribute("y", "3");
    rect.setAttribute("rx", "2");

    const p1 = document.createElementNS(svgNS, "path");
    p1.setAttribute("d", "M8 11v5");

    const p2 = document.createElementNS(svgNS, "path");
    p2.setAttribute("d", "M8 8v.01");

    const p3 = document.createElementNS(svgNS, "path");
    p3.setAttribute("d", "M12 16v-5");

    const p4 = document.createElementNS(svgNS, "path");
    p4.setAttribute("d", "M16 16v-3a2 2 0 0 0-4 0");

    svg.append(rect, p1, p2, p3, p4);
    return svg;
  }

  const globe = document.createElementNS(svgNS, "circle");
  globe.setAttribute("cx", "12");
  globe.setAttribute("cy", "12");
  globe.setAttribute("r", "10");
  svg.appendChild(globe);
  return svg;
}

function renderContact(contact) {
  els.contactLocation.textContent = contact.location || "";
  els.contactEmail.textContent = contact.email;
  els.contactEmail.href = `mailto:${contact.email}`;

  els.socialLinks.innerHTML = "";
  (contact.socialLinks || []).forEach((social) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.className = "btn btn-secondary social-btn";
    a.href = social.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";

    const labelSpan = document.createElement("span");
    labelSpan.textContent = social.label;

    a.append(createSocialIcon(social.label), labelSpan);
    li.appendChild(a);
    els.socialLinks.appendChild(li);
  });
}

async function loadPortfolio() {
  showLoadingState();
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    state.data = data;

    renderPersonalAndHero(data.personalInfo);
    renderAbout(data.about);
    renderSkills(data.skills);
    renderProjectFilters(data.projects);
    renderProjects(data.projects);
    renderEducation(data.education);
    renderContact(data.contact);

    showLoadedState();
    updateActiveNav();
  } catch (err) {
    showErrorState(err);
  }
}

/* Interactive Feature 1: Dark / Light Mode Icon Toggle */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("portfolio-theme", theme);
  const isDark = theme === "dark";
  els.themeToggle.setAttribute("aria-pressed", String(isDark));
  els.themeToggle.setAttribute(
    "aria-label",
    isDark ? "Switch to light mode" : "Switch to dark mode",
  );
}

const savedTheme = localStorage.getItem("portfolio-theme") || "light";
applyTheme(savedTheme);

els.themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

/* Interactive Feature 2: Live Project Search */
els.projectSearch.addEventListener("input", (event) => {
  state.searchQuery = event.target.value;
  if (state.data && Array.isArray(state.data.projects)) {
    renderProjects(state.data.projects);
  }
});

/* Interactive Feature 3: Active Navigation Highlight & Back-to-Top */
function updateActiveNav() {
  const sections = [
    "home",
    "about",
    "skills",
    "projects",
    "education",
    "contact",
  ];
  let currentId = "home";

  sections.forEach((id) => {
    const sec = document.getElementById(id);
    if (sec && sec.getBoundingClientRect().top <= 160) {
      currentId = id;
    }
  });

  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 24) {
    currentId = "contact";
  }

  els.navLinks.forEach((link) => {
    const matches = link.getAttribute("href") === `#${currentId}`;
    link.classList.toggle("active", matches);
  });
}

window.addEventListener("scroll", updateActiveNav, { passive: true });
window.addEventListener("resize", updateActiveNav, { passive: true });

els.backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

loadPortfolio();
