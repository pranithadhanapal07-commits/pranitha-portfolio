
/* =========================================
   PRANITHA DHANAPAL - PORTFOLIO
   JavaScript Functionality
========================================= */

// 1. SELECT NAVIGATION ELEMENTS

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");


// 2. MOBILE MENU OPEN AND CLOSE

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });


    // 3. CLOSE MENU AFTER CLICKING A NAVIGATION LINK

    const navigationItems = navLinks.querySelectorAll("a");

    navigationItems.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        });

    });

}


// 4. CLOSE MENU WHEN CLICKING OUTSIDE IT

document.addEventListener("click", function (event) {

    if (!menuToggle || !navLinks) {
        return;
    }

    const clickedInsideMenu = navLinks.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    }

});


// 5. UPDATE FOOTER YEAR AUTOMATICALLY

const currentYear = new Date().getFullYear();

const footerYear = document.querySelector(".footer-content p:last-child");

if (footerYear) {

    footerYear.textContent =
        `© ${currentYear} Pranitha. All rights reserved.`;

}


// 6. CONSOLE MESSAGE

console.log("Pranitha's portfolio loaded successfully!");
