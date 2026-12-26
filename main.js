// ===================================================
// Typed.js Hero Role Animation
// ===================================================
if (typeof Typed !== "undefined" && document.querySelector(".text")) {
    new Typed(".text", {
        strings: [
            "Full-Stack Developer",
            "Data Science & AI Enthusiast",
            "Java & Python Programmer",
            "SIH 2025 Semifinalist"
        ],
        typeSpeed: 75,
        backSpeed: 50,
        backDelay: 1300,
        loop: true
    });
}

// ===================================================
// Mobile Menu Toggle
// ===================================================
const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".navbar a");

if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navbar.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        const icon = menuToggle.querySelector("i");
        if (icon) {
            icon.className = isOpen ? "bx bx-x" : "bx bx-menu";
        }
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navbar.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            const icon = menuToggle.querySelector("i");
            if (icon) {
                icon.className = "bx bx-menu";
            }
        });
    });
}

// ===================================================
// Header Scroll Shadow, Active Nav Link & Scroll-Top Button
// ===================================================
const header = document.getElementById("header");
const scrollTopBtn = document.getElementById("scroll-top");
const sections = document.querySelectorAll("section[id]");

function handleScroll() {
    const scrollY = window.scrollY;

    if (header) {
        header.classList.toggle("scrolled", scrollY > 40);
    }

    if (scrollTopBtn) {
        scrollTopBtn.classList.toggle("show", scrollY > 360);
    }

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 130;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute("id");

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            navLinks.forEach((link) => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${sectionId}`
                );
            });
        }
    });
}

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

// ===================================================
// Scroll Reveal & Skills Animation Observer
// ===================================================
const revealItems = document.querySelectorAll(".reveal");
const skillsSection = document.getElementById("skills");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    revealItems.forEach((el) => revealObserver.observe(el));

    if (skillsSection) {
        const skillsObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        skillsSection.classList.add("in-view");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );
        skillsObserver.observe(skillsSection);
    }
} else {
    revealItems.forEach((el) => el.classList.add("visible"));
    if (skillsSection) skillsSection.classList.add("in-view");
}

// ===================================================
// Project Details Modal Content (from Resume)
// ===================================================
const modalData = {
    project: {
        shugo: {
            badge: "Ongoing Project",
            title: "SHUGO",
            summary: "An Autonomous Collaborative Multi-Agent Framework For Cyber Threat Analysis",
            highlights: [
                "Building a LangGraph multi-agent cybersecurity framework to automate threat detection and validation.",
                "Implementing policy-gated incident response workflows backed by FastAPI and Supabase (PostgreSQL).",
                "Integrating static security scanning and tooling via Semgrep OSS, MCP Servers, and Kali Linux.",
                "Developing an interactive React 18 interface for monitoring collaborative agent analysis."
            ],
            tags: ["Python", "LangGraph", "FastAPI", "React 18", "Supabase (PostgreSQL)", "Semgrep OSS", "MCP Servers", "Kali Linux"],
            ctaText: "Ask About SHUGO"
        },
        agribot: {
            badge: "Full-Stack Web App",
            title: "AGRIBOT",
            summary: "Agriculture-Green-Resource-Innovation-ChatBot-Organic-Technology",
            highlights: [
                "Built a web application for farmers solving real-world problems from crop cultivation to selling products.",
                "Combined guided chatbot assistance with organic agriculture resources and product-selling workflows.",
                "Implemented responsive UI layouts with HTML, CSS, JavaScript, and Bootstrap.",
                "Connected backend operations and data storage using PHP and MySQL."
            ],
            tags: ["HTML", "CSS", "JavaScript", "Bootstrap", "PHP", "MySQL"],
            ctaText: "Ask About AGRIBOT"
        },
        smartspend: {
            badge: "AI & Analytics",
            title: "SMARTSPEND-360x",
            summary: "SmartSpend 360 AI — Predictive Expense Tracking & Investment Management",
            highlights: [
                "Developed a predictive expense tracking system with multi-input support.",
                "Added real-time analytics and spending insights powered by Python and Pandas.",
                "Included investment management features inside a responsive React & JavaScript frontend.",
                "Built high-performance backend APIs with FastAPI and MongoDB."
            ],
            tags: ["Python", "FastAPI", "MongoDB", "React", "Pandas", "JavaScript"],
            ctaText: "Ask About SMARTSPEND-360x"
        },
        ums: {
            badge: "Desktop Application",
            title: "University Management System",
            summary: "Desktop-based Student & Academic Data Management Application",
            highlights: [
                "Built a desktop-based system for organizing and managing student and academic records.",
                "Implemented core functionalities cleanly using object-oriented programming principles.",
                "Developed with Advanced Java for structured, maintainable application modules."
            ],
            tags: ["Advanced Java", "OOP", "Desktop App"],
            ctaText: "Ask About This Project"
        }
    }
};

const modal = document.getElementById("detail-modal");
const modalClose = document.getElementById("modal-close");
const modalBadge = document.getElementById("modal-badge");
const modalTitle = document.getElementById("modal-title");
const modalSummary = document.getElementById("modal-summary");
const modalBody = document.getElementById("modal-body");
const modalTags = document.getElementById("modal-tags");
const modalActions = document.getElementById("modal-actions");

function openModal(type, id) {
    const item = modalData[type] && modalData[type][id];
    if (!item || !modal) return;

    modalBadge.textContent = item.badge;
    modalTitle.textContent = item.title;
    modalSummary.textContent = item.summary;

    modalBody.innerHTML = "";
    if (item.highlights) {
        const heading = document.createElement("p");
        heading.innerHTML = "<strong>Key Highlights:</strong>";
        modalBody.appendChild(heading);

        const ul = document.createElement("ul");
        item.highlights.forEach((point) => {
            const li = document.createElement("li");
            li.textContent = point;
            ul.appendChild(li);
        });
        modalBody.appendChild(ul);
    }

    modalTags.innerHTML = "";
    item.tags.forEach((tag) => {
        const span = document.createElement("span");
        span.textContent = tag;
        modalTags.appendChild(span);
    });

    modalActions.innerHTML = "";
    const contactLink = document.createElement("a");
    contactLink.href = "#contact";
    contactLink.className = "btn-box";
    contactLink.textContent = item.ctaText || "Contact Me";
    contactLink.addEventListener("click", closeModal);
    modalActions.appendChild(contactLink);

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "btn-box btn-outline";
    closeBtn.textContent = "Close";
    closeBtn.addEventListener("click", closeModal);
    modalActions.appendChild(closeBtn);

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

document.querySelectorAll(".modal-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
        openModal(trigger.dataset.modalType, trigger.dataset.id);
    });
});

if (modalClose) {
    modalClose.addEventListener("click", closeModal);
}

if (modal) {
    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && modal.classList.contains("open")) {
        closeModal();
    }
});

// ===================================================
// Contact Form Validation & Direct Email (mailto) Flow
// ===================================================
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("contact-name").value.trim();
        const email = document.getElementById("contact-email").value.trim();
        const subjectInput = document.getElementById("contact-subject").value.trim();
        const message = document.getElementById("contact-message").value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        formStatus.className = "form-status";
        formStatus.innerHTML = "";

        if (!name) {
            formStatus.textContent = "Please enter your name.";
            formStatus.classList.add("error");
            return;
        }

        if (!emailPattern.test(email)) {
            formStatus.textContent = "Please enter a valid email address.";
            formStatus.classList.add("error");
            return;
        }

        if (message.length < 10) {
            formStatus.textContent = "Please enter a message (at least 10 characters).";
            formStatus.classList.add("error");
            return;
        }

        const subject = encodeURIComponent(subjectInput || `Portfolio Message from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
        const mailtoUrl = `mailto:mokshadanaphade@gmail.com?subject=${subject}&body=${body}`;

        formStatus.classList.add("success");
        formStatus.append(`Thanks, ${name}! Opening your email app — or click `);

        const mailLink = document.createElement("a");
        mailLink.href = mailtoUrl;
        mailLink.textContent = "here to send via email";
        formStatus.appendChild(mailLink);
        formStatus.append(".");

        window.location.href = mailtoUrl;
        contactForm.reset();
    });
}
