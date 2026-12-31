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
const newYearDialog = document.querySelector("#new-year-dialog");
const openNewYear = document.querySelector("#open-new-year");
const closeNewYear = document.querySelector("#close-new-year");
const newYearCelebration = document.querySelector(".new-year-celebration");
let activeGreetingYear = null;
let newYearOpener = null;

function getNewYearGreetingYear(date = new Date()) {
  const month = date.getMonth();
  const day = date.getDate();

  if (month === 11 && day === 31) {
    return date.getFullYear() + 1;
  }

  if (month === 0 && day <= 2) {
    return date.getFullYear();
  }

  return null;
}

function createNewYearCelebration() {
  newYearCelebration.replaceChildren();

  if (!motionAllowed) {
    return;
  }

  const fireworkColors = [
    "#edca73",
    "#f2a9b7",
    "#fffaf2",
    "#de7779",
    "#c3e6cf",
    "#b9d8ff",
  ];
  fireworkColors.forEach((color, index) => {
    const firework = document.createElement("span");
    firework.className = "firework";
    firework.style.setProperty(
      "--firework-left",
      `${10 + Math.random() * 80}%`,
    );
    firework.style.setProperty(
      "--firework-top",
      `${12 + Math.random() * 68}%`,
    );
    firework.style.setProperty("--firework-color", color);
    firework.style.setProperty("--firework-delay", `${index * 280}ms`);
    newYearCelebration.append(firework);
  });

  const confettiCount = window.matchMedia("(max-width: 600px)").matches
    ? 24
    : 42;
  const confettiColors = ["#edca73", "#f2a9b7", "#fffaf2", "#de7779", "#b94b55"];

  for (let index = 0; index < confettiCount; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.setProperty("--confetti-left", `${Math.random() * 100}%`);
    piece.style.setProperty("--confetti-size", `${5 + Math.random() * 6}px`);
    piece.style.setProperty(
      "--confetti-color",
      confettiColors[index % confettiColors.length],
    );
    piece.style.setProperty(
      "--confetti-duration",
      `${3.2 + Math.random() * 2.2}s`,
    );
    piece.style.setProperty("--confetti-delay", `${Math.random() * 2.5}s`);
    piece.style.setProperty(
      "--confetti-drift",
      `${-90 + Math.random() * 180}px`,
    );
    newYearCelebration.append(piece);
  }
}

function openNewYearGreeting({ automatic = false } = {}) {
  if (newYearDialog.open) {
    return;
  }

  activeGreetingYear = automatic ? getNewYearGreetingYear() : null;
  newYearOpener = automatic ? null : openNewYear;
  createNewYearCelebration();
  newYearDialog.showModal();
}

acceptTerms.addEventListener("click", () => {
  consentGate.hidden = true;
  appContent.hidden = false;
  document.querySelector(".hero h1").focus();

  const greetingYear = getNewYearGreetingYear();
  if (
    greetingYear !== null &&
    sessionStorage.getItem(`new-year-greeting-dismissed-${greetingYear}`) !==
      "true"
  ) {
    openNewYearGreeting({ automatic: true });
  }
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

openNewYear.addEventListener("click", () => openNewYearGreeting());
closeNewYear.addEventListener("click", () => newYearDialog.close());

newYearDialog.addEventListener("close", () => {
  if (activeGreetingYear !== null) {
    sessionStorage.setItem(
      `new-year-greeting-dismissed-${activeGreetingYear}`,
      "true",
    );
  }

  activeGreetingYear = null;
  const focusTarget =
    newYearOpener && !newYearOpener.hidden ? newYearOpener : openNewYear;
  newYearOpener = null;
  focusTarget.focus();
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
