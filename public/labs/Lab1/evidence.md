# Lab 1 Evidence

## Test Results

| Test | Expected result | Observed result | Pass / Fix |
| :--- | :--- | :--- | :--- |
| Submit an empty form | Submission blocked | Browser validation blocks submission because `name`, `email`, `reason`, and `message` carry `required`. | Pass |
| Use email `a@` | Email format rejected | With other fields valid, `input[type="email"]` rejects `a@` and prompts for a valid address. | Pass |
| Select neither reason | Submission blocked | Browser validation blocks submission because `name="reason"` carries `required`. | Pass |
| Type message `Hello` | Message rejected as too short | With other fields valid, `textarea[minlength="10"]` rejects `Hello` (5 characters, minimum 10). | Pass |
| Fill valid fields; select one reason; leave topics unchecked | Local demo success; no navigation or actual delivery | `feedback.js` intercepts `submit` with `event.preventDefault()` and queues `"Form checks passed. Demo only: no message was sent."` | Pass |
| Select both topic checkboxes | Both remain selected | Both `html` and `design` checkboxes stay checked together. | Pass |
| Select Project, then Question | Only Question remains selected | Both radios share `name="reason"`. Selecting `Questions` clears `Project`. | Pass |
| Click labels; operate controls using Tab, arrows, and Space | Labels activate controls; all controls usable by keyboard | Every label pairs with a control `id` via `for`. Native inputs and buttons respond to Tab, arrow keys, Space, and Enter. | Pass |
| Run the rapid and repeated checks in Checkpoint 6 | Feedback stays visible until advanced; no result skipped | `feedback.js` stores messages in `waiting[]` and advances only when `#next-feedback` is clicked, updating `#waiting-count`. | Pass |
| Extract a copy of the final ZIP; open `index.html` | Images and feedback work using only the submitted files | All image paths (`images/...`) and `feedback.js` resolve relative to `Lab1/index.html`. | Pass |

---

## Fault Found, Cause, and Fix

- **Fault:** Submitting the form with neither "Project" nor "Questions" selected succeeded instead of blocking.
- **Cause:** Neither `<input type="radio" name="reason">` element in `Lab1/index.html` had `required`.
- **Fix:** Added `required` to `#project` (`Lab1/index.html`, line 297). In HTML5, marking one radio button in a named group `required` enforces selection across the whole group.

---

## Short Answers

1. **Why these three list types?**
   - `<ul>` fits **Hobbies** because those items carry no sequence or rank.
   - `<ol>` fits **Goals** because those items follow a sequence.
   - `<dl>` fits **Terms** because each term (`<dt>`) pairs with a definition (`<dd>`).

2. **Why do radios share a name?**
   - Sharing `name="reason"` binds the radio buttons into one mutually exclusive group. Selecting one clears the rest, and the form submits a single value for `reason`.

3. **How do `alt` and `figcaption` differ?**
   - `alt` is an `<img>` attribute. Screen readers announce it, and browsers display it when an image fails to load.
   - `<figcaption>` is a visible element inside `<figure>` that captions the figure for every reader.

4. **Why is client-side validation insufficient for a real service?**
   - Client-side checks run in the browser, where a user can disable JavaScript, alter HTML attributes in DevTools, or bypass the page with direct HTTP requests. A real server must validate and sanitize every input itself.

---

## Code Assistance and Reused Material

- **Instructor-supplied files:** `Lab1/feedback.js` and the `#feedback` aside in `Lab1/index.html`.
- **External library:** Tailwind CSS browser CDN (`https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4`).
- **AI assistance:** Used AI to create evidence.md and fix some flex property issues.
