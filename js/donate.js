// ===== Donate Food page (Member 2) =====
const donateForm = document.getElementById("donateForm");
const successBox = document.getElementById("successBox");
const pickupInput = document.getElementById("pickupTime");

// Do not allow a pickup time in the past
function setMinPickupTime() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  pickupInput.min = now.toISOString().slice(0, 16);
}
setMinPickupTime();
SG.clearOnInput(donateForm);

donateForm.addEventListener("submit", function (event) {
  event.preventDefault();

  // 1. Read the values
  const foodName = document.getElementById("foodName").value.trim();
  const quantity = Number(document.getElementById("quantity").value);
  const unit = document.getElementById("unit").value;
  const category = document.getElementById("category").value;
  const location = document.getElementById("location").value.trim();
  const pickupTime = pickupInput.value;
  const donorName = document.getElementById("donorName").value.trim();
  const contact = document.getElementById("contact").value.trim();

  // 2. Validate (every check runs so all errors show together)
  let valid = true;
  valid = SG.check("foodName", foodName.length >= 2, "Enter the food name (at least 2 letters)") && valid;
  valid = SG.check("quantity", quantity > 0, "Quantity must be greater than 0") && valid;
  valid = SG.check("category", category !== "", "Please select a category") && valid;
  valid = SG.check("location", location.length >= 3, "Enter a pickup location") && valid;
  valid = SG.check("pickupTime", pickupTime !== "" && new Date(pickupTime) > new Date(), "Choose a pickup time in the future") && valid;
  valid = SG.check("donorName", donorName.length >= 2, "Enter donor name") && valid;
  valid = SG.check("contact", SG.isPhone(contact) || SG.isEmail(contact), "Enter a valid phone number or email") && valid;

  if (!valid) {
    SG.toast("Please fix the errors in the form", "error");
    return;
  }

  // 3. Save in LocalStorage (newest donation first)
  const donations = SG.load(SG.KEYS.donations);
  donations.unshift({
    id: SG.newId(),
    foodName: foodName,
    quantity: quantity,
    unit: unit,
    category: category,
    location: location,
    pickupTime: pickupTime,
    donorName: donorName,
    contact: contact,
    status: "available",
    acceptedBy: "",
    acceptedAt: "",
    createdAt: new Date().toISOString(),
    demo: false
  });
  SG.save(SG.KEYS.donations, donations);

  // 4. Reset the form and show success
  donateForm.reset();
  setMinPickupTime();
  successBox.classList.remove("hidden");
  SG.toast("Donation submitted successfully!");
});