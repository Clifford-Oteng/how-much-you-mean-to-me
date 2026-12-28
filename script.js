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
const magneticButton = document.querySelector(".hero .button");
const petalRain = document.querySelector(".petal-rain");
const consentGate = document.querySelector("#consent-gate");
const appContent = document.querySelector("#app-content");
const acceptTerms = document.querySelector("#accept-terms");
const declineTerms = document.querySelector("#decline-terms");
const consentResponse = document.querySelector("#consent-response");
const returnToInvitation = document.querySelector("#return-to-invitation");

acceptTerms.addEventListener("click", () => {
  consentGate.hidden = true;
  appContent.hidden = false;
  document.querySelector(".hero h1").focus();
});

declineTerms.addEventListener("click", () => {
  consentResponse.textContent =
    "No worries. The page will stay locked, and you can close it whenever you like.";
  consentResponse.hidden = false;
  declineTerms.hidden = true;
  returnToInvitation.hidden = false;
  consentResponse.focus();
});

returnToInvitation.addEventListener("click", () => {
  consentResponse.hidden = true;
  declineTerms.hidden = false;
  returnToInvitation.hidden = true;
  declineTerms.focus();
});

if (motionAllowed && petalRain) {
  const petalCount = window.matchMedia("(max-width: 600px)").matches ? 12 : 20;

  for (let index = 0; index < petalCount; index += 1) {
    const petal = document.createElement("span");
    const duration = 11 + Math.random() * 10;

    petal.className = "rose-petal";
    petal.style.setProperty("--petal-left", `${Math.random() * 100}%`);
    petal.style.setProperty("--petal-size", `${9 + Math.random() * 11}px`);
    petal.style.setProperty("--petal-duration", `${duration}s`);
    petal.style.setProperty("--petal-delay", `${-Math.random() * duration}s`);
    petal.style.setProperty("--petal-drift", `${-70 + Math.random() * 140}px`);
    petal.style.setProperty("--petal-opacity", `${0.45 + Math.random() * 0.3}`);
    petalRain.append(petal);
  }
}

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
