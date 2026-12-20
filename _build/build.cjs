/* Fills shared partials into every page and writes sitemap.xml.
   Run from the site folder:  node _build/build.cjs
   Markers: <!-- NAV:START --><!-- NAV:END -->, FOOTER, FAQ, LD:SITE, LD:FAQ */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://dr-neha-mehta.vercel.app";
const TODAY = new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10); // IST

// FAQ data is shared with the chatbot
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "assets/faq-data.js"), "utf8"), sandbox);
const FAQS = sandbox.window.FAQS;

const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const social = `<div class="socials" aria-label="Social media">
          <!-- Instagram and LinkedIn links intentionally left empty: add profile URLs here -->
          <a href="#" aria-label="Instagram" data-social><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg></a>
          <a href="#" aria-label="LinkedIn" data-social><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.9 8.5H3.6V20h3.3V8.5zM5.3 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 13.3c0-3.1-1.7-5-4.4-5-1.5 0-2.6.8-3 1.5V8.5H9.7V20H13v-6c0-1.4.6-2.6 2.1-2.6s1.9 1.2 1.9 2.7V20h3.4v-6.7z"/></svg></a>
        </div>`;

const NAV = `
<a class="skip-link" href="#top">Skip to main content</a>
<header class="nav" id="nav">
  <div class="wrap">
    <a href="/" class="brand" aria-label="Smile D'Sign Clinic home">
      <img class="brand-mark" src="/assets/logo-mark.svg" width="44" height="44" alt="" aria-hidden="true">
      <span><b>Smile D'Sign</b><small>Clinic · Embracing Smiles</small></span>
    </a>
    <nav aria-label="Primary">
      <ul>
        <li><a href="/#about">About</a></li>
        <li><a href="/#expertise">Expertise</a></li>
        <li><a href="/#services">Services</a></li>
        <li><a href="/#journey">Journey</a></li>
        <li><a href="/#guides">Guides</a></li>
        <li><a href="/#faq">FAQ</a></li>
        <li><a href="/blog">Blog</a></li>
        <li><a href="/#visit">Visit</a></li>
      </ul>
    </nav>
    <a href="/#book" class="btn btn-gold">Book Appointment</a>
    <button class="burger" id="burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="drawer"><svg width="18" height="14" viewBox="0 0 18 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M1 1h16M1 7h16M1 13h16"/></svg></button>
  </div>
</header>

<div class="drawer" id="drawer" role="dialog" aria-modal="true" aria-label="Navigation menu" aria-hidden="true">
  <button class="close" id="drawerClose" type="button" aria-label="Close menu">&times;</button>
  <a href="/#about">About</a>
  <a href="/#expertise">Expertise</a>
  <a href="/#services">Treatments &amp; Services</a>
  <a href="/#learn">Braces or aligners</a>
  <a href="/#guides">Patient guides</a>
  <a href="/#faq">FAQ</a>
  <a href="/blog">Blog</a>
  <a href="/#book">Appointments</a>
  <a href="/#visit">Visit</a>
</div>
`;

const FOOTER = `
<footer>
  <div class="wrap">
    <div class="foot-top">
      <div>
        <p class="big">Dr Neha Mehta<br><em>Embracing smiles.</em></p>
        ${social}
      </div>
      <div>
        <h4>Contact</h4>
        <ul>
          <li><a href="tel:+919821656707">+91 98216 56707</a></li>
          <li><a href="tel:+917738713077">+91 77387 13077</a></li>
          <li><a href="mailto:nehamehta1969@gmail.com">nehamehta1969@gmail.com</a></li>
        </ul>
      </div>
      <div>
        <h4>Clinic</h4>
        <ul>
          <li>Smile D'Sign Clinic</li>
          <li>101 Nook Apts, Santacruz West</li>
          <li>Mumbai, Maharashtra 400054</li>
        </ul>
      </div>
      <div>
        <h4>Explore</h4>
        <ul>
          <li><a href="/#services">Treatments &amp; Services</a></li>
          <li><a href="/#faq">Common questions</a></li>
          <li><a href="/blog">Blog</a></li>
          <li><a href="/blog/braces-vs-clear-aligners">Braces vs clear aligners</a></li>
        </ul>
      </div>
    </div>
    <p class="disclaimer">This content is for general dental awareness and education. Individual dental concerns require a professional examination and personalised advice.</p>
    <div class="foot-bot">
      <span>&copy; <span id="yr">${new Date().getFullYear()}</span> Dr Neha Mehta · Smile D'Sign Clinic</span>
      <span>MDS Orthodontia · Santacruz West, Mumbai</span>
    </div>
  </div>
</footer>
`;

