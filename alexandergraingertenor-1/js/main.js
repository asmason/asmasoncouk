/* Alexander Grainger — Tenor : site scripts */
(function () {
  "use strict";

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Photo lightbox (Media page)
  var lightbox = document.getElementById("lightbox");
  if (lightbox) {
    lightbox.addEventListener("show.bs.modal", function (event) {
      var trigger = event.relatedTarget;
      var img = lightbox.querySelector("img");
      var caption = lightbox.querySelector(".lightbox-caption");
      img.src = trigger.getAttribute("href");
      img.alt = trigger.querySelector("img").alt;
      caption.textContent = trigger.dataset.caption || "";
    });
  }

  // Contact form (Web3Forms) — submits via fetch, shows inline status.
  var form = document.getElementById("contact-form");
  if (form) {
    // Preselect subject from link, e.g. contact.html?subject=lessons
    if (new URLSearchParams(window.location.search).get("subject") === "lessons") {
      form.querySelector("#subject").value = "Singing lessons";
    }

    var status = document.getElementById("form-status");
    var button = form.querySelector("button[type=submit]");

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopPropagation();

      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
      }

      button.disabled = true;
      button.textContent = "Sending…";
      status.className = "mt-3";
      status.textContent = "";

      fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      })
        .then(function (response) {
          return response.json().then(function (data) {
            if (!response.ok || !data.success) {
              throw new Error(data.message || "Submission failed");
            }
          });
        })
        .then(function () {
          form.reset();
          form.classList.remove("was-validated");
          status.className = "mt-3 alert alert-success";
          status.textContent = "Thank you — your message has been sent. Alexander will be in touch soon.";
        })
        .catch(function () {
          status.className = "mt-3 alert alert-danger";
          status.textContent = "Sorry, your message could not be sent. Please try again or email directly.";
        })
        .finally(function () {
          button.disabled = false;
          button.textContent = "Send message";
        });
    });
  }
})();
