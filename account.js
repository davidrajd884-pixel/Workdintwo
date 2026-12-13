// =========================================================
// WORKDIN — My Account Dashboard Logic (account.js)
// =========================================================

let accountWorker = null;

const loginView = document.getElementById("loginView");
const dashboardView = document.getElementById("dashboardView");

const loginForm = document.getElementById("loginForm");
const loginPhone = document.getElementById("loginPhone");
const loginPassword = document.getElementById("loginPassword");
const loginBtn = document.getElementById("loginBtn");

// Sidebar & Tabs
const dashAvatar = document.getElementById("dashAvatar");
if (dashAvatar) dashAvatar.src = DEFAULT_AVATAR_SVG;
const dashName = document.getElementById("dashName");
const dashProfession = document.getElementById("dashProfession");
const viewPublicProfileLink = document.getElementById("viewPublicProfileLink");
const signOutBtn = document.getElementById("signOutBtn");
const tabButtons = document.querySelectorAll(".account-tab-btn");
const tabPanels = document.querySelectorAll(".account-panel");

// Edit Profile Form
const editProfileForm = document.getElementById("editProfileForm");
const acctPhotoPreview = document.getElementById("acctPhotoPreview");
const acctPhotoInput = document.getElementById("acctPhotoInput");
const acctName = document.getElementById("acctName");
const acctProfession = document.getElementById("acctProfession");
const acctPhone = document.getElementById("acctPhone");
const acctWhatsapp = document.getElementById("acctWhatsapp");
const acctLocation = document.getElementById("acctLocation");
const acctJobs = document.getElementById("acctJobs");
const acctAbout = document.getElementById("acctAbout");
const saveProfileBtn = document.getElementById("saveProfileBtn");

// Gallery
const acctGalleryInput = document.getElementById("acctGalleryInput");
const acctGalleryGrid = document.getElementById("acctGalleryGrid");
const acctLightbox = document.getElementById("acctLightbox");
const acctLightboxImg = document.getElementById("acctLightboxImg");
const closeAcctLightbox = document.getElementById("closeAcctLightbox");

// Reviews
const acctRatingVal = document.getElementById("acctRatingVal");
const acctRatingStars = document.getElementById("acctRatingStars");
const acctReviewCount = document.getElementById("acctReviewCount");
const acctReviewsList = document.getElementById("acctReviewsList");

// Security & Delete
const changePasswordForm = document.getElementById("changePasswordForm");
const currentPwd = document.getElementById("currentPwd");
const newPwd = document.getElementById("newPwd");
const openDeleteAccountBtn = document.getElementById("openDeleteAccountBtn");
const acctDeleteModal = document.getElementById("acctDeleteModal");
const closeAcctDeleteModal = document.getElementById("closeAcctDeleteModal");
const cancelAcctDeleteBtn = document.getElementById("cancelAcctDeleteBtn");
const confirmAcctDeleteBtn = document.getElementById("confirmAcctDeleteBtn");

tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        tabButtons.forEach((b) => b.classList.remove("active"));
        tabPanels.forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        const target = document.getElementById(btn.dataset.tab);
        if (target) target.classList.add("active");
    });
});

async function initAccount() {
    const savedId = localStorage.getItem("workdin_account_id");
    if (!savedId) {
        showLoginView();
        return;
    }

    const { data, error } = await db
        .from("workers")
        .select("*")
        .eq("id", savedId)
        .single();

    if (error || !data) {
        localStorage.removeItem("workdin_account_id");
        showLoginView();
        return;
    }

    accountWorker = normalizeWorker(data);
    showDashboardView();
}

function normalizeWorker(data) {
    return {
        ...data,
        gallery: Array.isArray(data.gallery) ? data.gallery : [],
        reviews: Array.isArray(data.reviews) ? data.reviews : [],
        rating: Number(data.rating || 0),
        completedjobs: Number(data.completedjobs || 0)
    };
}

function showLoginView() {
    loginView.style.display = "block";
    dashboardView.style.display = "none";
}

function showDashboardView() {
    loginView.style.display = "none";
    dashboardView.style.display = "grid";
    populateDashboard();
}

function populateDashboard() {
    if (!accountWorker) return;
    const photo = getWorkerPhoto(accountWorker.photo);
    dashAvatar.src = photo;
    dashAvatar.onerror = () => (dashAvatar.src = DEFAULT_AVATAR_SVG);
    dashName.textContent = accountWorker.name || "Worker";
    dashProfession.textContent = translateProfession(accountWorker.profession || "Skilled Worker");
    viewPublicProfileLink.href = `profile.html?id=${encodeURIComponent(accountWorker.id)}`;
    viewPublicProfileLink.addEventListener("click", () => {
        localStorage.setItem("selectedWorker", String(accountWorker.id));
    });

    acctPhotoPreview.src = photo;
    acctPhotoPreview.onerror = () => (acctPhotoPreview.src = DEFAULT_AVATAR_SVG);
    acctName.value = accountWorker.name || "";
    acctProfession.value = accountWorker.profession || "";
    acctPhone.value = accountWorker.phone || "";
    acctWhatsapp.value = accountWorker.whatsapp || "";
    acctLocation.value = accountWorker.location || "";
    acctJobs.value = accountWorker.completedjobs || 0;
    acctAbout.value = accountWorker.about || "";

    renderAccountGallery();
    renderAccountReviews();
}

loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const phone = loginPhone.value.replace(/\D/g, "").trim();
    const pwd = loginPassword.value;

    if (!/^\d{10}$/.test(phone)) {
        showToast(t("err_phone"), "error");
        return;
    }

    loginBtn.disabled = true;

    const { data, error } = await db
        .from("workers")
        .select("*")
        .eq("phone", phone)
        .limit(1);

    loginBtn.disabled = false;

    if (error || !data || data.length === 0) {
        showToast(t("err_conn_title"), "error");
        return;
    }

    const found = data[0];
    if (found.password !== pwd) {
        showToast(t("toast_pwd_wrong"), "error");
        return;
    }

    accountWorker = normalizeWorker(found);
    localStorage.setItem("workdin_account_id", String(accountWorker.id));
    localStorage.setItem("selectedWorker", String(accountWorker.id));
    showDashboardView();
});

signOutBtn.addEventListener("click", () => {
    localStorage.removeItem("workdin_account_id");
    accountWorker = null;
    loginForm.reset();
    showLoginView();
    showToast(t("toast_signed_out"), "info");
});

acctPhotoInput.addEventListener("change", async function () {
    const file = this.files[0];
    if (!file) return;

    try {
        const compressed = await compressImageFile(file, 520, 0.8);
        acctPhotoPreview.src = compressed;
        accountWorker.photo = compressed;

        const { error } = await db
            .from("workers")
            .update({ photo: compressed })
            .eq("id", accountWorker.id);

        if (error) {
            showToast(t("err_conn_title"), "error");
            return;
        }
        dashAvatar.src = compressed;
        showToast(t("toast_prof_updated"), "success");
    } catch (err) {
        console.error(err);
    }
    this.value = "";
});

editProfileForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const updates = {
        name: acctName.value.trim(),
        profession: acctProfession.value.trim(),
        phone: acctPhone.value.replace(/\D/g, "").trim(),
        whatsapp: acctWhatsapp.value.replace(/\D/g, "").trim(),
        location: acctLocation.value.trim(),
        completedjobs: Math.max(0, Number(acctJobs.value || 0)),
        about: acctAbout.value.trim()
    };

    if (!updates.name || !updates.profession || !updates.location) {
        showToast(t("toast_fix_fields"), "error");
        return;
    }
    if (!/^\d{10}$/.test(updates.phone) || !/^\d{10}$/.test(updates.whatsapp)) {
        showToast(t("err_phone"), "error");
        return;
    }

    saveProfileBtn.disabled = true;

    const { error } = await db
        .from("workers")
        .update(updates)
        .eq("id", accountWorker.id);

    saveProfileBtn.disabled = false;

    if (error) {
        console.error(error);
        showToast(t("err_conn_title"), "error");
        return;
    }

    Object.assign(accountWorker, updates);
    populateDashboard();
    showToast(t("toast_prof_updated"), "success");
});

function renderAccountGallery() {
    acctGalleryGrid.innerHTML = "";
    if (accountWorker.gallery.length === 0) {
        acctGalleryGrid.innerHTML = `<p style="color:var(--text-muted); grid-column:1/-1;">${escapeHtml(t("acct_photos_empty"))}</p>`;
        return;
    }

    accountWorker.gallery.forEach((imgSrc, index) => {
        const tile = document.createElement("div");
        tile.className = "gallery-tile";

        const img = document.createElement("img");
        img.src = imgSrc;
        img.alt = "Uploaded Work Photo";
        img.loading = "lazy";
        img.addEventListener("click", () => {
            acctLightboxImg.src = imgSrc;
            acctLightbox.classList.add("open");
        });

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "gallery-remove-btn";
        delBtn.title = "Remove photo";
        delBtn.innerHTML = `<i class="fa-solid fa-trash"></i>`;
        delBtn.addEventListener("click", async (e) => {
            e.stopPropagation();
            const updatedGallery = accountWorker.gallery.filter((_, i) => i !== index);
            const { error } = await db
                .from("workers")
                .update({ gallery: updatedGallery })
                .eq("id", accountWorker.id);

            if (error) {
                showToast(t("err_conn_title"), "error");
                return;
            }
            accountWorker.gallery = updatedGallery;
            renderAccountGallery();
            showToast(t("toast_photo_removed"), "info");
        });

        tile.appendChild(img);
        tile.appendChild(delBtn);
        acctGalleryGrid.appendChild(tile);
    });
}

acctGalleryInput.addEventListener("change", async function () {
    const files = [...this.files];
    if (files.length === 0) return;

    showToast(t("toast_photos_uploading"), "info");
    const newPhotos = [...accountWorker.gallery];

    for (const file of files) {
        try {
            const compressed = await compressImageFile(file, 960, 0.8);
            newPhotos.push(compressed);
        } catch (err) {
            console.error(err);
        }
    }

    const { error } = await db
        .from("workers")
        .update({ gallery: newPhotos })
        .eq("id", accountWorker.id);

    this.value = "";

    if (error) {
        console.error(error);
        showToast(t("err_conn_title"), "error");
        return;
    }

    accountWorker.gallery = newPhotos;
    renderAccountGallery();
    showToast(t("toast_photos_ok"), "success");
});