const FAQ_CATS = [
  { id: "all", label: "All" },
  { id: "clinic", label: "Clinic & booking" },
  { id: "orthodontics", label: "Braces & aligners" },
  { id: "treatments", label: "Treatments" }
];

const FAQ = `
<!-- ============ FAQ ============ -->
<section class="faq" id="faq">
  <div class="wrap">
    <div class="faq-side">
      <span class="eyebrow rv">Common questions</span>
      <h2 class="rv d1">Questions patients <em>often ask.</em></h2>
      <p class="lead rv d2">Short, general answers about the clinic and orthodontic treatment. For anything specific to you, an examination is always the right first step.</p>
      <div class="faq-tools rv d2">
        <label class="faq-search-lbl" for="faqSearch">Filter questions</label>
        <input class="faq-search" id="faqSearch" type="search" placeholder="Search braces, retainers, timings..." autocomplete="off">
        <div class="faq-cats" role="group" aria-label="Filter questions by topic">
${FAQ_CATS.map((c, i) => `          <button type="button" data-faq-cat="${c.id}" aria-pressed="${i === 0 ? "true" : "false"}"${i === 0 ? ' class="on"' : ""}>${esc(c.label)}</button>`).join("\n")}
        </div>
        <p class="faq-count" id="faqCount" aria-live="polite">${FAQS.length} questions shown</p>
        <button type="button" class="btn btn-line-gold faq-chat-btn" id="openFaqBot">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/></svg>
          Ask a quick question
        </button>
      </div>
    </div>
    <div>
      <div class="faq-list rv d2" id="faqList">
${FAQS.map(f => `        <details class="faq-item" data-cat="${esc(f.cat || "clinic")}"><summary>${esc(f.q)}</summary><p>${esc(f.a)}${f.link ? ` <a href="${f.link.href}"${f.link.href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${esc(f.link.label)}</a>` : ""}</p></details>`).join("\n")}
      </div>
      <p class="faq-empty" id="faqEmpty" hidden>No questions match that search. Call or WhatsApp the clinic for direct help.</p>
    </div>
  </div>
</section>
`;

