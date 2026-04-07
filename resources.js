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


document.addEventListener("DOMContentLoaded", function () {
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

    revealOnScroll();
    window.addEventListener("scroll", revealOnScroll);
});


document.addEventListener("DOMContentLoaded", function () {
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

    revealOnScroll();
    window.addEventListener("scroll", revealOnScroll);
});


// Fade-in animation on scroll
const items = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("fade-visible");
        }
    });
}, { threshold: 0.2 });

items.forEach(item => {
    observer.observe(item);
});


const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
        item.classList.toggle("active");

        // Close other items
        faqItems.forEach(other => {
            if (other !== item) other.classList.remove("active");
        });
    });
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

