// Instructor-supplied support. These checks are hints, not a complete validator.
(() => {
  const waiting = [];
  let active = false;
  const panel = document.querySelector("#feedback");
  const counter = document.querySelector("#waiting-count");
  const next = document.querySelector("#next-feedback");
  const has = (selector) => Boolean(document.querySelector(selector));

  function showNext() {
    active = waiting.length > 0;
    panel.textContent = active ? waiting.shift() : "All feedback read.";
    counter.textContent = "Waiting: " + waiting.length;
    next.disabled = !active;
  }

  function enqueue(message) {
    waiting.push(message);
    if (!active) showNext();
    counter.textContent = "Waiting: " + waiting.length;
  }

  const checks = {
    document: () => [
      has("h1") && has('meta[name="viewport"]') && has('meta[name="description"]'),
      "Document: heading and metadata found. Hint: inspect their content, language, IDs and classes.",
      "Document: add an h1, viewport metadata and description metadata; save and reload."
    ],
    lists: () => [
      has("#hobbies ul li") && has("#goals ol li") && has("#terms dl dt") && has("#terms dl dd"),
      "Lists: three list types found. Hint: inspect item counts, nesting and definitions.",
      "Lists: check the hobbies, goals and terms IDs and the ul, ol and dl elements."
    ],
    education: () => [
      has("#education table caption") && has('#education th[scope="col"]') && has("#education td"),
      "Education: table parts found. Hint: check all three headings and two complete records.",
      "Education: add a table caption, scoped column headings and data cells inside #education."
    ],
    images: () => [
      document.querySelectorAll("img").length >= 3 &&
      Array.from(document.querySelectorAll("img")).every((img) => (img.getAttribute("alt") || "").trim()) &&
      document.querySelectorAll("#gallery figure figcaption").length >= 2,
      "Images: images, alternatives and captions found. Hint: inspect loading and descriptive text.",
      "Images: include three images with nonempty alt text and two captioned gallery figures."
    ],
    form: () => [
      has('#contact-form input[type="email"][required]') &&
      document.querySelectorAll('#contact-form input[type="radio"]').length >= 2 &&
      document.querySelectorAll('#contact-form input[type="checkbox"]').length >= 2 &&
      has('#contact-form textarea[required][minlength="10"]') &&
      has('#contact-form button[type="submit"], #contact-form input[type="submit"]'),
      "Form: key controls found. Hint: test name, labels, radio grouping and browser validation manually.",
      "Form: check #contact-form, required email, two radios, two checkboxes, message rules and submit button."
    ]
  };

  document.querySelectorAll("[data-build-check]").forEach((button) => {
    button.addEventListener("click", () => {
      const [ok, success, hint] = checks[button.dataset.buildCheck]();
      enqueue(ok ? success : hint);
    });
  });
  next.addEventListener("click", showNext);

  // Native validation runs before a normal submit event. Invalid fields use
  // browser prompts; only a successful local submission enters this queue.
  const form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      enqueue("Form checks passed. Demo only: no message was sent.");
    });
  }
})();
