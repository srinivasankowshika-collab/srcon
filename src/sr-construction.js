const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");
const header = document.querySelector(".site-header");
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const yearLabel = document.querySelector("#current-year");

if (yearLabel) {
  yearLabel.textContent = new Date().getFullYear();
}

if (menuButton && navigation) {
  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      closeMenu();
      menuButton.focus();
    }
  });
}

if (header) {
  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

document.querySelectorAll("main img").forEach((image) => {
  const showFallback = () => {
    const fallback = document.createElement("span");
    fallback.className = "image-fallback";
    fallback.textContent = "Photo unavailable";
    image.replaceWith(fallback);
  };

  if (image.complete && image.naturalWidth === 0) showFallback();
  else image.addEventListener("error", showFallback, { once: true });
});

const projectType = document.querySelector("#project-type");
if (projectType) {
  document.querySelectorAll("[data-service]").forEach((link) => {
    link.addEventListener("click", () => {
      projectType.value = link.dataset.service;
      projectType.dispatchEvent(new Event("input", { bubbles: true }));
    });
  });
}

if (contactForm && formStatus) {
  const submitButton = contactForm.querySelector('button[type="submit"]');
  contactForm.addEventListener("input", () => {
    formStatus.textContent = "";
    formStatus.classList.remove("is-error");
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.classList.remove("is-error");

    if (!contactForm.checkValidity()) {
      const invalidField = contactForm.querySelector(":invalid");
      const fieldLabel = invalidField && contactForm.querySelector(`label[for="${invalidField.id}"]`);
      const fieldName = fieldLabel ? fieldLabel.childNodes[0].textContent.trim() : "required field";
      const message = invalidField && invalidField.validity.typeMismatch
        ? `Enter a valid ${fieldName.toLowerCase()}.`
        : `Please complete ${fieldName.toLowerCase()}.`;

      formStatus.textContent = message;
      formStatus.classList.add("is-error");
      contactForm.reportValidity();
      return;
    }

    formStatus.textContent = "Your enquiry is ready. Nothing was saved or sent.";
  });
  if (submitButton) submitButton.disabled = false;
}
