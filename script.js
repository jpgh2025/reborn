// ============================================
// KICKSPHERE - Interactive JavaScript
// ============================================

// --- Shoe Image Database ---
// Using high-quality sneaker images from Unsplash (free, no hotlink restrictions)
const shoeImages = {
    ja3: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    lebron23: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600&q=80",
    kd18: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80",
    book2: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80",
    gtcut3: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=600&q=80",
    sabrina3: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&q=80",
    shai001: "https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=600&q=80",
    ae2: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&q=80",
    harden10: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80",
    don7: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=600&q=80",
    curry12: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=600&q=80",
    scoot2: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&q=80",
    allpro2: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&q=80",
    twowxy: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=600&q=80",
    kai2: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=600&q=80",
    jordan39: "https://images.unsplash.com/photo-1597045566677-8cf032ed6634?w=600&q=80",
    luka3: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600&q=80",
    tatum3: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600&q=80",
    mb04: "https://images.unsplash.com/photo-1612902456551-404b5c8b73f2?w=600&q=80",
    generic1: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600&q=80",
    hero: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
};

// --- Trending Shoes Data (March 2026) ---
const trendingShoes = [
    {
        brand: "Nike",
        name: "Ja 3",
        desc: "StockX's bestselling performance shoe. Full-length Hybrid ZoomX foam — the bounciest Ja ever. Micro-traction outsole inspired by Morant's crossovers.",
        price: "$135",
        rating: 4.9,
        reviews: "3.8K",
        badge: "&#128293; #1 Trending",
        badgeClass: "",
        image: shoeImages.ja3,
        featured: true
    },
    {
        brand: "Nike",
        name: "LeBron 23",
        desc: "LeBron's farewell signature. Crown Containment System, full-length ZoomX, carbon fiber shank. 23 colorways, each telling a career story.",
        price: "$200",
        rating: 4.9,
        reviews: "2.8K",
        badge: "Farewell Edition",
        badgeClass: "badge-hot",
        image: shoeImages.lebron23,
        featured: false
    },
    {
        brand: "Converse",
        name: "SHAI 001",
        desc: "NBA MVP Shai Gilgeous-Alexander's first signature. Zipper closure, CX foam, radial traction. The shoe of 2025-2026.",
        price: "$130",
        rating: 4.8,
        reviews: "3.2K",
        badge: "MVP's Pick",
        badgeClass: "badge-new",
        image: shoeImages.shai001,
        featured: false
    },
    {
        brand: "Adidas",
        name: "Anthony Edwards AE 2",
        desc: "Ant-Man's explosive second sig with Lightstrike + Boost combo and Propulsion Plate. Worn at the 2026 All-Star Game.",
        price: "$100",
        rating: 4.9,
        reviews: "3.5K",
        badge: "Best Value",
        badgeClass: "badge-collab",
        image: shoeImages.ae2,
        featured: false
    }
];

