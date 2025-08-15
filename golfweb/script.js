var crsr = document.querySelector("#cursor");
var blur = document.querySelector("#cursor-blur");
let links = document.querySelectorAll("nav h4");
links.forEach((link) => {
  link.addEventListener("mouseenter", () => {
    crsr.style.scale = 3;
    crsr.style.border = "1px solid #fff";
    crsr.style.backgroundColor = "transparent";
    document.body.style.cursor = "none";
  });
  link.addEventListener("mouseleave", () => {
    crsr.style.scale = 1;
    crsr.style.border = "0px solid #95c11e";
    crsr.style.backgroundColor = "#95c11e";
    document.body.style.cursor = "cursor";
  });
});
document.addEventListener("mousemove", function (dets) {
  crsr.style.left = dets.x + "px";
  crsr.style.top = dets.y + "px";
  blur.style.left = dets.x + "px";
  blur.style.top = dets.y + "px";
});
gsap.to("nav", {
  backgroundColor: "#000",
  duration: 0.5,
  height: "110px",
  scrollTrigger: {
    trigger: "nav",
    scroller: "body",
    scrub: 2,
    start: "top -10%",
    start: "top -11%",
  },
});
gsap.to("#main", {
  backgroundColor: "#000",
  scrollTrigger: {
    trigger: "#main",
    scroller: "body",
    scrub: 2,
    start: "top -25%",
    end: "top -70%",
  },
});
gsap.from("#about-us img,#about-us-in", {
  y: 50,
  opacity: 0,
  duration: 1,
  stagger: 0.1,
  scrollTrigger: {
    trigger: "#about-us",
    scroller: "body",
    scrub: 2,
    start: "top 70%",
    end: "top 65%",
  },
});
gsap.from(".card", {
  scale: 0.8,
  opacity: 0,
  duration: 1,
  stagger: 0.1,
  scrollTrigger: {
    trigger: ".card",
    scroller: "body",
    scrub: 2,
    start: "top 70%",
    end: "top 65%",
  },
});
gsap.from("#colon1", {
  y: -70,
  x: -70,
  scrollTrigger: {
    trigger: "#colon1",
    scroller: "body",
    scrub: 2,
    start: "top 55%",
    end: "top 45%",
  },
});
gsap.from("#colon2", {
  y: 70,
  x: 70,
  scrollTrigger: {
    trigger: "#colon1",
    scroller: "body",
    scrub: 2,
    start: "top 50%",
    end: "top 45%",
  },
});
gsap.to("#page4 h1", {
  y: -50,
  duration: 1,
  scrollTrigger: {
    trigger: "#page4",
    scroller: "body",
    scrub: 2,
    start: "top 50%",
    end: "top 45%",
  },
});
