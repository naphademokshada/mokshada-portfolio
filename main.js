// ===================================================
// Typed.js Hero Role Animation (smooth, full-word cycling)
// ===================================================
(function initTyping() {
    const target = document.querySelector(".home-content .text");
    if (!target) return;

    const roles = [
        "Full-Stack Developer",
        "Data Science & AI Enthusiast",
        "Java Python Programmer",
        "SIH 2025 Semifinalist"
    ];

    if (typeof Typed !== "undefined") {
        new Typed(target, {
            strings: roles,
            contentType: "null",
            typeSpeed: 65,
            backSpeed: 40,
            startDelay: 450,
            backDelay: 1500,
            smartBackspace: false,
            cursorChar: "|",
            loop: true,
            autoInsertCss: true
        });
    } else {
        target.textContent = roles[0];
    }
})();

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
// Scroll Reveal & Skills Animation Observer (Bulletproof)
// ===================================================
const revealItems = document.querySelectorAll(".reveal");
const skillsSection = document.getElementById("skills");

function revealVisibleNow() {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    revealItems.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh + 60) {
            el.classList.add("visible");
        }
    });
    if (skillsSection && skillsSection.getBoundingClientRect().top < vh + 60) {
        skillsSection.classList.add("in-view");
    }
}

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
        { threshold: 0.05, rootMargin: "0px 0px 50px 0px" }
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
            { threshold: 0.05, rootMargin: "0px 0px 40px 0px" }
        );
        skillsObserver.observe(skillsSection);
    }

    window.addEventListener("hashchange", () => setTimeout(revealVisibleNow, 150));
    window.addEventListener("load", revealVisibleNow);
    setTimeout(revealVisibleNow, 120);
} else {
    revealItems.forEach((el) => el.classList.add("visible"));
    if (skillsSection) skillsSection.classList.add("in-view");
}

// ===================================================
// Themed Project Showcase Modal & Real-Feature Mini-Demos
// ===================================================
const modalData = {
    project: {
        shugo: {
            theme: "theme-shugo",
            image: "images/shugo.jpg",
            logo: "images/shugo-logo.png",
            alt: "SHUGO cybersecurity multi-agent framework banner",
            badge: "Ongoing Project · Cyber AI",
            title: "SHUGO (Secure Hazards Unified Guardian Orchestrated Framework)",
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
            logo: "images/agribot-logo.png",
            alt: "AGRIBOT smart agriculture banner",
            badge: "AgriTech · Full-Stack Platform",
            title: "AGRIBOT (Agriculture Green Resource Innovation Chatbot Organic Technology)",
            summary: "Farmer Marketplace, Crop Disease Detection, Price Predictor & AI Chatbot",
            highlights: [
                "Role-based accounts for Farmers, Buyers, and Admins (accounts module with phone & address profiles).",
                "Direct Crop Marketplace & Orders: farmers list crops (price/kg, qty, location) and buyers place orders (Pending / Completed / Cancelled).",
                "AI Tools suite: Leaf Disease Detection (diagnosis, confidence %, treatment), Crop Price Prediction, and Farmer AI Chatbot (fertilizers, crops, weather).",
                "Analytics & Farmer Dashboard built with React (Vite) and Django REST Framework (evolved from original HTML/CSS/JS/Bootstrap/PHP/MySQL build)."
            ],
            tags: ["React (Vite)", "Django REST", "Python", "SQLite/MySQL", "PHP", "Bootstrap", "AI Tools"],
            ctaText: "Ask About AGRIBOT"
        },
        smartspend: {
            theme: "theme-smartspend",
            image: "images/smartspend.jpg",
            logo: "images/smartspend-logo.svg",
            alt: "SMARTSPEND-360x fintech analytics banner",
            badge: "AI & Fintech Analytics",
            title: "SMARTSPEND-360x",
            summary: "Predictive Expense Tracker, Voice Entry, Family Groups & Investment Portfolio",
            highlights: [
                "FastAPI backend with modular routes: Auth, User Profile, Dashboard, Expenses, Investments, and Voice Assistant.",
                "Multi-source expense entry with optional auto-categorization, monthly income/budget targets, and linked bank accounts.",
                "Family Group creation & invite-code joining for collaborative household budgeting.",
                "Investment Portfolio module tracking SIP, FD, Stock, and Gold holdings (invested amount vs current value)."
            ],
            tags: ["Python", "FastAPI", "MongoDB", "React", "Pandas", "Voice API", "JavaScript"],
            ctaText: "Ask About SMARTSPEND-360x"
        },
        ums: {
            theme: "theme-ums",
            image: "images/ums.jpg",
            logo: "images/ums-logo.svg",
            alt: "University Management System campus banner",
            badge: "Desktop Application · Advanced Java",
            title: "University Management System",
            summary: "NetBeans Java/Swing Suite — Students, Faculty, Marks, Fees & Leave",
            highlights: [
                "Login & main dashboard modules (Login.java, Project.java) built with Java Swing and JDBC (Conn.java).",
                "Complete Student & Faculty lifecycle: Add, View, and Update records for students and teachers.",
                "Leave Management workflows for both students and faculty with status viewing.",
                "Examination & Fee modules: EnterMarks, ExaminationDetails, Marks sheets, FeeStructure, and StudentFeeForm."
            ],
            tags: ["Advanced Java", "Java Swing", "JDBC", "MySQL", "OOP", "NetBeans"],
            ctaText: "Ask About UMS"
        }
    }
};

