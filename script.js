// ===============================
// TRAVEL EXPLORER - SCRIPT.JS
// ===============================

// Scroll to Top Button

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ===============================
// Navbar Shadow on Scroll
// ===============================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

        navbar.style.background = "#081120";
        navbar.style.boxShadow = "0 10px 25px rgba(0,0,0,.2)";

    } else {

        navbar.style.background = "#0f172a";
        navbar.style.boxShadow = "none";

    }

});

// ===============================
// Fade Animation
// ===============================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: 0.2
});

sections.forEach((section) => {

    section.style.opacity = "0";
    section.style.transform = "translateY(60px)";
    section.style.transition = "1s";

    observer.observe(section);

});

// ===============================
// Newsletter Form
// ===============================

const newsletter = document.querySelector(".newsletter-form");

if (newsletter) {

    newsletter.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Thank you for subscribing!");

        newsletter.reset();

    });

}

// ===============================
// Contact Form
// ===============================

const contact = document.querySelector(".contact-form");

if (contact) {

    contact.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Your message has been sent successfully!");

        contact.reset();

    });

}