// =========================================================
// WORKDIN — Worker Profile Page Logic (profile.js)
// =========================================================

let worker = null;
let pendingAction = null;

const urlParams = new URLSearchParams(window.location.search);
const paramId = urlParams.get("id");
const selectedId = paramId || localStorage.getItem("selectedWorker");

if (paramId) {
    localStorage.setItem("selectedWorker", paramId);
}

if (!selectedId) {
    window.location.href = "search.html";
}

// Elements
const profileImage = document.getElementById("profileImage");
if (profileImage) profileImage.src = DEFAULT_AVATAR_SVG;
const workerName = document.getElementById("workerName");
const workerProfession = document.getElementById("workerProfession");
const professionIcon = document.getElementById("professionIcon");
const workerAbout = document.getElementById("workerAbout");
const workerLocation = document.getElementById("workerLocation");
const workerPhone = document.getElementById("workerPhone");
const workerPhoneText = document.getElementById("workerPhoneText");
const workerWhatsapp = document.getElementById("workerWhatsapp");
const workerWhatsappLink = document.getElementById("workerWhatsappLink");
const workerWhatsappText = document.getElementById("workerWhatsappText");
const ctaCallBtn = document.getElementById("ctaCallBtn");

const workerRatingStat = document.getElementById("workerRatingStat");
const reviewCountStat = document.getElementById("reviewCountStat");
const workerRatingSummary = document.getElementById("workerRatingSummary");
const reviewCountSummary = document.getElementById("reviewCountSummary");
const ratingStars = document.getElementById("ratingStars");
const jobsCompleted = document.getElementById("jobsCompleted");
const verifiedBadge = document.getElementById("verifiedBadge");

const gallery = document.getElementById("gallery");
const galleryInput = document.getElementById("galleryInput");
const reviewsContainer = document.getElementById("reviewsContainer");
const reviewerNameInput = document.getElementById("reviewerName");
const ratingInput = document.getElementById("rating");
const reviewText = document.getElementById("reviewText");
const addReview = document.getElementById("addReview");

const bar5 = document.getElementById("bar5");
const bar4 = document.getElementById("bar4");
const bar3 = document.getElementById("bar3");
const bar2 = document.getElementById("bar2");
const bar1 = document.getElementById("bar1");

// Modals
const imageModal = document.getElementById("imageModal");
const previewImage = document.getElementById("previewImage");
const closeImage = document.getElementById("closeImage");

const passwordModal = document.getElementById("passwordModal");
const profilePassword = document.getElementById("profilePassword");
const verifyPassword = document.getElementById("verifyPassword");
const cancelPassword = document.getElementById("cancelPassword");
const cancelPasswordBtn = document.getElementById("cancelPasswordBtn");

const editModal = document.getElementById("editModal");
const editName = document.getElementById("editName");
const editProfession = document.getElementById("editProfession");
const editPhone = document.getElementById("editPhone");
const editWhatsapp = document.getElementById("editWhatsapp");
const editLocation = document.getElementById("editLocation");
const editAbout = document.getElementById("editAbout");
const editJobsCompleted = document.getElementById("editJobsCompleted");
const saveEdit = document.getElementById("saveEdit");
const closeModal = document.getElementById("closeModal");
const closeModalBtn = document.getElementById("closeModalBtn");

const deleteModal = document.getElementById("deleteModal");
const confirmDelete = document.getElementById("confirmDelete");
const cancelDelete = document.getElementById("cancelDelete");
const cancelDeleteBtn = document.getElementById("cancelDeleteBtn");

const editBtn = document.getElementById("editBtn");
const deleteBtn = document.getElementById("deleteBtn");

async function loadWorker() {
    if (!selectedId) return;

    const { data, error } = await db
        .from("workers")
        .select("*")
        .eq("id", selectedId)
        .single();

    if (error || !data) {
        console.error(error);
        showToast(t("err_conn_title"), "error");
        setTimeout(() => {
            window.location.href = "search.html";
        }, 1200);
        return;
    }

    worker = data;
    if (!Array.isArray(worker.gallery)) worker.gallery = [];
    if (!Array.isArray(worker.reviews)) worker.reviews = [];
    if (!worker.rating) worker.rating = 0;
    if (!worker.completedjobs) worker.completedjobs = 0;

    loadProfile();
}

function renderStarIcons(ratingValue) {
    const rounded = Math.round(Number(ratingValue || 0));
    return Array.from({ length: 5 })
        .map((_, idx) =>
            idx < rounded
                ? '<i class="fa-solid fa-star"></i>'
                : '<i class="fa-regular fa-star"></i>'
        )
        .join("");
}

function updateRatingDisplays() {
    if (!worker) return;
    const count = worker.reviews.length;
    const avg = count > 0 || Number(worker.rating) > 0 ? Number(worker.rating).toFixed(1) : "0.0";
    const label =
        count === 1
            ? t("profile_reviews_label_one")
            : t("profile_reviews_label_many", { n: count });

    workerRatingStat.textContent = avg;
    reviewCountStat.textContent = label;
    workerRatingSummary.textContent = avg;
    reviewCountSummary.textContent = label;
    ratingStars.innerHTML = renderStarIcons(worker.rating);
}

