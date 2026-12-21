#!/usr/bin/env python3
"""Builds the Teacher Coffy website pages from the pieces in _src/sections/.

Run from the repository root:   python3 _src/build.py
It writes index.html, about/index.html, lessons/index.html, books/index.html,
booking/index.html, faq/index.html, contact/index.html, 404.html, sitemap.xml and robots.txt.
Edit the files in _src/sections/ (shared header, footer and sections), then rebuild.
"""
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "_src", "sections")
SITE = "https://www.teachercoffyenglish.com"
V = "20261221e"  # bump when style.css or script.js change (refreshes browser caches)


def part(name):
    with open(os.path.join(SRC, name + ".html"), encoding="utf-8") as f:
        return f.read()


def esc(t):
    return t.replace("&", "&amp;").replace('"', "&quot;")


# ---------- Page titles and descriptions: (title EN, title FR, description EN, description FR) ----------
META = {
    "home": ("Teacher Coffy · Professional English Teacher · Online Lessons",
             "Teacher Coffy · Professeur d'anglais certifié · Cours en ligne",
             "Certified English teacher with 4+ years of experience. Personalised online lessons for adults, professionals, students and teens: general English, conversation, business English and exam preparation. Free trial lesson.",
             "Professeur d'anglais certifié avec plus de 4 ans d'expérience. Cours particuliers en ligne pour adultes, professionnels, étudiants et adolescents : anglais général, conversation, anglais professionnel et préparation aux examens. Cours d'essai gratuit."),
    "about": ("About Teacher Coffy · Certified English Teacher",
              "À propos de Teacher Coffy · Professeur d'anglais certifié",
              "Meet Teacher Coffy: English teacher certified by the Ministry of National Education of Côte d'Ivoire, graduate of ENS Abidjan, the University of Bouaké and the University of Cergy.",
              "Découvrez Teacher Coffy : professeur d'anglais certifié par le Ministère de l'Éducation nationale de Côte d'Ivoire, diplômé de l'ENS d'Abidjan, de l'Université de Bouaké et de l'Université de Cergy."),
    "lessons": ("English Lessons & Prices · Teacher Coffy",
                "Cours d'anglais et tarifs · Teacher Coffy",
                "One-to-one online English lessons: general English, conversation, business English and exam preparation (IELTS, TOEFL, TOEIC). Clear prices and a free trial lesson.",
                "Cours d'anglais particuliers en ligne : anglais général, conversation, anglais professionnel et préparation aux examens (IELTS, TOEFL, TOEIC). Des tarifs clairs et un cours d'essai gratuit."),
    "books": ("Books by Teacher Coffy · Parlons Anglais and more",
              "Les livres de Teacher Coffy · Parlons Anglais et plus",
              "Books by Léonard Koffi Kouassi (Teacher Coffy): the Parlons Anglais collection for French speakers, children's books and practical guides.",
              "Les livres de Léonard Koffi Kouassi (Teacher Coffy) : la collection Parlons Anglais pour les francophones, des livres pour enfants et des guides pratiques."),
    "booking": ("Book a Live English Lesson · Teacher Coffy",
                "Réserver un cours d'anglais en direct · Teacher Coffy",
                "Book a live one-to-one English lesson with Teacher Coffy: choose your lesson, day and time, and send your request on WhatsApp.",
                "Réservez un cours d'anglais particulier en direct avec Teacher Coffy : choisissez votre cours, le jour et l'heure, puis envoyez votre demande sur WhatsApp."),
    "faq": ("FAQ · English Lessons with Teacher Coffy",
            "Questions fréquentes · Cours d'anglais avec Teacher Coffy",
            "Answers to common questions about online English lessons with Teacher Coffy: how lessons work, the free trial, levels, schedule, payment and rescheduling.",
            "Réponses aux questions fréquentes sur les cours d'anglais en ligne avec Teacher Coffy : déroulement, cours d'essai, niveaux, rythme, paiement et report."),
    "contact": ("Contact Teacher Coffy · English Lessons",
                "Contacter Teacher Coffy · Cours d'anglais",
                "Contact Teacher Coffy by WhatsApp, phone or email for online English lessons. Replies within 24 hours.",
                "Contactez Teacher Coffy par WhatsApp, téléphone ou e-mail pour des cours d'anglais en ligne. Réponse sous 24 heures."),
    "404": ("Page not found · Teacher Coffy",
            "Page introuvable · Teacher Coffy",
            "This page does not exist.", "Cette page n'existe pas."),
}

PATHS = {"home": "/", "about": "/about/", "lessons": "/lessons/", "books": "/books/",
         "booking": "/booking/", "faq": "/faq/", "contact": "/contact/", "404": "/404.html"}

