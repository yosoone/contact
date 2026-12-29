/* Yoso's default contact form (contact.yoso.one).
   Sends the message to the Yoso forms Worker (https://forms.yoso.one/contact, code in the yosokuro
   repo's worker/), which checks Cloudflare Turnstile and emails it to Yoso.
   Wording below is a draft for Yoso. */
(function () {
  "use strict";
  var cf = document.getElementById("cf");
  if (!cf) return;
  var msg = document.getElementById("cfMsg"), send = document.getElementById("cfSend");
  var F = cf.elements;
  var ERR = {
    missing: "Please add your name and a message.",
    email: "Please check your email address.",
    spam: "The spam check didn’t pass. Please try again.",
    send: "The message couldn’t be sent just now. Please try again in a moment."
  };
  function say(t) { msg.textContent = t; }

  // Links from the other sites can fill the form in:
  //   ?work=Enso%203%20(2019-KAK-003)   'Which work' (and 'About' becomes a painting or scroll)
  //   ?topic=commission                 'About': work, print, commission, exhibition, note or general
  var q = new URLSearchParams(location.search);
  var work = (q.get("work") || "").trim().slice(0, 160), topic = q.get("topic") || (work ? "work" : "");
  if (work) F["work"].value = work;
  if (Array.prototype.some.call(F["topic"].options, function (o) { return o.value === topic; })) F["topic"].value = topic;

  cf.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = F["name"].value.trim(), email = F["email"].value.trim(), text = F["message"].value.trim();
    if (!name || !text) { say(ERR.missing); (name ? F["message"] : F["name"]).focus(); return; }
    if (!email || !F["email"].checkValidity()) { say(ERR.email); F["email"].focus(); return; }
    send.disabled = true;
    say("Sending…");
    fetch(cf.action, { method: "POST", body: new FormData(cf) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok && j.ok, error: j.error }; }); })
      .catch(function () { return { ok: false }; })
      .then(function (res) {
        send.disabled = false;
        if (res.ok) {
          cf.reset();
          say("Thank you. Your message is on its way, and Yoso will reply by email.");
        } else {
          say(ERR[res.error] || ERR.send);
        }
        try { if (window.turnstile) window.turnstile.reset("#cfTs"); } catch (err) {}
      });
  });
})();