function loadProfile() {
    if (!worker) return;
    document.title = `${worker.name} (${translateProfession(worker.profession)}) | WORKDIN`;

    profileImage.src = getWorkerPhoto(worker.photo);
    profileImage.onerror = () => {
        profileImage.src = DEFAULT_AVATAR_SVG;
    };

    workerName.textContent = worker.name || "Worker";
    workerProfession.textContent = translateProfession(worker.profession || "Skilled Worker");
    professionIcon.className = `fa-solid ${getCategoryIcon(worker.profession)}`;
    workerAbout.textContent = worker.about || t("profile_about_empty");
    workerLocation.textContent = worker.location || "";

    const telHref = getTelHref(worker.phone);
    const waHref = getWhatsAppHref(worker.whatsapp, worker.phone);

    workerPhoneText.textContent = worker.phone || "--";
    workerPhone.href = telHref;
    ctaCallBtn.href = telHref;

    workerWhatsappText.textContent = worker.whatsapp || worker.phone || t("card_whatsapp");
    workerWhatsapp.href = waHref;
    workerWhatsappLink.href = waHref;

    jobsCompleted.textContent = `${worker.completedjobs}+`;
    verifiedBadge.style.display = worker.verified ? "inline-flex" : "none";

    updateRatingDisplays();
    loadGallery();
    loadReviews();
    updateRatingBars();
}

// GALLERY
function loadGallery() {
    gallery.innerHTML = "";

    if (!worker.gallery || worker.gallery.length === 0) {
        gallery.innerHTML = `<p style="color:var(--text-muted); grid-column:1/-1;">${escapeHtml(t("profile_gallery_empty"))}</p>`;
        return;
    }

    worker.gallery.forEach((image) => {
        const tile = document.createElement("div");
        tile.className = "gallery-tile";

        const img = document.createElement("img");
        img.src = image;
        img.alt = "Worker Previous Work";
        img.loading = "lazy";

        tile.addEventListener("click", () => {
            previewImage.src = image;
            imageModal.classList.add("open");
        });

        tile.appendChild(img);
        gallery.appendChild(tile);
    });
}

closeImage.addEventListener("click", () => imageModal.classList.remove("open"));
imageModal.addEventListener("click", (e) => {
    if (e.target === imageModal) imageModal.classList.remove("open");
});

galleryInput.addEventListener("change", async function () {
    const files = [...this.files];
    if (files.length === 0) return;

    showToast(t("toast_photos_uploading"), "info");

    for (const file of files) {
        try {
            const compressed = await compressImageFile(file, 960, 0.8);
            worker.gallery.push(compressed);
        } catch (err) {
            console.error(err);
        }
    }

    await saveGallery();
    loadGallery();
    this.value = "";
});

async function saveGallery() {
    const { error } = await db
        .from("workers")
        .update({ gallery: worker.gallery })
        .eq("id", worker.id);

    if (error) {
        console.error(error);
        showToast(t("toast_reg_fail"), "error");
        return;
    }
    showToast(t("toast_photos_ok"), "success");
}

// REVIEWS
function loadReviews() {
    reviewsContainer.innerHTML = "";

    if (!worker.reviews || worker.reviews.length === 0) {
        reviewsContainer.innerHTML = `<p style="color:var(--text-muted); padding:20px; background:var(--bg); border-radius:16px; text-align:center;">${escapeHtml(t("profile_reviews_empty"))}</p>`;
        updateRatingDisplays();
        return;
    }

    [...worker.reviews].reverse().forEach((review) => {
        const card = document.createElement("div");
        card.className = "review-card";

        const safeName = review.name && review.name.trim() ? review.name.trim() : "Anonymous";
        const initial = safeName.charAt(0).toUpperCase();

        card.innerHTML = `
            <div class="review-head">
                <div class="review-avatar">${escapeHtml(initial)}</div>
                <div>
                    <h4 style="font-size:15.5px; font-weight:700; color:var(--black);">${escapeHtml(safeName)}</h4>
                    <span style="font-size:12.5px; color:var(--text-muted);">${escapeHtml(review.date || "")}</span>
                </div>
                <div style="margin-left:auto; color:var(--gold); font-size:13.5px;">
                    ${renderStarIcons(review.rating)}
                </div>
            </div>
            <p style="font-size:14.5px; color:var(--text); line-height:1.6;">${escapeHtml(review.comment || "")}</p>
        `;

        reviewsContainer.appendChild(card);
    });

    updateRatingDisplays();
}

function updateRatingBars() {
    const total = worker.reviews.length;
    const bars = [bar1, bar2, bar3, bar4, bar5];

    if (total === 0) {
        bars.forEach((b) => (b.style.width = "0%"));
        return;
    }

    const counts = [0, 0, 0, 0, 0];
    worker.reviews.forEach((r) => {
        const idx = Math.min(5, Math.max(1, Math.round(Number(r.rating || 5)))) - 1;
        counts[idx]++;
    });

    bars.forEach((b, idx) => {
        b.style.width = `${(counts[idx] / total) * 100}%`;
    });
}