const ld = obj => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`;

const LD_SITE = ld({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": SITE + "/#website",
      url: SITE + "/",
      name: "Smile D'Sign Clinic",
      alternateName: "Dr Neha Mehta · Smile D'Sign Clinic",
      description: "Dr Neha Mehta, MDS Orthodontia, Smile D'Sign Clinic, Santacruz West, Mumbai. Orthodontics, braces, clear aligners, aesthetic dentistry, implants, endodontics and full mouth rehabilitation.",
      inLanguage: "en-IN",
      publisher: { "@id": SITE + "/#clinic" }
    },
    {
      "@type": "Dentist",
      "@id": SITE + "/#clinic",
      name: "Smile D'Sign Clinic",
      slogan: "Embracing Smiles",
      description: "Orthodontic and dental clinic led by Dr Neha Mehta, MDS (Orthodontics), in Santacruz West, Mumbai.",
      url: SITE + "/",
      image: SITE + "/assets/cover.jpg",
      logo: SITE + "/assets/cover.jpg",
      telephone: "+91-98216-56707",
      email: "nehamehta1969@gmail.com",
      currenciesAccepted: "INR",
      isAcceptingNewPatients: true,
      medicalSpecialty: [
        "https://schema.org/Dentistry",
        "Orthodontics"
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "101 Nook Apts",
        addressLocality: "Santacruz West, Mumbai",
        addressRegion: "Maharashtra",
        postalCode: "400054",
        addressCountry: "IN"
      },
      hasMap: "https://maps.app.goo.gl/GoFjwsXrUyjSi5ro9?g_st=ic",
      areaServed: [
        { "@type": "Place", name: "Santacruz West, Mumbai" },
        { "@type": "City", name: "Mumbai" }
      ],
      founder: { "@id": SITE + "/#dr-neha-mehta" },
      employee: { "@id": SITE + "/#dr-neha-mehta" },
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+91-98216-56707",
          contactType: "appointments and clinic inquiries"
        },
        {
          "@type": "ContactPoint",
          telephone: "+91-77387-13077",
          contactType: "appointment scheduling and WhatsApp"
        }
      ],
      availableService: [
        { name: "Orthodontics", description: "Braces and aligners used to address crowding, spacing and bite concerns." },
        { name: "Clear aligners", description: "Removable transparent trays assessed after an orthodontic examination." },
        { name: "Aesthetic dentistry", description: "Treatments that address the shape, shade and proportion of teeth." },
        { name: "Dental implants", description: "Options for replacing missing teeth, subject to bone support and oral health." },
        { name: "Root canal treatment", description: "Endodontic treatment aimed at retaining the natural tooth where possible." },
        { name: "Full mouth rehabilitation", description: "Planned, staged approach to restoring several teeth and the bite." }
      ].map(s => ({ "@type": "MedicalProcedure", name: s.name, description: s.description, url: SITE + "/#expertise" }))
    },
    {
      "@type": "Person",
      "@id": SITE + "/#dr-neha-mehta",
      name: "Dr Neha Mehta",
      honorificPrefix: "Dr",
      jobTitle: "Orthodontist",
      description: "Orthodontist with an MDS in Orthodontia and over three decades of practice at Smile D'Sign Clinic, Santacruz West, Mumbai.",
      gender: "https://schema.org/Female",
      image: SITE + "/assets/dr-neha-mehta.png",
      worksFor: { "@id": SITE + "/#clinic" },
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "degree",
          name: "MDS (Orthodontics)"
        }
      ],
      knowsAbout: [
        "Orthodontics",
        "Braces",
        "Clear aligners",
        "Aesthetic dentistry",
        "Dental implants",
        "Endodontics",
        "Full mouth rehabilitation"
      ]
    }
  ]
});

const LD_FAQ = ld({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(f => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a }
  }))
});

const fill = (html, name, content) => {
  const re = new RegExp(`<!-- ${name}:START -->[\\s\\S]*?<!-- ${name}:END -->`, "g");
  return html.replace(re, `<!-- ${name}:START -->${content}<!-- ${name}:END -->`);
};

const ETHICS_PATTERNS = [
  /\bpainless\b/i,
  /\bguarantee(d|s)?\b/i,
  /\bbest (dentist|orthodontist|clinic|doctor)\b/i,
  /\blimited slots?\b/i,
  /\bdiscount(s)?\b/i,
  /\b100%\b/i
];

const blogFiles = fs.readdirSync(path.join(ROOT, "blog")).filter(n => n.endsWith(".html") && n !== "index.html");
const pages = ["index.html", "404.html", "blog/index.html", ...blogFiles.map(n => "blog/" + n)];

for (const p of pages) {
  const file = path.join(ROOT, p);
  if (!fs.existsSync(file)) continue;
  let h = fs.readFileSync(file, "utf8");
  h = fill(h, "NAV", NAV);
  h = fill(h, "FOOTER", FOOTER);
  h = fill(h, "FAQ", FAQ);
  h = fill(h, "LD:SITE", LD_SITE);
  h = fill(h, "LD:FAQ", LD_FAQ);
  fs.writeFileSync(file, h);

  if (h.includes("—")) console.warn("WARN: EM DASH in", p);

  // Validate every JSON-LD block parses cleanly
  const ldMatches = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  for (let i = 0; i < ldMatches.length; i++) {
    try {
      JSON.parse(ldMatches[i][1]);
    } catch (err) {
      console.error(`ERROR: Invalid JSON-LD #${i + 1} in ${p}:`, err.message);
      process.exitCode = 1;
    }
  }

  // Strip tags/scripts/comments for ethics text scan
  const textOnly = h
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ");
  for (const rx of ETHICS_PATTERNS) {
    if (rx.test(textOnly)) console.warn(`WARN: Ethics check (${rx}) in ${p}`);
  }

  console.log("built", p, `(${ldMatches.length} JSON-LD valid)`);
}

// sitemap: use article:modified_time for blog posts when available, else TODAY
const getModified = relPath => {
  const h = fs.readFileSync(path.join(ROOT, relPath), "utf8");
  const m = h.match(/<meta property="article:modified_time" content="([^"]+)">/);
  return m ? m[1].slice(0, 10) : TODAY;
};

const urls = [
  { loc: "/", lastmod: TODAY, pri: "1.0" },
  { loc: "/blog", lastmod: TODAY, pri: "0.8" },
  ...blogFiles.map(n => ({
    loc: "/blog/" + n.replace(/\.html$/, ""),
    lastmod: getModified("blog/" + n),
    pri: "0.7"
  }))
];
fs.writeFileSync(
  path.join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map(u => `  <url><loc>${SITE}${u.loc}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.pri}</priority></url>`).join("\n") +
  `\n</urlset>\n`
);
console.log("sitemap:", urls.length, "urls");
