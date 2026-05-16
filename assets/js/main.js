const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const navMenu = document.querySelector("[data-nav-menu]");
const navLinks = [...document.querySelectorAll(".nav__menu a")];
const routeButtons = [...document.querySelectorAll("[data-route]")];
const metricValues = {
  time: document.querySelector('[data-metric="time"]'),
  co2: document.querySelector('[data-metric="co2"]'),
  comfort: document.querySelector('[data-metric="comfort"]')
};
const routeSummary = document.querySelector("[data-route-summary]");
const accordions = [...document.querySelectorAll(".accordion")];
const feedbackForm = document.querySelector("[data-feedback-form]");
const formStatus = document.querySelector("[data-form-status]");

const routes = {
  metro: {
    time: "18",
    co2: "2.4",
    comfort: "86",
    summary: "Nejvhodnější pro krátké centrum-městské trasy s rychlým přestupem."
  },
  tram: {
    time: "31",
    co2: "3.8",
    comfort: "79",
    summary: "Dobrá volba pro oblasti s kvalitní cyklo návazností na tramvajové uzly."
  },
  bus: {
    time: "24",
    co2: "4.6",
    comfort: "82",
    summary: "Silná varianta pro okrajové části města s menším počtem přestupů."
  }
};

function setHeaderState() {
  header.classList.toggle("is-scrolled", window.scrollY > 16);
}

function closeNavigation() {
  navMenu.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
}

navToggle.addEventListener("click", () => {
  const willOpen = navToggle.getAttribute("aria-expanded") !== "true";
  navMenu.classList.toggle("is-open", willOpen);
  navToggle.setAttribute("aria-expanded", String(willOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeNavigation);
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    const target = document.querySelector(targetId);

    if (!target) return;

    event.preventDefault();
    closeNavigation();
    window.scrollTo({
      top: Math.max(target.offsetTop - header.offsetHeight - 24, 0),
      behavior: "auto"
    });
    history.pushState(null, "", targetId);
  });
});

routeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedRoute = routes[button.dataset.route];

    routeButtons.forEach((item) => {
      const isCurrent = item === button;
      item.classList.toggle("is-active", isCurrent);
      item.setAttribute("aria-selected", String(isCurrent));
    });

    metricValues.time.textContent = selectedRoute.time;
    metricValues.co2.textContent = selectedRoute.co2;
    metricValues.comfort.textContent = selectedRoute.comfort;
    routeSummary.textContent = selectedRoute.summary;
  });
});

accordions.forEach((accordion) => {
  accordion.addEventListener("click", () => {
    const panel = accordion.nextElementSibling;
    const isOpen = accordion.getAttribute("aria-expanded") === "true";

    accordion.setAttribute("aria-expanded", String(!isOpen));
    panel.classList.toggle("is-open", !isOpen);
  });
});

function setFieldError(field, message) {
  const error = document.getElementById(`${field.id}-error`);
  field.setAttribute("aria-invalid", message ? "true" : "false");
  field.setAttribute("aria-describedby", error.id);
  error.textContent = message;
}

feedbackForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(feedbackForm);
  const name = feedbackForm.elements.name;
  const email = feedbackForm.elements.email;
  const idea = feedbackForm.elements.idea;
  let isValid = true;

  setFieldError(name, "");
  setFieldError(email, "");
  setFieldError(idea, "");

  if (!formData.get("name").trim()) {
    setFieldError(name, "Doplňte prosím jméno.");
    isValid = false;
  }

  if (!email.validity.valid) {
    setFieldError(email, "Zadejte platný e-mail.");
    isValid = false;
  }

  if (formData.get("idea").trim().length < 12) {
    setFieldError(idea, "Nápad musí mít alespoň 12 znaků.");
    isValid = false;
  }

  if (!isValid) {
    formStatus.textContent = "Formulář obsahuje chyby. Zkontrolujte označená pole.";
    return;
  }

  feedbackForm.reset();
  formStatus.textContent = "Děkuji, návrh byl uložen jako ukázková interakce.";
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-45% 0px -45% 0px" });

document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
window.addEventListener("scroll", setHeaderState, { passive: true });
setHeaderState();
