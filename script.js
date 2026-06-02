const header = document.querySelector(".site-header");
const revealItems = document.querySelectorAll("[data-reveal]");
const parallaxScreens = document.querySelectorAll("[data-parallax]");
const counters = document.querySelectorAll("[data-counter]");

const updateHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const target = Number(entry.target.dataset.counter);
      let current = 0;
      const timer = window.setInterval(() => {
        current += Math.ceil(target / 24);
        if (current >= target) {
          current = target;
          window.clearInterval(timer);
        }
        entry.target.textContent = `${current}%`;
      }, 34);

      counterObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.7 }
);

counters.forEach((counter) => counterObserver.observe(counter));

parallaxScreens.forEach((screen) => {
  screen.addEventListener("pointermove", (event) => {
    const bounds = screen.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    screen.style.transform = `perspective(1100px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
  });

  screen.addEventListener("pointerleave", () => {
    screen.style.transform = "";
  });
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));

    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();
