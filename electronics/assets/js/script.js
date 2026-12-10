/*=========================================
        MOBILE MENU
=========================================*/

const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileOverlay = document.querySelector(".mobile-overlay");
const closeMenu = document.querySelector(".close-menu");

if (menuToggle && mobileMenu && mobileOverlay && closeMenu) {

    menuToggle.addEventListener("click", () => {

        mobileMenu.classList.add("active");
        mobileOverlay.classList.add("active");
        document.body.style.overflow = "hidden";

    });

    function closeMobileMenu() {

        mobileMenu.classList.remove("active");
        mobileOverlay.classList.remove("active");
        document.body.style.overflow = "auto";

    }

    closeMenu.addEventListener("click", closeMobileMenu);

    mobileOverlay.addEventListener("click", closeMobileMenu);

}


/*=========================================
        CLOSE MENU AFTER CLICKING LINK
=========================================*/

const mobileLinks = document.querySelectorAll(".mobile-menu a");

mobileLinks.forEach(link => {

    link.addEventListener("click", () => {

        mobileMenu.classList.remove("active");
        mobileOverlay.classList.remove("active");
        document.body.style.overflow = "auto";

    });

});


/*=========================================
        GLASS NAVBAR ON SCROLL
=========================================*/

const navbar = document.querySelector(".custom-navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});


/*=========================================
        ACTIVE MENU
=========================================*/

const currentPage = window.location.pathname.split("/").pop();

const navLinks = document.querySelectorAll(".desktop-menu .nav-link");

navLinks.forEach(link => {

    const href = link.getAttribute("href");

    if (href === currentPage || (currentPage === "" && href === "index.html")) {

        link.classList.add("active");

    } else {

        link.classList.remove("active");

    }

});


/*=========================================
        AOS
=========================================*/

AOS.init({

    duration:1000,

    once:true,

    easing:"ease-in-out"

});
/*==========contact us=========*/
const faqButtons = document.querySelectorAll(".faq-question");

faqButtons.forEach(button => {

    button.addEventListener("click", () => {

        const item = button.parentElement;

        item.classList.toggle("active");

    });

});