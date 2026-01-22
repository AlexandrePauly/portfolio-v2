gsap.registerPlugin(ScrollTrigger);

const sections = gsap.utils.toArray(".page-project"),
  container = document.querySelector(".page-projects-container");

gsap.to(sections, {
  xPercent: -100 * (sections.length - 1),
  ease: "none",
  scrollTrigger: {
    trigger: ".page-projects-container",
    pin: true,
    scrub: 1,
    snap: 1 / (sections.length - 1),
    end: () => "+=" + container.offsetWidth,
  },
});
