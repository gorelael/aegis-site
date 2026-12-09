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
    ".ac-msg{font-size:14px;margin-top:10px}.ac-msg.bad{color:var(--bad,#b3261e)}" +
    ".ac-note{font-size:14px;color:var(--soft,#555);margin-top:10px;max-width:68ch}" +
    ".ac-wrap{overflow-x:auto;margin-top:16px}" +
    ".ac-sheet{position:relative;width:1000px;min-height:707px;box-sizing:border-box;background:#fff;color:#15111a;font-family:Archivo,Arial,sans-serif;overflow:hidden;border:1px solid #d8d2dc;margin:0 auto}" +
    ".ac-sheet .c1{position:absolute;left:0;top:0;width:330px;height:190px;background:#15111a;clip-path:polygon(0 0,100% 0,0 100%)}" +
    ".ac-sheet .c2{position:absolute;left:0;top:0;width:420px;height:150px;background:#ffd400;clip-path:polygon(0 0,100% 0,0 26%)}" +
    ".ac-sheet .c3{position:absolute;right:0;bottom:0;width:300px;height:110px;background:#15111a;clip-path:polygon(100% 0,100% 100%,0 100%)}" +
    ".ac-sheet .c4{position:absolute;right:0;bottom:0;width:420px;height:70px;background:#8a1f7a;clip-path:polygon(100% 62%,100% 100%,0 100%)}" +
    ".ac-in{position:relative;padding:44px 70px 40px}" +
    ".ac-brand{position:absolute;right:56px;top:34px;display:flex;align-items:center;gap:10px;text-align:left}" +
    ".ac-brand svg{width:52px;height:52px}.ac-brand b{display:block;font-size:20px;font-weight:900;letter-spacing:.02em;line-height:1}.ac-brand span{font-size:11px;letter-spacing:.18em;color:#5a5361;font-weight:700}" +
    ".ac-title{font-family:Georgia,'Times New Roman',serif;font-size:50px;font-weight:400;text-align:center;margin:64px 0 6px;letter-spacing:.01em}" +
    ".ac-sub{text-align:center;font-family:Georgia,serif;font-size:21px;margin:0}" +
    ".ac-name{text-align:center;font-family:Georgia,serif;font-style:italic;font-weight:700;font-size:46px;color:#8a1f7a;margin:6px 0 2px}" +
    ".ac-course{text-align:center;font-size:21px;font-weight:700;margin:8px auto 0;max-width:820px;line-height:1.25}" +
    ".ac-track{text-align:center;font-size:16px;color:#8a1f7a;font-weight:700;margin-top:4px}" +
    ".ac-date{text-align:center;font-family:Georgia,serif;font-size:18px;margin:12px 0 18px}" +
    ".ac-grid{display:grid;grid-template-columns:1.15fr 1fr;gap:34px;align-items:end;padding-right:30px}" +
    ".ac-mods h4{font-family:Georgia,serif;color:#8a1f7a;font-size:16px;margin:0 0 6px}.ac-mods ul{margin:0;padding-left:18px;font-size:12.5px;line-height:1.45}" +
    ".ac-stmt{font-size:12px;font-style:italic;line-height:1.45;margin:0 0 30px;color:#2c2531}" +
    ".ac-signame{font-family:'Brush Script MT','Segoe Script','Lucida Handwriting',cursive;font-size:30px;line-height:1;margin-bottom:2px}" +
    ".ac-sigline{border-top:1.5px solid #8a1f7a;padding-top:5px;font-family:Georgia,serif;font-size:13.5px;line-height:1.35}" +
    ".ac-meta{display:flex;gap:28px;font-size:11px;color:#5a5361;margin-top:22px;max-width:640px;flex-wrap:wrap}.ac-meta span{white-space:nowrap}" +
    ".ac-emp{width:1000px;box-sizing:border-box;background:#fff;color:#15111a;font-family:Archivo,Arial,sans-serif;border:1px solid #d8d2dc;margin:14px auto 0;padding:30px 44px}" +
    ".ac-emp h4{margin:0 0 4px;font-size:20px}.ac-emp table{border-collapse:collapse;width:100%;font-size:13px;margin:10px 0}.ac-emp td{border-bottom:1px solid #e3dde6;padding:6px 8px;vertical-align:top}.ac-emp td:first-child{color:#5a5361;width:200px}" +
    ".ac-sig3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:34px;font-size:12px;color:#5a5361}.ac-sig3 div{border-top:1px solid #15111a;padding-top:4px}" +
    "@media print{@page{size:landscape;margin:0}body *{visibility:hidden}#acCert,#acCert *{visibility:visible}#acCert{position:absolute;left:0;top:0;width:100%}.ac-wrap{overflow:visible;margin:0}.ac-sheet{border:0;width:100%;height:100vh;-webkit-print-color-adjust:exact;print-color-adjust:exact}.ac-emp{break-before:page;border:0;width:100%}}";
  document.head.appendChild(css);

  var TREFOIL = (function () { var d = "", r = function (x) { return x * Math.PI / 180; };
    [90, 210, 330].forEach(function (a) { var a1 = r(a - 30), a2 = r(a + 30), i = 1.5, o = 5;
      d += "M" + i * Math.cos(a1) + " " + i * Math.sin(a1) + "L" + o * Math.cos(a1) + " " + o * Math.sin(a1) + "A5 5 0 0 1 " + o * Math.cos(a2) + " " + o * Math.sin(a2) + "L" + i * Math.cos(a2) + " " + i * Math.sin(a2) + "A1.5 1.5 0 0 0 " + i * Math.cos(a1) + " " + i * Math.sin(a1) + "Z"; });
    return '<svg viewBox="-5.6 -5.6 11.2 11.2" aria-hidden="true"><circle r="5.5" fill="#ffd400"/><circle r="1" fill="#8a1f7a"/><path d="' + d + '" fill="#8a1f7a"/></svg>'; })();

  function newId(courseId) {
    var d = new Date(), p = function (n) { return String(n).padStart(2, "0"); };
    var r = Math.random().toString(36).slice(2, 8).toUpperCase();
    return "AHP-" + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + "-" + r;
  }

  function certHtml(o, f, id, when) {
    var mods = (o.modules || []).map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("");
    var stmt = o.statement || ("Online training was successfully completed and tested" + (o.dot ? " in accordance with 49 CFR Part 172, Subpart H." : ", with a passing score on the final assessment."));
    var h = '<div id="acCert"><div class="ac-sheet"><div class="c1"></div><div class="c2"></div><div class="c3"></div><div class="c4"></div><div class="ac-in">' +
      '<div class="ac-brand">' + TREFOIL + '<div><b>AEGIS</b><span>HEALTH PHYSICS</span></div></div>' +
      '<div class="ac-title">Certificate of Completion</div>' +
      '<p class="ac-sub">This certifies that</p>' +
      '<div class="ac-name">' + esc(f.name) + '</div>' +
      '<p class="ac-sub">has completed</p>' +
      '<div class="ac-course">' + esc(o.course) + '</div>' +
      (o.detail ? '<div class="ac-track">' + esc(o.detail) + '</div>' : '') +
      '<div class="ac-date">' + esc(when) + ' &nbsp;·&nbsp; Final exam ' + esc(o.score) + ' of ' + esc(o.total) + ', passed</div>' +
      '<div class="ac-grid"><div class="ac-mods">' + (mods ? '<h4>Modules covered in this course</h4><ul>' + mods + '</ul>' : '') + '</div>' +
      '<div><p class="ac-stmt">' + esc(stmt) + '</p>' +
      '<div class="ac-signame">' + esc(C.signer || "Lael W. Gore") + '</div>' +
      '<div class="ac-sigline">Authorized signature of the provider<br>' + esc(C.signerTitle || "Lael W. Gore, MS, CNMT · Aegis Health Physics") + '</div></div></div>' +
      '<div class="ac-meta"><span>Certificate ID ' + esc(id) + '</span><span>Course ' + esc(o.courseId) + (o.version ? ', version ' + esc(o.version) : '') + '</span><span>Records: Aegis Health Physics, Knoxville, Tennessee · ' + esc(C.email || "") + '</span></div>' +
      '</div></div>';
    if (o.dot) {
      var rows = [["Employee", f.name], ["Employer", f.employer || ""], ["Hazmat function", f.role || ""], ["Most recent training completed", when],
        ["Training materials", o.materials || o.course], ["Trainer", trainerLine()], ["Tested", "Final exam " + o.score + " of " + o.total + ", passed"], ["Certificate ID", id]];
      h += '<div class="ac-emp"><h4>Hazmat employee training record, 49 CFR 172.704(d)</h4>' +
        '<table>' + rows.map(function (r) { return "<tr><td>" + esc(r[0]) + "</td><td>" + esc(r[1]) + "</td></tr>"; }).join("") + "</table>" +
        '<p style="font-size:13px;margin:14px 0 0">Employer certification: I certify that the hazmat employee named above has been trained and tested as required by 49 CFR 172.704.</p>' +
        '<div class="ac-sig3"><div>Name and title</div><div>Signature</div><div>Date</div></div>' +
        '<p style="font-size:12px;color:#5a5361;margin:16px 0 0">Keep this record for the preceding three years of training, and for 90 days after the employee leaves hazmat duties. Training must be repeated at least every three years; air functions under the ICAO Technical Instructions and IATA DGR within 24 months.</p></div>';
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
      el.innerHTML = '<div class="ac-wrap">' + certHtml(o, f, id, when) + '</div>' +
        '<div class="ac-row"><button class="ac-btn" id="acPrint" type="button">Print or save as PDF</button><button class="ac-btn alt" id="acDl" type="button">Download a copy</button></div>' +
        '<p class="ac-msg' + (sent ? "" : " bad") + '">' + (sent ? "Your completion has been recorded with Aegis Health Physics." : "Your certificate is ready, but the completion could not be sent to Aegis. Email " + esc(C.email || "Aegis") + " with your certificate ID so it can be recorded.") + "</p>";
      document.getElementById("acPrint").onclick = function () { window.print(); };
      document.getElementById("acDl").onclick = function () {
        var doc = "<!doctype html><html><head><meta charset='utf-8'><title>" + esc(o.course) + " - " + esc(f.name) + "</title><style>" + css.textContent + "body{font-family:Arial,sans-serif;margin:20px;background:#eee}</style></head><body>" + certHtml(o, f, id, when) + "</body></html>";
        var a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([doc], { type: "text/html" }));
        a.download = (o.dot ? "Hazmat training record " : "Certificate ") + f.name.replace(/[^\w ]/g, "") + ".html";
        document.body.appendChild(a); a.click(); a.remove();
      };
      if (o.onDone) o.onDone();
    }
  };
})();
