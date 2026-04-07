// Language selector interaction
document.getElementById("langSelector").addEventListener("change", function () {
    console.log("Language changed to: " + this.value);
});

// Mobile toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// Close mobile menu when clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});


document.addEventListener("DOMContentLoaded", () => {
    document.querySelector(".as-hero-content").classList.add("show");
});


const revealElements = document.querySelectorAll('.reveal');

function revealOnScroll() {
    let windowHeight = window.innerHeight;

    revealElements.forEach(el => {
        let elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 100) {
            el.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


// Reveal Animation
function reveal() {
    let reveals = document.querySelectorAll(".reveal");

    reveals.forEach((el) => {
        let windowHeight = window.innerHeight;
        let revealTop = el.getBoundingClientRect().top;
        let revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);


document.addEventListener("DOMContentLoaded", () => {

    const revealElements = document.querySelectorAll(".reveal");

    function revealOnScroll() {
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const windowHeight = window.innerHeight - 100;

            if (elementTop < windowHeight) {
                el.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();
});


document.addEventListener("DOMContentLoaded", () => {
    const revealElements = document.querySelectorAll(".reveal");

    function revealOnScroll() {
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const windowHeight = window.innerHeight - 80;

            if (elementTop < windowHeight) {
                el.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();
});


// Footer fade-in animation
const footerCols = document.querySelectorAll(".as-footer-col");

const revealFooter = () => {
    footerCols.forEach(col => {
        const top = col.getBoundingClientRect().top;
        const trigger = window.innerHeight - 80;

        if (top < trigger) {
            col.style.opacity = "1";
            col.style.transform = "translateY(0)";
        }
    });
};

footerCols.forEach(col => {
    col.style.opacity = "0";
    col.style.transform = "translateY(30px)";
    col.style.transition = "0.8s ease";
});

window.addEventListener("scroll", revealFooter);
window.addEventListener("load", revealFooter);

