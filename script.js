// Lightweight JavaScript for mobile menu toggle and static contact form feedback
document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("primary-nav");

  if (menuButton && navMenu) {
    menuButton.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const contactForm = document.getElementById("contact-form");
  const statusBox = document.getElementById("form-status");

  if (contactForm && statusBox) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameInput = document.getElementById("sender-name");
      const emailInput = document.getElementById("sender-email");
      const messageInput = document.getElementById("sender-message");

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();

      if (!name || !email || !message) {
        statusBox.textContent = "Please fill in your name, email address, and message before sending.";
        return;
      }

      if (!email.includes("@") || !email.includes(".")) {
        statusBox.textContent = "Please enter a valid email address so I can reply to you.";
        return;
      }

      statusBox.textContent =
        "Thanks, " +
        name +
        "! This static demo form does not send emails directly. Please reach out via n421345646@gmail.com or LinkedIn.";
      contactForm.reset();
    });
  }
});
