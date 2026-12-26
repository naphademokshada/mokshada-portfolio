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
// Themed Project Showcase Modal & Interactive Mini-Demos
// ===================================================
const modalData = {
    project: {
        shugo: {
            theme: "theme-shugo",
            image: "images/shugo.jpg",
            alt: "SHUGO cybersecurity multi-agent framework banner",
            badge: "Ongoing Project · Cyber AI",
            title: "SHUGO",
            summary: "Autonomous Collaborative Multi-Agent Framework for Cyber Threat Analysis",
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
            theme: "theme-agribot",
            image: "images/agribot.jpg",
            alt: "AGRIBOT smart agriculture banner",
            badge: "AgriTech · Web App",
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
            theme: "theme-smartspend",
            image: "images/smartspend.jpg",
            alt: "SMARTSPEND-360x fintech analytics banner",
            badge: "AI & Fintech Analytics",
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
            theme: "theme-ums",
            image: "images/ums.jpg",
            alt: "University Management System campus banner",
            badge: "Desktop Application · Java",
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
const modalHeroImg = document.getElementById("modal-hero-img");
const modalBadge = document.getElementById("modal-badge");
const modalTitle = document.getElementById("modal-title");
const modalSummary = document.getElementById("modal-summary");
const modalBody = document.getElementById("modal-body");
const modalTags = document.getElementById("modal-tags");
const modalActions = document.getElementById("modal-actions");
const modalDemoRoot = document.getElementById("modal-demo-root");
const modalTabs = document.querySelectorAll(".modal-tab");
const panelOverview = document.getElementById("panel-overview");
const panelDemo = document.getElementById("panel-demo");

let activeDemoTimers = [];

function clearDemoTimers() {
    activeDemoTimers.forEach((t) => clearTimeout(t));
    activeDemoTimers = [];
}

function setModalTab(tabName) {
    modalTabs.forEach((btn) => {
        const isActive = btn.dataset.tab === tabName;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
    });
    if (panelOverview) panelOverview.classList.toggle("active", tabName === "overview");
    if (panelDemo) panelDemo.classList.toggle("active", tabName === "demo");
}

modalTabs.forEach((btn) => {
    btn.addEventListener("click", () => setModalTab(btn.dataset.tab));
});

// ---------------- Interactive Demo Builders ----------------
function renderShugoDemo(root) {
    root.innerHTML = `
        <div class="demo-box">
            <div class="demo-header">
                <h4><i class='bx bx-radar'></i> Multi-Agent Threat Pipeline Simulation</h4>
                <button type="button" class="demo-btn" id="shugo-run-btn">Run Threat Scan</button>
            </div>
            <div class="pipeline-steps">
                <div class="pipe-step" id="pipe-0">1. Recon Agent</div>
                <div class="pipe-step" id="pipe-1">2. Semgrep Scan</div>
                <div class="pipe-step" id="pipe-2">3. Policy Gate</div>
                <div class="pipe-step" id="pipe-3">4. Response</div>
            </div>
            <div class="demo-console" id="shugo-console">Click "Run Threat Scan" to preview SHUGO's simulated LangGraph multi-agent workflow.</div>
        </div>
    `;

    const runBtn = document.getElementById("shugo-run-btn");
    const logEl = document.getElementById("shugo-console");
    const logs = [
        "[Recon Agent] Enumerating endpoints and auth flows via MCP tools...",
        "[Semgrep OSS] Found 1 candidate finding: unparameterized query pattern.",
        "[Policy Gate] Validating severity (HIGH) & requiring policy approval...",
        "[Response Agent] Patch recommendation generated & logged to Supabase."
    ];

    runBtn.addEventListener("click", () => {
        clearDemoTimers();
        runBtn.disabled = true;
        logEl.textContent = "";
        for (let i = 0; i < 4; i++) {
            const step = document.getElementById(`pipe-${i}`);
            step.className = "pipe-step";
        }

        logs.forEach((msg, idx) => {
            const t1 = setTimeout(() => {
                const step = document.getElementById(`pipe-${idx}`);
                if (step) step.classList.add("running");
                const line = document.createElement("div");
                line.textContent = msg;
                logEl.appendChild(line);
                logEl.scrollTop = logEl.scrollHeight;
            }, idx * 750);
            const t2 = setTimeout(() => {
                const step = document.getElementById(`pipe-${idx}`);
                if (step) {
                    step.classList.remove("running");
                    step.classList.add("done");
                }
                if (idx === logs.length - 1) {
                    const done = document.createElement("div");
                    done.style.color = "#6ee7b7";
                    done.textContent = "✓ Simulation complete — incident report ready.";
                    logEl.appendChild(done);
                    runBtn.disabled = false;
                }
            }, idx * 750 + 620);
            activeDemoTimers.push(t1, t2);
        });
    });
}

function renderAgribotDemo(root) {
    root.innerHTML = `
        <div class="demo-box">
            <div class="demo-header">
                <h4><i class='bx bxs-leaf'></i> AgriBot Farmer Assistant (Preview)</h4>
            </div>
            <div class="quick-chips">
                <button type="button" class="chip-btn" data-q="Best soil for wheat?">Best soil for wheat?</button>
                <button type="button" class="chip-btn" data-q="Organic pest control?">Organic pest control?</button>
                <button type="button" class="chip-btn" data-q="How to sell crops directly?">How to sell directly?</button>
                <button type="button" class="chip-btn" data-q="Irrigation schedule tip?">Irrigation tip?</button>
            </div>
            <div class="chat-window" id="agri-chat">
                <div class="chat-msg bot">Namaste! I'm AgriBot. Tap a question above or type your farming query to preview how I guide farmers.</div>
            </div>
            <div class="chat-input-row">
                <input type="text" id="agri-input" placeholder="Ask about soil, crops, organic care...">
                <button type="button" class="demo-btn" id="agri-send">Send</button>
            </div>
        </div>
    `;

    const chat = document.getElementById("agri-chat");
    const input = document.getElementById("agri-input");
    const sendBtn = document.getElementById("agri-send");

    function getReply(q) {
        const low = q.toLowerCase();
        if (low.includes("wheat") || low.includes("soil")) {
            return "Wheat grows best in well-drained loamy or clay-loam soil (pH 6.0–7.0) with good organic compost before sowing.";
        }
        if (low.includes("pest") || low.includes("organic")) {
            return "Try neem oil spray (3–5 ml per litre of water), yellow sticky traps, and companion planting with marigold to reduce pests naturally.";
        }
        if (low.includes("sell") || low.includes("market")) {
            return "List fresh harvests directly on AGRIBOT's marketplace, include clear weight/quality photos, and compare local mandi prices first.";
        }
        if (low.includes("water") || low.includes("irrigat")) {
            return "Water early in the morning to lower evaporation. Drip irrigation helps conserve up to 40–50% water while boosting root health.";
        }
        return "Great question! In the full PHP + MySQL app, AgriBot pairs your crop, season, and region to share step-by-step guidance.";
    }

    function pushMessage(text, role) {
        const div = document.createElement("div");
        div.className = `chat-msg ${role}`;
        div.textContent = text;
        chat.appendChild(div);
        chat.scrollTop = chat.scrollHeight;
    }

    function handleQuery(text) {
        const trimmed = text.trim();
        if (!trimmed) return;
        pushMessage(trimmed, "user");
        input.value = "";
        const t = setTimeout(() => pushMessage(getReply(trimmed), "bot"), 280);
        activeDemoTimers.push(t);
    }

    root.querySelectorAll(".chip-btn").forEach((chip) => {
        chip.addEventListener("click", () => handleQuery(chip.dataset.q));
    });
    sendBtn.addEventListener("click", () => handleQuery(input.value));
    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") handleQuery(input.value);
    });
}

function renderSmartSpendDemo(root) {
    const budget = 15000;
    const totals = {
        Food: 3200,
        Travel: 1850,
        Study: 1400,
        Investing: 2500
    };

    root.innerHTML = `
        <div class="demo-box">
            <div class="demo-header">
                <h4><i class='bx bx-line-chart'></i> SmartSpend Mini Expense Tracker (Sample Data)</h4>
            </div>
            <div class="spend-stats">
                <div class="stat-tile"><small>Monthly Budget</small><strong>₹15,000</strong></div>
                <div class="stat-tile"><small>Total Spent</small><strong id="ss-total">₹0</strong></div>
                <div class="stat-tile"><small>Remaining</small><strong id="ss-rem">₹0</strong></div>
            </div>
            <div class="demo-controls">
                <select id="ss-cat" aria-label="Expense category">
                    <option value="Food">Food</option>
                    <option value="Travel">Travel</option>
                    <option value="Study">Study</option>
                    <option value="Investing">Investing</option>
                </select>
                <input type="number" id="ss-amt" placeholder="Amount (₹)" min="1" value="500">
                <button type="button" class="demo-btn" id="ss-add">+ Add Expense</button>
            </div>
            <div class="spend-bars" id="ss-bars"></div>
        </div>
    `;

    const totalEl = document.getElementById("ss-total");
    const remEl = document.getElementById("ss-rem");
    const barsEl = document.getElementById("ss-bars");

    function updateUI() {
        const sum = Object.values(totals).reduce((a, b) => a + b, 0);
        totalEl.textContent = `₹${sum.toLocaleString("en-IN")}`;
        const rem = budget - sum;
        remEl.textContent = `₹${rem.toLocaleString("en-IN")}`;
        remEl.style.color = rem >= 0 ? "#6ee7b7" : "#fda4af";

        barsEl.innerHTML = "";
        const maxVal = Math.max(...Object.values(totals), 1);
        Object.entries(totals).forEach(([cat, val]) => {
            const pct = Math.min(100, Math.round((val / maxVal) * 100));
            const row = document.createElement("div");
            row.className = "spend-bar-row";
            row.innerHTML = `
                <span>${cat}</span>
                <div class="spend-track"><div class="spend-fill" style="width:${pct}%"></div></div>
                <span style="text-align:right">₹${val.toLocaleString("en-IN")}</span>
            `;
            barsEl.appendChild(row);
        });
    }

    document.getElementById("ss-add").addEventListener("click", () => {
        const cat = document.getElementById("ss-cat").value;
        const amt = Number(document.getElementById("ss-amt").value);
        if (!amt || amt <= 0) return;
        totals[cat] = (totals[cat] || 0) + amt;
        updateUI();
    });

    updateUI();
}

function renderUmsDemo(root) {
    const records = [
        { roll: "CE-201", name: "Aarav Kulkarni", dept: "Computer", sem: "Sem 6", cgpa: "9.05" },
        { roll: "CE-204", name: "Diya Deshmukh", dept: "Computer", sem: "Sem 6", cgpa: "9.28" },
        { roll: "IT-112", name: "Rohan Patil", dept: "IT", sem: "Sem 4", cgpa: "8.74" },
        { roll: "AI-305", name: "Sneha Joshi", dept: "AI & DS", sem: "Sem 6", cgpa: "9.12" },
        { roll: "IT-118", name: "Meera Nair", dept: "IT", sem: "Sem 4", cgpa: "8.90" }
    ];
    let currentDept = "All";

    root.innerHTML = `
        <div class="demo-box">
            <div class="demo-header">
                <h4><i class='bx bxs-institution'></i> Student Records Lookup (Sample Data)</h4>
            </div>
            <div class="filter-pills">
                <button type="button" class="filter-pill active" data-dept="All">All</button>
                <button type="button" class="filter-pill" data-dept="Computer">Computer</button>
                <button type="button" class="filter-pill" data-dept="IT">IT</button>
                <button type="button" class="filter-pill" data-dept="AI & DS">AI &amp; DS</button>
            </div>
            <div class="demo-controls">
                <input type="text" id="ums-search" placeholder="Search by student name or roll number...">
            </div>
            <div class="ums-table-wrap">
                <table class="ums-table">
                    <thead>
                        <tr><th>Roll No</th><th>Name</th><th>Dept</th><th>Sem</th><th>CGPA</th></tr>
                    </thead>
                    <tbody id="ums-tbody"></tbody>
                </table>
            </div>
        </div>
    `;

    const tbody = document.getElementById("ums-tbody");
    const search = document.getElementById("ums-search");

    function renderRows() {
        const q = search.value.trim().toLowerCase();
        const filtered = records.filter((r) => {
            const deptOk = currentDept === "All" || r.dept === currentDept;
            const textOk = !q || r.name.toLowerCase().includes(q) || r.roll.toLowerCase().includes(q);
            return deptOk && textOk;
        });

        tbody.innerHTML = "";
        if (!filtered.length) {
            const tr = document.createElement("tr");
            tr.innerHTML = `<td colspan="5" style="text-align:center;color:#94a3b8;">No matching student records.</td>`;
            tbody.appendChild(tr);
            return;
        }
        filtered.forEach((r) => {
            const tr = document.createElement("tr");
            tr.innerHTML = `<td>${r.roll}</td><td>${r.name}</td><td>${r.dept}</td><td>${r.sem}</td><td>${r.cgpa}</td>`;
            tbody.appendChild(tr);
        });
    }

    root.querySelectorAll(".filter-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
            root.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
            pill.classList.add("active");
            currentDept = pill.dataset.dept;
            renderRows();
        });
    });

    search.addEventListener("input", renderRows);
    renderRows();
}

