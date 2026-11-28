// ===== SmartGrain AI - Shared JavaScript (Member 1) =====
// This file is loaded on EVERY page. Other members use the SG object below.

const SG = {
  // LocalStorage keys used by the whole project
  KEYS: {
    donations: "sg_donations",
    volunteers: "sg_volunteers",
    messages: "sg_messages",
    ngoRequests: "sg_ngo_requests"
  },

  // Read a list from LocalStorage (always returns an array, never crashes)
  load: function (key) {
    try {
      const data = JSON.parse(localStorage.getItem(key));
      return Array.isArray(data) ? data : [];
    } catch (error) {
      return [];
    }
  },

  // Save a list to LocalStorage
  save: function (key, list) {
    localStorage.setItem(key, JSON.stringify(list));
  },

  // Unique id for every record
  newId: function () {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  },

  // Makes user text safe before putting it inside innerHTML
  escape: function (text) {
    const div = document.createElement("div");
    div.textContent = String(text);
    return div.innerHTML;
  },

  isEmail: function (value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  },

  isPhone: function (value) {
    return /^[0-9+\-\s]{10,15}$/.test(value);
  },

  formatDate: function (isoString) {
    const date = new Date(isoString);
    if (isNaN(date.getTime())) return "-";
    return date.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
  },

  // Shows/clears an error under an input. Needs <small id="INPUTIDError"> in HTML.
  setError: function (inputId, message) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(inputId + "Error");
    if (input) input.classList.toggle("invalid", message !== "");
    if (error) error.textContent = message;
  },

  // Validation helper: returns true when condition is OK, else shows the message
  check: function (inputId, condition, message) {
    SG.setError(inputId, condition ? "" : message);
    return condition;
  },

  // Removes the red error as soon as the user starts typing again
  clearOnInput: function (form) {
    form.addEventListener("input", function (event) {
      if (event.target.id) SG.setError(event.target.id, "");
    });
  },

  // Small popup message at the bottom of the screen
  toast: function (message, type) {
    let box = document.getElementById("toast");
    if (!box) {
      box = document.createElement("div");
      box.id = "toast";
      document.body.appendChild(box);
    }
    box.textContent = message;
    box.className = "toast show " + (type || "success");
    clearTimeout(SG.toastTimer);
    SG.toastTimer = setTimeout(function () {
      box.classList.remove("show");
    }, 3000);
  }
};

// ----- Mobile menu button -----
function setupNavbar() {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (!toggle || !links) return;
  toggle.addEventListener("click", function () {
    links.classList.toggle("open");
  });
}

// ----- Highlight the link of the page we are on -----
function setActiveLink() {
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(function (link) {
    const target = link.getAttribute("href").split("/").pop();
    if (target === current) link.classList.add("active");
  });
}

// ----- Footer year -----
function setFooterYear() {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}

// ----- Home page statistics (only runs if the elements exist) -----
function renderHomeStats() {
  const total = document.getElementById("homeDonations");
  if (!total) return;
  const donations = SG.load(SG.KEYS.donations);
  const accepted = donations.filter(function (d) { return d.status === "accepted"; });
  total.textContent = donations.length;
  document.getElementById("homeAccepted").textContent = accepted.length;
  document.getElementById("homeVolunteers").textContent = SG.load(SG.KEYS.volunteers).length;
}

document.addEventListener("DOMContentLoaded", function () {
  setupNavbar();
  setActiveLink();
  setFooterYear();
  renderHomeStats();
});
