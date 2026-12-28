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
