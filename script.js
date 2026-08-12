window.addEventListener("load", () => {
  setTimeout(() => document.body.classList.add("loaded"), 500);
});

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");
menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

const revealItems = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add("show"), index * 70);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealItems.forEach(item => observer.observe(item));

const counters = document.querySelectorAll(".counter");
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.target);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 45));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current;
    }, 30);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.7 });
counters.forEach(counter => counterObserver.observe(counter));

const targetDate = new Date("2026-06-11T15:00:00-04:00").getTime();
function updateCountdown() {
  const now = Date.now();
  const diff = targetDate - now;
  if (diff <= 0) {
    document.querySelector("#countdown").innerHTML = "<div><strong>LIVE</strong><span>WORLD CUP</span></div>";
    return;
  }
  const d = Math.floor(diff / 86400000);
  const h = Math.floor(diff / 3600000) % 24;
  const m = Math.floor(diff / 60000) % 60;
  const s = Math.floor(diff / 1000) % 60;
  document.querySelector("#days").textContent = String(d).padStart(2, "0");
  document.querySelector("#hours").textContent = String(h).padStart(2, "0");
  document.querySelector("#minutes").textContent = String(m).padStart(2, "0");
  document.querySelector("#seconds").textContent = String(s).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);
