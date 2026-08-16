// BYREY Creative Studio - JavaScript interactions

const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// 1. Sticky navbar + active section
window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 30);

    const sections = document.querySelectorAll("main section[id]");
    let current = "home";

    sections.forEach(section => {
        const top = section.offsetTop - 150;
        if (window.scrollY >= top) current = section.id;
    });

    document.querySelectorAll(".nav-menu a").forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
});

// 2. Mobile menu
menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
    menuToggle.textContent = navMenu.classList.contains("open") ? "×" : "☰";
});

document.querySelectorAll(".nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        menuToggle.textContent = "☰";
    });
});

// 3. Scroll reveal animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// 4. Portfolio filter
const filterButtons = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const filter = button.dataset.filter;

        projects.forEach(project => {
            const show = filter === "all" || project.dataset.category === filter;
            project.classList.toggle("hide-project", !show);
        });
    });
});

// 5. Portfolio modal
const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalClose = document.getElementById("modalClose");

projects.forEach(project => {
    project.addEventListener("click", () => {
        modalTitle.textContent = project.dataset.title;
        modal.classList.add("show");
        modal.setAttribute("aria-hidden", "false");
    });
});

function closeModal() {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
}
modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", e => {
    if (e.target === modal) closeModal();
});
document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
});

// 6. Testimonial slider
const testimonials = [
    {
        text: "Desainnya terasa elegan, clean, dan benar-benar sesuai dengan yang saya bayangkan.",
        name: "— BYREY Client"
    },
    {
        text: "Prosesnya jelas dan hasil akhirnya terlihat profesional. Saya sangat suka detailnya.",
        name: "— Personal Branding Client"
    },
    {
        text: "Konsep visualnya terasa personal dan punya karakter yang kuat.",
        name: "— Branding Client"
    }
];

let testimonialIndex = 0;
const testimonialText = document.getElementById("testimonialText");
const testimonialName = document.getElementById("testimonialName");

function showTestimonial(index) {
    testimonialText.textContent = testimonials[index].text;
    testimonialName.textContent = testimonials[index].name;
}
document.getElementById("prevTestimonial").addEventListener("click", () => {
    testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
    showTestimonial(testimonialIndex);
});
document.getElementById("nextTestimonial").addEventListener("click", () => {
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    showTestimonial(testimonialIndex);
});

// 7. Contact form validation
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", e => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !service || !message) {
        status.textContent = "Mohon lengkapi semua data terlebih dahulu.";
        status.style.color = "#a06d00";
        return;
    }

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!validEmail.test(email)) {
        status.textContent = "Format email belum benar.";
        status.style.color = "#a06d00";
        return;
    }

    status.textContent = `Terima kasih, ${name}! Inquiry ${service} berhasil disiapkan.`;
    status.style.color = "#5b7a58";
    form.reset();
});

// 8. Back to top
document.getElementById("topButton").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// 9. Current year
document.getElementById("year").textContent = new Date().getFullYear();
