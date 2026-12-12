// ===== Magic Mantra Mugs — shared site behavior =====

document.addEventListener("DOMContentLoaded", () => {
  initNavToggle();
  initCart();
  initMantraRotator();
  initScrollReveal();
  initFaq();
  initContactForm();
  initNewsletterForm();
  initShopFilters();
  initMugReveal();
});

// Mobile nav

function initNavToggle() {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (!toggle || !links) return;
  toggle.addEventListener("click", () => {
    links.classList.toggle("open");
  });
}

// Buy buttons — each opens that product's checkout link from js/payment-links.js

function getPaymentLink(product) {
  const links = window.PAYMENT_LINKS || {};
  const url = (links[product] || "").trim();
  return /^https:\/\//.test(url) ? url : "";
}

function initCart() {
  document.querySelectorAll(".add-btn").forEach((btn) => {
    const name = btn.dataset.product || "Mug";
    const url = getPaymentLink(name);

    if (url) {
      btn.textContent = "Buy Now";
      btn.setAttribute("aria-label", `Buy ${name} (opens secure checkout)`);
      btn.addEventListener("click", () => {
        window.location.href = url;
      });
    } else {
      btn.textContent = "Coming Soon";
      btn.classList.add("coming-soon");
      btn.setAttribute("aria-label", `${name}, coming soon`);
      btn.addEventListener("click", () => {
        showToast(`✨ "${name}" is almost here. Checkout opens soon!`);
      });
    }
  });
}

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

// Rotating mantra quotes on hero

const MANTRAS = [
  "“I am exactly where I need to be.”",
  "“My energy is sacred. I protect it.”",
  "“Abundance flows to me with ease.”",
  "“I breathe in calm, I breathe out doubt.”",
  "“Today, I choose joy.”",
];

function initMantraRotator() {
  const el = document.querySelector(".mantra-rotator");
  if (!el) return;
  let i = 0;
  el.textContent = MANTRAS[0];
  setInterval(() => {
    i = (i + 1) % MANTRAS.length;
    el.style.opacity = 0;
    setTimeout(() => {
      el.textContent = MANTRAS[i];
      el.style.opacity = 1;
    }, 350);
  }, 3200);
  el.style.transition = "opacity 0.35s ease";
}

// Reveal-on-scroll

function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((item) => observer.observe(item));
}

// FAQ accordion

function initFaq() {
  document.querySelectorAll(".faq-item").forEach((item) => {
    const question = item.querySelector(".faq-question");
    if (!question) return;
    question.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      item.closest(".faq-list")
        ?.querySelectorAll(".faq-item")
        .forEach((other) => other.classList.remove("open"));
      if (!isOpen) item.classList.add("open");
    });
  });
}

// Contact form (client-side only — demo prototype, no backend wired up)

function initContactForm() {
  const form = document.querySelector("#contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const name = form.querySelector("#name");
    const email = form.querySelector("#email");
    const message = form.querySelector("#message");

    valid = validateField(name, name.value.trim().length > 1, "Please enter your name.") && valid;
    valid = validateField(
      email,
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()),
      "Please enter a valid email."
    ) && valid;
    valid = validateField(
      message,
      message.value.trim().length > 9,
      "Tell us a little more (10+ characters)."
    ) && valid;

    if (!valid) return;

    const successEl = document.querySelector("#contact-success");
    form.reset();
    if (successEl) {
      successEl.style.display = "block";
      setTimeout(() => (successEl.style.display = "none"), 5000);
    }
    showToast("✨ Message sent — we'll be in touch soon!");
  });
}

function validateField(field, isValid, message) {
  const errorEl = document.querySelector(`[data-error-for="${field.id}"]`);
  if (errorEl) errorEl.textContent = isValid ? "" : message;
  field.style.borderColor = isValid ? "" : "#b3414e";
  return isValid;
}

// Newsletter form (client-side only)

function initNewsletterForm() {
  const form = document.querySelector("#newsletter-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = form.querySelector("input[type='email']");
    if (!input || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
      showToast("Please enter a valid email address.");
      return;
    }
    form.reset();
    showToast("✨ Welcome to the circle! Check your inbox.");
  });
}

// Shop filters

function initShopFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll("[data-collection]");
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      cards.forEach((card) => {
        const show = filter === "all" || card.dataset.collection === filter;
        card.style.display = show ? "" : "none";
      });
    });
  });
}

// Mug hover/tap "magic reveal" toggle for touch devices

function initMugReveal() {
  document.querySelectorAll(".mug-illustration").forEach((mug) => {
    mug.addEventListener("click", () => {
      mug.classList.toggle("revealed");
    });
  });
}
