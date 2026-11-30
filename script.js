const phoneNumber = "6281541295358";

const orderMessages = {
  "retail-small": "Halo E-Kopi, saya ingin membeli kopi bubuk untuk konsumsi harian/eceran. Mohon info ukuran, harga, dan ketersediaannya.",
  "retail-home": "Halo E-Kopi, saya ingin membeli kopi bubuk kemasan rumah tangga. Mohon info ukuran, harga, dan ketersediaannya.",
  wholesale: "Halo E-Kopi, saya pemilik warung dan ingin bertanya tentang suplai kopi bubuk kemasan ekonomis/kiloan. Mohon info ukuran, harga, dan ketersediaan."
};

document.querySelectorAll("[data-order]").forEach((link) => {
  const message = orderMessages[link.dataset.order];
  if (message) {
    link.href = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  }
});

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

function setMenuOpen(isOpen) {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
  primaryNav.classList.toggle("is-open", isOpen);
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  setMenuOpen(!isExpanded);
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    setMenuOpen(false);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

document.addEventListener("click", (event) => {
  if (
    menuToggle.getAttribute("aria-expanded") === "true" &&
    !primaryNav.contains(event.target) &&
    !menuToggle.contains(event.target)
  ) {
    setMenuOpen(false);
  }
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
