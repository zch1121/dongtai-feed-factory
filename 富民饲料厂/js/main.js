const body = document.body;
const currentPage = body.dataset.page;
const nav = document.querySelector(".site-nav");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".site-nav a");

const pageMap = {
  "index.html": "home",
  "about.html": "about",
  "products.html": "products",
  "news.html": "news",
  "contact.html": "contact"
};

navLinks.forEach((link) => {
  if (pageMap[link.getAttribute("href")] === currentPage) {
    link.classList.add("is-active");
  }

  link.addEventListener("click", () => {
    if (nav?.classList.contains("is-open")) {
      nav.classList.remove("is-open");
      navToggle?.setAttribute("aria-expanded", "false");
    }
  });
});

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".hero-dot");
let activeIndex = 0;
let sliderTimer = 0;

function setSlide(index) {
  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === index);
  });

  dots.forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === index);
  });

  activeIndex = index;
}

function startSlider() {
  if (slides.length < 2) {
    return;
  }

  window.clearInterval(sliderTimer);
  sliderTimer = window.setInterval(() => {
    setSlide((activeIndex + 1) % slides.length);
  }, 4800);
}

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    setSlide(index);
    startSlider();
  });
});

if (slides.length) {
  setSlide(activeIndex);
  startSlider();
}

const revealTargets = document.querySelectorAll(
  ".section-heading, .feature-card, .news-item, .news-detail, .contact-panel, .intro-copy, .intro-visual, .visual-block, .timeline-item"
);

revealTargets.forEach((element) => {
  element.setAttribute("data-reveal", "");
});

if ("IntersectionObserver" in window && revealTargets.length) {
  const observer = new IntersectionObserver((entries, observerInstance) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observerInstance.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  revealTargets.forEach((element) => observer.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("revealed"));
}