const modal = document.getElementById("detail-modal");
const modalClose = document.getElementById("modal-close");
const modalHeroImg = document.getElementById("modal-hero-img");
const modalLogoImg = document.getElementById("modal-logo-img");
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

function wireSubtabs(root) {
    const btns = root.querySelectorAll(".demo-subtab");
    const panels = root.querySelectorAll(".demo-subpanel");
    btns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const target = btn.dataset.sub;
            btns.forEach((b) => b.classList.toggle("active", b === btn));
            panels.forEach((p) => p.classList.toggle("active", p.dataset.sub === target));
        });
    });
}

// ---------------- 1. SHUGO Pipeline Demo ----------------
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
            document.getElementById(`pipe-${i}`).className = "pipe-step";
        }

        logs.forEach((msg, idx) => {
            const t1 = setTimeout(() => {
                document.getElementById(`pipe-${idx}`).classList.add("running");
                const line = document.createElement("div");
                line.textContent = msg;
                logEl.appendChild(line);
                logEl.scrollTop = logEl.scrollHeight;
            }, idx * 750);
            const t2 = setTimeout(() => {
                const step = document.getElementById(`pipe-${idx}`);
                step.classList.remove("running");
                step.classList.add("done");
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

// ---------------- 2. AGRIBOT (4 Real Modules!) ----------------
function renderAgribotDemo(root) {
    let orderCount = 0;
    const crops = [
        { name: "Organic Wheat", price: 30, qty: 120, loc: "Pune" },
        { name: "Basmati Rice", price: 45, qty: 80, loc: "Nashik" },
        { name: "Fresh Tomatoes", price: 25, qty: 200, loc: "Satara" },
        { name: "Red Onions", price: 28, qty: 150, loc: "Lasalgaon" }
    ];

    root.innerHTML = `
        <div class="demo-box">
            <div class="demo-header">
                <h4><i class='bx bxs-leaf'></i> AGRIBOT — Interactive Platform Preview</h4>
                <span class="order-pill" id="agri-orders-pill">Orders: 0</span>
            </div>

            <div class="demo-subtabs">
                <button type="button" class="demo-subtab active" data-sub="market">Marketplace</button>
                <button type="button" class="demo-subtab" data-sub="disease">Disease Scan</button>
                <button type="button" class="demo-subtab" data-sub="price">Price Predictor</button>
                <button type="button" class="demo-subtab" data-sub="chat">AI Chatbot</button>
            </div>

            <div class="demo-subpanel active" data-sub="market">
                <div class="crop-grid" id="agri-crop-grid"></div>
            </div>

            <div class="demo-subpanel" data-sub="disease">
                <div class="demo-controls">
                    <select id="agri-leaf" aria-label="Sample leaf">
                        <option value="apple">Apple Leaf (Spotted Sample)</option>
                        <option value="tomato">Tomato Leaf (Blight Sample)</option>
                        <option value="wheat">Wheat Leaf (Rust Sample)</option>
                    </select>
                    <button type="button" class="demo-btn" id="agri-scan-btn">Analyze Leaf</button>
                </div>
                <div class="result-card" id="agri-scan-out">Select a sample crop leaf and click <strong>Analyze Leaf</strong> to preview AGRIBOT's disease detection API response.</div>
            </div>

            <div class="demo-subpanel" data-sub="price">
                <div class="demo-controls">
                    <select id="agri-crop-sel" aria-label="Crop type">
                        <option value="wheat">Wheat</option>
                        <option value="rice">Rice</option>
                        <option value="tomato">Tomato</option>
                        <option value="onion">Onion</option>
                    </select>
                    <input type="text" id="agri-loc" value="Pune" placeholder="Location">
                    <button type="button" class="demo-btn" id="agri-pred-btn">Predict Price</button>
                </div>
                <div class="result-card" id="agri-price-out">Pick a crop and mandi location to preview AGRIBOT's price forecast model.</div>
            </div>

            <div class="demo-subpanel" data-sub="chat">
                <div class="quick-chips">
                    <button type="button" class="chip-btn" data-q="Which fertilizer is best?">Fertilizer?</button>
                    <button type="button" class="chip-btn" data-q="Best crops for this season?">Best crops?</button>
                    <button type="button" class="chip-btn" data-q="Weather advice for farming?">Weather tip?</button>
                    <button type="button" class="chip-btn" data-q="Organic pest control?">Pest control?</button>
                </div>
                <div class="chat-window" id="agri-chat">
                    <div class="chat-msg bot">Namaste! I'm AgriBot. Ask me about fertilizers, best crops, weather, or organic pest care.</div>
                </div>
                <div class="chat-input-row">
                    <input type="text" id="agri-input" placeholder="Ask about fertilizers, crops, weather...">
                    <button type="button" class="demo-btn" id="agri-send">Send</button>
                </div>
            </div>
        </div>
    `;

    wireSubtabs(root);

    // Marketplace
    const grid = document.getElementById("agri-crop-grid");
    const ordersPill = document.getElementById("agri-orders-pill");
    crops.forEach((c) => {
        const card = document.createElement("div");
        card.className = "crop-card";
        card.innerHTML = `
            <div class="crop-card-head">
                <strong>${c.name}</strong>
                <span class="crop-price">₹${c.price}/kg</span>
            </div>
            <div class="crop-meta">${c.qty} kg available &bull; ${c.loc}</div>
            <button type="button" class="demo-btn">Place Order (10 kg)</button>
        `;
        card.querySelector("button").addEventListener("click", (e) => {
            orderCount += 1;
            ordersPill.textContent = `Orders: ${orderCount}`;
            e.target.textContent = "✓ Ordered (Pending)";
            e.target.disabled = true;
        });
        grid.appendChild(card);
    });

    // Disease Scan (mirrors backend/ai/views.py logic)
    document.getElementById("agri-scan-btn").addEventListener("click", () => {
        const val = document.getElementById("agri-leaf").value;
        const map = {
            apple: { disease: "Apple Scab", conf: "94.5%", treat: "Apply fungicides containing captan or myclobutanil and remove fallen leaves." },
            tomato: { disease: "Early Blight", conf: "91.8%", treat: "Use copper-based organic spray, prune lower leaves, and avoid overhead watering." },
            wheat: { disease: "Yellow Leaf Rust", conf: "89.2%", treat: "Monitor humidity, apply recommended triazole fungicide, and grow resistant varieties." }
        };
        const res = map[val];
        document.getElementById("agri-scan-out").innerHTML =
            `<strong>Disease:</strong> ${res.disease} &nbsp;|&nbsp; <strong>Confidence:</strong> ${res.conf}<br><strong>Treatment:</strong> ${res.treat}`;
    });

    // Price Prediction (mirrors backend/ai/views.py: base_price * 1.15)
    document.getElementById("agri-pred-btn").addEventListener("click", () => {
        const crop = document.getElementById("agri-crop-sel").value;
        const loc = document.getElementById("agri-loc").value.trim() || "Pune";
        const baseMap = { wheat: 30, rice: 45, tomato: 25, onion: 28 };
        const base = baseMap[crop] || 50;
        const predicted = (base * 1.15).toFixed(2);
        document.getElementById("agri-price-out").innerHTML =
            `<strong>${crop.toUpperCase()} (${loc})</strong><br>Current Avg: ₹${base}/kg &nbsp;→&nbsp; <strong>Predicted: ₹${predicted}/kg</strong> <span class="status-chip ok">▲ UP +15%</span>`;
    });

    // Chatbot
    const chat = document.getElementById("agri-chat");
    const input = document.getElementById("agri-input");
    const pushMessage = (text, role) => {
        const div = document.createElement("div");
        div.className = `chat-msg ${role}`;
        div.textContent = text;
        chat.appendChild(div);
        chat.scrollTop = chat.scrollHeight;
    };
    const getReply = (q) => {
        const low = q.toLowerCase();
        if (low.includes("fertilizer")) return "For nitrogen deficiency, use Urea. For general balanced growth, NPK 19-19-19 is recommended.";
        if (low.includes("weather")) return "Always check local humidity before spraying. Water early in the morning to reduce evaporation.";
        if (low.includes("crop") || low.includes("season")) return "Wheat, chickpea, and onion perform well in Rabi season in Maharashtra with well-drained loamy soil.";
        if (low.includes("pest") || low.includes("organic")) return "Try neem oil spray (3–5 ml/L water) and sticky traps for eco-friendly pest management.";
        return "You can ask me about 'fertilizers', 'best crops', 'weather', or 'organic pest control'!";
    };
    const handleQuery = (text) => {
        const t = text.trim();
        if (!t) return;
        pushMessage(t, "user");
        input.value = "";
        activeDemoTimers.push(setTimeout(() => pushMessage(getReply(t), "bot"), 250));
    };
    root.querySelectorAll(".chip-btn").forEach((c) => c.addEventListener("click", () => handleQuery(c.dataset.q)));
    document.getElementById("agri-send").addEventListener("click", () => handleQuery(input.value));
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") handleQuery(input.value); });
}

// ---------------- 3. SMARTSPEND-360x (Expenses + Investments!) ----------------
function renderSmartSpendDemo(root) {
    const budget = 15000;
    const totals = { Food: 3200, Travel: 1850, Study: 1400, Bills: 2100 };
    const investments = [
        { type: "SIP", invested: 12000, current: 13850 },
        { type: "FD", invested: 20000, current: 21400 },
        { type: "Stock", invested: 8000, current: 9120 },
        { type: "Gold", invested: 10000, current: 11250 }
    ];

    root.innerHTML = `
        <div class="demo-box">
            <div class="demo-header">
                <h4><i class='bx bx-line-chart'></i> SmartSpend-360x Interactive Preview</h4>
                <span class="status-chip ok">Family Group: SS-2026</span>
            </div>

            <div class="demo-subtabs">
                <button type="button" class="demo-subtab active" data-sub="exp">Expenses &amp; Budget</button>
                <button type="button" class="demo-subtab" data-sub="inv">Investments (SIP / FD / Stock / Gold)</button>
            </div>

            <div class="demo-subpanel active" data-sub="exp">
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
                        <option value="Bills">Bills</option>
                    </select>
                    <input type="number" id="ss-amt" placeholder="Amount (₹)" min="1" value="500">
                    <button type="button" class="demo-btn" id="ss-add">+ Add Expense</button>
                </div>
                <div class="spend-bars" id="ss-bars"></div>
            </div>

            <div class="demo-subpanel" data-sub="inv">
                <div class="spend-stats">
                    <div class="stat-tile"><small>Total Invested</small><strong id="inv-in">₹0</strong></div>
                    <div class="stat-tile"><small>Current Value</small><strong id="inv-cur">₹0</strong></div>
                    <div class="stat-tile"><small>Net Return</small><strong id="inv-ret">+0%</strong></div>
                </div>
                <div class="invest-grid" id="inv-grid"></div>
            </div>
        </div>
    `;

    wireSubtabs(root);

    const totalEl = document.getElementById("ss-total");
    const remEl = document.getElementById("ss-rem");
    const barsEl = document.getElementById("ss-bars");

    function updateExpenses() {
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
        updateExpenses();
    });
    updateExpenses();

    // Investments
    const totIn = investments.reduce((s, i) => s + i.invested, 0);
    const totCur = investments.reduce((s, i) => s + i.current, 0);
    document.getElementById("inv-in").textContent = `₹${totIn.toLocaleString("en-IN")}`;
    document.getElementById("inv-cur").textContent = `₹${totCur.toLocaleString("en-IN")}`;
    const retPct = (((totCur - totIn) / totIn) * 100).toFixed(1);
    const retEl = document.getElementById("inv-ret");
    retEl.textContent = `+${retPct}%`;
    retEl.style.color = "#6ee7b7";

    const invGrid = document.getElementById("inv-grid");
    investments.forEach((inv) => {
        const diff = inv.current - inv.invested;
        const pct = ((diff / inv.invested) * 100).toFixed(1);
        const card = document.createElement("div");
        card.className = "invest-card";
        card.innerHTML = `
            <div class="crop-card-head">
                <strong>${inv.type}</strong>
                <span class="invest-gain">+₹${diff.toLocaleString("en-IN")} (+${pct}%)</span>
            </div>
            <div class="invest-sub">Invested: ₹${inv.invested.toLocaleString("en-IN")} &bull; Now: ₹${inv.current.toLocaleString("en-IN")}</div>
        `;
        invGrid.appendChild(card);
    });
}

// ---------------- 4. University Management System (3 Java Modules!) ----------------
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
                <h4><i class='bx bxs-institution'></i> UMS NetBeans Java Modules (Sample Preview)</h4>
            </div>

            <div class="demo-subtabs">
                <button type="button" class="demo-subtab active" data-sub="students">Students</button>
                <button type="button" class="demo-subtab" data-sub="marks">Exams &amp; Marks</button>
                <button type="button" class="demo-subtab" data-sub="fees">Fees &amp; Leave</button>
            </div>

            <div class="demo-subpanel active" data-sub="students">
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
                        <thead><tr><th>Roll No</th><th>Name</th><th>Dept</th><th>Sem</th><th>CGPA</th></tr></thead>
                        <tbody id="ums-tbody"></tbody>
                    </table>
                </div>
            </div>

            <div class="demo-subpanel" data-sub="marks">
                <div class="ums-table-wrap">
                    <table class="ums-table">
                        <thead><tr><th>Subject</th><th>Internal</th><th>External</th><th>Total</th><th>Grade</th></tr></thead>
                        <tbody>
                            <tr><td>Data Structures &amp; Algorithms</td><td>28</td><td>63</td><td>91</td><td>A+</td></tr>
                            <tr><td>Database Management (DBMS)</td><td>27</td><td>60</td><td>87</td><td>A</td></tr>
                            <tr><td>Operating Systems (OS)</td><td>26</td><td>59</td><td>85</td><td>A</td></tr>
                            <tr><td>Computer Networks (CNS)</td><td>29</td><td>64</td><td>93</td><td>O</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div class="demo-subpanel" data-sub="fees">
                <div class="ums-table-wrap">
                    <table class="ums-table">
                        <thead><tr><th>Module</th><th>Detail</th><th>Amount / Date</th><th>Status</th></tr></thead>
                        <tbody>
                            <tr><td>FeeStructure</td><td>B.E. Computer (Per Sem)</td><td>₹48,500</td><td><span class="status-chip ok">Published</span></td></tr>
                            <tr><td>StudentFeeForm</td><td>CE-204 &bull; Sem 6 Tuition</td><td>₹48,500</td><td><span class="status-chip ok">Paid</span></td></tr>
                            <tr><td>StudentLeave</td><td>CE-201 &bull; Hackathon Travel</td><td>2 Days</td><td><span class="status-chip pending">Pending</span></td></tr>
                            <tr><td>TeacherLeave</td><td>Prof. Kulkarni &bull; Conference</td><td>1 Day</td><td><span class="status-chip ok">Approved</span></td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;

    wireSubtabs(root);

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
            tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:#94a3b8;">No matching student records.</td></tr>`;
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

    if (modalLogoImg) {
        if (item.logo) {
            modalLogoImg.src = item.logo;
            modalLogoImg.alt = `${item.title} logo`;
            modalLogoImg.hidden = false;
        } else {
            modalLogoImg.src = "";
            modalLogoImg.hidden = true;
        }
    }

    modalBadge.textContent = item.badge;
    modalTitle.textContent = "";
    const parenIdx = item.title.indexOf(" (");
    if (parenIdx !== -1) {
        modalTitle.append(item.title.slice(0, parenIdx) + " ");
        const fullSpan = document.createElement("span");
        fullSpan.className = "project-fullform";
        fullSpan.textContent = item.title.slice(parenIdx + 1);
        modalTitle.appendChild(fullSpan);
    } else {
        modalTitle.textContent = item.title;
    }
    modalSummary.textContent = item.summary;

    modalBody.innerHTML = "";
    if (item.highlights) {
        const heading = document.createElement("p");
        heading.innerHTML = "<strong>Real Modules &amp; Highlights:</strong>";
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
// Contact Form — Fast Direct Email to mokshadanaphade@gmail.com
// Uses FormData (skips CORS preflight round-trip) + keepalive + 8s timeout
// ===================================================
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const sendBtn = document.getElementById("send-btn");

if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const name = document.getElementById("contact-name").value.trim();
        const email = document.getElementById("contact-email").value.trim();
        const subjectInput = document.getElementById("contact-subject").value.trim();
        const message = document.getElementById("contact-message").value.trim();
        const honey = contactForm.querySelector('input[name="_honey"]')?.value || "";
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        formStatus.className = "form-status";
        formStatus.textContent = "";

        if (honey) return; // spam trap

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

        const subject = subjectInput || `Portfolio Message from ${name}`;
        const mailtoUrl = `mailto:mokshadanaphade@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;

        const payload = new FormData();
        payload.append("name", name);
        payload.append("email", email);
        payload.append("subject", subject);
        payload.append("message", message);
        payload.append("_replyto", email);
        payload.append("_subject", subject);
        payload.append("_template", "table");
        payload.append("_captcha", "false");

        if (sendBtn) {
            sendBtn.disabled = true;
            sendBtn.textContent = "Sending...";
        }
        formStatus.classList.add("sending");
        formStatus.textContent = "Sending your message...";

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 8000);

        try {
            const response = await fetch("https://formsubmit.co/ajax/mokshadanaphade@gmail.com", {
                method: "POST",
                headers: { "Accept": "application/json" },
                body: payload,
                keepalive: true,
                signal: controller.signal
            });

            clearTimeout(timeoutId);
            const data = await response.json().catch(() => ({}));
            const msg = String(data.message || "").toLowerCase();

            formStatus.className = "form-status";
            if (response.ok && data.success !== "false" && data.success !== false) {
                formStatus.classList.add("success");
                formStatus.textContent = "✓ Successfully sent! Thank you for contacting me.";
                contactForm.reset();
            } else if (msg.includes("activat")) {
                formStatus.classList.add("error");
                formStatus.textContent = "One-time setup: open the FormSubmit 'Activate Form' email in mokshadanaphade@gmail.com (check Spam) and click Activate.";
            } else {
                throw new Error(data.message || "Delivery failed");
            }
        } catch (err) {
            clearTimeout(timeoutId);
            formStatus.className = "form-status error";
            formStatus.textContent = "";
            formStatus.append("Taking too long? Click ");
            const mailLink = document.createElement("a");
            mailLink.href = mailtoUrl;
            mailLink.textContent = "here to email directly";
            formStatus.appendChild(mailLink);
            formStatus.append(".");
        } finally {
            if (sendBtn) {
                sendBtn.disabled = false;
                sendBtn.textContent = "Send Message";
            }
        }
    });
}
