// Builds the homepage from data.js. You normally don't need to edit this file.
(function () {
  var S = SITE, P = S.profile;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  };
  // **bold** support for author lists
  var rich = function (s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"); };
  var ext = function (u) { return /^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ""; };
  var a = function (t, u) { return '<a href="' + esc(u) + '"' + ext(u) + ">" + esc(t) + "</a>"; };

  // Hero
  var parts = P.name.split(" ");
  $("name").innerHTML = "<strong>" + esc(parts[0]) + "</strong> " + esc(parts.slice(1).join(" "));
  $("subtitle").textContent = P.subtitle || P.headline;
  $("tagline").textContent = P.tagline;
  $("photo").src = P.photo;
  $("bio").innerHTML = S.bio.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
  var iconFor = { "GitHub": "fa-brands fa-github", "LinkedIn": "fa-brands fa-linkedin", "Google Scholar": "ai ai-google-scholar" };
  var icons = '<a href="mailto:' + esc(P.email) + '" aria-label="Email" title="Email"><i class="fa-solid fa-envelope"></i></a>';
  Object.keys(P.links).forEach(function (k) {
    icons += '<a href="' + esc(P.links[k]) + '"' + ext(P.links[k]) + ' aria-label="' + esc(k) + '" title="' + esc(k) + '"><i class="' + (iconFor[k] || "fa-solid fa-link") + '"></i></a>';
  });
  $("heroIcons").innerHTML = icons;
  if (P.cv) { $("cvBtn").href = P.cv; } else { $("cvBtn").hidden = true; }

  // Footer
  $("contactLine").innerHTML = esc(P.location) + " · " + '<a href="mailto:' + esc(P.email) + '">' + esc(P.email) + "</a>";
  $("footLinks").innerHTML = Object.keys(P.links).map(function (k) { return a(k, P.links[k]); }).join("") + (P.cv ? a("CV (PDF)", P.cv) : "");
  $("year").textContent = new Date().getFullYear();

  // Section renderers
  function entry(e) {
    var t = e.role || e.degree || e.title;
    var org = e.org || e.school || "";
    var place = e.place ? " · " + e.place : "";
    var mark = e.logo
      ? '<div class="org-logo' + (/seal/.test(e.logo) ? " seal" : "") + '"><img class="' + (e.logoDark ? "logo-light" : "") + '" src="' + esc(e.logo) + '" alt="" loading="lazy" />' +
        (e.logoDark ? '<img class="logo-dark" src="' + esc(e.logoDark) + '" alt="" loading="lazy" />' : "") + "</div>"
      : e.logoBlank ? '<div class="org-logo" aria-hidden="true"></div>' : "";
    var body = '<div class="entry-head"><div><span class="entry-title">' + esc(t) + "</span>" +
      (org ? '<div class="muted small">' + esc(org) + esc(place) + "</div>" : "") +
      '</div><div class="entry-date">' + esc(e.period) + "</div></div>" +
      (e.bullets ? "<ul>" + e.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>" : "") +
      (e.tags ? '<div class="tags">' + e.tags.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</div>" : "");
    return '<div class="entry' + (mark ? " has-logo" : "") + '">' + mark + "<div>" + body + "</div></div>";
  }
  var sections = [
    ["research", "Research", function (list) {
      return '<div class="cards">' + list.map(function (r) {
        return '<article class="card"><div class="card-top"><span class="badge' + (r.wip ? " wip" : "") + '">' + esc(r.status) + "</span>" +
          (r.logo ? '<img class="venue-logo" src="' + esc(r.logo) + '" alt="' + esc(r.logoAlt || "") + '" width="120" height="48" />' : "") + "</div>" +
          '<h3><a href="' + esc(r.page) + '">' + esc(r.title) + "</a></h3>" +
          '<div class="muted small">' + esc(r.subtitle) + "</div><p>" + esc(r.summary) + "</p>" +
          '<a class="more" href="' + esc(r.page) + '">Read the full write-up →</a></article>';
      }).join("") + "</div>";
    }],
    ["publications", "Publications", function (list) {
      return list.map(function (p) {
        return '<div class="entry"><div class="entry-head"><span class="entry-title">' + esc(p.title) + '</span><span class="entry-date">' + esc(p.year) + "</span></div>" +
          "<div>" + rich(p.authors) + "</div>" +
          '<div class="muted small"><em>' + esc(p.venue) + "</em>" + (p.note ? " " + esc(p.note) : "") + "</div>" +
          '<div class="pub-links">' + p.links.map(function (l) { return a(l[0], l[1]); }).join("") + "</div></div>";
      }).join("");
    }],
    ["experience", "Experience", function (l) { return l.map(entry).join(""); }],
    ["teaching", "Teaching & Mentorship", function (l) { return l.map(entry).join(""); }],
    ["education", "Education", function (l) { return l.map(entry).join(""); }],
    ["leadership", "Leadership & Academic Service", function (l) { return l.map(entry).join(""); }],
  ];

  var main = $("sections"), nav = $("nav");
  sections.forEach(function (s) {
    var data = S[s[0]];
    if (!data || !data.length) return;
    main.insertAdjacentHTML("beforeend", '<section class="block" id="' + s[0] + '"><h2>' + s[1] + "</h2>" + s[2](data) + "</section>");
    nav.insertAdjacentHTML("beforeend", '<a href="#' + s[0] + '">' + s[1].split(" &")[0] + "</a>");
  });

  // Skills & credentials
  var sk = S.skills || {}, keys = Object.keys(sk);
  if (keys.length) {
    var html = '<section class="block" id="skills"><h2>Skills & Credentials</h2><dl class="skill-grid">' +
      keys.map(function (k) { return "<div><dt>" + esc(k) + "</dt><dd>" + esc(sk[k]) + "</dd></div>"; }).join("") + "</dl>";
    if (S.credentials && S.credentials.length)
      html += '<h3 class="sub-h">Credentials</h3><ul>' + S.credentials.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>";
    main.insertAdjacentHTML("beforeend", html + "</section>");
    nav.insertAdjacentHTML("beforeend", '<a href="#skills">Skills</a>');
  }
  nav.insertAdjacentHTML("beforeend", '<a href="#contact">Contact</a>');
})();
