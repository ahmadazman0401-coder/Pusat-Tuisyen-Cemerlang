const SITE_CONFIG = {
  // Set to true only when the site is hosted on a PHP-enabled server.
  enablePhpForm: false,
  endpoint: "submit-enquiry.php"
};

const menuButton = document.querySelector(".menu-button");
const mainNav = document.querySelector(".main-nav");

function closeMenu() {
  document.body.classList.remove("menu-open");
  mainNav?.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}

menuButton?.addEventListener("click", () => {
  const willOpen = !mainNav.classList.contains("open");
  mainNav.classList.toggle("open", willOpen);
  document.body.classList.toggle("menu-open", willOpen);
  menuButton.setAttribute("aria-expanded", String(willOpen));
});

mainNav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.querySelectorAll(".schedule-row").forEach((row) => {
      row.hidden = filter !== "all" && row.dataset.category !== filter;
    });
  });
});

document.querySelectorAll(".accordion details").forEach((detail) => {
  detail.addEventListener("toggle", () => {
    if (!detail.open) return;
    document.querySelectorAll(".accordion details").forEach((other) => {
      if (other !== detail) other.open = false;
    });
  });
});

const form = document.querySelector("#enquiry-form");
const formStatus = document.querySelector("#form-status");

function setFieldError(field, message = "") {
  const label = field.closest("label");
  if (!label) return;
  label.classList.toggle("has-error", Boolean(message));
  const error = label.querySelector(".field-error");
  if (error) error.textContent = message;
  field.setAttribute("aria-invalid", String(Boolean(message)));
}

function validateForm(currentForm) {
  let valid = true;
  currentForm.querySelectorAll("[required]").forEach((field) => {
    let message = "";
    if (field.type === "checkbox" && !field.checked) {
      message = "Sila tandakan persetujuan ini.";
    } else if (field.type !== "checkbox" && !field.value.trim()) {
      message = "Ruangan ini diperlukan.";
    } else if (field.name === "phone" && !/^[0-9+()\s-]{8,18}$/.test(field.value.trim())) {
      message = "Masukkan nombor telefon yang sah.";
    }
    setFieldError(field, message);
    if (message) valid = false;
  });
  return valid;
}

form?.querySelectorAll("input, select, textarea").forEach((field) => {
  field.addEventListener("input", () => setFieldError(field));
  field.addEventListener("change", () => setFieldError(field));
});

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  formStatus.classList.remove("error");
  formStatus.textContent = "";

  if (!validateForm(form)) {
    formStatus.classList.add("error");
    formStatus.textContent = "Sila semak ruangan yang ditandakan.";
    form.querySelector(".has-error input, .has-error select")?.focus();
    return;
  }

  const submitButton = form.querySelector("button[type='submit']");
  const originalLabel = submitButton.innerHTML;
  submitButton.disabled = true;
  submitButton.textContent = "Sedang memproses…";

  if (!SITE_CONFIG.enablePhpForm) {
    await new Promise((resolve) => window.setTimeout(resolve, 500));
    formStatus.textContent = "Terima kasih! Borang demonstrasi berjaya disahkan, tetapi maklumat belum dihantar.";
    form.reset();
    submitButton.disabled = false;
    submitButton.innerHTML = originalLabel;
    return;
  }

  try {
    const response = await fetch(SITE_CONFIG.endpoint, {
      method: "POST",
      headers: { "Accept": "application/json" },
      body: new FormData(form)
    });
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error(result.message || "Penghantaran gagal.");
    formStatus.textContent = result.message;
    form.reset();
  } catch (error) {
    formStatus.classList.add("error");
    formStatus.textContent = error.message || "Maaf, pertanyaan tidak dapat dihantar. Sila cuba lagi.";
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = originalLabel;
  }
});

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());
