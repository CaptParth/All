function locomotiveAnimation() {
  gsap.registerPlugin(ScrollTrigger);

  const locoScroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true,
    tablet: { smooth: true },
    smartphone: { smooth: true },
  });

  locoScroll.on("scroll", ScrollTrigger.update);

  ScrollTrigger.scrollerProxy("#main", {
    scrollTop(value) {
      return arguments.length
        ? locoScroll.scrollTo(value, 0, 0)
        : locoScroll.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
    pinType: document.querySelector("#main").style.transform
      ? "transform"
      : "fixed",
  });

  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
  ScrollTrigger.refresh();
}

function cursorAnimation() {
  let cursor = document.getElementById("cursor");
  let page1Content = document.getElementById("page1-content");

  page1Content.addEventListener("mousemove", (e) => {
    gsap.to(cursor, {
      x: e.x,
      y: e.y,
      duration: 1.5,
      ease: "back.out(2)",
      opacity: 1,
    });
  });

  page1Content.addEventListener("mouseenter", () => {
    gsap.to(cursor, {
      scale: 1,
      opacity: 1,
    });
  });

  page1Content.addEventListener("mouseleave", () => {
    gsap.to(cursor, {
      opacity: 0,
      scale: 0,
    });
  });
}

function textSpan() {
  let splitText = document.getElementById("rej").textContent.split("");
  let clutter = "";
  splitText.forEach((e) => {
    clutter += `<span id="respan">${e}</span>`;
  });
  document.getElementById("rej").innerHTML = clutter;
}

function page2Animation() {
  let tl = gsap.timeline();

  tl.from("#page2 .bottom h3", {
    y: 120,
    duration: 1,
    stagger: 0.3,
  });
}
function loadinganimation() {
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
function menuBar() {
  let menu = document.getElementById("menu");
  let close = document.getElementById("close");
  let menubar = document.getElementById("menubar");
  menu.addEventListener("click", () => {
    console.log("hey");
    menubar.style.display = "flex";
    let tl = gsap.timeline();

    tl.to("#menubar", {
      display: "flex",
      height: "50vh",
    });
    tl.from("#menubar", {
      height: 0,
      opacity: 0,
    });
  });
  close.addEventListener("click", () => {
    console.log("hey");
    let tl = gsap.timeline();

    tl.to("#menubar", {
      display: "none",
      opacity: 0,
      height: "0",
    });
  });
}
menuBar();
loadinganimation();
cursorAnimation();
textSpan();
page2Animation();
locomotiveAnimation();

let video = document.getElementById("vid");
let p = document.getElementById("vidTime");
console.log("Current Time:", video.currentTime);

// Get total duration of the video
console.log("Duration:", video.duration);
video.addEventListener("timeupdate", () => {
  p.textContent = (video.currentTime - video.duration).toFixed(1);
});
