// Loci Center frontend interactions
// GANTI nomor ini dengan WhatsApp resmi Loci Center (format internasional, tanpa tanda +).
const LOCI_WHATSAPP = "6281234567890";

document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("siteNav");
  document.querySelectorAll(".year").forEach(el => el.textContent = new Date().getFullYear());

  const waMessage = "Halo Loci Center, saya ingin bertanya mengenai layanan dan reservasi.";
  document.querySelectorAll("[data-wa-link]").forEach(link => {
    link.href = `https://wa.me/${LOCI_WHATSAPP}?text=${encodeURIComponent(waMessage)}`;
    link.target = "_blank";
    link.rel = "noopener";
  });

  const updateNav = () => {
    if (nav) nav.classList.toggle("scrolled", window.scrollY > 20);
  };
  updateNav();
  window.addEventListener("scroll", updateNav, { passive: true });

  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {
    const href = link.getAttribute("href");
    if (href === current || (current === "" && href === "index.html")) link.classList.add("active");
    link.addEventListener("click", () => {
      const collapseEl = document.getElementById("mainNav");
      if (window.innerWidth < 992 && collapseEl && collapseEl.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(collapseEl).hide();
      }
    });
  });

  // Isi otomatis layanan pada form kontak dari tautan halaman layanan.
  const serviceSelect = document.getElementById("service");
  const requestedService = new URLSearchParams(location.search).get("service");
  if (serviceSelect && requestedService) {
    const match = [...serviceSelect.options].find(option =>
      option.text.toLowerCase() === requestedService.toLowerCase()
    );
    if (match) serviceSelect.value = match.value;
  }

  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const service = serviceSelect?.value || "Belum ditentukan";
      const message = document.getElementById("message").value.trim() || "-";
      const text = [
        "Halo Loci Center, saya ingin mendapatkan informasi.",
        "",
        `Nama: ${name}`,
        `Nomor WhatsApp: ${phone}`,
        `Layanan: ${service}`,
        `Pesan: ${message}`
      ].join("\\n");
      window.open(`https://wa.me/${LOCI_WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    });
  }
});