addReview.addEventListener("click", async () => {
    const comment = reviewText.value.trim();
    const rating = Number(ratingInput.value);
    const reviewer = reviewerNameInput.value.trim() || "Anonymous";

    if (!comment) {
        showToast(t("toast_rev_empty"), "error");
        reviewText.focus();
        return;
    }

    addReview.disabled = true;

    const updatedReviews = [
        ...worker.reviews,
        {
            name: reviewer,
            comment,
            rating,
            date: new Date().toLocaleDateString()
        }
    ];

    const updatedRating =
        updatedReviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) /
        updatedReviews.length;

    const { error } = await db
        .from("workers")
        .update({
            reviews: updatedReviews,
            rating: updatedRating
        })
        .eq("id", worker.id);

    addReview.disabled = false;

    if (error) {
        console.error(error);
        showToast(t("err_conn_title"), "error");
        return;
    }

    worker.reviews = updatedReviews;
    worker.rating = updatedRating;

    reviewText.value = "";
    reviewerNameInput.value = "";
    ratingInput.value = "5";

    loadReviews();
    updateRatingBars();
    showToast(t("toast_rev_ok"), "success");
});

// PASSWORD + EDIT + DELETE
editBtn.addEventListener("click", () => {
    pendingAction = "edit";
    profilePassword.value = "";
    passwordModal.classList.add("open");
    profilePassword.focus();
});

deleteBtn.addEventListener("click", () => {
    pendingAction = "delete";
    profilePassword.value = "";
    passwordModal.classList.add("open");
    profilePassword.focus();
});

function closePasswordModal() {
    passwordModal.classList.remove("open");
}

cancelPassword.addEventListener("click", closePasswordModal);
cancelPasswordBtn.addEventListener("click", closePasswordModal);

verifyPassword.addEventListener("click", () => {
    if (profilePassword.value !== worker.password) {
        showToast(t("toast_pwd_wrong"), "error");
        return;
    }

    closePasswordModal();

    if (pendingAction === "edit") {
        openEditModal();
    } else if (pendingAction === "delete") {
        deleteModal.classList.add("open");
    }
});

function openEditModal() {
    editName.value = worker.name || "";
    editProfession.value = worker.profession || "";
    editPhone.value = worker.phone || "";
    editWhatsapp.value = worker.whatsapp || "";
    editLocation.value = worker.location || "";
    editAbout.value = worker.about || "";
    editJobsCompleted.value = worker.completedjobs || 0;
    editModal.classList.add("open");
}

function closeEditModal() {
    editModal.classList.remove("open");
}

closeModal.addEventListener("click", closeEditModal);
closeModalBtn.addEventListener("click", closeEditModal);

saveEdit.addEventListener("click", async () => {
    const updated = {
        name: editName.value.trim(),
        profession: editProfession.value.trim(),
        phone: editPhone.value.trim(),
        whatsapp: editWhatsapp.value.trim(),
        location: editLocation.value.trim(),
        about: editAbout.value.trim(),
        completedjobs: Math.max(0, Number(editJobsCompleted.value || 0))
    };

    if (!updated.name || !updated.profession || !updated.phone || !updated.location) {
        showToast(t("toast_fix_fields"), "error");
        return;
    }

    saveEdit.disabled = true;
    const { error } = await db
        .from("workers")
        .update(updated)
        .eq("id", worker.id);

    saveEdit.disabled = false;

    if (error) {
        console.error(error);
        showToast(t("err_conn_title"), "error");
        return;
    }

    Object.assign(worker, updated);
    closeEditModal();
    loadProfile();
    showToast(t("toast_prof_updated"), "success");
});

function closeDeleteModal() {
    deleteModal.classList.remove("open");
}

cancelDelete.addEventListener("click", closeDeleteModal);
cancelDeleteBtn.addEventListener("click", closeDeleteModal);

confirmDelete.addEventListener("click", async () => {
    confirmDelete.disabled = true;
    const { error } = await db
        .from("workers")
        .delete()
        .eq("id", worker.id);

    confirmDelete.disabled = false;

    if (error) {
        console.error(error);
        showToast(t("err_conn_title"), "error");
        return;
    }

    localStorage.removeItem("selectedWorker");
    if (localStorage.getItem("workdin_account_id") === String(worker.id)) {
        localStorage.removeItem("workdin_account_id");
    }

    showToast(t("toast_prof_deleted"), "success");
    setTimeout(() => {
        window.location.href = "index.html";
    }, 900);
});

window.addEventListener("click", (e) => {
    if (e.target === editModal) closeEditModal();
    if (e.target === passwordModal) closePasswordModal();
    if (e.target === deleteModal) closeDeleteModal();
});

onLanguageChange(() => {
    if (worker) loadProfile();
});

loadWorker();
