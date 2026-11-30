/*
  Felipe Avila Portfolio
  Main JavaScript
  Purpose:
  - Responsive accessible navigation
  - Close menu when clicking links
  - Close menu with Escape key
  - Scroll reveal animation
  - Contact form demo behavior
*/

(() => {
  "use strict";

  // =========================
  // Responsive Nav Toggle
  // =========================
  const navToggle = document.getElementById("navToggle");
  const navList = document.getElementById("navList");

  if (navToggle && navList) {
    navToggle.addEventListener("click", function () {
      const expanded = this.getAttribute("aria-expanded") === "true";

      this.setAttribute("aria-expanded", String(!expanded));
      navList.classList.toggle("open");
    });

    navList.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        navList.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });

    window.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        navList.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 850) {
        navList.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // =========================
  // Mark Current Page Automatically
  // =========================
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll(".nav-list a");

  navLinks.forEach((link) => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
      link.setAttribute("aria-current", "page");
    }
  });

  // =========================
  // Reveal Animation on Scroll
  // =========================
  const revealElements = document.querySelectorAll(
    ".preview-card, .project-card, .info-card, .contact-info, .contact-form, .hero-text"
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal");
  });

  const revealObserver = new IntersectionObserver(
    function (entries, observer) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15
    }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });

  // =========================
  // Contact Form Demo
  // =========================
const contactForm = document.querySelector(".contact-form");

if (contactForm) {

  contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    // Get values
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    // Basic validation
    if (!name || !email || !message) {
      alert("Please fill out all fields.");
      return;
    }

    // Email subject
    const subject = encodeURIComponent(
      "Portfolio Contact From " + name
    );

    // Email body
    const body = encodeURIComponent(
      "Name: " + name + "\n\n" +
      "Email: " + email + "\n\n" +
      "Message:\n" + message
    );

    // Open email app
    window.location.href =
      "mailto:felipesravila@gmail.com?subject=" +
      subject +
      "&body=" +
      body;

  });

}

})();