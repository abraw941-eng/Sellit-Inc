    // Navbar toggle for mobile
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      menuToggle.classList.toggle("active");
    });

    // Form handler (opens WhatsApp chat with prefilled message)
    const form = document.getElementById("contactForm");
    const successMessage = document.getElementById("successMessage");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const subject = document.getElementById("subject").value;
      const message = document.getElementById("message").value;

      // Pre-filled WhatsApp message
      const whatsappMessage = `Hello Sellit.Inc,%0A%0AName: ${name}%0AEmail: ${email}%0ASubject: ${subject}%0AMessage: ${message}`;
      const whatsappLink = `https://wa.me/2348028394767?text=${whatsappMessage}`;

      // Open WhatsApp
      window.open(whatsappLink, "_blank");

      successMessage.style.display = "block";
      form.reset();
      setTimeout(() => (successMessage.style.display = "none"), 4000);
    });
    