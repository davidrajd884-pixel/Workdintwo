// =========================================================
// WORKDIN — Worker Search Page Logic (search.js)
// =========================================================

let workers = [];
let searchLoaded = false;

const filterKeyword = document.getElementById("filterKeyword");
const filterProfession = document.getElementById("filterProfession");
const filterLocation = document.getElementById("filterLocation");
const locationSuggestions = document.getElementById("locationSuggestions");
const clearFiltersBtn = document.getElementById("clearFiltersBtn");
const shortcutChips = document.getElementById("shortcutChips");
const sortSelect = document.getElementById("sortSelect");
const resultsCount = document.getElementById("resultsCount");
const resultsGrid = document.getElementById("searchResultsGrid");

function readUrlFilters() {
    const params = new URLSearchParams(window.location.search);
    if (params.get("q")) filterKeyword.value = params.get("q");
    if (params.get("location")) filterLocation.value = params.get("location");
    return params.get("category") || "all";
}

function populateFilterOptions(selectedCategory) {
    const prevValue = selectedCategory || filterProfession.value || "all";
    const professionSet = new Set(WORKDIN_CATEGORIES.map((c) => c.name));
    const locationSet = new Set();

    workers.forEach((w) => {
        if (w.profession && w.profession.trim()) professionSet.add(w.profession.trim());
        if (w.location && w.location.trim()) locationSet.add(w.location.trim());
    });

    filterProfession.innerHTML = `<option value="all">${escapeHtml(t("search_all_prof"))}</option>`;
    [...professionSet].sort().forEach((prof) => {
        const opt = document.createElement("option");
        opt.value = prof;
        opt.textContent = translateProfession(prof);
        filterProfession.appendChild(opt);
    });

    if (prevValue && prevValue !== "all") {
        const match = [...filterProfession.options].find(
            (o) => o.value.toLowerCase() === prevValue.toLowerCase()
        );
        if (match) filterProfession.value = match.value;
    }

    locationSuggestions.innerHTML = "";
    [...locationSet].sort().forEach((loc) => {
        const opt = document.createElement("option");
        opt.value = loc;
        locationSuggestions.appendChild(opt);
    });

    renderShortcutChips();
}

function renderShortcutChips() {
    const current = filterProfession.value.toLowerCase();
    const chipItems = [{ name: "all", label: t("cat_all"), icon: "fa-border-all" }].concat(
        WORKDIN_CATEGORIES.map((c) => ({
            name: c.name,
            label: translateProfession(c.name),
            icon: c.icon
        }))
    );

    shortcutChips.innerHTML = "";
    chipItems.forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `chip-btn ${current === item.name.toLowerCase() ? "active" : ""}`;
        btn.innerHTML = `<i class="fa-solid ${item.icon}"></i><span>${escapeHtml(item.label)}</span>`;
        btn.addEventListener("click", () => {
            filterProfession.value = item.name;
            renderShortcutChips();
            applyFilters();
        });
        shortcutChips.appendChild(btn);
    });
}

function applyFilters() {
    if (!searchLoaded) return;

    const keyword = filterKeyword.value.trim().toLowerCase();
    const profession = filterProfession.value.trim().toLowerCase();
    const location = filterLocation.value.trim().toLowerCase();
    const sortBy = sortSelect.value;

    let filtered = workers.filter((w) => {
        const name = String(w.name || "").toLowerCase();
        const prof = String(w.profession || "").toLowerCase();
        const profTe = translateProfession(w.profession || "").toLowerCase();
        const loc = String(w.location || "").toLowerCase();
        const about = String(w.about || "").toLowerCase();

        const matchesKeyword =
            !keyword ||
            name.includes(keyword) ||
            prof.includes(keyword) ||
            profTe.includes(keyword) ||
            loc.includes(keyword) ||
            about.includes(keyword);

        const matchesProfession = profession === "all" || prof === profession;
        const matchesLocation = !location || loc.includes(location);

        return matchesKeyword && matchesProfession && matchesLocation;
    });

    filtered.sort((a, b) => {
        if (sortBy === "rating") return Number(b.rating || 0) - Number(a.rating || 0);
        if (sortBy === "reviews") {
            const rA = Array.isArray(a.reviews) ? a.reviews.length : 0;
            const rB = Array.isArray(b.reviews) ? b.reviews.length : 0;
            return rB - rA;
        }
        if (sortBy === "newest") return Number(b.id || 0) - Number(a.id || 0);
        const vDiff = Number(Boolean(b.verified)) - Number(Boolean(a.verified));
        if (vDiff !== 0) return vDiff;
        const rDiff = Number(b.rating || 0) - Number(a.rating || 0);
        if (rDiff !== 0) return rDiff;
        return Number(b.id || 0) - Number(a.id || 0);
    });

    resultsCount.textContent =
        filtered.length === 1
            ? t("results_one")
            : t("results_many", { n: filtered.length });

    resultsGrid.innerHTML = "";

    if (filtered.length === 0) {
        renderEmptyState(resultsGrid, {
            title: t("empty_search_title"),
            message: t("empty_search_msg"),
            showReset: true,
            onReset: resetAllFilters
        });
        return;
    }

    filtered.forEach((worker) => {
        resultsGrid.appendChild(createWorkerCard(worker));
    });

    observeReveals();
}

function resetAllFilters() {
    filterKeyword.value = "";
    filterProfession.value = "all";
    filterLocation.value = "";
    sortSelect.value = "recommended";
    renderShortcutChips();
    applyFilters();
}

async function initSearchPage() {
    const initialCategory = readUrlFilters();
    renderSkeletonCards(resultsGrid, 6);

    const { data, error } = await db
        .from("workers")
        .select("*")
        .order("id", { ascending: false });

    if (error) {
        console.error(error);
        resultsCount.textContent = t("err_conn_title");
        renderEmptyState(resultsGrid, {
            title: t("err_conn_title"),
            message: t("err_conn_msg")
        });
        return;
    }

    workers = data || [];
    searchLoaded = true;
    populateFilterOptions(initialCategory);
    applyFilters();
}

filterKeyword.addEventListener("input", applyFilters);
filterLocation.addEventListener("input", applyFilters);
filterProfession.addEventListener("change", () => {
    renderShortcutChips();
    applyFilters();
});
sortSelect.addEventListener("change", applyFilters);
clearFiltersBtn.addEventListener("click", resetAllFilters);

document.getElementById("searchFilterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    applyFilters();
});

onLanguageChange(() => {
    if (searchLoaded) {
        populateFilterOptions(filterProfession.value);
        applyFilters();
    }
});

initSearchPage();
