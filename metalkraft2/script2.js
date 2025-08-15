gsap.registerPlugin(ScrollTrigger);

// Loading Animation
function createLoadingParticles() {
  const particlesContainer = document.querySelector(".loader-particles");
  for (let i = 0; i < 20; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.width = particle.style.height = Math.random() * 4 + 2 + "px";
    particle.style.animationDelay = Math.random() * 6 + "s";
    particlesContainer.appendChild(particle);
  }
}

// Hero Particles
function createHeroParticles() {
  const particlesContainer = document.querySelector(".hero-particles");
  for (let i = 0; i < 50; i++) {
    const particle = document.createElement("div");
    particle.className = "hero-particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.width = particle.style.height = Math.random() * 3 + 1 + "px";
    particlesContainer.appendChild(particle);

    gsap.to(particle, {
      y: -100,
      x: Math.random() * 200 - 100,
      duration: Math.random() * 10 + 10,
      repeat: -1,
      ease: "none",
    });
  }
}

// Initialize
createLoadingParticles();
createHeroParticles();

// Loading Animation Timeline
const loadingTl = gsap.timeline();

loadingTl
  .to(".loader-logo", {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "power2.out",
  })
  .to(".loader-text", { opacity: 1, duration: 0.5 }, "-=0.5")
  .to(".loader-progress", {
    width: "100%",
    duration: 2,
    ease: "power2.inOut",
  })
  .to(".loader", {
    opacity: 0,
    duration: 0.5,
    onComplete: () => {
      document.querySelector(".loader").style.display = "none";
      initMainAnimations();
    },
  });

// Main Animations
function initMainAnimations() {
  // Header Animation
  gsap.to(".site-header", {
    y: 0,
    duration: 1,
    ease: "power2.out",
  });

  // Hero Content Animation
  gsap
    .timeline()
    .to(".hero-title", {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: "power2.out",
    })
    .to(
      ".hero-subtitle",
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
      "-=0.8"
    )
    .to(
      ".hero-cta",
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
      "-=0.6"
    )
    .to(".scroll-indicator", { opacity: 1, duration: 0.5 }, "-=0.3");

  // Parallax Effects
  gsap.to(".hero-bg", {
    yPercent: -50,
    ease: "none",
    scrollTrigger: {
      trigger: "#page1",
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  });

  // Page 2 Animations
  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".top-section",
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
      },
    })
    .to(".top-left-text", {
      opacity: 0.8,
      x: 0,
      duration: 1,
      ease: "power2.out",
    })
    .to(
      ".headline",
      { opacity: 1, scale: 1, duration: 1.2, ease: "back.out(1.7)" },
      "-=0.8"
    )
    .to(
      ".top-right-text",
      { opacity: 0.8, x: 0, duration: 1, ease: "power2.out" },
      "-=1"
    );

  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".bottom-section",
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
      },
    })
    .to(".usp-title", {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power2.out",
    })
    .to(
      ".usp-description",
      { opacity: 0.8, y: 0, duration: 0.8, ease: "power2.out" },
      "-=0.6"
    )
    .to(
      ".image-placeholder",
      {
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 1.2,
        ease: "back.out(1.7)",
      },
      "-=0.8"
    );

  // Page 3 - Horizontal Scroll Animation (Fixed)
  gsap.to("section#page3 h2", {
    transform: "translateX(-100%)",
    scrollTrigger: {
      trigger: "#page3",
      pin: true,
      scrub: 2,
      scroller: "body",
      start: "top 0",
      end: "top -100%",
    },
  });

  // Page 4 Animations
  gsap.from(".page4-headline", {
    opacity: 0,
    y: 50,
    duration: 1,
    scrollTrigger: {
      trigger: ".page4-top",
      start: "top 80%",
    },
  });

  gsap.from(".work-card", {
    opacity: 0,
    y: 50,
    duration: 0.8,
    stagger: 0.2,
    scrollTrigger: {
      trigger: ".work-cards",
      start: "top 80%",
    },
  });

  // Page 5 Animations
  gsap.from(".testimonials-title", {
    opacity: 0.5,
    y: 50,
    duration: 1,
    scrollTrigger: {
      trigger: ".testimonials-title",
      start: "top 80%",
    },
  });

  gsap.from(".testimonial-card", {
    opacity: 0.5,
    y: 50,
    duration: 0.8,
    stagger: 0.3,
    scrollTrigger: {
      trigger: ".testimonials-grid",
      start: "top 80%",
    },
  });

  // Footer Animation
  gsap.from(".footer-section", {
    opacity: 0,
    y: 30,
    duration: 0.8,
    stagger: 0.2,
    scrollTrigger: {
      trigger: "footer",
      start: "top 80%",
    },
  });

  // Scroll Progress
  gsap.to("#progress", {
    width: "100%",
    ease: "none",
    scrollTrigger: {
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      scrub: true,
    },
  });

  // Smooth scroll for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        gsap.to(window, {
          duration: 1,
          scrollTo: target,
          ease: "power2.inOut",
        });
      }
    });
  });
}

// Mobile Menu Animation
let menu = document.getElementById("menu");
let menuBar = document.getElementById("menuBar");
let menuLinks = menuBar.querySelectorAll("a");
let closeMenu = document.getElementById("closeMenu");

let menuTl = gsap.timeline({ paused: true });

menuTl
  .set(menuBar, { right: "-100%", display: "flex" })
  .to(menuBar, { right: "0%", duration: 0.6, ease: "power4.out" })
  .to(
    menuLinks,
    {
      opacity: 1,
      x: 0,
      duration: 0.5,
      stagger: 0.1,
      ease: "power2.out",
    },
    "-=0.4"
  );

menu.addEventListener("click", (e) => {
  e.stopPropagation();
  menu.classList.add("active");
  menuTl.play();
  document.body.style.overflow = "hidden";
});

closeMenu.addEventListener("click", (e) => {
  e.stopPropagation();
  menu.classList.remove("active");
  menuTl.reverse();
  document.body.style.overflow = "auto";
});

menuBar.addEventListener("click", (e) => {
  if (e.target === menuBar) {
    menu.classList.remove("active");
    menuTl.reverse();
    document.body.style.overflow = "auto";
  }
});

menuTl.eventCallback("onReverseComplete", () => {
  gsap.set(menuBar, { display: "none" });
  document.body.style.overflow = "auto";
});

menuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("active");
    menuTl.reverse();
  });
});

// Resize handler
window.addEventListener("resize", () => {
  ScrollTrigger.refresh();
});
