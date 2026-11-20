const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");

// Tema escolhido fica salvo no navegador.
const savedTheme = localStorage.getItem("murilo-theme");
if (savedTheme === "light" || savedTheme === "dark") root.dataset.theme = savedTheme;
updateThemeButton();

themeToggle.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("murilo-theme", root.dataset.theme);
  updateThemeButton();
});

function updateThemeButton() {
  const isDark = root.dataset.theme === "dark";
  themeIcon.textContent = isDark ? "☼" : "☾";
  themeLabel.textContent = isDark ? "Tema claro" : "Tema escuro";
  themeToggle.setAttribute("aria-label", isDark ? "Ativar tema claro" : "Ativar tema escuro");
}

// Menu responsivo para celulares.
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

// --- Cursor Customizado Fluido Neon ---
const cursorDot = document.getElementById("cursorDot");
const cursorRing = document.getElementById("cursorRing");

let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

window.addEventListener("pointermove", event => {
  if (event.pointerType === "mouse") {
    mouseX = event.clientX;
    mouseY = event.clientY;
    cursorDot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
  }
});

function renderCursor() {
  ringX += (mouseX - ringX) * 0.15;
  ringY += (mouseY - ringY) * 0.15;
  cursorRing.style.transform = `translate(${ringX - 19}px, ${ringY - 19}px)`;
  requestAnimationFrame(renderCursor);
}
requestAnimationFrame(renderCursor);

document.querySelectorAll("a, button, .info-card, .contact-card").forEach(item => {
  item.addEventListener("mouseenter", () => {
    cursorRing.style.transform += " scale(1.4)";
    cursorRing.style.borderColor = "var(--gold)";
  });
  item.addEventListener("mouseleave", () => {
    cursorRing.style.borderColor = "var(--aqua)";
  });
});

// --- Fundo Hacker Binário (Foco total em 0 e 1 bem visíveis e lentos) ---
const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  initMatrix();
});

const fontSize = 16; // Aumentado um pouco para dar mais destaque
let columns = Math.floor(width / fontSize);
let drops = [];
let dropSpeeds = [];

function initMatrix() {
  columns = Math.floor(width / fontSize);
  drops = [];
  dropSpeeds = [];
  for (let i = 0; i < columns; i++) {
    drops[i] = Math.floor(Math.random() * (height / fontSize));
    dropSpeeds[i] = Math.random() * 0.12 + 0.04; // Queda bem lenta e suave
  }
}
initMatrix();

function animateBackground() {
  const isLight = root.dataset.theme === "light";
  
  // Limpa o canvas com rastro suave
  ctx.fillStyle = isLight ? "rgba(240, 245, 242, 0.12)" : "rgba(5, 8, 12, 0.12)";
  ctx.fillRect(0, 0, width, height);

  ctx.font = `bold ${fontSize}px monospace`; // Fonte em negrito para destacar bem os números
  
  for (let i = 0; i < drops.length; i++) {
    // Foco estrito em 0 e 1 (binário puro)
    const text = Math.random() > 0.5 ? "1" : "0";
    
    // Cores vibrantes com efeito neon (brilho)
    if (i % 5 === 0) {
      ctx.fillStyle = "rgba(255, 215, 0, 0.95)"; // Ouro puro vibrante
      ctx.shadowColor = "#ffd700";
    } else {
      ctx.fillStyle = "rgba(0, 255, 204, 0.90)"; // Verde-água neon vibrante
      ctx.shadowColor = "#00ffcc";
    }
    
    ctx.shadowBlur = 8; // Adiciona brilho ao redor dos números 0 e 1
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);
    ctx.shadowBlur = 0; // Reseta o brilho para otimizar a performance

    drops[i] += dropSpeeds[i];

    if (drops[i] * fontSize > height && Math.random() > 0.98) {
      drops[i] = 0;
      dropSpeeds[i] = Math.random() * 0.12 + 0.04;
    }
  }

  requestAnimationFrame(animateBackground);
}
requestAnimationFrame(animateBackground);

// Revela elementos conforme entram na tela.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

// Ano automático no rodapé.
document.getElementById("year").textContent = new Date().getFullYear();