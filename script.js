// ============================================
// KICKSPHERE - Interactive JavaScript
// ============================================

// --- Shoe Collection Data ---
const shoes = [
    { brand: "Nike", filter: "nike", name: "Air Zoom G.T. Cut 3", price: "$180", rating: 4.8, reviews: "2.1K", desc: "Ultra-responsive cushioning for quick guards.", hue: 0 },
    { brand: "Jordan", filter: "jordan", name: "Air Jordan 39", price: "$210", rating: 5.0, reviews: "2.4K", desc: "Formula 23 foam meets carbon fiber plate.", hue: 20 },
    { brand: "Jordan", filter: "jordan", name: "Luka 3", price: "$140", rating: 4.6, reviews: "1.5K", desc: "Designed for Luka's step-back game.", hue: 200 },
    { brand: "Nike", filter: "nike", name: "Book 2", price: "$150", rating: 4.7, reviews: "1.9K", desc: "Devin Booker's refined court classic.", hue: 30 },
    { brand: "Nike", filter: "nike", name: "LeBron XXII", price: "$200", rating: 4.5, reviews: "1.7K", desc: "Max cushioning for powerful players.", hue: 280 },
    { brand: "Adidas", filter: "adidas", name: "Anthony Edwards AE 2", price: "$150", rating: 4.9, reviews: "3.1K", desc: "Explosive Lightstrike Pro cushioning.", hue: 120 },
    { brand: "Adidas", filter: "adidas", name: "Harden Vol. 8", price: "$160", rating: 4.4, reviews: "1.3K", desc: "Built for the craftiest stepbacks.", hue: 60 },
    { brand: "Puma", filter: "puma", name: "MB.04", price: "$135", rating: 4.6, reviews: "1.2K", desc: "LaMelo's wildest NITRO foam design.", hue: 240 },
    { brand: "Puma", filter: "puma", name: "All-Pro NITRO", price: "$130", rating: 4.3, reviews: "890", desc: "Versatile performance at a great price.", hue: 180 },
    { brand: "New Balance", filter: "nb", name: "TWO WXY v5", price: "$165", rating: 4.7, reviews: "1.1K", desc: "FuelCell foam for unreal court feel.", hue: 320 },
    { brand: "New Balance", filter: "nb", name: "Kawhi 3", price: "$150", rating: 4.5, reviews: "980", desc: "Board man's lockdown stability shoe.", hue: 90 },
    { brand: "Under Armour", filter: "ua", name: "Curry 12", price: "$160", rating: 4.8, reviews: "2.0K", desc: "UA Flow for smooth transitions.", hue: 45 },
    { brand: "Under Armour", filter: "ua", name: "Curry Flow 11", price: "$170", rating: 4.6, reviews: "1.6K", desc: "Grippy and light for quick guards.", hue: 300 },
    { brand: "Nike", filter: "nike", name: "KD 17", price: "$160", rating: 4.5, reviews: "1.4K", desc: "Full-length Zoom Strobel for KD's game.", hue: 150 },
    { brand: "Jordan", filter: "jordan", name: "Tatum 3", price: "$130", rating: 4.4, reviews: "1.1K", desc: "Jayson Tatum's lightweight signature.", hue: 210 },
    { brand: "Nike", filter: "nike", name: "Ja 2", price: "$130", rating: 4.7, reviews: "2.2K", desc: "Built for explosive athleticism.", hue: 340 },
];

let displayCount = 8;
let currentFilter = "all";

// --- DOM Ready ---
document.addEventListener("DOMContentLoaded", () => {
    initNavbar();
    initThemeToggle();
    initHeroStats();
    initCollection();
    initFilters();
    initLoadMore();
    initTechBars();
    initScrollReveal();
    initCursorGlow();
    initNewsletter();
    initMobileMenu();
});

// --- Navbar Scroll Effect ---
function initNavbar() {
    const navbar = document.getElementById("navbar");
    const navLinks = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {
        navbar.classList.toggle("scrolled", window.scrollY > 50);
    });

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navLinks.forEach(l => l.classList.remove("active"));
            link.classList.add("active");
        });
    });

    // Highlight active section on scroll
    const sections = document.querySelectorAll("section[id]");
    window.addEventListener("scroll", () => {
        const scrollPos = window.scrollY + 150;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute("id");
            const link = document.querySelector(`.nav-links a[href="#${id}"]`);
            if (link) {
                if (scrollPos >= top && scrollPos < top + height) {
                    navLinks.forEach(l => l.classList.remove("active"));
                    link.classList.add("active");
                }
            }
        });
    });
}

