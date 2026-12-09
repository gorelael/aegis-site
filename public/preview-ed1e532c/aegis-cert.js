/* Aegis Health Physics: completion records and certificates.
   Called by each course after a passing test:
   AegisComplete({mount, course, courseId, version, score, total, detail, note, dot, materials, functions, onDone}) */
(function () {
  var C = window.AEGIS_CONFIG || {};
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var configured = function () { return C.accessKey && C.accessKey.indexOf("PASTE") === -1 && C.endpoint; };
  var trainerLine = function () { return [C.trainer, C.phone, C.email].filter(Boolean).join(" · "); };

  var css = document.createElement("style");
  css.textContent =
    ".ac-form{display:grid;grid-template-columns:repeat(auto-fit,minmax(14em,1fr));gap:12px;margin-top:6px}" +
    ".ac-form label{display:block;font-weight:700;font-size:15px;margin:0 0 4px}" +
    ".ac-form input,.ac-form select{font:16px inherit;font-family:inherit;width:100%;padding:10px 12px;border:2px solid var(--line,#ccc);border-radius:8px;background:var(--bg,#fff);color:var(--ink,#111);min-height:44px}" +
    ".ac-row{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;align-items:center}" +
    ".ac-btn{font:700 15px inherit;font-family:inherit;min-height:44px;padding:10px 16px;border-radius:8px;border:2px solid var(--mag,#8a1f7a);background:var(--mag,#8a1f7a);color:var(--bg,#fff);cursor:pointer}" +
    ".ac-btn.alt{background:transparent;color:var(--mag,#8a1f7a)}" +
    ".ac-msg{font-size:14px;margin-top:10px}" +
    ".ac-msg.bad{color:var(--bad,#b3261e)}" +
    ".ac-note{font-size:14px;color:var(--soft,#555);margin-top:10px;max-width:68ch}" +
    ".ac-cert{border:10px solid #ffd400;outline:2px solid #8a1f7a;outline-offset:-16px;padding:clamp(22px,4vw,44px);text-align:center;background:#fff;color:#15111a;margin-top:16px}" +
    ".ac-cert h3{font-size:clamp(24px,3.4vw,34px);margin:6px 0 4px;font-weight:800}" +
    ".ac-cert .who{font-size:clamp(26px,4vw,40px);font-weight:800;border-bottom:2px solid #15111a;display:inline-block;padding:0 18px 4px;margin:10px 0}" +
    ".ac-cert table{margin:16px auto 0;border-collapse:collapse;text-align:left;font-size:14px;max-width:640px}" +
    ".ac-cert td{padding:5px 12px 5px 0;vertical-align:top}.ac-cert td:first-child{color:#5a5361;white-space:nowrap}" +
    ".ac-sig{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-top:30px;font-size:13px;color:#5a5361;text-align:left}" +
    ".ac-sig div{border-top:1px solid #15111a;padding-top:4px}" +
    ".ac-id{font-size:13px;color:#5a5361;margin-top:14px}" +
    "@media print{body *{visibility:hidden}.ac-cert,.ac-cert *{visibility:visible}.ac-cert{position:absolute;left:0;top:0;width:100%;margin:0}}";
  document.head.appendChild(css);

  function newId(courseId) {
    var d = new Date(), p = function (n) { return String(n).padStart(2, "0"); };
    var r = Math.random().toString(36).slice(2, 8).toUpperCase();
    return "AHP-" + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + "-" + r;
  }

  function certHtml(o, f, id, when) {
    var rows = [["Course", o.course + (o.version ? ", version " + o.version : "")]];
    if (o.detail) rows.push(["Module", o.detail]);
    if (f.employer) rows.push(["Employer", f.employer]);
    if (f.role) rows.push(["Hazmat function", f.role]);
    rows.push(["Completed", when]);
    rows.push(["Test result", o.score + " of " + o.total + ", passed"]);
    if (o.materials) rows.push(["Training materials", o.materials]);
    rows.push(["Trainer", trainerLine()]);
    rows.push(["Certificate ID", id]);
    var h = '<div class="ac-cert" id="acCert">' +
      '<div style="font-weight:800;font-size:18px">Aegis Health Physics</div>' +
      '<h3>' + (o.dot ? "Hazmat employee training record" : "Certificate of completion") + '</h3>' +
      '<div style="font-size:15px;color:#5a5361">' + (o.dot ? "49 CFR 172.704" : "This certifies that") + '</div>' +
      '<div class="who">' + esc(f.name) + '</div>' +
      '<table>' + rows.map(function (r) { return "<tr><td>" + esc(r[0]) + "</td><td>" + esc(r[1]) + "</td></tr>"; }).join("") + "</table>";
    if (o.dot) {
      h += '<p style="margin:20px auto 0;max-width:600px;font-size:14px">Employer certification: I certify that the employee named above has been trained and tested as required by 49 CFR 172.704.</p>' +
        '<div class="ac-sig"><div>Name and title</div><div>Signature</div><div>Date</div></div>' +
        '<p class="ac-id">Keep this record for the preceding three years of training and for 90 days after the employee leaves hazmat duties (49 CFR 172.704(d)).</p>';
    }
    return h + "</div>";
  }

  window.AegisComplete = function (o) {
    var el = document.getElementById(o.mount);
    if (!el) return;
    var saved = null;
    try { saved = JSON.parse(localStorage.getItem("aegisCert-" + o.courseId) || "null"); } catch (e) {}
    if (saved && saved.score === o.score) { show(saved.f, saved.id, saved.when, saved.sent); return; }

    var fn = o.functions ? '<div><label for="acRole">Hazmat function</label><select id="acRole">' + o.functions.map(function (x) { return "<option>" + esc(x) + "</option>"; }).join("") + "</select></div>" : "";
    el.innerHTML =
      '<div class="ac-form">' +
      '<div><label for="acName">Full name, as it should appear</label><input id="acName" type="text" autocomplete="name" required></div>' +
      '<div><label for="acEmail">Email</label><input id="acEmail" type="email" autocomplete="email" required></div>' +
      '<div><label for="acEmp">Employer' + (o.dot ? "" : " (optional)") + '</label><input id="acEmp" type="text" autocomplete="organization"' + (o.dot ? " required" : "") + "></div>" + fn +
      "</div>" +
      '<p class="ac-note">Your name, email, employer and score are sent to Aegis Health Physics to keep your completion record.' + (o.note ? " " + esc(o.note) : "") + "</p>" +
      '<div class="ac-row"><button class="ac-btn" id="acGo" type="button">Record completion and get certificate</button></div>' +
      '<div class="ac-msg" id="acMsg" aria-live="polite"></div>';

    document.getElementById("acGo").onclick = function () {
      var f = {
        name: document.getElementById("acName").value.trim(),
        email: document.getElementById("acEmail").value.trim(),
        employer: document.getElementById("acEmp").value.trim(),
        role: o.functions ? document.getElementById("acRole").value : ""
      };
      var msg = document.getElementById("acMsg");
      if (!f.name || !/^\S+@\S+\.\S+$/.test(f.email) || (o.dot && !f.employer)) {
        msg.className = "ac-msg bad"; msg.textContent = "Please enter your full name, a valid email" + (o.dot ? " and your employer." : "."); return;
      }
      var id = newId(o.courseId), when = new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
      var btn = this; btn.disabled = true; msg.className = "ac-msg"; msg.textContent = "Recording your completion…";
      var done = function (sent) {
        try { localStorage.setItem("aegisCert-" + o.courseId, JSON.stringify({ f: f, id: id, when: when, sent: sent, score: o.score })); } catch (e) {}
        show(f, id, when, sent);
      };
      if (!configured()) { done(false); return; }
      fetch(C.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: C.accessKey,
          subject: "Course completion: " + o.course + " - " + f.name,
          from_name: "Aegis training site",
          name: f.name, email: f.email, employer: f.employer || "-", hazmat_function: f.role || "-",
          course: o.course, course_id: o.courseId, version: o.version || "", module: o.detail || "-",
          score: o.score + " of " + o.total, certificate_id: id, completed: when
        })
      }).then(function (r) { return r.json(); }).then(function (j) { done(!!(j && j.success)); }).catch(function () { done(false); });
    };

    function show(f, id, when, sent) {
      el.innerHTML = certHtml(o, f, id, when) +
        '<div class="ac-row"><button class="ac-btn" id="acPrint" type="button">Print or save as PDF</button><button class="ac-btn alt" id="acDl" type="button">Download a copy</button></div>' +
        '<p class="ac-msg' + (sent ? "" : " bad") + '">' + (sent ? "Your completion has been recorded with Aegis Health Physics." : "Your certificate is ready, but the completion could not be sent to Aegis. Email " + esc(C.email || "Aegis") + " with your certificate ID so it can be recorded.") + "</p>";
      document.getElementById("acPrint").onclick = function () { window.print(); };
      document.getElementById("acDl").onclick = function () {
        var doc = "<!doctype html><html><head><meta charset='utf-8'><title>" + esc(o.course) + " - " + esc(f.name) + "</title><style>" + css.textContent + "body{font-family:Arial,sans-serif;margin:30px}</style></head><body>" + certHtml(o, f, id, when) + "</body></html>";
        var a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([doc], { type: "text/html" }));
        a.download = (o.dot ? "Hazmat training record " : "Certificate ") + f.name.replace(/[^\w ]/g, "") + ".html";
        document.body.appendChild(a); a.click(); a.remove();
      };
      if (o.onDone) o.onDone();
    }
  };
})();