HEAD = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{title}</title>
  <meta name="description" content="{desc}">
  <meta name="author" content="Teacher Coffy">
{canonical}
  <!-- Social sharing preview (WhatsApp, Facebook, LinkedIn…) -->
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Teacher Coffy English">
  <meta property="og:title" content="{title}">
  <meta property="og:description" content="{desc}">
  <meta property="og:url" content="{url}">
  <meta property="og:image" content="{site}/photo.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#1d4ed8">

  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='22' fill='%231d4ed8'/><text x='50' y='67' font-size='48' text-anchor='middle' fill='white' font-family='Arial' font-weight='bold'>TC</text></svg>">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/style.css?v={v}">
{jsonld}</head>
<body id="top" data-page="{page}" data-title-en="{title}" data-title-fr="{title_fr}" data-desc-en="{desc}" data-desc-fr="{desc_fr}">

  <a class="skip-link" href="#main">Skip to content</a>

"""

JSONLD = """  <!-- Helps Google understand who you are -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Teacher Coffy",
    "alternateName": "Léonard Koffi Kouassi",
    "jobTitle": "English Teacher",
    "url": "https://www.teachercoffyenglish.com/",
    "image": "https://www.teachercoffyenglish.com/photo.jpg",
    "telephone": "+2250709411006",
    "knowsLanguage": ["English", "French"],
    "sameAs": ["https://www.tiktok.com/@teachercoffy", "https://www.youtube.com/@leonardkouassi283"]
  }
  </script>
"""


def header(page):
    # mark the current page in the menu
    return part("header").replace('data-page="%s"' % page, 'data-page="%s" class="active" aria-current="page"' % page)


def banner(crumb_key, crumb_en, h1_attrs, h1_html, p_key=None, p_html=""):
    sub = '\n        <p data-i18n="%s">%s</p>' % (p_key, p_html) if p_key else ""
    return """    <!-- ============ PAGE BANNER ============ -->
    <section class="page-hero">
      <div class="container">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/" data-i18n="nav_home">Home</a><span aria-hidden="true">/</span><span data-i18n="%s">%s</span></nav>
        <h1%s>%s</h1>%s
      </div>
    </section>

""" % (crumb_key, crumb_en, h1_attrs, h1_html, sub)


def hoisted(section_html, crumb_key, crumb_en):
    """Move a section's heading block up into the page banner."""
    m = re.search(r'\n\s*<div class="section-head[^"]*reveal">(.*?)</div>\n', section_html, re.S)
    inner = m.group(1)
    h2 = re.search(r'<h2([^>]*)>(.*?)</h2>', inner, re.S)
    p = re.search(r'<p data-i18n="([^"]+)">(.*?)</p>', inner, re.S)
    body = section_html[:m.start()] + "\n" + section_html[m.end():]
    return banner(crumb_key, crumb_en, h2.group(1), h2.group(2), p.group(1) if p else None, p.group(2) if p else ""), body


def more_link(href, key, text):
    return '        <div class="section-more reveal"><a href="%s" class="btn btn-outline" data-i18n="%s">%s</a></div>\n' % (href, key, text)


def split_method():
    m = part("method")
    i = m.index('        <div class="why reveal">')
    steps = m[:i].rstrip() + "\n      </div>\n    </section>\n\n"
    why = """    <!-- ============ WHY ============ -->
    <section class="section section-tinted">
      <div class="container">
""" + m[i:].replace('class="why reveal"', 'class="why why-flat reveal"', 1)
    return steps, why


