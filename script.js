const revealTargets = document.querySelectorAll(
  ".letter__heading, .reason-card, .promise__copy",
);

revealTargets.forEach((target) => target.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

revealTargets.forEach((target, index) => {
  target.style.transitionDelay = `${Math.min(index * 90, 270)}ms`;
  observer.observe(target);
});

const motionAllowed =
  window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;
const magneticButton = document.querySelector(".button");

if (motionAllowed && finePointer && magneticButton) {
  magneticButton.addEventListener("pointermove", (event) => {
    const bounds = magneticButton.getBoundingClientRect();
    const offsetX = event.clientX - (bounds.left + bounds.width / 2);
    const offsetY = event.clientY - (bounds.top + bounds.height / 2);
    magneticButton.style.transform =
      `translate(${offsetX * 0.18}px, ${offsetY * 0.18}px)`;
  });

  magneticButton.addEventListener("pointerleave", () => {
    magneticButton.style.transform = "";
  });

  magneticButton.addEventListener("blur", () => {
    magneticButton.style.transform = "";
  });
}
