var initialPath = `M 10 75 Q 950 75 1900 75`;
var finalPath = `M 10 75 Q 950 75 1900 75`;
var string = document.querySelector("#string");
string.addEventListener("mousemove", (dets) => {
  initialPath = `M 10 75 Q ${dets.x} ${dets.y} 1900 75`;

  gsap.to("svg path", {
    attr: { d: initialPath },
    duration: 0.3,
    ease: "power3.out",
  });
});
string.addEventListener("mouseleave", (dets) => {
  gsap.to("svg path", {
    attr: { d: finalPath },
    duration: 1.5,
    ease: "elastic.out(2,0.2)",
  });
});
var main = document.querySelector("#main");
var cursor = document.querySelector("#cursor");
var image = document.querySelector("#image");
main.addEventListener("mousemove", (e) => {
  gsap.to("#cursor", {
    x: e.x,
    y: e.y,
    duration: 1,
    ease: "back.out",
  });
});
image.addEventListener("mouseover", (e) => {
  cursor.innnerHTML = "View More..";
  gsap.to("#cursor", {
    scale: 4,
  });
});
image.addEventListener("mouseleave", (e) => {
  gsap.to("#cursor", {
    scale: 1,
  });
});
