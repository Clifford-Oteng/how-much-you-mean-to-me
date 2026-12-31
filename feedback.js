const feedbackForm = document.querySelector("#feedback-form");
const feedbackName = document.querySelector("#feedback-name");
const feedbackMessage = document.querySelector("#feedback-message");
const feedbackStatus = document.querySelector("#feedback-status");
const feedbackEmailLink = document.querySelector("#feedback-email-link");

feedbackForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = feedbackName.value.trim() || "Hope";
  const message = feedbackMessage.value.trim();
  const subject = encodeURIComponent(`A note from ${name}`);
  const body = encodeURIComponent(`${message}\n\nWith love,\n${name}`);
  const draftUrl = `mailto:kebonyengclifford@gmail.com?subject=${subject}&body=${body}`;

  feedbackEmailLink.href = draftUrl;
  feedbackEmailLink.hidden = false;
  feedbackStatus.textContent =
    "Your email draft is ready. Review it, then choose Send in your email app.";
  feedbackStatus.hidden = false;
});
