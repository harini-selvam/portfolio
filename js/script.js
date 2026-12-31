
/* ==========================
   MOBILE MENU
========================== */

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
});


/* ==========================
   CLOSE MENU AFTER CLICK
========================== */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

    });

});


/* ==========================
   STICKY NAVBAR
========================== */

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    header.classList.toggle("sticky", window.scrollY > 50);

});


/* ==========================
   ACTIVE NAVIGATION
========================== */

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") == "#" + current) {

            link.classList.add("active");

        }

    });

});


/* ==========================
   SCROLL TO TOP BUTTON
========================== */

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.className = "top-btn";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* ==========================
   FADE IN ANIMATION
========================== */

const hiddenElements = document.querySelectorAll("section");

function showElements() {

    hiddenElements.forEach(el => {

        const windowHeight = window.innerHeight;

        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {

            el.classList.add("show");

        }

    });

}

window.addEventListener("scroll", showElements);

showElements();


/* ==========================
   CURRENT YEAR IN FOOTER
========================== */

const year = new Date().getFullYear();

const footer = document.querySelector("footer p:last-child");

if (footer) {

    footer.innerHTML = `© ${year} All Rights Reserved.`;

}

const typed = new Typed("#typing", {

    strings: [
        "Full Stack Developer",
        "Problem Solver",
        "Quick Learner"
    ],

    typeSpeed:80,

    backSpeed:40,

    backDelay:1000,

    loop:true

});

const projects =
document.querySelectorAll(".project-card");


window.addEventListener("scroll",()=>{


projects.forEach(project=>{


let position =
project.getBoundingClientRect().top;


let screen =
window.innerHeight;


if(position < screen - 100){


project.classList.add("show");


}


});


});

function sendSMS() {

    const number = "+918122035307";

    const message = "Hello Harini, I visited your portfolio.";

    window.location.href =
        `sms:${number}?body=${encodeURIComponent(message)}`;

}