# ---------- Page bodies ----------
def home():
    about = re.sub(r'\n\s*<p data-i18n="about_p1">.*?<p data-i18n="about_p3">.*?</p>',
                   '\n          <p data-i18n="home_about_p">I\'m an English teacher certified by the Ministry of National Education of Côte d\'Ivoire and a graduate of ENS Abidjan, the University of Bouaké and the University of Cergy. For more than four years I have helped pupils, students and professionals speak English with confidence.</p>\n'
                   '          <a href="/about/" class="btn btn-outline" data-i18n="home_about_more">More about me</a>',
                   part("about"), flags=re.S)
    courses = part("courses")
    k = courses.rindex("      </div>\n    </section>")
    courses = courses[:k] + more_link("/lessons/", "home_courses_more", "See lessons &amp; prices") + courses[k:]
    steps, _why = split_method()
    teaser = """    <!-- ============ BOOKS TEASER ============ -->
    <section class="section section-books">
      <div class="container">
        <div class="section-head reveal">
          <p class="eyebrow" data-i18n="books_eyebrow">My books</p>
          <h2 data-i18n="home_books_t">The Parlons Anglais collection</h2>
          <p data-i18n="home_books_p">Three books to learn American English step by step, written for French speakers, from beginner to advanced.</p>
        </div>
        <div class="teaser-grid">
          <a class="teaser-book reveal" href="/books/"><img src="/books/parlons-anglais-1.jpg" alt="Parlons Anglais, Niveau 1" width="640" height="960" loading="lazy"><span>Niveau 1 · A1–A2</span></a>
          <a class="teaser-book reveal" href="/books/"><img src="/books/parlons-anglais-2.jpg" alt="Parlons Anglais, Niveau 2" width="640" height="967" loading="lazy"><span>Niveau 2 · B1–B2</span></a>
          <a class="teaser-book reveal" href="/books/"><img src="/books/parlons-anglais-3.jpg" alt="Parlons Anglais, Niveau 3" width="640" height="967" loading="lazy"><span>Niveau 3 · C1</span></a>
        </div>
        <div class="section-more reveal"><a href="https://kggyyipa.mychariow.shop/prd_lpbcyiiw" class="btn" target="_blank" rel="noopener" data-i18n="col_cta">Buy the collection</a> <a href="/books/" class="btn btn-outline" data-i18n="home_books_more">See all my books</a></div>
      </div>
    </section>

"""
    return part("hero") + about + courses + steps + teaser + part("videos") + part("band")


def about_page():
    b = banner("nav_about", "About", ' data-i18n="ph_about_t"', "About Teacher Coffy",
               "ph_about_d", "A certified English teacher, passionate about languages and about helping you progress.")
    _steps, why = split_method()
    return b + part("about") + why + part("band")


def lessons_page():
    b, courses = hoisted(part("courses"), "nav_lessons", "Lessons &amp; prices")
    courses = courses.replace('class="section section-tinted"', 'class="section"', 1)
    steps, _why = split_method()
    return b + courses + part("pricing") + steps + part("band")


def books_page():
    b, books = hoisted(part("books"), "nav_books", "Books")
    return b + books + part("band")


def booking_page():
    b, booking = hoisted(part("booking"), "nav_book", "Book a lesson")
    return b + booking


def faq_page():
    b, faq = hoisted(part("faq"), "nav_faq", "FAQ")
    faq = faq.replace('class="container faq-wrap"', 'class="container faq-wrap solo"', 1)
    return b + faq + part("band")


def contact_page():
    b = banner("nav_contact", "Contact", ' data-i18n="ph_contact_t"', "Contact me",
               "ph_contact_d", "Questions about lessons or books? Send me a message and I'll reply within 24 hours.")
    return b + part("contact")


def notfound_page():
    return """    <section class="page-hero notfound">
      <div class="container">
        <p class="eyebrow">404</p>
        <h1 data-i18n="nf_t">Sorry, this page doesn't exist</h1>
        <p data-i18n="nf_d">The link may be broken or the page may have moved.</p>
        <div class="hero-actions"><a href="/" class="btn btn-white btn-lg" data-i18n="nf_home">Back to the home page</a></div>
      </div>
    </section>
"""


PAGES = [("home", "index.html", home), ("about", "about/index.html", about_page),
         ("lessons", "lessons/index.html", lessons_page), ("books", "books/index.html", books_page),
         ("booking", "booking/index.html", booking_page), ("faq", "faq/index.html", faq_page),
         ("contact", "contact/index.html", contact_page), ("404", "404.html", notfound_page)]


def build():
    for page, out, body in PAGES:
        t_en, t_fr, d_en, d_fr = META[page]
        url = SITE + PATHS[page]
        html = HEAD.format(title=esc(t_en), title_fr=esc(t_fr), desc=esc(d_en), desc_fr=esc(d_fr),
                           url=url, site=SITE, v=V, page=page,
                           canonical="" if page == "404" else '  <link rel="canonical" href="%s">\n' % url,
                           jsonld=JSONLD if page == "home" else "")
        html += header(page) + '\n\n  <main id="main">\n\n' + body().rstrip() + "\n\n  </main>\n\n" + part("footer").replace("{V}", V)
        path = os.path.join(ROOT, out)
        os.makedirs(os.path.dirname(path) or ROOT, exist_ok=True)
        with open(path, "w", encoding="utf-8") as f:
            f.write(html)
        print("wrote", out)
    urls = "".join("  <url><loc>%s%s</loc></url>\n" % (SITE, PATHS[p]) for p, _, _ in PAGES if p != "404")
    with open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8") as f:
        f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + "</urlset>\n")
    with open(os.path.join(ROOT, "robots.txt"), "w", encoding="utf-8") as f:
        f.write("User-agent: *\nAllow: /\nSitemap: %s/sitemap.xml\n" % SITE)
    print("wrote sitemap.xml, robots.txt")


if __name__ == "__main__":
    build()
