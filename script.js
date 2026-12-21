/* Teacher Coffy · site behaviour */
(function () {
  "use strict";

  // ---------- Settings: change these if your details change ----------
  const CONTACT_EMAIL = "leokoffinews@gmail.com";
  const WHATSAPP_NUMBER = "2250709411006";
  const WA_TEXT = {
    en: "Hello Teacher Coffy! I'm interested in English lessons.",
    fr: "Bonjour Teacher Coffy ! Je suis intéressé(e) par des cours d'anglais."
  };

  document.documentElement.classList.add("js");
  document.getElementById("year").textContent = new Date().getFullYear();

  // ---------- French translations ----------
  const FR = {
    logo_sub: "Professeur d'anglais",
    nav_about: "À propos", nav_courses: "Cours", nav_method: "Méthode", nav_pricing: "Tarifs",
    nav_books: "Livres",
    nav_home: "Accueil", nav_lessons: "Cours &amp; tarifs", nav_book: "Réserver un cours",
    ph_about_t: "À propos de Teacher Coffy",
    ph_about_d: "Un professeur d'anglais certifié, passionné par les langues et par vos progrès.",
    ph_contact_t: "Me contacter",
    ph_contact_d: "Une question sur les cours ou les livres&nbsp;? Envoyez-moi un message, je vous réponds sous 24 heures.",
    home_about_p: "Je suis professeur d'anglais certifié par le Ministère de l'Éducation nationale de Côte d'Ivoire, diplômé de l'ENS d'Abidjan, de l'Université de Bouaké et de l'Université de Cergy. Depuis plus de quatre ans, j'aide élèves, étudiants et professionnels à parler anglais avec assurance.",
    home_about_more: "En savoir plus sur moi",
    home_courses_more: "Voir les cours et les tarifs",
    home_books_t: "La collection Parlons Anglais",
    home_books_p: "Trois livres pour apprendre l'anglais américain pas à pas, écrits pour les francophones, du niveau débutant au niveau avancé.",
    home_books_more: "Voir tous mes livres",
    nf_t: "Désolé, cette page n'existe pas",
    nf_d: "Le lien est peut-être erroné ou la page a été déplacée.",
    nf_home: "Retour à l'accueil",
    nav_faq: "FAQ", nav_contact: "Contact", nav_cta: "Cours d'essai",

    hero_eyebrow: "Professeur d'anglais certifié · Cours en ligne",
    hero_title: "Parlez anglais avec <span class=\"highlight\">assurance</span>, au travail, aux examens et au quotidien.",
    hero_lead: "Des cours particuliers construits autour de vos objectifs. Des explications claires, une vraie pratique de l'oral et des progrès réguliers et mesurables, du niveau débutant au niveau avancé.",
    hero_cta: "Réservez votre cours d'essai gratuit",
    hero_p1: "Cours d'essai gratuit de 30 minutes &amp; test de niveau",
    hero_p2: "Horaires flexibles, du lundi au samedi",
    hero_p3: "Cours en anglais, explications en français si besoin",
    badge_years: "ans d'enseignement",
    badge_cert: "Professeur certifié",

    t1_title: "4+ ans", t1_text: "d'expérience",
    t2_title: "Certifié", t2_text: "par le Ministère de l'Éducation",
    t3_title: "Diplômé", t3_text: "ENS Abidjan, Bouaké &amp; Cergy",
    t4_title: "En ligne", t4_text: "apprenez où que vous soyez",

    about_eyebrow: "À propos",
    about_title: "Un professeur attentif à vos progrès",
    about_p1: "Bonjour, je suis <strong>Teacher Coffy</strong>, professeur d'anglais certifié par le <strong>Ministère de l'Éducation nationale de Côte d'Ivoire</strong>. J'enseigne dans les collèges et lycées, et depuis plus de quatre ans j'aide élèves, étudiants et professionnels à améliorer leur anglais et à atteindre leurs objectifs.",
    about_p2: "Je suis diplômé de l'<strong>École Normale Supérieure (ENS) d'Abidjan</strong>, ainsi que de l'<strong>Université de Bouaké</strong> en Côte d'Ivoire et de l'<strong>Université de Cergy</strong> en France. Passionné de langues, je propose des cours structurés mais détendus : je commence par comprendre votre niveau et vos objectifs, puis je construis un programme adapté, avec de la pratique orale, une grammaire et un vocabulaire clairs, et des conseils que vous pouvez appliquer immédiatement.",
    about_p3: "Étant moi-même francophone, je comprends les difficultés des apprenants francophones et je peux expliquer les points difficiles en français lorsque c'est utile.",
    cred_title: "Diplômes &amp; expérience",
    cred1_t: "Professeur certifié", cred1_d: "Ministère de l'Éducation nationale, Côte d'Ivoire",
    cred2_t: "Diplômes &amp; formation", cred2_d: "École Normale Supérieure (ENS) d'Abidjan · Université de Bouaké (Côte d'Ivoire) · Université de Cergy (France)",
    cred3_t: "Plus de 4 ans d'enseignement", cred3_d: "Collèges et lycées en Côte d'Ivoire",
    cred4_t: "Passionné de langues", cred4_d: "Accompagnement bilingue anglais &amp; français",

    courses_eyebrow: "Cours",
    courses_title: "Des cours adaptés à vos objectifs",
    courses_sub: "Tous les cours sont individuels et adaptés à votre niveau, de débutant (A1) à avancé (C1).",
    c1_t: "Anglais général",
    c1_d: "Un programme complet : expression orale, compréhension, lecture, écriture, grammaire et vocabulaire.",
    c1_l: "<li>Progression structurée par niveau</li><li>Grammaire simplifiée</li><li>Devoirs &amp; supports inclus</li>",
    c2_t: "Conversation &amp; aisance à l'oral",
    c2_d: "Parlez plus, hésitez moins. Entraînez-vous sur des situations réelles et des sujets qui vous plaisent.",
    c2_l: "<li>Prononciation &amp; accent</li><li>Anglais du quotidien et des voyages</li><li>Corrections après chaque séance</li>",
    c3_t: "Anglais professionnel",
    c3_d: "Communiquez de façon professionnelle avec vos clients, collègues et partenaires.",
    c3_l: "<li>Réunions, appels &amp; présentations</li><li>E-mails professionnels</li><li>Préparation aux entretiens d'embauche</li>",
    c4_t: "Préparation aux examens",
    c4_d: "Un entraînement ciblé et des tests blancs pour obtenir le score dont vous avez besoin.",
    c4_l: "<li>IELTS, TOEFL, TOEIC</li><li>Examens scolaires &amp; universitaires</li><li>Stratégies d'examen &amp; tests blancs</li>",

    books_eyebrow: "Mes livres",
    books_title: "Les livres de Teacher Coffy",
    books_sub: "Des livres pour apprendre l'anglais, des histoires pour enfants et des guides pratiques. Achetez chaque livre avec le bouton situé sous sa fiche. Pour toute question, écrivez-moi sur WhatsApp.",
    b1_tag: "Débutants · A1–A2",
    b1_desc: "Le premier niveau de la collection <em>Parlons Anglais</em>, conçu pour les débutants francophones qui veulent comprendre et parler l'anglais de tous les jours.",
    b22_tag: "Intermédiaires · B1–B2",
    b22_desc: "Le deuxième niveau de la collection&nbsp;: 20 conversations plus longues et plus naturelles pour raconter une anecdote, réussir un entretien d'embauche, donner son avis en réunion et régler les problèmes du quotidien, avec le present perfect, les phrasal verbs et le discours indirect.",
    b33_tag: "Avancés · C1",
    b33_desc: "Le dernier niveau de la collection, pour ceux qui parlent déjà anglais&nbsp;: adoucir une critique, négocier, débattre, rédiger une lettre qui convainc et prononcer un discours, avec 50 idiomes américains incontournables et les codes implicites du monde professionnel américain.",
    b2_tag: "Enfants · 4 à 8 ans",
    b2_desc: "20 courtes histoires originales pleines de gentillesse, de courage et d'amitié, chacune avec une douce leçon. Avec des dessins à colorier, des cadres pour dessiner, des labyrinthes et des jeux des différences.",
    b3_tag: "Enfants · 4 à 7 ans",
    b3_desc: "Un cahier d'exercices pour aider les enfants à reconnaître, lire et pratiquer 100 mots courants de l'anglais (sight words)&nbsp;: tracer, écrire, colorier, trouver et lire.",
    book_amazon: "Acheter sur Amazon",
    book_buy: "Acheter",
    hero_flag: "Anglais américain",
    bk_cur: "Devise",
    cur_eur: "€ EUR – Euro",
    cur_gbp: "£ GBP – Livre sterling",
    cur_cad: "$ CAD – Dollar canadien",
    vid_eyebrow: "Sur YouTube",
    vid_title: "Mes dernières vidéos",
    vid_sub: "Des leçons, astuces et expressions d'anglais gratuites pour pratiquer entre nos cours.",
    vid_sub_btn: "Abonnez-vous à ma chaîne",
    follow_t: "Suivez-moi pour des astuces d'anglais gratuites",
    col_t: "La collection complète Parlons Anglais",
    col_d: "Les <strong>3 niveaux</strong> en un seul achat, du débutant à l'avancé (A1 à C1).",
    col_cta: "Acheter la collection",
    b4_tag: "Ebook · En français",
    b4_desc: "Un guide complet pour obtenir un premier revenu en ligne depuis l'Afrique sans capital de départ : freelance, enseignement en ligne, ebooks, affiliation et plus, avec les sites, applications et outils pour chaque méthode, les moyens d'être payé et les arnaques à éviter.",
    book_cta: "Commander sur WhatsApp",

    method_eyebrow: "Méthode",
    method_title: "Commencez en quatre étapes simples",
    s1_t: "Contactez-moi", s1_d: "Envoyez un message par WhatsApp, téléphone, e-mail ou via le formulaire de contact.",
    s2_t: "Cours d'essai gratuit", s2_d: "Une séance de 30 minutes pour faire connaissance, évaluer votre niveau et parler de vos objectifs.",
    s3_t: "Votre programme personnel", s3_d: "Je prépare un programme et un emploi du temps adaptés à vos besoins et à vos disponibilités.",
    s4_t: "Apprenez &amp; progressez", s4_d: "Des cours réguliers, des devoirs et des retours pour mesurer vos progrès.",
    why_title: "Pourquoi les élèves choisissent mes cours",
    w1: "Des cours 100 % adaptés à votre niveau et à vos objectifs",
    w2: "Des horaires flexibles, compatibles avec le travail ou les études",
    w3: "Beaucoup de temps de parole à chaque cours",
    w4: "Des retours réguliers et des bilans de progression",

    pricing_eyebrow: "Tarifs",
    pricing_title: "Des tarifs simples et transparents",
    pricing_sub: "Votre premier cours d'essai de 30 minutes est <strong>gratuit</strong>. Sans engagement.",
    p1_t: "Conversation", p1_u: " / 45 min",
    p1_l: "<li>Pratique de l'oral &amp; aisance</li><li>Retours sur la prononciation</li><li>Corrections écrites après le cours</li>",
    p2_t: "Anglais général &amp; professionnel", p2_u: " / 60 min",
    p2_l: "<li>Programme complet et personnalisé</li><li>Supports &amp; devoirs inclus</li><li>Bilan de progression mensuel</li>",
    p3_t: "Préparation aux examens", p3_u: " / 60 min",
    p3_l: "<li>IELTS, TOEFL, TOEIC &amp; examens scolaires</li><li>Tests blancs &amp; correction</li><li>Stratégies d'examen</li>",
    p_cta: "Réserver un cours",
    p_popular: "Le plus populaire",
    pack_t: "Économisez avec un forfait",
    pack_d: "Réservez <strong>10 cours</strong> et recevez <strong>1 cours offert</strong>.",
    pack_cta: "Réserver un forfait",
    bk_eyebrow: "Cours en direct",
    bk_title: "Réserver un cours en direct",
    bk_sub: "Choisissez votre cours, le jour et l'heure qui vous conviennent, puis envoyez votre demande sur WhatsApp. Je confirme personnellement votre cours.",
    bk_how: "Comment ça marche",
    bk_s1t: "Remplissez le formulaire", bk_s1d: "Type de cours, nombre de cours, jour, heure et plateforme vidéo souhaités.",
    bk_s2t: "Envoyez-le sur WhatsApp", bk_s2d: "Votre demande s'ouvre dans WhatsApp, prête à m'être envoyée.",
    bk_s3t: "Je confirme votre cours", bk_s3d: "Je vous réponds avec l'horaire confirmé, les modalités de paiement et votre lien vidéo.",
    bk_s4t: "On se retrouve en direct", bk_s4d: "Cours particulier en visio sur Zoom, Google Meet ou WhatsApp.",
    bk_tz: "Votre fuseau horaire&nbsp;:",
    bk_lesson: "Cours",
    bk_l0: "Cours d'essai gratuit · 30 min",
    bk_l1: "Conversation · 45 min",
    bk_l2: "Anglais général &amp; professionnel · 60 min",
    bk_l3: "Préparation aux examens · 60 min",
    bk_qty: "Nombre de cours",
    bk_q1: "1 cours", bk_q5: "5 cours", bk_q10: "10 cours + 1 offert",
    bk_platform: "Plateforme vidéo",
    bk_date: "Jour souhaité",
    bk_time: "Heure souhaitée",
    bk_note: "Vos objectifs (facultatif)",
    bk_note_ph: "ex. : entretien d'embauche en anglais le mois prochain",
    bk_error: "Veuillez indiquer votre nom et choisir un jour et une heure.",
    bk_send: "Envoyer ma réservation sur WhatsApp",
    bk_fnote: "Votre cours est réservé dès que je le confirme sur WhatsApp.",

    faq_eyebrow: "FAQ",
    faq_title: "Questions fréquentes",
    faq_sub: "Vous ne trouvez pas votre réponse ? Écrivez-moi sur WhatsApp.",
    q1: "Comment se déroulent les cours en ligne ?",
    a1: "Les cours ont lieu en visioconférence (par exemple Zoom, Google Meet ou WhatsApp). Il vous suffit d'un téléphone ou d'un ordinateur avec une connexion internet. Je partage tous les supports pendant et après le cours.",
    q2: "Que se passe-t-il pendant le cours d'essai gratuit ?",
    a2: "Nous faisons connaissance, j'évalue votre niveau et nous parlons de vos objectifs. Vous repartez avec des conseils clairs et un programme proposé, sans aucune obligation de continuer.",
    q3: "Je suis totalement débutant. Puis-je suivre des cours ?",
    a3: "Bien sûr. J'enseigne à tous les niveaux, de débutant à avancé, et je peux expliquer les points difficiles en français si besoin.",
    q4: "À quelle fréquence dois-je prendre des cours ?",
    a4: "La plupart des élèves suivent 2 à 3 cours par semaine pour progresser régulièrement. Nous choisirons le rythme adapté à vos objectifs, à votre budget et à votre emploi du temps.",
    q5: "Comment se fait le paiement ?",
    a5: "Les modalités de paiement vous sont communiquées après le cours d'essai gratuit. Les cours et les forfaits sont payables à l'avance.",
    q6: "Puis-je reporter un cours ?",
    a6: "Oui. Prévenez-moi au moins 24 heures à l'avance et nous trouverons un nouveau créneau.",

    band_t: "Prêt à améliorer votre anglais ?",
    band_d: "Réservez votre cours d'essai gratuit dès aujourd'hui. Cela ne prend qu'une minute.",
    band_cta: "Réserver un cours d'essai",

    contact_eyebrow: "Contact",
    contact_title: "Parlons de vos objectifs",
    contact_sub: "Envoyez-moi un message et je vous réponds sous 24 heures. Le plus rapide est de me contacter sur WhatsApp.",
    ci_phone: "Téléphone",
    ci_hours: "Disponibilités",
    ci_hours_v: "Du lundi au samedi, en ligne",
    wa_btn: "Discuter sur WhatsApp",
    f_name: "Nom complet", f_name_ph: "Votre nom",
    f_email: "E-mail",
    f_phone: "Téléphone / WhatsApp", f_phone_ph: "Facultatif",
    f_level: "Votre niveau",
    lv0: "Je ne sais pas", lv1: "Débutant", lv2: "Intermédiaire", lv3: "Avancé",
    f_course: "Je suis intéressé(e) par",
    o0: "Cours d'essai gratuit", o1: "Anglais général", o2: "Conversation &amp; aisance à l'oral",
    o3: "Anglais professionnel", o4: "Préparation aux examens", o5: "Autre question",
    f_msg: "Message", f_msg_ph: "Parlez-moi de vos objectifs et de vos disponibilités…",
    f_error: "Merci d'indiquer votre nom, une adresse e-mail valide et un message.",
    f_send: "Envoyer le message",
    f_note: "Votre application e-mail s'ouvrira avec votre message prêt à envoyer.",

    foot_d: "Cours d'anglais en ligne professionnels pour adultes, professionnels, étudiants et adolescents.",
    foot_links: "Liens rapides",
    foot_rights: "Tous droits réservés.",
    to_top: "Haut de page ↑"
  };

  // Page title and description in both languages come from the <body> tag
  const META = {
    en: { title: document.body.dataset.titleEn, desc: document.body.dataset.descEn },
    fr: { title: document.body.dataset.titleFr, desc: document.body.dataset.descFr }
  };

  // Remember the English originals so we can switch back
  const textEls = document.querySelectorAll("[data-i18n]");
  const phEls = document.querySelectorAll("[data-i18n-ph]");
  textEls.forEach(el => { el.dataset.en = el.innerHTML; });
  phEls.forEach(el => { el.dataset.enPh = el.placeholder; });

  // ---------- Currencies (fixed, rounded prices per lesson) ----------
  const PRICES = {
    USD: { conv: 20, gen: 25, exam: 30 },
    EUR: { conv: 19, gen: 23, exam: 28 },
    XOF: { conv: 12500, gen: 15000, exam: 18000 },
    GBP: { conv: 16, gen: 20, exam: 24 },
    CAD: { conv: 28, gen: 35, exam: 42 }
  };
  function fmtPrice(cur, n, lang) {
    const num = n.toLocaleString(lang === "fr" ? "fr-FR" : "en-US").replace(/[\u202f\u00a0,]/g, lang === "fr" ? "\u00a0" : ",");
    if (cur === "XOF") return num + "\u00a0FCFA";
    if (lang === "fr") return num + "\u00a0" + { USD: "$\u00a0US", EUR: "€", GBP: "£", CAD: "$\u00a0CA" }[cur];
    return { USD: "$", EUR: "€", GBP: "£", CAD: "CA$" }[cur] + num;
  }
  function guessCurrency() {
    let tz = "";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { /* ignore */ }
    if (/^Africa\/(Abidjan|Dakar|Bamako|Ouagadougou|Niamey|Lome|Porto-Novo|Bissau|Douala|Libreville|Brazzaville|Bangui|Ndjamena|Malabo)$/.test(tz)) return "XOF";
    if (tz === "Europe/London") return "GBP";
    if (/^America\/(Toronto|Vancouver|Montreal|Halifax|Winnipeg|Edmonton|Regina|St_Johns|Moncton|Whitehorse|Iqaluit)$/.test(tz)) return "CAD";
    if (/^Europe\//.test(tz)) return "EUR";
    return "USD";
  }
  let currentCur = null;
  try { currentCur = localStorage.getItem("cur"); } catch (e) { /* ignore */ }
  if (!PRICES[currentCur]) currentCur = guessCurrency();

  function renderPrices() {
    const lang = document.documentElement.lang === "fr" ? "fr" : "en";
    const P = PRICES[currentCur];
    document.querySelectorAll(".amt[data-price]").forEach(el => {
      const t = fmtPrice(currentCur, P[el.dataset.price], lang);
      el.innerHTML = currentCur === "XOF" ? t.replace("\u00a0FCFA", '<small class="cur-code">FCFA</small>') : t;
    });
    document.querySelectorAll("option[data-price]").forEach(o => {
      o.textContent = o.textContent.split(" · ").slice(0, 2).join(" · ") + " · " + fmtPrice(currentCur, P[o.dataset.price], lang);
    });
    document.querySelectorAll(".cur-switch button").forEach(b => {
      const on = b.dataset.cur === currentCur;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on);
    });
    document.querySelectorAll(".cur-select").forEach(s => { s.value = currentCur; });
  }
  function setCurrency(cur) {
    if (!PRICES[cur]) return;
    currentCur = cur;
    try { localStorage.setItem("cur", cur); } catch (e) { /* ignore */ }
    renderPrices();
  }
  document.querySelectorAll(".cur-switch button").forEach(b => b.addEventListener("click", () => setCurrency(b.dataset.cur)));
  document.querySelectorAll(".cur-select").forEach(s => s.addEventListener("change", () => setCurrency(s.value)));

  let currentLang = "en";

  function setLang(lang) {
    currentLang = lang;
    textEls.forEach(el => {
      const key = el.dataset.i18n;
      el.innerHTML = lang === "fr" && FR[key] ? FR[key] : el.dataset.en;
    });
    phEls.forEach(el => {
      const key = el.dataset.i18nPh;
      el.placeholder = lang === "fr" && FR[key] ? FR[key] : el.dataset.enPh;
    });
    document.documentElement.lang = lang;
    document.title = META[lang].title;
    document.querySelector('meta[name="description"]').content = META[lang].desc;

    const waHref = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(WA_TEXT[lang]);
    document.querySelectorAll(".wa-link").forEach(a => { a.href = waHref; });
    document.querySelectorAll(".wa-book").forEach(a => {
      const msg = (lang === "fr"
        ? "Bonjour Teacher Coffy ! Je souhaite commander votre livre : "
        : "Hello Teacher Coffy! I'd like to order your book: ") + a.dataset.book;
      a.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
    });

    document.querySelectorAll(".lang-switch button").forEach(b => {
      const on = b.dataset.lang === lang;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on);
    });
    renderPrices();
    if (window.__renderVideoDates) window.__renderVideoDates();
    try { localStorage.setItem("lang", lang); } catch (e) { /* ignore */ }
  }

  document.querySelectorAll(".lang-switch button").forEach(b => {
    b.addEventListener("click", () => setLang(b.dataset.lang));
  });

  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) { /* ignore */ }
  const browserFr = (navigator.language || "").toLowerCase().startsWith("fr");
  setLang(saved || (browserFr ? "fr" : "en"));

  // ---------- Latest YouTube videos (home page) ----------
  const vSection = document.getElementById("videos");
  if (vSection) {
    const grid = document.getElementById("video-grid");
    const modal = document.getElementById("video-modal");
    const frame = document.getElementById("video-frame");
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    window.__renderVideoDates = () => {
      grid.querySelectorAll("time[datetime]").forEach(t => {
        try {
          t.textContent = new Date(t.getAttribute("datetime")).toLocaleDateString(currentLang === "fr" ? "fr-FR" : "en-US", { day: "numeric", month: "long", year: "numeric" });
        } catch (e) { /* keep */ }
      });
    };
    fetch("/videos.json", { cache: "no-cache" })
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        const list = (data && data.videos || []).filter(v => /^[\w-]{11}$/.test(v.id));
        if (!list.length) return;
        grid.innerHTML = list.map(v =>
          '<a class="video-card" href="https://www.youtube.com/watch?v=' + v.id + '" target="_blank" rel="noopener" data-id="' + v.id + '">' +
            '<span class="video-thumb' + (v.short ? " is-short" : "") + '">' +
              (v.short ? '<img class="video-blur" src="https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg" alt="" loading="lazy">' : "") +
              '<img class="video-img" src="https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg" alt="" loading="lazy" width="480" height="360">' +
            '<span class="video-play" aria-hidden="true"></span>' + (v.short ? '<span class="video-badge">Short</span>' : "") + '</span>' +
            '<span class="video-info"><strong>' + esc(v.title.replace(/\s*#\w+/g, "").trim() || v.title) + '</strong><time datetime="' + esc(v.published || "") + '"></time></span>' +
          "</a>").join("");
        grid.dataset.count = list.length;
        window.__renderVideoDates();
        vSection.hidden = false;
        vSection.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
        grid.querySelectorAll(".video-card").forEach(a => a.addEventListener("click", e => {
          if (e.ctrlKey || e.metaKey || e.shiftKey) return;
          e.preventDefault();
          frame.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + a.dataset.id + '?autoplay=1&rel=0" title="YouTube video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
          modal.hidden = false;
          document.body.style.overflow = "hidden";
        }));
      })
      .catch(() => { /* no videos: section stays hidden */ });
    const closeModal = () => { modal.hidden = true; frame.innerHTML = ""; document.body.style.overflow = ""; };
    document.getElementById("video-close").addEventListener("click", closeModal);
    modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });
  }

  // ---------- Mobile menu ----------
  const toggle = document.getElementById("menu-toggle");
  const links = document.getElementById("nav-links");
  function closeMenu() { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });

  // ---------- Header shadow ----------
  const header = document.getElementById("header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if ("IntersectionObserver" in window) {
    // Reveal on scroll
    const revObs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("visible"); revObs.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".reveal").forEach(el => revObs.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
  }

  // ---------- Contact form → opens email app ----------
  const form = document.getElementById("contact-form");
  const errorBox = document.getElementById("form-error");
  if (form) form.addEventListener("submit", e => {
    e.preventDefault();
    const f = form.elements;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value.trim());
    const checks = [[f.name, f.name.value.trim()], [f.email, emailOk], [f.message, f.message.value.trim()]];
    let ok = true;
    checks.forEach(([el, valid]) => { el.classList.toggle("invalid", !valid); if (!valid) ok = false; });
    errorBox.hidden = ok;
    if (!ok) return;

    const fr = currentLang === "fr";
    const subject = (fr ? "Cours d'anglais : " : "English lessons: ") + f.course.value + " (" + f.name.value.trim() + ")";
    const body = [
      (fr ? "Nom : " : "Name: ") + f.name.value.trim(),
      (fr ? "E-mail : " : "Email: ") + f.email.value.trim(),
      (fr ? "Téléphone : " : "Phone: ") + (f.phone.value.trim() || "-"),
      (fr ? "Niveau : " : "Level: ") + f.level.value,
      (fr ? "Intéressé(e) par : " : "Interested in: ") + f.course.value,
      "",
      f.message.value.trim()
    ].join("\n");
    window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  });
  // ---------- Live lesson booking → opens WhatsApp ----------
  const bForm = document.getElementById("booking-form");
  if (bForm) {
  const bErr = document.getElementById("bk-error");
  const bDate = document.getElementById("bk-date");
  const pad = n => String(n).padStart(2, "0");
  const today = new Date();
  bDate.min = today.getFullYear() + "-" + pad(today.getMonth() + 1) + "-" + pad(today.getDate());
  let tz = "";
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { /* ignore */ }
  const off = -today.getTimezoneOffset();
  const utc = "UTC" + (off >= 0 ? "+" : "-") + pad(Math.floor(Math.abs(off) / 60)) + ":" + pad(Math.abs(off) % 60);
  const tzLabel = tz && tz !== "UTC" ? tz + " (" + utc + ")" : utc;
  document.getElementById("bk-tz").textContent = tzLabel;

  // Links such as /booking/?lesson=exam&qty=10 pre-select the lesson or package
  const params = new URLSearchParams(window.location.search);
  const pLesson = params.get("lesson"), pQty = params.get("qty");
  if (pLesson && bForm.querySelector('#bk-lesson option[value="' + pLesson + '"]')) bForm.elements.lesson.value = pLesson;
  if (pQty && bForm.querySelector('#bk-qty option[value="' + pQty + '"]')) bForm.elements.qty.value = pQty;

  bForm.addEventListener("submit", e => {
    e.preventDefault();
    const f = bForm.elements;
    const checks = [[f.name, f.name.value.trim()], [f.date, f.date.value], [f.time, f.time.value]];
    let ok = true;
    checks.forEach(([el, valid]) => { el.classList.toggle("invalid", !valid); if (!valid) ok = false; });
    bErr.hidden = ok;
    if (!ok) return;

    const fr = currentLang === "fr";
    const opt = sel => sel.options[sel.selectedIndex].textContent.trim();
    const d = new Date(f.date.value + "T12:00:00");
    let dateTxt = f.date.value;
    try { dateTxt = d.toLocaleDateString(fr ? "fr-FR" : "en-US", { weekday: "long", day: "numeric", month: "long", year: "numeric" }); } catch (err) { /* keep ISO */ }
    const lines = [
      fr ? "Bonjour Teacher Coffy ! Je souhaite réserver un cours en direct." : "Hello Teacher Coffy! I'd like to book a live lesson.",
      "",
      (fr ? "Cours : " : "Lesson: ") + opt(f.lesson),
      (fr ? "Nombre de cours : " : "Number of lessons: ") + opt(f.qty),
      (fr ? "Jour souhaité : " : "Preferred day: ") + dateTxt,
      (fr ? "Heure souhaitée : " : "Preferred time: ") + f.time.value + " (" + tzLabel + ")",
      (fr ? "Plateforme : " : "Platform: ") + f.platform.value,
      (fr ? "Nom : " : "Name: ") + f.name.value.trim(),
      (fr ? "Niveau : " : "Level: ") + f.level.value
    ];
    if (f.note.value.trim()) lines.push((fr ? "Objectifs : " : "Goals: ") + f.note.value.trim());
    window.location.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
  });
  }
})();
