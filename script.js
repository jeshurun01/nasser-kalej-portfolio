"use strict";

const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = [...document.querySelectorAll(".nav-menu a")];
const sections = [...document.querySelectorAll("main section[id]")];
const revealItems = document.querySelectorAll(".reveal");
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const yearElement = document.querySelector("#current-year");

const closeNavigation = () => {
  navToggle.setAttribute("aria-expanded", "false");
  navMenu.classList.remove("open");
  document.body.classList.remove("nav-open");
};

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navMenu.classList.toggle("open", !isOpen);
  document.body.classList.toggle("nav-open", !isOpen);
});

navLinks.forEach((link) => link.addEventListener("click", closeNavigation));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeNavigation();
  }
});

const updateHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 24);
};

const updateActiveLink = () => {
  const currentPosition = window.scrollY + 180;
  let activeSection = "";

  sections.forEach((section) => {
    if (currentPosition >= section.offsetTop) {
      activeSection = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${activeSection}`);
  });
};

window.addEventListener("scroll", () => {
  updateHeader();
  updateActiveLink();
}, { passive: true });

// Reveal content progressively while preserving a usable no-animation fallback.
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// This static form confirms intent without pretending a backend submission occurred.
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "Thank you. This portfolio form is a visual demo; please use the email link to send your message.";
  contactForm.reset();
});

yearElement.textContent = new Date().getFullYear();
updateHeader();
updateActiveLink();
