const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});


// BUY NOW BUTTON

const buyBtn = document.getElementById("buyBtn");

buyBtn.addEventListener("click", function () {

    alert("Thank you for choosing SONIQ! Your order journey starts here.");

});


// MOBILE NAVBAR AUTO CLOSE

const navLinks = document.querySelectorAll(".nav-link");

const navbarMenu = document.querySelector(".navbar-collapse");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navbarMenu.classList.contains("show")) {

            const bsCollapse =
                bootstrap.Collapse.getOrCreateInstance(navbarMenu);

            bsCollapse.hide();

        }

    });

});


// ACTIVE NAVIGATION LINK

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", function () {

    let current = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".feature-card, .review-card, .buy-card, .about-img"
);

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(function (element) {

    element.classList.add("reveal");

    observer.observe(element);

});

