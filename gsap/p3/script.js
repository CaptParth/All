let string = document.getElementById("container");
let finalPath = `M 10 100 Q 500 100 990 100`;
let path = `M 10 100 Q 500 100 990 100`;
string.addEventListener("mouseover", function (e) {
  let path = `M 10 100 Q ${e.x} ${e.y} 990 100`;
  gsap.to("svg path", {
    attr: { d: path },
    duration: 0.2,
  });
  console.log(e.x, e.y);
});
string.addEventListener("mouseleave", function (e) {
  gsap.to("svg path", {
    attr: { d: finalPath },
    duration: 0.5,
    ease: "bounce.out",
  });
  console.log(e.x, e.y);
});
