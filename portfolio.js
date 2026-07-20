// ==========================
// Mobile Navigation
// ==========================

const dropdown = document.querySelector(".dropdown");
const menuBtn = document.querySelector(".hamburg");
const closeBtn = document.querySelector(".cancel");

function hamburg() {
    dropdown.style.transform = "translateY(0)";
}

function cancel() {
    dropdown.style.transform = "translateY(-500px)";
}

// Close menu after clicking a link
document.querySelectorAll(".dropdown .links a").forEach(link => {
    link.addEventListener("click", () => {
        cancel();
    });
});


// ==========================
// Typewriter Effect
// ==========================

const texts = [
    "MERN Stack Developer",
    "Graphics Designer",
    "Digital marketing",
    "Iot Helper",
    "Freelancer"
];

let speed = 120;
const textElement = document.querySelector(".typewriter-text");

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriter() {

    if (!textElement) return;

    const currentText = texts[textIndex];

    if (!isDeleting) {
        textElement.textContent = currentText.substring(0, charIndex++);
    } else {
        textElement.textContent = currentText.substring(0, charIndex--);
    }

    let typingSpeed = speed;

    if (!isDeleting && charIndex === currentText.length + 1) {
        isDeleting = true;
        typingSpeed = 1500;
    }

    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex++;

        if (textIndex >= texts.length) {
            textIndex = 0;
        }

        typingSpeed = 500;
    }

    setTimeout(typeWriter, typingSpeed);
}

typeWriter();


// ==========================
// Sticky Navbar
// ==========================

window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if (window.scrollY > 50) {
        nav.style.position = "fixed";
        nav.style.top = "0";
        nav.style.left = "0";
        nav.style.background = "rgba(0,0,0,0.95)";
        nav.style.zIndex = "1000";
        nav.style.boxShadow = "0 5px 15px rgba(0,0,0,.3)";
    } else {
        nav.style.position = "relative";
        nav.style.background = "transparent";
        nav.style.boxShadow = "none";
    }

});


// ==========================
// Smooth Scroll
// ==========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// ==========================
// Active Navigation
// ==========================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


// ==========================
// Scroll To Top Button
// ==========================

const scrollBtn = document.querySelector(".scroll-button");

window.addEventListener("scroll", () => {

    if (!scrollBtn) return;

    if (window.scrollY > 500) {
        scrollBtn.style.display = "block";
    } else {
        scrollBtn.style.display = "none";
    }

});


// ==========================
// Button Hover Animation
// ==========================

document.querySelectorAll("button").forEach(button => {

    button.addEventListener("mouseenter", () => {
        button.style.transform = "scale(1.05)";
    });

    button.addEventListener("mouseleave", () => {
        button.style.transform = "scale(1)";
    });

});


// ==========================
// Console Message
// ==========================

console.log("Portfolio Loaded Successfully!");