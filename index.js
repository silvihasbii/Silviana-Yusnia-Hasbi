// navbar
const brand = document.querySelector(".navbar-brand");
const sections = document.querySelectorAll("section[id]");
const section = document.querySelectorAll(".navbar-brand");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 80;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

brand.addEventListener("click", function () {
  // hapus active dari semua nav-link
  navLinks.forEach((link) => link.classList.remove("active"));

  // aktifkan brand
  brand.classList.add("active");
});

// OPTIONAL: jika klik nav-link, brand nonaktif
navLinks.forEach((link) => {
  link.addEventListener("click", function () {
    brand.classList.remove("active");
  });
});

brand.addEventListener("click", () => {
  if (navbarCollapse.classList.contains("show")) {
    bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
  }
});

// navbar end
