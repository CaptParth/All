let g = gsap;
g.from("#page1 .box", {
  rotate: 360,
  scale: 0,
  borderRadius: "50%",
  duration: 2,
});
g.from("#page2 .box", {
  rotate: 360,
  scale: 0,
  borderRadius: "50%",
  duration: 2,
  scrollTrigger: {
    trigger: "#page2 .box",
    scroller: "body",
    scrub: 2,
    start: "top 70%",
    end: "top 60%",
    markers: true,
  },
});
g.to("#page3 h2", {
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
