
// =====================================
// MOBILE NAVIGATION
// =====================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navLinks.classList.contains("active")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }

});


// Close menu after clicking navigation link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        icon.classList.replace("fa-xmark", "fa-bars");

    });

});


// =====================================
// SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(
    ".section-heading, .about-card, .about-info, " +
    ".skill-card, .timeline-item, .project-card, " +
    ".education-card, .contact-box"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


revealElements.forEach(element => {

    element.classList.add("reveal");

    observer.observe(element);

});


// =====================================
// ACTIVE NAVIGATION
// =====================================

const sections = document.querySelectorAll("section[id]");

const navItems = document.querySelectorAll(".nav-links a");

const navObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navItems.forEach(link => {

                link.classList.remove("active");

                if (link.getAttribute("href") === "#" + entry.target.id) {
                    link.classList.add("active");
                }

            });

        }

    });

}, {
    rootMargin: "-30% 0px -60% 0px"
});


sections.forEach(section => {
    navObserver.observe(section);
});


// =====================================
// CURRENT YEAR
// =====================================

const yearElement = document.querySelector(".footer-content p");

if (yearElement) {
    yearElement.textContent =
        `© ${new Date().getFullYear()} Sowmiya I. All Rights Reserved.`;
}


// =====================================
// PREVENT MENU ISSUES ON RESIZE
// =====================================

window.addEventListener("resize", () => {

    if (window.innerWidth > 850) {

        navLinks.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        icon.classList.replace("fa-xmark", "fa-bars");

    }

});
