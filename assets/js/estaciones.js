// Rueda de colores: al tocar un color, el centro muestra su nombre y su código.
const svg = document.querySelector(".rueda svg"), centro = document.querySelector(".centro"), marca = document.getElementById("marca");
const oscuro = (h) => { const n = parseInt(h.slice(1), 16); return 0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255) < 140; };
function elegir(p) {
  if (!p.dataset.n) return;
  const [nombre, codigo] = centro.children;
  nombre.textContent = p.dataset.n;
  nombre.style.color = oscuro(p.dataset.h) ? p.dataset.h : "";
  codigo.textContent = p.dataset.h;
  marca.setAttribute("d", p.getAttribute("d"));
}
svg.addEventListener("click", (e) => elegir(e.target));
svg.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); elegir(e.target); } });
