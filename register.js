// =========================================================
// WORKDIN — Worker Registration Logic (register.js)
// =========================================================

const form = document.getElementById("workerForm");
const nameInput = document.getElementById("name");
const professionInput = document.getElementById("profession");
const locationInput = document.getElementById("location");
const phoneInput = document.getElementById("phone");
const whatsappInput = document.getElementById("whatsapp");
const sameAsMobile = document.getElementById("sameAsMobile");
const aboutInput = document.getElementById("about");
const passwordInput = document.getElementById("password");
const togglePasswordBtn = document.getElementById("togglePasswordBtn");

const imageInput = document.getElementById("image");
const previewImage = document.getElementById("previewImage");
const clearPhotoBtn = document.getElementById("clearPhotoBtn");
const submitRegisterBtn = document.getElementById("submitRegisterBtn");
const quickProfChips = document.querySelectorAll("#quickProfChips .chip-btn");

let profileImage = "";

previewImage.src = DEFAULT_AVATAR_SVG;

quickProfChips.forEach((chip) => {
    chip.addEventListener("click", () => {
        professionInput.value = chip.dataset.prof;
        quickProfChips.forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        clearFieldError(professionInput, "errProfession");
    });
});

function syncWhatsappField() {
    if (sameAsMobile.checked) {
        whatsappInput.value = phoneInput.value.replace(/\D/g, "").slice(0, 10);
        whatsappInput.readOnly = true;
    } else {
        whatsappInput.readOnly = false;
    }
}

phoneInput.addEventListener("input", () => {
    phoneInput.value = phoneInput.value.replace(/\D/g, "").slice(0, 10);
    syncWhatsappField();
});

whatsappInput.addEventListener("input", () => {
    whatsappInput.value = whatsappInput.value.replace(/\D/g, "").slice(0, 10);
});

sameAsMobile.addEventListener("change", syncWhatsappField);
syncWhatsappField();

togglePasswordBtn.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    togglePasswordBtn.innerHTML = isHidden
        ? '<i class="fa-regular fa-eye-slash"></i>'
        : '<i class="fa-regular fa-eye"></i>';
});

imageInput.addEventListener("change", async function () {
    const file = this.files[0];
    if (!file) return;

    try {
        profileImage = await compressImageFile(file, 520, 0.8);
        previewImage.src = profileImage;
        clearPhotoBtn.style.display = "inline-flex";
    } catch (err) {
        console.error(err);
        showToast(t("toast_reg_fail"), "error");
    }
});

clearPhotoBtn.addEventListener("click", () => {
    profileImage = "";
    imageInput.value = "";
    previewImage.src = DEFAULT_AVATAR_SVG;
    clearPhotoBtn.style.display = "none";
});

function setFieldError(inputEl, errId, msg) {
    inputEl.classList.add("is-invalid");
    const errEl = document.getElementById(errId);
    if (errEl) errEl.textContent = msg;
}

function clearFieldError(inputEl, errId) {
    inputEl.classList.remove("is-invalid");
    const errEl = document.getElementById(errId);
    if (errEl) errEl.textContent = "";
}

[
    [nameInput, "errName"],
    [professionInput, "errProfession"],
    [locationInput, "errLocation"],
    [phoneInput, "errPhone"],
    [whatsappInput, "errWhatsapp"],
    [passwordInput, "errPassword"]
].forEach(([el, errId]) => {
    el.addEventListener("input", () => clearFieldError(el, errId));
});

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const profession = professionInput.value.trim();
    const location = locationInput.value.trim();
    const phone = phoneInput.value.trim();
    const whatsapp = sameAsMobile.checked ? phone : whatsappInput.value.trim();
    const about = aboutInput.value.trim();
    const password = passwordInput.value.trim();

    let valid = true;

    if (!name) {
        setFieldError(nameInput, "errName", t("err_name"));
        valid = false;
    }
    if (!profession) {
        setFieldError(professionInput, "errProfession", t("err_prof"));
        valid = false;
    }
    if (!location) {
        setFieldError(locationInput, "errLocation", t("err_loc"));
        valid = false;
    }
    if (!/^\d{10}$/.test(phone)) {
        setFieldError(phoneInput, "errPhone", t("err_phone"));
        valid = false;
    }
    if (!/^\d{10}$/.test(whatsapp)) {
        setFieldError(whatsappInput, "errWhatsapp", t("err_wa"));
        valid = false;
    }
    if (password.length < 4) {
        setFieldError(passwordInput, "errPassword", t("err_pwd_len"));
        valid = false;
    }

    if (!valid) {
        showToast(t("toast_fix_fields"), "error");
        return;
    }

    submitRegisterBtn.disabled = true;

    const safeName = name.replace(/"/g, "");
    const safeProf = profession.replace(/"/g, "");
    const { data: existingWorkers, error: checkError } = await db
        .from("workers")
        .select("id")
        .or(`phone.eq.${phone},and(name.eq."${safeName}",profession.eq."${safeProf}")`);

    if (checkError) {
        console.error(checkError);
        submitRegisterBtn.disabled = false;
        showToast(t("err_conn_title"), "error");
        return;
    }

    if (existingWorkers && existingWorkers.length > 0) {
        submitRegisterBtn.disabled = false;
        showToast(t("toast_dup_worker"), "error");
        return;
    }

    const { data: inserted, error } = await db
        .from("workers")
        .insert([
            {
                name,
                profession,
                phone,
                whatsapp,
                location,
                about,
                password,
                photo: profileImage,
                gallery: [],
                rating: 0,
                reviews: [],
                verified: false,
                createdat: new Date().toISOString()
            }
        ])
        .select("id");

    submitRegisterBtn.disabled = false;

    if (error) {
        console.error(error);
        showToast(t("toast_reg_fail"), "error");
        return;
    }

    const newId = inserted && inserted[0] ? inserted[0].id : null;
    if (newId) {
        localStorage.setItem("workdin_account_id", String(newId));
        localStorage.setItem("selectedWorker", String(newId));
    }

    showToast(t("toast_reg_ok"), "success");

    form.reset();
    previewImage.src = DEFAULT_AVATAR_SVG;
    profileImage = "";
    clearPhotoBtn.style.display = "none";

    setTimeout(() => {
        if (newId) {
            window.location.href = `profile.html?id=${encodeURIComponent(newId)}`;
        } else {
            window.location.href = "index.html";
        }
    }, 900);
});
