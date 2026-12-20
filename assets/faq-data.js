/* Single source for the FAQ section, the FAQ schema and the chatbot.
   Edit answers here, then run: node _build/build.cjs
   Rules (NDC advisory, 14 Oct 2026): general information only, no outcome promises,
   no "best/painless/permanent", no prices or offers, always defer to an examination. */
window.FAQS = [
  {
    id: "location",
    cat: "clinic",
    q: "Where is Smile D'Sign Clinic?",
    a: "The clinic is at 101 Nook Apts, Santacruz West, Mumbai, Maharashtra 400054.",
    keys: ["where", "address", "location", "located", "directions", "map", "santacruz", "reach", "find"],
    link: { label: "Get directions", href: "https://maps.app.goo.gl/GoFjwsXrUyjSi5ro9?g_st=ic" }
  },
  {
    id: "book",
    cat: "clinic",
    q: "How do I book an appointment?",
    a: "You can call +91 98216 56707 or +91 77387 13077, send a WhatsApp message, or use the appointment request form on this website. The clinic will get back to you to confirm a date and time.",
    keys: ["book", "appointment", "consult", "visit", "schedule", "slot", "contact", "call", "phone", "number"],
    link: { label: "Request an appointment", href: "/#book" }
  },
  {
    id: "timings",
    cat: "clinic",
    q: "What are the clinic timings?",
    a: "Timings can change, so please call or WhatsApp the clinic to confirm before you visit.",
    keys: ["timing", "timings", "time", "hours", "open", "close", "sunday", "saturday", "today", "when open"]
  },
  {
    id: "treatments",
    cat: "treatments",
    q: "Which treatments are available at the clinic?",
    a: "Smile D'Sign Clinic offers orthodontics (braces and clear aligners), aesthetic dentistry, dental implants, endodontics (root canal treatment) and full mouth rehabilitation. Which option is suitable is discussed only after a clinical examination.",
    keys: ["treatment", "treatments", "services", "offer", "provide", "do you do", "available"]
  },
  {
    id: "doctor",
    cat: "clinic",
    q: "Who is Dr Neha Mehta?",
    a: "Dr Neha Mehta is an orthodontist with an MDS in Orthodontia and over three decades of practice. She leads Smile D'Sign Clinic in Santacruz West, Mumbai.",
    keys: ["who", "doctor", "dr", "neha", "mehta", "qualification", "mds", "experience", "orthodontist"]
  },
  {
    id: "braces-aligners",
    cat: "orthodontics",
    q: "Are braces or clear aligners better?",
    a: "Neither is better for everyone. Braces are fixed and work throughout the day; aligners are removable trays that need to be worn for most of the day. The right choice depends on your teeth, your bite and your routine, which is why an orthodontic examination comes first.",
    keys: ["braces or aligners", "aligner", "aligners", "invisible", "clear", "invisalign", "trays", "better", "difference", "vs"],
    link: { label: "Read the full guide", href: "/blog/braces-vs-clear-aligners" }
  },
  {
    id: "child-age",
    cat: "orthodontics",
    q: "At what age should a child first see an orthodontist?",
    a: "A first orthodontic check-up is commonly suggested around the age of 7. A check-up does not mean braces will start; it simply helps spot how the teeth and jaws are developing.",
    keys: ["child", "children", "kid", "kids", "son", "daughter", "age", "young", "baby teeth", "milk teeth", "when should"]
  },
  {
    id: "adults",
    cat: "orthodontics",
    q: "Am I too old for braces?",
    a: "Age is rarely the deciding factor. Many adults have orthodontic treatment. The health of the gums and supporting bone is checked first, and the options are discussed after an examination.",
    keys: ["old", "adult", "adults", "too late", "40", "50", "age limit", "grown"]
  },
  {
    id: "hurt",
    cat: "orthodontics",
    q: "Do braces hurt?",
    a: "It is common to feel some pressure or soreness for a few days after braces are fitted or adjusted. This usually settles. If anything feels unusual or uncomfortable for longer, contact the clinic.",
    keys: ["hurt", "pain", "painful", "sore", "soreness", "uncomfortable", "ache"]
  },
  {
    id: "duration",
    cat: "orthodontics",
    q: "How long does orthodontic treatment take?",
    a: "It varies from person to person. Many treatments take somewhere between one and two years, but some are shorter and some longer. A realistic estimate can only be given after an examination.",
    keys: ["how long", "duration", "months", "years", "time take", "long does", "finish"]
  },
  {
    id: "retainers",
    cat: "orthodontics",
    q: "Why do I need a retainer after braces?",
    a: "Teeth tend to drift back towards their old positions after active treatment. A retainer, fixed or removable, helps hold them in their new position. Your orthodontist will advise how long to wear it.",
    keys: ["retainer", "retainers", "after braces", "shift", "move back", "relapse"]
  },
  {
    id: "first-visit",
    cat: "clinic",
    q: "What happens at the first consultation?",
    a: "The first visit usually involves an examination of the teeth, gums and bite and a discussion of your concerns. Records such as X-rays, photographs or scans may be advised so the options can be explained clearly.",
    keys: ["first visit", "first consultation", "consultation", "what happens", "expect", "examination", "x-ray", "xray"]
  },
  {
    id: "cost",
    cat: "clinic",
    q: "How much does treatment cost?",
    a: "Fees depend on the treatment that is needed, so they are explained after an examination. Please contact the clinic for details.",
    keys: ["cost", "price", "fee", "fees", "charges", "how much", "expensive", "rate", "emi", "payment"]
  },
  {
    id: "emergency",
    cat: "orthodontics",
    q: "What should I do if a bracket breaks or a wire pokes?",
    a: "Contact the clinic so it can be checked. Until then, a small piece of orthodontic wax over the bracket or wire can make it more comfortable. Please do not try to cut or bend the wire yourself.",
    keys: ["broken", "break", "bracket", "wire", "poke", "poking", "loose", "came off", "emergency", "urgent"]
  },
  {
    id: "missing-tooth",
    cat: "treatments",
    q: "What are the options for a missing tooth?",
    a: "Common options include a dental implant, a bridge or a denture. Each has advantages and limitations, and suitability depends on factors such as bone support and overall oral health, which are assessed at an examination.",
    keys: ["missing", "implant", "implants", "bridge", "denture", "gap", "lost tooth", "replace"]
  },
  {
    id: "root-canal",
    cat: "treatments",
    q: "What is root canal treatment?",
    a: "Root canal treatment aims to treat infection or inflammation inside a tooth, so that the natural tooth can be retained where possible. Whether it is needed is decided after an examination and, usually, an X-ray.",
    keys: ["root canal", "rct", "nerve", "pulp", "infection", "abscess"]
  }
];