function renderDemoForProject(id) {
    clearDemoTimers();
    if (!modalDemoRoot) return;
    if (id === "shugo") renderShugoDemo(modalDemoRoot);
    else if (id === "agribot") renderAgribotDemo(modalDemoRoot);
    else if (id === "smartspend") renderSmartSpendDemo(modalDemoRoot);
    else if (id === "ums") renderUmsDemo(modalDemoRoot);
    else modalDemoRoot.innerHTML = "";
}

function openModal(type, id) {
    const item = modalData[type] && modalData[type][id];
    if (!item || !modal) return;

    modal.classList.remove("theme-shugo", "theme-agribot", "theme-smartspend", "theme-ums");
    if (item.theme) modal.classList.add(item.theme);

    if (modalHeroImg) {
        modalHeroImg.src = item.image || "";
        modalHeroImg.alt = item.alt || item.title;
    }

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

    renderDemoForProject(id);
    setModalTab("overview");

    modalActions.innerHTML = "";
    const contactLink = document.createElement("a");
    contactLink.href = "#contact";
    contactLink.className = "btn-box";
    contactLink.textContent = item.ctaText || "Contact Me";
    contactLink.addEventListener("click", closeModal);
    modalActions.appendChild(contactLink);

    const demoBtn = document.createElement("button");
    demoBtn.type = "button";
    demoBtn.className = "btn-box btn-outline";
    demoBtn.textContent = "Try Interactive Demo";
    demoBtn.addEventListener("click", () => setModalTab("demo"));
    modalActions.appendChild(demoBtn);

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
    clearDemoTimers();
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
