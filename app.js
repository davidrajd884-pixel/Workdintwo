// =========================================================
// WORKDIN — Home Page Logic (app.js)
// =========================================================

let allWorkers = [];
let activeCategory = "all";
let workersLoaded = false;

const workerContainer = document.getElementById("workerContainer");
const liveWorkerCount = document.getElementById("liveWorkerCount");
const featuredHeading = document.getElementById("featuredHeading");
const heroSearchForm = document.getElementById("heroSearchForm");
const searchInput = document.getElementById("searchInput");
const locationInput = document.getElementById("locationInput");
const categoryCards = document.querySelectorAll("#categoryGrid .category-card[data-category]");

async function loadWorkers() {
    renderSkeletonCards(workerContainer, 6);

    const { data, error } = await db
        .from("workers")
        .select("*")
        .order("id", { ascending: false });

    if (error) {
        console.error(error);
        renderEmptyState(workerContainer, {
            title: t("err_conn_title"),
            message: t("err_conn_msg")
        });
        return;
    }

    allWorkers = data || [];
    workersLoaded = true;

    if (liveWorkerCount) {
        liveWorkerCount.textContent = String(allWorkers.length);
    }

    renderFeaturedWorkers();
}

function getSortedFeatured(list) {
    return [...list].sort((a, b) => {
        const verifiedDiff = Number(Boolean(b.verified)) - Number(Boolean(a.verified));
        if (verifiedDiff !== 0) return verifiedDiff;
        const ratingDiff = Number(b.rating || 0) - Number(a.rating || 0);
        if (ratingDiff !== 0) return ratingDiff;
        return Number(b.id || 0) - Number(a.id || 0);
    });
}

function renderFeaturedWorkers() {
    const filtered =
        activeCategory === "all"
            ? allWorkers
            : allWorkers.filter(
                  (w) =>
                      String(w.profession || "").toLowerCase() ===
                      activeCategory.toLowerCase()
              );

    if (featuredHeading) {
        featuredHeading.textContent =
            activeCategory === "all"
                ? t("featured_title")
                : t("featured_title_cat", { cat: translateProfession(activeCategory) });
    }

    if (!workersLoaded) return;

    const displayList = getSortedFeatured(filtered).slice(0, 6);

    workerContainer.innerHTML = "";

    if (displayList.length === 0) {
        const catLabel = translateProfession(activeCategory);
        renderEmptyState(workerContainer, {
            title:
                activeCategory === "all"
                    ? t("empty_home_title")
                    : t("empty_cat_title", { cat: catLabel }),
            message:
                activeCategory === "all"
                    ? t("empty_home_msg")
                    : t("empty_cat_msg", { cat: catLabel }),
            showReset: activeCategory !== "all",
            onReset: () => selectCategory("all")
        });
        return;
    }

    displayList.forEach((worker) => {
        workerContainer.appendChild(createWorkerCard(worker));
    });

    observeReveals();
}

function selectCategory(category) {
    activeCategory = category;
    categoryCards.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.category === category);
    });
    renderFeaturedWorkers();
}

categoryCards.forEach((btn) => {
    btn.addEventListener("click", () => {
        selectCategory(btn.dataset.category);
    });
});

if (heroSearchForm) {
    heroSearchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const params = new URLSearchParams();
        const q = searchInput.value.trim();
        const loc = locationInput.value.trim();
        if (q) params.set("q", q);
        if (loc) params.set("location", loc);
        if (activeCategory !== "all") params.set("category", activeCategory);
        const qs = params.toString();
        window.location.href = qs ? `search.html?${qs}` : "search.html";
    });
}

function openProfile(id) {
    openWorkerProfile(id);
}

onLanguageChange(() => {
    renderFeaturedWorkers();
});

loadWorkers();
