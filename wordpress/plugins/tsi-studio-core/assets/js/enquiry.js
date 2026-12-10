/**
 * Enquiry form: same rules and message format as src/lib/enquiry.ts in the React site.
 * Validates in the browser, then opens a pre-filled WhatsApp message. Nothing is posted.
 */
(function () {
  "use strict";
  var config = window.tsiEnquiry || { whatsapp: "919320003358", types: [] };

  var rules = {
    fullName: function (v) {
      if (v.length < 2) return "Please enter your full name.";
      if (v.length > 100) return "Name is too long.";
    },
    email: function (v) {
      if (v.length > 255) return "Email is too long.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Please enter a valid email address.";
    },
    phone: function (v) {
      if (!/^\+?[\d\s()-]{8,18}$/.test(v)) return "Please enter a valid contact number.";
    },
    projectType: function (v) {
      if (config.types.indexOf(v) === -1) return "Please choose a project type.";
    },
    location: function (v) {
      if (v.length > 120) return "Location is too long.";
    },
    area: function (v) {
      if (v.length > 60) return "Area is too long.";
    },
    timeline: function (v) {
      if (v.length > 120) return "Timeline is too long.";
    },
    investment: function (v) {
      if (v.length > 120) return "Investment range is too long.";
    },
    description: function (v) {
      if (v.length < 10) return "Please tell us a little about your project.";
      if (v.length > 2000) return "Please keep the description under 2000 characters.";
    },
  };

  function message(d) {
    return [
      "Hello The Studio Infinito, I'd like to discuss a project.",
      "",
      "Name: " + d.fullName,
      "Email: " + d.email,
      "Contact: " + d.phone,
      "Project type: " + d.projectType,
      d.location ? "Location: " + d.location : "",
      d.area ? "Approximate area: " + d.area : "",
      d.timeline ? "Project timeline: " + d.timeline : "",
      d.investment ? "Approximate investment range: " + d.investment : "",
      "",
      d.description,
    ]
      .filter(Boolean)
      .join("\n");
  }

  function setError(form, name, text) {
    var el = form.querySelector("#tsi-" + name + "-error");
    var input = form.elements[name];
    if (el) el.textContent = text || "";
    if (input) input.setAttribute("aria-invalid", text ? "true" : "false");
  }

  function submit(event) {
    event.preventDefault();
    var form = event.currentTarget;
    var data = {};
    var first = null;
    Object.keys(rules).forEach(function (name) {
      var value = String((form.elements[name] && form.elements[name].value) || "").trim();
      data[name] = value;
      var error = rules[name](value);
      setError(form, name, error);
      if (error && !first) first = form.elements[name];
    });
    var consent = form.elements.consent && form.elements.consent.checked;
    setError(form, "consent", consent ? "" : "Please agree to the privacy notice to continue.");
    if (!consent && !first) first = form.elements.consent;
    if (first) {
      first.focus();
      return;
    }
    var url = "https://wa.me/" + config.whatsapp + "?text=" + encodeURIComponent(message(data));
    window.open(url, "_blank", "noopener,noreferrer");
    var status = form.querySelector(".tsi-enquiry__status");
    if (status) {
      status.textContent = "Your enquiry is ready in WhatsApp. Press send there to deliver it. ";
      var link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Open WhatsApp again";
      status.append(link);
    }
  }

  document.querySelectorAll("[data-tsi-enquiry]").forEach(function (form) {
    form.addEventListener("submit", submit);
  });
})();
