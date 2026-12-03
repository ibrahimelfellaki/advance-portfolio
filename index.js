
document.addEventListener("DOMContentLoaded", () => {

    const island = document.getElementById("island");
    const menuToggle = document.getElementById("menuToggle");

    menuToggle.addEventListener("click", () => {
        island.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            island.classList.contains("active")
        );
    });

    // Close menu when clicking a section
    document.querySelectorAll(".nav-menu a").forEach(link => {
        link.addEventListener("click", () => {
            island.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
        if (!island.contains(e.target)) {
            island.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });

});




const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    const body = `
Name: ${name}
Email: ${email}

Message:
${message}
    `;

    const mailtoLink =
        `mailto:ibrahim.elfellakii@gmail.com` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`;

    document.getElementById("formNote").textContent =
        "Opening your email application...";

    window.location.href = mailtoLink;
});
