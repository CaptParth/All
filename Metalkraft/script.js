function loadingAnimation() {
  let tl = gsap.timeline();
  tl.from("#loader h3", {
    x: 40,
    opacity: 0,
    duration: 1,
    stagger: 0.4,
  });
  tl.to("#loader h3", {
    x: -40,
    opacity: 0,
    duration: 1,
    stagger: 0.4,
  });
  tl.to("#loader", {
    opacity: 0,
    zIndex: -1,
  });
}
loadingAnimation();
document
  .querySelectorAll("#year")
  .forEach((el) => (el.textContent = new Date().getFullYear()));

// Mobile nav toggle
const burger = document.querySelector(".hamburger");
const mobileNav = document.querySelector(".mobile-nav");

if (burger && mobileNav) {
  const topBar = burger.querySelector("span:nth-child(1)");
  const midBar = burger.querySelector("span:nth-child(2)");
  const botBar = burger.querySelector("span:nth-child(3)");

  // timeline: shows menu + animates burger into X
  const menuTl = gsap.timeline({
    paused: true,
    defaults: { duration: 0.35, ease: "power3.inOut" },
  });

  menuTl
    .set(mobileNav, { display: "flex" })
    .fromTo(mobileNav, { y: -12, autoAlpha: 0 }, { y: 0, autoAlpha: 1 })
    .to(topBar, { y: 6, rotate: 45 }, 0)
    .to(midBar, { autoAlpha: 0 }, 0)
    .to(botBar, { y: -6, rotate: -45 }, 0);

  let isOpen = false;

  const closeMenu = () => {
    isOpen = false;
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    menuTl.reverse();
  };

  const openMenu = () => {
    isOpen = true;
    burger.classList.add("is-open");
    burger.setAttribute("aria-expanded", "true");
    menuTl.play();
  };

  burger.addEventListener("click", () => {
    isOpen ? closeMenu() : openMenu();
  });

  // Close menu if we resize to desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 860 && isOpen) {
      menuTl.progress(0).pause();
      gsap.set(mobileNav, { clearProps: "all", display: "none" });
      closeMenu();
    }
  });
}

// Scroll progress bar
function updateBar() {
  const bar = document.getElementById("scrollbar");
  const max = document.body.scrollHeight - innerHeight;
  const p = max ? (scrollY / max) * 100 : 0;
  if (bar) bar.style.width = p + "%";
}
window.addEventListener("scroll", updateBar, { passive: true });
updateBar();

// Locomotive Scroll init (per page)
let loco;
function initLoco() {
  const container = document.querySelector("[data-scroll-container]");
  if (!container) return;
  loco = new LocomotiveScroll({
    el: container,
    smooth: true,
    lerp: 0.09,
    smartphone: { smooth: true },
    tablet: { smooth: true },
  });
  // Update progress bar with virtual scroll
  loco.on("scroll", (args) => {
    const limit =
      args.limit && args.limit.y
        ? args.limit.y
        : document.body.scrollHeight - innerHeight;
    const p = limit ? (args.scroll.y / limit) * 100 : 0;
    const bar = document.getElementById("scrollbar");
    if (bar) bar.style.width = p + "%";
  });
}

// GSAP intro animation
function intro() {
  const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 0.8 } });
  tl.from(".brand", { y: -12, autoAlpha: 0 })
    .from(".nav a, .btn-outline", { y: -8, autoAlpha: 0, stagger: 0.06 }, "<")
    .from(".hero-badge", { y: -8, autoAlpha: 0 })
    .from(".hero-title .line", { yPercent: 100, autoAlpha: 0, stagger: 0.08 })
    .from(".muted", { autoAlpha: 0 }, "-=0.3")
    .from(".actions .btn", { y: 8, autoAlpha: 0, stagger: 0.06 }, "-=0.2");
}

// Reveal on scroll (works with or without Locomotive)
function revealOnScroll() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          gsap.to(e.target, {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
          });
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  els.forEach((el) => io.observe(el));
}

// Gallery filter (our-work.html)
function galleryFilter() {
  const pills = document.querySelectorAll(".pill");
  const tiles = document.querySelectorAll(".tile");
  if (!pills.length) return;
  pills.forEach((btn) =>
    btn.addEventListener("click", () => {
      pills.forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      const tag = btn.getAttribute("data-filter");
      tiles.forEach((tile) => {
        const match = tag === "all" || tile.getAttribute("data-tag") === tag;
        gsap.to(tile, {
          autoAlpha: match ? 1 : 0.2,
          scale: match ? 1 : 0.98,
          duration: 0.3,
        });
        tile.style.pointerEvents = match ? "auto" : "none";
      });
    })
  );
}

window.addEventListener("load", () => {
  initLoco();
  intro();
  revealOnScroll();
  galleryFilter();
});
// ----- Page transition -----
window.addEventListener("DOMContentLoaded", () => {
  // Page entry animation
  gsap.to("body", {
    opacity: 1,
    y: 0,
    duration: 0.9,
    ease: "power3.out",
  });

  // Link click transition
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");

      // Prevent reload for same-page or anchor links
      if (
        href &&
        !href.startsWith("#") &&
        href !== window.location.pathname.split("/").pop()
      ) {
        e.preventDefault();

        gsap.to("body", {
          opacity: 0,
          y: -30, // more distance for smoother feel
          duration: 0.8,
          ease: "power3.inOut",
          onComplete: () => {
            window.location.href = href;
          },
        });
      }
    });
  });
});
