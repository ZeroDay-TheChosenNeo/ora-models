/* ------------------------------------------------------------------
   IMM — Ionian Model Management — translations (EN / GR).
   Language order: ?lang=el|en in the URL → saved choice (localStorage) → English.
   Static HTML uses data-i18n="key" (text) or data-i18n-html="key" (text with <em>/<br>),
   data-i18n-placeholder / data-i18n-aria for attributes. JS uses ORA_I18N.t("key", {vars}).
   To add a language: copy the `en` block, translate, add it to LANGS.
------------------------------------------------------------------- */
(function () {
  const LANGS = ["en", "el"];
  const KEY = "ora-lang";

  const dict = {
    en: {
      "meta.home": "IMM — Ionian Model Management", "meta.contact": "Contact — IMM",
      "skip": "Skip to content",
      "nav.news": "News", "nav.join": "Become a model", "nav.contact": "Contact", "hero.cta": "Discover", "nav.call": "Call us", "nav.callAria": "Call us to book a model",
      "nav.search": "Search models", "nav.menuOpen": "Open menu", "nav.menuClose": "Close menu",
      "nav.lang": "Language",
      "search.placeholder": "Search model…", "search.close": "Close search", "search.none": "No model found for “{q}”.",
      "div.women": "Women", "div.men": "Men", "div.curvy": "Curvy", "div.influencers": "Influencers",
      "footer.divisions": "Divisions", "footer.booking": "Booking", "footer.studio": "Studio",
      "footer.note": "Prototype — placeholder content.",

      "hero.eyebrow": "Model & Talent Management",
      "hero.l1": "Faces with", "hero.l2": "a <em>point</em>", "hero.l3": "of view.",
      "hero.text": "We scout, develop and represent models and creators — and connect them with the brands, photographers and magazines that shape fashion.",
      "hero.city": "Athens — Thessaloniki — Corfu", "hero.scroll": "Scroll",
      "home.divisions": "Divisions",
      "home.talents": "{n} talents →",
      "faces.eyebrow": "Just signed", "faces.title": "New <em>faces</em>",
      "faces.prev": "Previous models", "faces.next": "Next models", "faces.rail": "New faces, scroll horizontally",
      "news.eyebrow": "Latest work", "news.title": "News",
      "manifesto.quote": "“We don’t look for perfect.<br>We look for <em>unforgettable.</em>”",
      "manifesto.cite": "— Founder, IMM",
      "services.eyebrow": "For brands", "services.title": "Services",
      "services.01.title": "Model Booking", "services.01.text": "Campaigns, e-commerce, lookbooks and editorials — Athens, Thessaloniki and abroad.",
      "services.02.title": "Runway & Shows", "services.02.text": "Full show casting, fittings and on-the-day model coordination.",
      "services.03.title": "Influencer Campaigns", "services.03.text": "Matching brands with creators, from briefing to reporting.",
      "services.04.title": "Scouting & Development", "services.04.text": "We find new faces and build their careers, books and placements.",
      "join.title": "Become<br>a <em>model</em>",
      "join.text": "No experience needed. Send us four natural photos — no make-up, no filters — and a few details. We reply to every application.",
      "join.cta": "Apply now →",
      "contact.eyebrow": "Contact", "contact.title": "Let’s find<br><em>the right face.</em>",
      "contact.phoneLead": "Bookings by phone", "contact.hours": "Monday – Friday, 10:00 – 19:00",
      "contact.emailLead": "Briefs & castings by email", "apply.eyebrow": "Scouting", "tab.join": "Become a model",
      "f.email": "Email *", "f.authorize": "Do you authorise IMM to review the information you sent and contact you about this application? *", "f.agencyName": "Which agency?", "f.agency": "Are you currently represented by an agency? *", "f.work.both": "Both", "f.work.influ": "Influencing", "f.work.model": "Modelling", "f.work": "Which work interests you? *", "f.exp.regular": "Regular professional modelling work", "f.exp.some": "Some paid modelling jobs", "f.exp.tests": "Practice or test shoots only", "f.exp.none": "No previous experience", "f.exp": "Modelling experience *", "f.bust": "Chest / bust (cm)",
      "apply.title": "Applying to IMM",
      "apply.p1": "Applications are open to everyone aged 16 and over. There are no height or size requirements — we look for character, presence and attitude.",
      "apply.p2": "If we would like to meet you, we will be in touch within two weeks. If you don't hear from us, you're welcome to apply again in six months.",
      "f.gender": "Gender *", "f.choose": "Choose…", "f.g.female": "Female", "f.g.male": "Male", "f.g.nb": "Non-binary", "f.g.none": "Prefer not to say",
      "f.dob": "Date of birth *", "f.pronouns": "Pronouns", "f.waist": "Waist (cm)", "f.clothing": "Clothing size", "f.shoe": "Shoe size (EU)",
      "f.location": "City and country *", "f.phone": "Phone (with country code) *",
      "f.scouted": "Have you been scouted by us? *", "f.yes": "Yes", "f.no": "No",
      "f.photosHint": "Four recent, natural photos in daylight — no make-up, no filters, no sunglasses, simple fitted clothes. Up to 10 MB each.",
      "f.ph.face": "Face", "f.ph.profile": "Profile", "f.ph.full": "Full length", "f.ph.smile": "Smiling", "f.ph.bad": "Please choose an image file up to 10 MB.", "f.ph.change": "Change",
      "f.consent": "I am 16 or older (or have a parent's consent) and agree that IMM keeps my details and photos to review my application. *",
      "f.tooYoung": "Applicants must be 16 or older.",
      "f.fullname": "Full name *", "f.age": "Age *", "f.height": "Height (cm) *", "f.city": "City",
      "f.instagram": "Instagram username *", "f.photos": "Photos *",
      "f.sendJoin": "Send application",
      "f.error": "Please fill in the required fields (*) with valid details.",
      "f.ok": "Thank you — your application has been received. (Prototype: not sent.)",

      "roster.eyebrow": "IMM — Roster", "roster.all": "All", "roster.search": "Search by name…",
      "roster.searchLabel": "Search by name", "roster.cityLabel": "Filter by city",
      "roster.count1": "1 talent", "roster.countN": "{n} talents", "roster.empty": "No talents match your search.",

      "card.newFace": "New face", "card.followers": "{n} followers", "card.for": "{type} for {brand}",

      "p.height": "Height", "p.bust": "Bust", "p.chest": "Chest", "p.waist": "Waist", "p.hips": "Hips",
      "p.shoe": "Shoe", "p.hair": "Hair", "p.eyes": "Eyes", "p.followers": "Followers", "p.niche": "Niche",
      "p.basedIn": "Based in", "p.photo": "photo", "p.prev": "Previous photo", "p.next": "Next photo",
      "p.show": "Show photo {n}", "p.portfolio": "portfolio", "p.call": "Call to book {name}", "p.callNote": "Bookings are made by phone only.",
      "p.latest": "Latest work", "p.portfolioTitle": "Portfolio", "p.polaroids": "Polaroids", "p.zoom": "Enlarge photo {n}", "p.close": "Close", "p.more": "More {div}", "p.alsoLike": "You may also like",

      "s.model": "Model", "s.client": "Client", "s.photo": "Photographed by", "s.styling": "Styling",
      "s.gallery": "Gallery", "s.galleryRail": "Story gallery, scroll horizontally", "s.prev": "Previous", "s.next": "Next",
      "s.full": "The full profile for", "s.nextStory": "Next story", "s.for": "for",
      "newsTitle": "{model} for {brand} {season}",

      "brand.address": "Leof. Vasilissis Sofias 00, Athens",
      values: {},
    },

    el: {
      "meta.home": "IMM — Ionian Model Management", "meta.contact": "Επικοινωνία — IMM",
      "skip": "Μετάβαση στο περιεχόμενο",
      "nav.news": "Νέα", "nav.join": "Γίνε μοντέλο", "nav.contact": "Επικοινωνία", "hero.cta": "Ανακαλύψτε", "nav.call": "Καλέστε μας", "nav.callAria": "Καλέστε μας για κράτηση μοντέλου",
      "nav.search": "Αναζήτηση μοντέλων", "nav.menuOpen": "Άνοιγμα μενού", "nav.menuClose": "Κλείσιμο μενού",
      "nav.lang": "Γλώσσα",
      "search.placeholder": "Αναζήτηση μοντέλου…", "search.close": "Κλείσιμο αναζήτησης", "search.none": "Δεν βρέθηκε μοντέλο για «{q}».",
      "div.women": "Γυναίκες", "div.men": "Άνδρες", "div.curvy": "Curvy", "div.influencers": "Influencers",
      "footer.divisions": "Κατηγορίες", "footer.booking": "Κρατήσεις", "footer.studio": "Γραφεία",
      "footer.note": "Πρότυπο — ενδεικτικό περιεχόμενο.",

      "hero.eyebrow": "Διαχείριση Μοντέλων & Ταλέντων",
      "hero.l1": "Πρόσωπα", "hero.l2": "με <em>δική</em>", "hero.l3": "τους ματιά.",
      "hero.text": "Ανακαλύπτουμε, εξελίσσουμε και εκπροσωπούμε μοντέλα και creators — και τα φέρνουμε κοντά στα brands, τους φωτογράφους και τα περιοδικά που διαμορφώνουν τη μόδα.",
      "hero.city": "Αθήνα — Θεσσαλονίκη", "hero.scroll": "Κύλιση",
      "home.divisions": "Κατηγορίες",
      "home.talents": "{n} ταλέντα →",
      "faces.eyebrow": "Νέες υπογραφές", "faces.title": "Νέα <em>πρόσωπα</em>",
      "faces.prev": "Προηγούμενα μοντέλα", "faces.next": "Επόμενα μοντέλα", "faces.rail": "Νέα πρόσωπα, οριζόντια κύλιση",
      "news.eyebrow": "Πρόσφατες δουλειές", "news.title": "Νέα",
      "manifesto.quote": "«Δεν ψάχνουμε το τέλειο.<br>Ψάχνουμε το <em>αξέχαστο.</em>»",
      "manifesto.cite": "— IMM",
      "services.eyebrow": "Για brands", "services.title": "Υπηρεσίες",
      "services.01.title": "Κρατήσεις μοντέλων", "services.01.text": "Καμπάνιες, e-commerce, lookbooks και editorials — σε Αθήνα, Θεσσαλονίκη και εξωτερικό.",
      "services.02.title": "Επιδείξεις & Shows", "services.02.text": "Πλήρες casting για επιδείξεις, πρόβες και συντονισμός των μοντέλων την ημέρα του show.",
      "services.03.title": "Καμπάνιες με influencers", "services.03.text": "Ταιριάζουμε brands με creators, από το brief μέχρι το τελικό reporting.",
      "services.04.title": "Scouting & εξέλιξη", "services.04.text": "Ανακαλύπτουμε νέα πρόσωπα και χτίζουμε την καριέρα τους, το book τους και τις τοποθετήσεις τους.",
      "join.title": "Γίνε<br><em>μοντέλο</em>",
      "join.text": "Δεν χρειάζεται εμπειρία. Στείλε μας τέσσερις φυσικές φωτογραφίες — χωρίς μακιγιάζ, χωρίς φίλτρα — και λίγα στοιχεία. Απαντάμε σε κάθε αίτηση.",
      "join.cta": "Κάνε αίτηση →",
      "contact.eyebrow": "Επικοινωνία", "contact.title": "Ας βρούμε<br><em>το σωστό πρόσωπο.</em>",
      "contact.phoneLead": "Κρατήσεις τηλεφωνικά", "contact.hours": "Δευτέρα – Παρασκευή, 10:00 – 19:00",
      "contact.emailLead": "Briefs & castings με email", "apply.eyebrow": "Scouting", "tab.join": "Γίνε μοντέλο",
      "f.email": "Email *", "f.authorize": "Επιτρέπεις στο IMM να εξετάσει τα στοιχεία που έστειλες και να επικοινωνήσει μαζί σου για την αίτηση; *", "f.agencyName": "Ποιο πρακτορείο;", "f.agency": "Σε εκπροσωπεί αυτή τη στιγμή κάποιο πρακτορείο; *", "f.work.both": "Και τα δύο", "f.work.influ": "Influencing", "f.work.model": "Modelling", "f.work": "Τι είδους δουλειά σε ενδιαφέρει; *", "f.exp.regular": "Τακτική επαγγελματική δουλειά", "f.exp.some": "Κάποιες αμειβόμενες δουλειές", "f.exp.tests": "Μόνο δοκιμαστικές φωτογραφήσεις", "f.exp.none": "Καμία προηγούμενη εμπειρία", "f.exp": "Εμπειρία ως μοντέλο *", "f.bust": "Στήθος (cm)",
      "apply.title": "Αίτηση στο IMM",
      "apply.p1": "Οι αιτήσεις είναι ανοιχτές σε όλους από 16 ετών και πάνω. Δεν υπάρχουν όρια ύψους ή νούμερου — ψάχνουμε χαρακτήρα, παρουσία και στάση.",
      "apply.p2": "Αν θέλουμε να σε γνωρίσουμε, θα επικοινωνήσουμε μέσα σε δύο εβδομάδες. Αν δεν λάβεις απάντηση, μπορείς να κάνεις ξανά αίτηση σε έξι μήνες.",
      "f.gender": "Φύλο *", "f.choose": "Επίλεξε…", "f.g.female": "Γυναίκα", "f.g.male": "Άνδρας", "f.g.nb": "Non-binary", "f.g.none": "Προτιμώ να μην απαντήσω",
      "f.dob": "Ημερομηνία γέννησης *", "f.pronouns": "Αντωνυμίες", "f.waist": "Μέση (cm)", "f.clothing": "Νούμερο ρούχων", "f.shoe": "Νούμερο παπουτσιών (EU)",
      "f.location": "Πόλη και χώρα διαμονής *", "f.phone": "Τηλέφωνο (με κωδικό χώρας) *",
      "f.scouted": "Σε έχουμε προσεγγίσει εμείς (scouting); *", "f.yes": "Ναι", "f.no": "Όχι",
      "f.photosHint": "Τέσσερις πρόσφατες, φυσικές φωτογραφίες στο φως της ημέρας — χωρίς μακιγιάζ, φίλτρα ή γυαλιά ηλίου, με απλά εφαρμοστά ρούχα. Έως 10 MB η καθεμία.",
      "f.ph.face": "Πρόσωπο", "f.ph.profile": "Προφίλ", "f.ph.full": "Ολόσωμη", "f.ph.smile": "Χαμόγελο", "f.ph.bad": "Επίλεξε αρχείο εικόνας έως 10 MB.", "f.ph.change": "Αλλαγή",
      "f.consent": "Είμαι 16 ετών ή μεγαλύτερος/η (ή έχω συναίνεση γονέα) και συμφωνώ το IMM να κρατήσει τα στοιχεία και τις φωτογραφίες μου για την αξιολόγηση της αίτησης. *",
      "f.tooYoung": "Οι αιτούντες πρέπει να είναι 16 ετών και άνω.",
      "f.fullname": "Ονοματεπώνυμο *", "f.age": "Ηλικία *", "f.height": "Ύψος (cm) *", "f.city": "Πόλη",
      "f.instagram": "Όνομα χρήστη Instagram *", "f.photos": "Φωτογραφίες *",
      "f.sendJoin": "Αποστολή αίτησης",
      "f.error": "Συμπληρώστε τα υποχρεωτικά πεδία (*) με έγκυρα στοιχεία.",
      "f.ok": "Ευχαριστούμε — η αίτησή σου καταχωρήθηκε. (Πρότυπο: δεν στάλθηκε.)",

      "roster.eyebrow": "IMM — Ρόστερ", "roster.all": "Όλες", "roster.search": "Αναζήτηση με όνομα…",
      "roster.searchLabel": "Αναζήτηση με όνομα", "roster.cityLabel": "Φίλτρο ανά πόλη",
      "roster.count1": "1 ταλέντο", "roster.countN": "{n} ταλέντα", "roster.empty": "Κανένα αποτέλεσμα για την αναζήτησή σας.",

      "card.newFace": "Νέο πρόσωπο", "card.followers": "{n} followers", "card.for": "{type} για {brand}",

      "p.height": "Ύψος", "p.bust": "Στήθος", "p.chest": "Στήθος", "p.waist": "Μέση", "p.hips": "Περιφέρεια",
      "p.shoe": "Παπούτσι", "p.hair": "Μαλλιά", "p.eyes": "Μάτια", "p.followers": "Followers", "p.niche": "Θεματολογία",
      "p.basedIn": "Βάση", "p.photo": "φωτογραφία", "p.prev": "Προηγούμενη φωτογραφία", "p.next": "Επόμενη φωτογραφία",
      "p.show": "Εμφάνιση φωτογραφίας {n}", "p.portfolio": "portfolio", "p.call": "Τηλεφωνική κράτηση · {name}", "p.callNote": "Οι κρατήσεις γίνονται μόνο τηλεφωνικά.",
      "p.latest": "Πρόσφατες δουλειές", "p.portfolioTitle": "Portfolio", "p.polaroids": "Polaroids", "p.zoom": "Μεγέθυνση φωτογραφίας {n}", "p.close": "Κλείσιμο", "p.more": "Περισσότερα: {div}", "p.alsoLike": "Μπορεί να σας αρέσουν",

      "s.model": "Μοντέλο", "s.client": "Πελάτης", "s.photo": "Φωτογραφία", "s.styling": "Styling",
      "s.gallery": "Gallery", "s.galleryRail": "Gallery, οριζόντια κύλιση", "s.prev": "Προηγούμενη", "s.next": "Επόμενη",
      "s.full": "Το πλήρες προφίλ", "s.nextStory": "Επόμενη δουλειά", "s.for": "για",
      "newsTitle": "{model} για {brand} {season}",

      "brand.address": "Λεωφ. Βασιλίσσης Σοφίας 00, Αθήνα",
      // Translations of values that live in js/data.js (cities, hair, eyes, job types, niches)
      values: {
        "Athens": "Αθήνα", "Thessaloniki": "Θεσσαλονίκη", "Corfu": "Κέρκυρα",
        "Dark Brown": "Σκούρα καστανά", "Brown": "Καστανά", "Light Brown": "Ανοιχτά καστανά",
        "Blonde": "Ξανθά", "Red": "Κόκκινα", "Black": "Μαύρα",
        "Green": "Πράσινα", "Hazel": "Φουντουκί", "Blue": "Μπλε",
        "Campaign": "Καμπάνια", "Runway": "Επίδειξη", "Social Campaign": "Καμπάνια social",
        "Fashion · Beauty": "Μόδα · Ομορφιά", "Street Style · Travel": "Street style · Ταξίδια",
        "Menswear · Travel": "Ανδρική μόδα · Ταξίδια", "Street Style · Music": "Street style · Μουσική", "Tailoring · Lifestyle": "Κοστούμι · Lifestyle", "Lifestyle · Beauty": "Lifestyle · Ομορφιά", "Sustainable Fashion": "Βιώσιμη μόδα",
      },
    },
  };

  // Eye colour and hair share words ("Brown"); Greek uses the same plural form for both, so one map is enough.

  const fromUrl = new URLSearchParams(location.search).get("lang");
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* private mode */ }
  const lang = LANGS.includes(fromUrl) ? fromUrl : LANGS.includes(saved) ? saved : "en";
  try { localStorage.setItem(KEY, lang); } catch (e) {}
  document.documentElement.lang = lang;

  const t = (key, vars) => {
    let s = dict[lang][key] ?? dict.en[key];
    if (s === undefined) { console.warn("[ORA] missing translation:", key); return key; }
    if (vars) s = s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ""));
    return s;
  };
  const v = (value) => (value == null ? value : dict[lang].values[value] ?? value);

  const apply = (root = document) => {
    root.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    root.querySelectorAll("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    root.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    root.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  };

  const setLang = (l) => {
    if (!LANGS.includes(l) || l === lang) return;
    try { localStorage.setItem(KEY, l); } catch (e) {}
    const u = new URL(location.href);
    u.searchParams.delete("lang");
    location.replace(u.toString()); // reload in the new language, same page and hash
  };

  window.ORA_I18N = { lang, LANGS, t, v, apply, setLang, locale: lang === "el" ? "el-GR" : "en-GB" };
})();