// --- Theme Toggle ---
function initThemeToggle() {
    const toggle = document.getElementById("themeToggle");
    const icon = toggle.querySelector(".theme-icon");

    const savedTheme = localStorage.getItem("theme") || "dark";
    if (savedTheme === "light") {
        document.documentElement.setAttribute("data-theme", "light");
        icon.textContent = "\u2600";
    }

    toggle.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        if (current === "light") {
            document.documentElement.removeAttribute("data-theme");
            icon.textContent = "\u263E";
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.setAttribute("data-theme", "light");
            icon.textContent = "\u2600";
            localStorage.setItem("theme", "light");
        }
    });
}

// --- Animated Hero Stats ---
function initHeroStats() {
    const statNumbers = document.querySelectorAll(".stat-number");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute("data-target"));
                animateCounter(el, target);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(num => observer.observe(num));
}

function animateCounter(el, target) {
    let current = 0;
    const duration = 2000;
    const step = target / (duration / 16);

    function tick() {
        current += step;
        if (current >= target) {
            el.textContent = target;
            return;
        }
        el.textContent = Math.floor(current);
        requestAnimationFrame(tick);
    }
    tick();
}

// --- Collection Grid ---
function initCollection() {
    renderShoes();
}

function renderShoes() {
    const grid = document.getElementById("collectionGrid");
    const filtered = currentFilter === "all"
        ? shoes
        : shoes.filter(s => s.filter === currentFilter);

    const visible = filtered.slice(0, displayCount);
    grid.innerHTML = "";

    visible.forEach((shoe, i) => {
        const card = document.createElement("div");
        card.className = "collection-card";
        card.style.animationDelay = `${i * 0.05}s`;
        card.innerHTML = `
            <div class="card-image">
                <div class="shoe-visual" style="filter: hue-rotate(${shoe.hue}deg);">&#128095;</div>
            </div>
            <div class="card-content">
                <div class="card-brand">${shoe.brand}</div>
                <h3 class="card-title">${shoe.name}</h3>
                <p class="card-desc">${shoe.desc}</p>
                <div class="card-footer">
                    <span class="card-price">${shoe.price}</span>
                    <div class="card-rating">
                        <span class="stars">${getStars(shoe.rating)}</span>
                        <span class="rating-count">(${shoe.reviews})</span>
                    </div>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    // Toggle load more button
    const loadMoreBtn = document.getElementById("loadMore");
    if (loadMoreBtn) {
        loadMoreBtn.style.display = visible.length < filtered.length ? "inline-flex" : "none";
    }
}

function getStars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    let stars = "\u2605".repeat(full);
    if (half) stars += "\u2606";
    while (stars.length < 5) stars += "\u2606";
    return stars;
}

// --- Filters ---
function initFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            buttons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentFilter = btn.getAttribute("data-filter");
            displayCount = 8;
            renderShoes();
        });
    });
}

// --- Load More ---
function initLoadMore() {
    const btn = document.getElementById("loadMore");
    if (btn) {
        btn.addEventListener("click", () => {
            displayCount += 4;
            renderShoes();
        });
    }
}

// --- Tech Progress Bars ---
function initTechBars() {
    const bars = document.querySelectorAll(".tech-bar-fill");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute("data-width");
                entry.target.style.width = width + "%";
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    bars.forEach(bar => observer.observe(bar));
}

// --- Scroll Reveal ---
function initScrollReveal() {
    const elements = document.querySelectorAll(
        ".trending-card, .tech-card, .review-card, .newsletter-card, .section-header"
    );

    elements.forEach(el => el.classList.add("reveal"));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    elements.forEach(el => observer.observe(el));
}

// --- Cursor Glow ---
function initCursorGlow() {
    const glow = document.getElementById("cursorGlow");
    if (!glow) return;

    document.addEventListener("mousemove", (e) => {
        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
    });
}

// --- Newsletter Form ---
function initNewsletter() {
    const form = document.getElementById("newsletterForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = form.querySelector("input");
        const btn = form.querySelector("button");
        const originalText = btn.textContent;

        btn.textContent = "Subscribed!";
        btn.style.pointerEvents = "none";
        input.value = "";

        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.pointerEvents = "auto";
        }, 3000);
    });
}

// --- Mobile Menu ---
function initMobileMenu() {
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");
    if (!hamburger || !navLinks) return;

    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("open");
        hamburger.classList.toggle("active");
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            hamburger.classList.remove("active");
        });
    });
}
