const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const links = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");
const year = document.querySelector("#year");

year.textContent = new Date().getFullYear();

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

links.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      links.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  {
    rootMargin: "-40% 0px -55% 0px",
    threshold: 0,
  }
);

sections.forEach((section) => observer.observe(section));

const canvas = document.querySelector("#math-canvas");
const ctx = canvas.getContext("2d");
const symbols = ["D^b", "Ext", "Pic", "K_X", "Phi", "sigma", "H^1", "ch"];
let particles = [];

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  const count = Math.min(46, Math.max(18, Math.floor(window.innerWidth / 34)));
  particles = Array.from({ length: count }, (_, index) => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    speed: 0.12 + Math.random() * 0.24,
    size: 11 + Math.random() * 14,
    symbol: symbols[index % symbols.length],
    alpha: 0.18 + Math.random() * 0.28,
  }));
}

function drawParticles() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  ctx.font = "16px Georgia, serif";
  ctx.textAlign = "center";

  particles.forEach((particle) => {
    particle.y -= particle.speed;
    particle.x += Math.sin((particle.y + particle.size) * 0.008) * 0.08;

    if (particle.y < -30) {
      particle.y = window.innerHeight + 30;
      particle.x = Math.random() * window.innerWidth;
    }

    ctx.globalAlpha = particle.alpha;
    ctx.fillStyle = particle.size > 20 ? "#d9b66f" : "#79d8d2";
    ctx.font = `${particle.size}px Georgia, serif`;
    ctx.fillText(particle.symbol, particle.x, particle.y);
  });

  ctx.globalAlpha = 1;
  requestAnimationFrame(drawParticles);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
drawParticles();
