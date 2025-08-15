let g = gsap;
g.from("#nav h2", {
  opacity: 0,
  y: "-40px",
});
g.from(".links a", {
  opacity: 0,
  y: "-40px",
  stagger: 0.3,
});

g.from("h1", {
  opacity: 0,
  stagger: 1,
  y: "40px",
});

console.log(content);
