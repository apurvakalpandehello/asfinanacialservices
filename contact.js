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


document.addEventListener("DOMContentLoaded", function () {

    const revealElements = document.querySelectorAll(".reveal");

    if (!revealElements || revealElements.length === 0) {
        console.warn("No .reveal elements found — skipping animations.");
        return;  // Prevents error
    }

    function revealOnScroll() {
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const windowHeight = window.innerHeight - 100;

            if (elementTop < windowHeight) {
                el.classList.add("active");
            }
        });
    }

    // Run immediately to ensure content is visible
    revealOnScroll();

    window.addEventListener("scroll", revealOnScroll);
});


window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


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

