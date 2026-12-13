// =========================================================
// WORKDIN — Shared UI Utilities, Metallic Cards & Helpers
// =========================================================

const WORKDIN_CATEGORIES = [
    { name: "Electrician", icon: "fa-bolt" },
    { name: "Plumber", icon: "fa-faucet-drip" },
    { name: "Carpenter", icon: "fa-hammer" },
    { name: "Mason", icon: "fa-trowel-bricks" },
    { name: "Painter", icon: "fa-paint-roller" },
    { name: "Welder", icon: "fa-fire-flame-curved" },
    { name: "Mechanic", icon: "fa-wrench" },
    { name: "AC Technician", icon: "fa-fan" },
    { name: "Driver", icon: "fa-car" },
    { name: "Gardener", icon: "fa-seedling" },
    { name: "Tailor", icon: "fa-scissors" },
    { name: "Cleaner", icon: "fa-broom" }
];

// Clean Gold & Black inline SVG avatar fallback
const DEFAULT_AVATAR_SVG =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
            <defs>
                <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#F5CB5C"/>
                    <stop offset="100%" stop-color="#B37E12"/>
                </linearGradient>
            </defs>
            <rect width="160" height="160" rx="32" fill="#141821"/>
            <circle cx="80" cy="60" r="28" fill="url(#g)"/>
            <path d="M32 142c0-26.5 21.5-46 48-46s48 19.5 48 46" fill="url(#g)"/>
        </svg>`
    );

function escapeHtml(value) {
    if (value === null || value === undefined) return "";
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function getWorkerPhoto(photo) {
    if (typeof photo === "string" && photo.trim() !== "") {
        return photo.trim();
    }
    return DEFAULT_AVATAR_SVG;
}

function getCleanDigits(num) {
    return String(num || "").replace(/\D/g, "");
}

function getTelHref(phone) {
    const digits = getCleanDigits(phone);
    return digits ? `tel:${digits}` : "#";
}

function getWhatsAppHref(whatsapp, fallbackPhone) {
    const digits = getCleanDigits(whatsapp || fallbackPhone);
    if (!digits) return "#";
    const normalized = digits.length === 10 ? `91${digits}` : digits;
    return `https://wa.me/${normalized}`;
}

function getCategoryIcon(profession) {
    const match = WORKDIN_CATEGORIES.find(
        (c) => c.name.toLowerCase() === String(profession || "").toLowerCase()
    );
    return match ? match.icon : "fa-screwdriver-wrench";
}

function openWorkerProfile(id) {
    if (!id && id !== 0) return;
    localStorage.setItem("selectedWorker", String(id));
    window.location.href = `profile.html?id=${encodeURIComponent(id)}`;
}

