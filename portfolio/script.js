const projects = [
  { title: "Lumen Analytics", tag: "Web App", desc: "Realtime dashboards for product teams.", year: "2025" },
  { title: "Folio Press", tag: "Editorial", desc: "Minimal CMS for independent writers.", year: "2024" },
  { title: "Northwind Mobile", tag: "iOS", desc: "Travel planning with offline-first sync.", year: "2024" },
  { title: "Glyph Icons", tag: "Design", desc: "A 500-icon system for modern interfaces.", year: "2023" },
];

const grid = document.getElementById("projects");
grid.innerHTML = projects
  .map(
    (p) => `
    <article class="card">
      <div class="card-meta">
        <span>${p.tag}</span>
        <span>${p.year}</span>
      </div>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
    </article>`
  )
  .join("");

document.getElementById("year").textContent = new Date().getFullYear();

// Smooth scroll for in-page anchors
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    if (id && id.length > 1) {
      const el = document.querySelector(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  });
});