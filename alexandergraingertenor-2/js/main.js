/* Alexander Grainger — Tenor (single page): site scripts */
(function () {
  "use strict";

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }
  toggle.addEventListener("click", function () {
    setMenu(!nav.classList.contains("open"));
  });
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () { setMenu(false); });
  });

  // "Enquire about lessons" preselects the form subject
  document.querySelectorAll("[data-subject]").forEach(function (link) {
    link.addEventListener("click", function () {
      document.getElementById("subject").value = link.dataset.subject;
    });
  });

  // Photo lightbox (falls back to opening the image if <dialog> is unsupported)
  var lightbox = document.querySelector(".lightbox");
  if (lightbox && typeof lightbox.showModal === "function") {
    var lbImg = lightbox.querySelector("img");
    var lbCaption = lightbox.querySelector(".lightbox-caption");
    document.querySelectorAll(".gallery a").forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        lbImg.src = link.getAttribute("href");
        lbImg.alt = link.querySelector("img").alt;
        lbCaption.textContent = link.dataset.caption || "";
        lightbox.showModal();
      });
    });
    lightbox.querySelector(".lightbox-close").addEventListener("click", function () { lightbox.close(); });
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) lightbox.close();   // click on backdrop
    });
  }

  // Contact form (Web3Forms): submits via fetch and shows an inline status
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  var button = form.querySelector("button[type=submit]");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      form.reportValidity();
      return;
    }

    button.disabled = true;
    button.textContent = "Sending…";
    status.className = "form-status";
    status.textContent = "";

    fetch(form.action, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    })
      .then(function (response) {
        return response.json().then(function (data) {
          if (!response.ok || !data.success) throw new Error(data.message || "Submission failed");
        });
      })
      .then(function () {
        form.reset();
        form.classList.remove("was-validated");
        status.className = "form-status ok";
        status.textContent = "Thank you — your message has been sent. Alexander will be in touch soon.";
      })
      .catch(function () {
        status.className = "form-status error";
        status.textContent = "Sorry, your message could not be sent. Please try again or email directly.";
      })
      .finally(function () {
        button.disabled = false;
        button.textContent = "Send message";
      });
  });
})();