// --- News Data (Real March 2026 releases) ---
const newsArticles = [
    {
        category: "Farewell",
        title: "Nike LeBron 23 Drops 'Masked Menace' Colorway — March 24",
        summary: "LeBron James' final signature shoe continues with the 'Masked Menace' colorway at $210. The Crown Containment System, ZoomX midsole, and special packaging make this a generational farewell sneaker. 23 career-inspired colorways planned.",
        date: "Mar 20, 2026",
        image: shoeImages.lebron23,
        hot: true
    },
    {
        category: "New Drop",
        title: "Nike Ja 3 'Tri-State' & 'At Dawn' Release Today — $135 Each",
        summary: "Ja Morant's third signature shoe officially drops in two colorways. The full-length Hybrid ZoomX foam makes it Nike's bounciest guard shoe ever. Already StockX's bestselling performance basketball shoe.",
        date: "Mar 19, 2026",
        image: shoeImages.ja3,
        hot: true
    },
    {
        category: "Collab",
        title: "Fragment x Nike Book 2 Sold Out Instantly at $150",
        summary: "Hiroshi Fujiwara's Fragment Design collaboration with Devin Booker's Book 2 dropped March 10 and sold out within minutes. Resale prices already 3x retail on secondary markets.",
        date: "Mar 10, 2026",
        image: shoeImages.book2,
        hot: false
    },
    {
        category: "All-Star",
        title: "Adidas Harden Vol. 10 x Willy Chavarria Drops at All-Star Weekend",
        summary: "James Harden's 10th signature shoe debuted in a Willy Chavarria collaboration during NBA All-Star Weekend. The 'Year of the Horse' colorway features eggplant purple with horsehair accents.",
        date: "Mar 8, 2026",
        image: shoeImages.harden10,
        hot: false
    },
    {
        category: "Upcoming",
        title: "Nike Ja 3 'Jurassic Park' Pack Coming April 10 — Two Colorways",
        summary: "Nike teases a Jurassic Park-themed Ja 3 pack for April. Two colorways inspired by the film franchise, each at $135. Expect heavy demand given the Ja 3's current hype.",
        date: "Mar 15, 2026",
        image: shoeImages.sabrina3,
        hot: false
    },
    {
        category: "Rising Star",
        title: "Cooper Flagg's New Balance Signature Shoe Expected Before Year End",
        summary: "Top 2025 draft pick Cooper Flagg is currently in New Balance player-exclusive TWO WXY v5s with the Dallas Mavericks. A full signature shoe is expected before 2026 ends — NB's biggest basketball bet yet.",
        date: "Mar 12, 2026",
        image: shoeImages.twowxy,
        hot: false
    }
];

// --- Shoe Collection Data (Updated March 2026) ---
const shoes = [
    { brand: "Nike", filter: "nike", name: "Ja 3", price: "$135", rating: 4.9, reviews: "3.8K", desc: "Hybrid ZoomX foam — bounciest Ja shoe ever.", image: shoeImages.ja3 },
    { brand: "Nike", filter: "nike", name: "LeBron 23", price: "$200", rating: 4.9, reviews: "2.8K", desc: "LeBron's farewell shoe. Crown Containment System.", image: shoeImages.lebron23 },
    { brand: "Nike", filter: "nike", name: "KD 18", price: "$155", rating: 4.8, reviews: "2.1K", desc: "Highest friction coefficient (0.89) on hardwood.", image: shoeImages.kd18 },
    { brand: "Nike", filter: "nike", name: "Book 2", price: "$145", rating: 4.7, reviews: "1.9K", desc: "Booker's refined low-cut with Cushlon 3.0 + Zoom Air.", image: shoeImages.book2 },
    { brand: "Nike", filter: "nike", name: "G.T. Cut 3", price: "$190", rating: 4.8, reviews: "2.3K", desc: "First Nike shoe with full-length ZoomX. Explosive.", image: shoeImages.gtcut3 },
    { brand: "Nike", filter: "nike", name: "Sabrina 3", price: "$135", rating: 4.7, reviews: "1.6K", desc: "Pleated cable lockdown. NBA + WNBA favorite.", image: shoeImages.sabrina3 },
    { brand: "Converse", filter: "nike", name: "SHAI 001", price: "$130", rating: 4.8, reviews: "3.2K", desc: "MVP's first sig. Zipper closure, CX foam.", image: shoeImages.shai001 },
    { brand: "Adidas", filter: "adidas", name: "Anthony Edwards AE 2", price: "$100", rating: 4.9, reviews: "3.5K", desc: "Lightstrike + Boost combo. All-Star worn.", image: shoeImages.ae2 },
    { brand: "Adidas", filter: "adidas", name: "Harden Vol. 10", price: "$160", rating: 4.5, reviews: "1.4K", desc: "Harden's 10th sig with full Boost cushioning.", image: shoeImages.harden10 },
    { brand: "Adidas", filter: "adidas", name: "D.O.N. Issue #7", price: "$120", rating: 4.6, reviews: "1.2K", desc: "Donovan Mitchell's best. Radial traction + Lightstrike Pro.", image: shoeImages.don7 },
    { brand: "Puma", filter: "puma", name: "Scoot Zeros II", price: "$130", rating: 4.6, reviews: "1.3K", desc: "Scoot Henderson's NITROFOAM nitrogen-infused sig.", image: shoeImages.scoot2 },
    { brand: "Puma", filter: "puma", name: "All-Pro NITRO 2", price: "$130", rating: 4.4, reviews: "920", desc: "NITRO SQD foam for quick cuts and lateral moves.", image: shoeImages.allpro2 },
    { brand: "Puma", filter: "puma", name: "MB.04", price: "$135", rating: 4.5, reviews: "1.1K", desc: "LaMelo's wildest NITRO foam design yet.", image: shoeImages.mb04 },
    { brand: "New Balance", filter: "nb", name: "TWO WXY v5", price: "$120", rating: 4.7, reviews: "1.3K", desc: "FuelCell + Fresh Foam X. Best bang-for-buck.", image: shoeImages.twowxy },
    { brand: "Under Armour", filter: "ua", name: "Curry 12", price: "$140", rating: 4.8, reviews: "2.2K", desc: "Dual-density UA Flow. Light, bouncy, grippy.", image: shoeImages.curry12 },
    { brand: "Jordan", filter: "jordan", name: "Air Jordan 39", price: "$210", rating: 4.8, reviews: "2.4K", desc: "Formula 23 foam + carbon fiber plate.", image: shoeImages.jordan39 },
    { brand: "Jordan", filter: "jordan", name: "Luka 3", price: "$140", rating: 4.6, reviews: "1.5K", desc: "Designed for Luka's signature step-back game.", image: shoeImages.luka3 },
    { brand: "Jordan", filter: "jordan", name: "Tatum 3", price: "$130", rating: 4.5, reviews: "1.2K", desc: "Jayson Tatum's lightweight signature shoe.", image: shoeImages.tatum3 },
    { brand: "ANTA", filter: "other", name: "KAI 2 (Kyrie)", price: "$125", rating: 4.7, reviews: "1.8K", desc: "Kyrie's bouncy, reactive sig with premium traction.", image: shoeImages.kai2 },
];