closeAcctLightbox.addEventListener("click", () => acctLightbox.classList.remove("open"));
acctLightbox.addEventListener("click", (e) => {
    if (e.target === acctLightbox) acctLightbox.classList.remove("open");
});

function renderAccountReviews() {
    const reviews = accountWorker.reviews;
    const total = reviews.length;
    const avg = total > 0 || accountWorker.rating > 0 ? Number(accountWorker.rating).toFixed(1) : "0.0";

    acctRatingVal.textContent = avg;
    acctReviewCount.textContent =
        total === 1
            ? t("profile_reviews_label_one")
            : t("profile_reviews_label_many", { n: total });

    const rounded = Math.round(Number(accountWorker.rating || 0));
    acctRatingStars.innerHTML = Array.from({ length: 5 })
        .map((_, idx) =>
            idx < rounded
                ? '<i class="fa-solid fa-star"></i>'
                : '<i class="fa-regular fa-star"></i>'
        )
        .join("");

    const counts = [0, 0, 0, 0, 0];
    reviews.forEach((r) => {
        const idx = Math.min(5, Math.max(1, Math.round(Number(r.rating || 5)))) - 1;
        counts[idx]++;
    });

    [1, 2, 3, 4, 5].forEach((star) => {
        const bar = document.getElementById(`acctBar${star}`);
        if (bar) {
            bar.style.width = total > 0 ? `${(counts[star - 1] / total) * 100}%` : "0%";
        }
    });

    acctReviewsList.innerHTML = "";
    if (total === 0) {
        acctReviewsList.innerHTML = `<p style="color:var(--text-muted); padding:20px; background:var(--bg); border-radius:16px; text-align:center;">${escapeHtml(t("acct_reviews_empty"))}</p>`;
        return;
    }

    [...reviews].reverse().forEach((review) => {
        const card = document.createElement("div");
        card.className = "review-card";
        const safeName = review.name && review.name.trim() ? review.name.trim() : "Anonymous";
        const rRounded = Math.round(Number(review.rating || 0));
        const starsHtml = Array.from({ length: 5 })
            .map((_, idx) =>
                idx < rRounded
                    ? '<i class="fa-solid fa-star"></i>'
                    : '<i class="fa-regular fa-star"></i>'
            )
            .join("");

        card.innerHTML = `
            <div class="review-head">
                <div class="review-avatar">${escapeHtml(safeName.charAt(0).toUpperCase())}</div>
                <div>
                    <h4 style="font-size:15.5px; font-weight:700; color:var(--black);">${escapeHtml(safeName)}</h4>
                    <span style="font-size:12.5px; color:var(--text-muted);">${escapeHtml(review.date || "")}</span>
                </div>
                <div style="margin-left:auto; color:var(--gold); font-size:13.5px;">${starsHtml}</div>
            </div>
            <p style="font-size:14.5px; color:var(--text); line-height:1.6;">${escapeHtml(review.comment || "")}</p>
        `;
        acctReviewsList.appendChild(card);
    });
}

changePasswordForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (currentPwd.value !== accountWorker.password) {
        showToast(t("toast_pwd_wrong"), "error");
        return;
    }
    const updatedPassword = newPwd.value.trim();
    if (updatedPassword.length < 4) {
        showToast(t("err_pwd_len"), "error");
        return;
    }

    const { error } = await db
        .from("workers")
        .update({ password: updatedPassword })
        .eq("id", accountWorker.id);

    if (error) {
        showToast(t("err_conn_title"), "error");
        return;
    }

    accountWorker.password = updatedPassword;
    changePasswordForm.reset();
    showToast(t("toast_prof_updated"), "success");
});

openDeleteAccountBtn.addEventListener("click", () => {
    acctDeleteModal.classList.add("open");
});

function closeDeleteModal() {
    acctDeleteModal.classList.remove("open");
}

closeAcctDeleteModal.addEventListener("click", closeDeleteModal);
cancelAcctDeleteBtn.addEventListener("click", closeDeleteModal);
acctDeleteModal.addEventListener("click", (e) => {
    if (e.target === acctDeleteModal) closeDeleteModal();
});

confirmAcctDeleteBtn.addEventListener("click", async () => {
    confirmAcctDeleteBtn.disabled = true;
    const { error } = await db
        .from("workers")
        .delete()
        .eq("id", accountWorker.id);

    confirmAcctDeleteBtn.disabled = false;

    if (error) {
        console.error(error);
        showToast(t("err_conn_title"), "error");
        return;
    }

    localStorage.removeItem("workdin_account_id");
    localStorage.removeItem("selectedWorker");
    showToast(t("toast_prof_deleted"), "success");
    setTimeout(() => {
        window.location.href = "index.html";
    }, 900);
});

onLanguageChange(() => {
    if (accountWorker) populateDashboard();
});

initAccount();
