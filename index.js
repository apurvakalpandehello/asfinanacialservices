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

// Simple floating animation effect for interactive feeling
document.addEventListener("DOMContentLoaded", () => {
    const hero = document.querySelector(".hero-content");

    hero.style.transition = "transform 0.6s ease";

    window.addEventListener("mousemove", (e) => {
        let x = (window.innerWidth / 2 - e.pageX) / 50;
        let y = (window.innerHeight / 2 - e.pageY) / 50;
        hero.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// Scroll Reveal Animation for Cards
const cards = document.querySelectorAll("[data-animate]");

function revealCards() {
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            card.classList.add("reveal");
        }
    });
}

window.addEventListener("scroll", revealCards);
window.addEventListener("load", revealCards);

// Reveal testimonials on scroll
const testimonialCards = document.querySelectorAll('.testimonial-card');

const revealTestimonials = () => {
    testimonialCards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        const revealPoint = window.innerHeight - 100;

        if (cardTop < revealPoint) {
            card.classList.add('appear');
        }
    });
};

window.addEventListener('scroll', revealTestimonials);
window.addEventListener('load', revealTestimonials);


// Blog cards appear on scroll
const blogCards = document.querySelectorAll('.blog-card');

const revealBlogs = () => {
    blogCards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        const triggerPoint = window.innerHeight - 120;

        if (cardTop < triggerPoint) {
            card.classList.add('appear');
        }
    });
};

window.addEventListener('scroll', revealBlogs);
window.addEventListener('load', revealBlogs);

// CTA section scroll animation
const ctaSection = document.querySelector(".cta-banner-content");

const revealCTA = () => {
    const top = ctaSection.getBoundingClientRect().top;
    const trigger = window.innerHeight - 100;

    if (top < trigger) {
        ctaSection.style.opacity = "1";
        ctaSection.style.transform = "translateY(0)";
    }
};

window.addEventListener("scroll", revealCTA);
window.addEventListener("load", revealCTA);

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
//applynow button
// Get elements
const modal = document.getElementById("applyModal");
const applyBtn = document.querySelector(".btn-primary");
const closeBtn = document.querySelector(".close");


// Open modal when any "Apply Now" link is clicked
document.querySelectorAll('a[href="#applyModal"]').forEach(btn => {
  btn.addEventListener("click", function(e) {
    e.preventDefault();
    modal.style.display = "block";
  });
});

// Close modal
closeBtn.onclick = function() {
  modal.style.display = "none";
}

// Close when clicking outside
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}
//form submitted-success alert
document.querySelector("form").addEventListener("submit", function(e) { alert("Your application has been submitted successfully!"); });

// client login js
document.addEventListener("DOMContentLoaded", () => { const loginBtn = document.getElementById("loginBtn"); const loginModal = document.getElementById("loginModal"); const closeBtn = loginModal.querySelector(".close"); 
    
// Open modal 
loginBtn.addEventListener("click", (e) => { e.preventDefault(); loginModal.style.display = "block"; }); 
// Close modal on X 
closeBtn.addEventListener("click", () => { loginModal.style.display = "none"; }); 
// Close modal when clicking outside 
window.addEventListener("click", (event) => { if (event.target === loginModal) { loginModal.style.display = "none"; } }); });