let displayCount = 8;
let currentFilter = "all";

// --- DOM Ready ---
document.addEventListener("DOMContentLoaded", () => {
    initNavbar();
    initThemeToggle();
    initHeroStats();
    initTrending();
    initNews();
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

// --- Trending Section ---
function initTrending() {
    const grid = document.getElementById("trendingGrid");
    if (!grid) return;

    grid.innerHTML = trendingShoes.map((shoe) => `
        <div class="trending-card ${shoe.featured ? 'featured' : ''}" data-tilt>
            <div class="card-badge ${shoe.badgeClass}">${shoe.badge}</div>
            <div class="card-image">
                <img src="${shoe.image}" alt="${shoe.name}" class="shoe-img" loading="lazy">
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
        </div>
    `).join("");
}

// --- News Section ---
function initNews() {
    const grid = document.getElementById("newsGrid");
    if (!grid) return;

    grid.innerHTML = newsArticles.map((article, i) => `
        <article class="news-card ${i === 0 ? 'news-featured' : ''}">
            <div class="news-image">
                <img src="${article.image}" alt="${article.title}" loading="lazy">
                <div class="news-category ${article.hot ? 'news-hot' : ''}">${article.category}</div>
            </div>
            <div class="news-content">
                <span class="news-date">${article.date}</span>
                <h3 class="news-title">${article.title}</h3>
                <p class="news-summary">${article.summary}</p>
                <a href="#" class="news-link">Read More &rarr;</a>
            </div>
        </article>
    `).join("");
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
                <img src="${shoe.image}" alt="${shoe.name}" class="shoe-img" loading="lazy">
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
        ".trending-card, .tech-card, .review-card, .newsletter-card, .section-header, .news-card"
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