// Toast notifications
function showToast(message, type = "info") {
    let stack = document.getElementById("toastStack");
    if (!stack) {
        stack = document.createElement("div");
        stack.id = "toastStack";
        stack.className = "toast-stack";
        document.body.appendChild(stack);
    }

    const icons = {
        success: "fa-circle-check",
        error: "fa-circle-exclamation",
        info: "fa-circle-info"
    };

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="fa-solid ${icons[type] || icons.info}"></i><span>${escapeHtml(message)}</span>`;
    stack.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(-6px)";
        toast.style.transition = "all 0.25s ease";
        setTimeout(() => toast.remove(), 260);
    }, 3400);
}

// Skeleton loading cards
function renderSkeletonCards(container, count = 6) {
    if (!container) return;
    container.innerHTML = Array.from({ length: count })
        .map(
            () => `
            <div class="skeleton-card" aria-hidden="true">
                <div class="skeleton-row">
                    <div class="skeleton-box sk-avatar"></div>
                    <div style="flex:1; display:flex; flex-direction:column; gap:10px;">
                        <div class="skeleton-box sk-line med"></div>
                        <div class="skeleton-box sk-line short"></div>
                    </div>
                </div>
                <div class="skeleton-box sk-line"></div>
                <div class="skeleton-box sk-line med"></div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-top:4px;">
                    <div class="skeleton-box sk-btn"></div>
                    <div class="skeleton-box sk-btn"></div>
                </div>
                <div class="skeleton-box sk-btn"></div>
            </div>`
        )
        .join("");
}

// Elevated Gold, Silver & Obsidian Worker Card using strictly real DB fields
function createWorkerCard(worker) {
    const wrap = document.createElement("article");
    wrap.className = "worker-card-wrap reveal";

    const reviewList = Array.isArray(worker.reviews) ? worker.reviews : [];
    const reviewCount = reviewList.length;
    const ratingVal = Number(worker.rating || 0);
    const ratingDisplay = reviewCount > 0 || ratingVal > 0 ? ratingVal.toFixed(1) : t("card_new");
    const reviewLabel =
        reviewCount === 1
            ? t("card_review_one")
            : t("card_review_many", { n: reviewCount });
    const profIcon = getCategoryIcon(worker.profession);
    const profLabel = translateProfession(worker.profession || "Skilled Worker");
    const photoSrc = escapeHtml(getWorkerPhoto(worker.photo));

    const verifiedHtml = worker.verified
        ? `<span class="verified-chip"><i class="fa-solid fa-circle-check"></i> ${escapeHtml(t("card_verified"))}</span>`
        : `<span style="font-size:11.5px; color:var(--silver); font-weight:700;"><i class="fa-solid fa-shield-halved" style="color:var(--gold-bright);"></i> WORKDIN</span>`;

    const jobsVal = Number(worker.completedjobs || 0);
    const jobsHtml = jobsVal > 0
        ? `<span style="font-size:12px; font-weight:700; color:var(--gold-deep); background:rgba(244,200,87,0.16); padding:3px 9px; border-radius:999px;"><i class="fa-solid fa-briefcase"></i> ${escapeHtml(t("card_jobs", { n: jobsVal }))}</span>`
        : "";

    const aboutHtml =
        worker.about && String(worker.about).trim() !== ""
            ? `<p class="worker-desc">${escapeHtml(worker.about.trim())}</p>`
            : "";

    wrap.innerHTML = `
        <div class="worker-card">
            <div class="worker-card-banner">
                <div class="profession-badge">
                    <i class="fa-solid ${profIcon}"></i>
                    <span>${escapeHtml(profLabel)}</span>
                </div>
                ${verifiedHtml}
            </div>

            <div class="worker-card-body">
                <div class="worker-card-top">
                    <div class="worker-avatar-frame">
                        <img src="${photoSrc}" alt="${escapeHtml(worker.name || "Worker")}" loading="lazy">
                    </div>
                    <div class="worker-head-meta">
                        <h3 class="worker-name">${escapeHtml(worker.name || "Worker")}</h3>
                        ${jobsHtml}
                    </div>
                </div>

                <div class="worker-meta-line">
                    <span class="worker-location">
                        <i class="fa-solid fa-location-dot"></i>
                        <span>${escapeHtml(worker.location || "")}</span>
                    </span>
                    <span class="worker-rating-pill">
                        <i class="fa-solid fa-star"></i>
                        ${escapeHtml(ratingDisplay)}
                        <span>${escapeHtml(reviewLabel)}</span>
                    </span>
                </div>

                ${aboutHtml}

                <div class="worker-card-actions">
                    <div class="contact-row">
                        <a class="btn btn-sm btn-call" href="${escapeHtml(getTelHref(worker.phone))}">
                            <i class="fa-solid fa-phone"></i> ${escapeHtml(t("card_call"))}
                        </a>
                        <a class="btn btn-sm btn-whatsapp" target="_blank" rel="noopener" href="${escapeHtml(getWhatsAppHref(worker.whatsapp, worker.phone))}">
                            <i class="fa-brands fa-whatsapp"></i> ${escapeHtml(t("card_whatsapp"))}
                        </a>
                    </div>
                    <button type="button" class="btn btn-sm btn-primary view-profile-btn" data-worker-id="${escapeHtml(worker.id)}">
                        <i class="fa-solid fa-user"></i> ${escapeHtml(t("card_view_profile"))}
                    </button>
                </div>
            </div>
        </div>
    `;

    const avatarImg = wrap.querySelector(".worker-avatar-frame img");
    avatarImg.addEventListener(
        "error",
        () => {
            avatarImg.src = DEFAULT_AVATAR_SVG;
        },
        { once: true }
    );

    const viewBtn = wrap.querySelector(".view-profile-btn");
    viewBtn.addEventListener("click", () => openWorkerProfile(worker.id));

    return wrap;
}

// Empty search illustration in Gold, Silver & Black
function renderEmptyState(container, { title, message, showReset = false, onReset = null } = {}) {
    if (!container) return;
    const div = document.createElement("div");
    div.className = "empty-state";
    div.innerHTML = `
        <svg viewBox="0 0 180 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="20" y="22" width="110" height="84" rx="18" fill="#F3F4F7" stroke="#C8CFD9" stroke-width="2"/>
            <circle cx="55" cy="54" r="14" fill="#141821"/>
            <rect x="78" y="44" width="38" height="8" rx="4" fill="#D49E2A"/>
            <rect x="78" y="58" width="26" height="7" rx="3.5" fill="#7D8594" fill-opacity="0.45"/>
            <rect x="38" y="80" width="74" height="10" rx="5" fill="#141821" fill-opacity="0.1"/>
            <circle cx="128" cy="92" r="24" fill="#141821" stroke="#F4C857" stroke-width="4"/>
            <line x1="145" y1="109" x2="162" y2="126" stroke="#D49E2A" stroke-width="6" stroke-linecap="round"/>
            <path d="M120 92h16M128 84v16" stroke="#F4C857" stroke-width="3" stroke-linecap="round" transform="rotate(45 128 92)"/>
        </svg>
        <h3>${escapeHtml(title || t("empty_search_title"))}</h3>
        <p>${escapeHtml(message || t("empty_search_msg"))}</p>
        <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center; margin-top:6px;">
            ${showReset ? `<button type="button" class="btn btn-outline" id="emptyResetBtn"><i class="fa-solid fa-rotate-left"></i> ${escapeHtml(t("empty_reset"))}</button>` : ""}
            <a href="register.html" class="btn btn-primary"><i class="fa-solid fa-user-plus"></i> ${escapeHtml(t("empty_register"))}</a>
        </div>
    `;
    container.innerHTML = "";
    container.appendChild(div);

    if (showReset && typeof onReset === "function") {
        const resetBtn = div.querySelector("#emptyResetBtn");
        if (resetBtn) resetBtn.addEventListener("click", onReset);
    }
}

// Client-side lightweight image compression
function compressImageFile(file, maxDimension = 700, quality = 0.8) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error("Could not read file"));
        reader.onload = (e) => {
            const img = new Image();
            img.onerror = () => resolve(e.target.result);
            img.onload = () => {
                let { width, height } = img;
                if (width > maxDimension || height > maxDimension) {
                    const ratio = Math.min(maxDimension / width, maxDimension / height);
                    width = Math.round(width * ratio);
                    height = Math.round(height * ratio);
                }
                const canvas = document.createElement("canvas");
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0, width, height);
                resolve(canvas.toDataURL("image/jpeg", quality));
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    });
}

// Reveal on scroll + ripple + header scroll shadow + mobile nav toggle
let revealObserver = null;
function observeReveals() {
    const items = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
        items.forEach((el) => el.classList.add("is-visible"));
        return;
    }
    if (!revealObserver) {
        revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
        );
    }
    items.forEach((el) => revealObserver.observe(el));
}

function initSharedInteractions() {
    const header = document.querySelector(".site-header");
    if (header) {
        window.addEventListener(
            "scroll",
            () => header.classList.toggle("scrolled", window.scrollY > 12),
            { passive: true }
        );
    }

    const menuBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("primaryNavLinks");
    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("mobile-open");
            menuBtn.setAttribute("aria-expanded", String(isOpen));
            menuBtn.innerHTML = isOpen
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';
        });
    }

    document.addEventListener("click", (e) => {
        const target = e.target.closest(".btn, .category-card, .chip-btn");
        if (!target) return;
        const rect = target.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const ripple = document.createElement("span");
        ripple.className = "ripple-effect";
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
        target.appendChild(ripple);
        setTimeout(() => ripple.remove(), 580);
    });

    observeReveals();
}

document.addEventListener("DOMContentLoaded", initSharedInteractions);
