// ===== Contact Us page (Member 2) =====
const contactForm = document.getElementById("contactForm");
const contactSuccess = document.getElementById("successBox");

SG.clearOnInput(contactForm);

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  let valid = true;
  valid = SG.check("name", name.length >= 2, "Enter your name") && valid;
  valid = SG.check("email", SG.isEmail(email), "Enter a valid email address") && valid;
  valid = SG.check("message", message.length >= 10, "Message must be at least 10 characters") && valid;

  if (!valid) {
    SG.toast("Please fix the errors in the form", "error");
    return;
  }

  const messages = SG.load(SG.KEYS.messages);
  messages.unshift({
    id: SG.newId(),
    name: name,
    email: email,
    message: message,
    createdAt: new Date().toISOString()
  });
  SG.save(SG.KEYS.messages, messages);

  contactForm.reset();
  contactSuccess.classList.remove("hidden");
  SG.toast("Message sent!");
});