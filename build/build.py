# -*- coding: utf-8 -*-
"""Builds the MANOR TALES static site pages from the content modules."""
import os, sys, html, re, datetime

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from content_articles import ARTICLES
from content_stories import STORIES

ROOT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "extracted", "manor-tales_v2")
SITE = "https://ameliongtalesmanor.web.id"
APK = "https://github.com/reyrayfel-talesmanor/tales-manor/releases/latest"

BRAND_SVG = '''<svg class="brand-mark" viewBox="0 0 48 48" aria-hidden="true">
          <path d="M24 3 43 12v18c0 8-8 13-19 15C13 43 5 38 5 30V12L24 3Z" fill="none" stroke="currentColor" stroke-width="1.4"/>
          <path d="M24 8.5 38.5 15v14.6c0 6-6.2 10.2-14.5 12-8.3-1.8-14.5-6-14.5-12V15L24 8.5Z" fill="none" stroke="currentColor" stroke-width=".7" opacity=".55"/>
          <path d="M15 32V18l9 8 9-8v14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
          <circle cx="24" cy="30" r="1.6" fill="currentColor"/>
        </svg>'''

NAV = [
    ("Home", "index.html", "home"),
    ("Stories", "stories/index.html", "stories"),
    ("Articles", "articles/index.html", "articles"),
    ("About", "about.html", "about"),
    ("Apps", "index.html#apps", "apps"),
    ("TALES MANOR", "index.html#tales-manor", "tales-manor"),
    ("Contact", "index.html#contact", "contact"),
]


def header(prefix, active=""):
    items = []
    for label, href, key in NAV:
        cls = "nav-link" + (" active" if key == active else "")
        items.append('          <li><a class="%s" href="%s%s">%s</a></li>' % (cls, prefix, href, label))
    return '''  <header class="site-header" id="site-header">
    <div class="shell header-inner">
      <a class="brand" href="%(p)sindex.html" aria-label="MANOR TALES — home">
        %(svg)s
        <span class="brand-text">
          <span class="brand-name">Manor Tales</span>
          <span class="brand-sub">Fameliya Liebi Labs</span>
        </span>
      </a>

      <nav class="nav" id="primary-nav" aria-label="Primary">
        <ul class="nav-list">
%(items)s
        </ul>
        <a class="btn btn-ghost nav-cta" href="%(p)sindex.html#tales-manor">Enter the manor</a>
      </nav>

      <button class="nav-toggle" id="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Open menu">
        <span></span><span></span><span></span>
      </button>
    </div>
    <div class="header-rule" aria-hidden="true"></div>
  </header>''' % {"p": prefix, "svg": BRAND_SVG, "items": "\n".join(items)}


def footer(prefix):
    links = "".join(
        '\n          <a href="%s%s">%s</a>' % (prefix, href, label)
        for label, href, _ in NAV
    )
    return '''  <footer class="site-footer">
    <div class="shell">
      <div class="footer-top">
        <a class="brand brand-footer" href="%(p)sindex.html" aria-label="MANOR TALES — back to top">
          %(svg)s
          <span class="brand-text">
            <span class="brand-name">Manor Tales</span>
            <span class="brand-sub">Fameliya Liebi Labs</span>
          </span>
        </a>
        <nav class="footer-nav" aria-label="Footer">%(links)s
        </nav>
      </div>
      <div class="footer-bottom">
        <p>© <span id="year">2026</span> Fameliya Liebi Labs. All rights reserved.</p>
        <p class="footer-motto">The house remembers.</p>
      </div>
    </div>
  </footer>

  <div class="toast" id="toast" role="status" aria-live="polite"></div>

  <script src="%(p)sscript.js" defer></script>
</body>
</html>''' % {"p": prefix, "svg": BRAND_SVG, "links": links}


def page(title, desc, prefix, body, active="", canonical="", og_image="images/manor-hero.png", extra_head=""):
    return '''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>%(title)s</title>
  <meta name="description" content="%(desc)s">
  <meta name="theme-color" content="#0b0908">
  <meta name="author" content="Fameliya Liebi Labs">
  <link rel="canonical" href="%(canonical)s">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="MANOR TALES">
  <meta property="og:title" content="%(title)s">
  <meta property="og:description" content="%(desc)s">
  <meta property="og:url" content="%(canonical)s">
  <meta property="og:image" content="%(og)s">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="%(p)simages/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="%(p)sfonts/cinzel-600.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="%(p)sfonts/cormorant-garamond-400.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="%(p)sstyles.css">
  <script>document.documentElement.classList.add('js');</script>%(extra)s
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

%(header)s

  <main id="main">
%(body)s
  </main>

%(footer)s''' % {
        "title": html.escape(title), "desc": html.escape(desc), "p": prefix,
        "canonical": canonical or SITE + "/", "og": SITE + "/" + og_image,
        "extra": extra_head, "header": header(prefix, active), "body": body,
        "footer": footer(prefix),
    }


def esc(s):
    return html.escape(s, quote=True)


def render_body(blocks):
    out = []
    for kind, text in blocks:
        if kind == "h2":
            out.append("        <h2>%s</h2>" % esc(text))
        else:
            out.append("        <p>%s</p>" % esc(text))
    return "\n".join(out)


def fmt_date(iso):
    d = datetime.date.fromisoformat(iso)
    return d.strftime("%d %B %Y").lstrip("0")


# ---------------------------------------------------------------- cards
def story_card(s, prefix):
    return '''        <article class="card reveal">
          <a class="card-media" href="%(p)sstories/%(slug)s.html" aria-label="%(title)s">
            <img src="%(p)simages/%(cover)s" alt="%(alt)s" width="1376" height="768" loading="lazy">
            <span class="card-genre">%(genre)s</span>
          </a>
          <div class="card-body">
            <h3 class="card-title"><a href="%(p)sstories/%(slug)s.html">%(title)s</a></h3>
            <p class="card-text">%(syn)s</p>
            <div class="card-meta"><span class="read">Read the opening</span><span class="dot"></span><span>%(genre)s</span></div>
          </div>
        </article>''' % {
        "p": prefix, "slug": s["slug"], "title": esc(s["title"]), "cover": s["cover"],
        "alt": esc(s["cover_alt"]), "genre": esc(s["genre"]), "syn": esc(s["synopsis"]),
    }


def article_card(a, prefix):
    return '''        <article class="card reveal">
          <a class="card-media" href="%(p)sarticles/%(slug)s.html" aria-label="%(title)s">
            <img src="%(p)simages/%(cover)s" alt="%(alt)s" width="1376" height="768" loading="lazy">
            <span class="card-genre">%(kicker)s</span>
          </a>
          <div class="card-body">
            <h3 class="card-title"><a href="%(p)sarticles/%(slug)s.html">%(title)s</a></h3>
            <p class="card-text">%(ex)s</p>
            <div class="card-meta"><span class="read">%(read)s</span><span class="dot"></span><span>%(date)s</span></div>
          </div>
        </article>''' % {
        "p": prefix, "slug": a["slug"], "title": esc(a["title"]), "cover": a["cover"],
        "alt": esc(a["cover_alt"]), "kicker": esc(a["kicker"]), "ex": esc(a["excerpt"]),
        "read": esc(a["read"]), "date": fmt_date(a["date"]),
    }


# ---------------------------------------------------------------- reading pages
def reading_page(item, kind, prefix, siblings, sibling_label, sibling_base):
    is_story = kind == "story"
    title = item["title"]
    kicker = item["genre"] if is_story else item["kicker"]
    meta = ('<span class="read">%s</span><span>%s</span>' % (esc(item["genre"]), "Opening chapter")) if is_story \
        else ('<span class="read">%s</span><span>%s</span>' % (esc(item["read"]), fmt_date(item["date"])))
    intro = item["synopsis"] if is_story else item["excerpt"]
    chapter = ('<p class="chapter-label">%s</p>' % esc(item["chapter_title"])) if is_story else ""

    aside_links = "".join(
        '<a href="%s%s%s.html"><strong>%s</strong><span>%s</span></a>' % (
            prefix, sibling_base, s["slug"], esc(s["title"]),
            esc(s["genre"] if is_story else s["kicker"]))
        for s in siblings if s["slug"] != item["slug"]
    )

    body = '''    <article class="reading">
      <div class="shell">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="%(p)sindex.html">Home</a><span>/</span>
          <a href="%(p)s%(base)sindex.html">%(coll)s</a><span>/</span>
          <span>%(title)s</span>
        </nav>

        <header class="reading-hero reveal">
          <img src="%(p)simages/%(cover)s" alt="%(alt)s" width="1376" height="768">
          <div class="reading-hero-copy">
            <p class="eyebrow"><span class="eyebrow-line"></span>%(kicker)s</p>
            <h1 class="reading-title">%(title)s</h1>
            <div class="reading-meta">%(meta)s</div>
          </div>
        </header>

        <div class="reading-layout">
          <div class="reading-body reveal">
            %(chapter)s
%(content)s
          </div>

          <aside class="reading-aside">
            <div class="aside-block">
              <h3>%(aside_head)s</h3>
              <p>%(intro)s</p>
              <a class="btn btn-gold" href="%(p)s%(base)sindex.html">%(aside_btn)s</a>
            </div>
            <div class="aside-block">
              <h3>%(sib_label)s</h3>
              <div class="aside-list">%(aside_links)s</div>
            </div>
          </aside>
        </div>

        <div class="reading-foot">
          <a class="text-link" href="%(p)s%(base)sindex.html"><span aria-hidden="true">←</span> %(back)s</a>
          <a class="text-link" href="%(p)sindex.html#tales-manor">Discover TALES MANOR <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </article>''' % {
        "p": prefix, "base": sibling_base, "coll": "Stories" if is_story else "Editorial",
        "title": esc(title), "cover": item["cover"], "alt": esc(item["cover_alt"]),
        "kicker": esc(kicker), "meta": meta, "chapter": chapter,
        "content": render_body(item["body"]), "intro": esc(intro),
        "aside_head": "About this story" if is_story else "About this essay",
        "aside_btn": "All stories" if is_story else "All articles",
        "sib_label": sibling_label, "aside_links": aside_links,
        "back": "Back to the story collection" if is_story else "Back to the editorial index",
    }

    desc = intro[:155].rsplit(" ", 1)[0] + "…"
    return page(
        "%s — MANOR TALES" % title, desc, prefix, body,
        active="stories" if is_story else "articles",
        canonical="%s/%s%s.html" % (SITE, sibling_base, item["slug"]),
        og_image="images/" + item["cover"],
    )


# ---------------------------------------------------------------- listing pages
def stories_index():
    prefix = "../"
    cards = "\n".join(story_card(s, prefix) for s in STORIES)
    body = '''    <section class="page-head">
      <div class="shell">
        <p class="eyebrow reveal"><span class="eyebrow-line"></span>The collection</p>
        <h1 class="section-title reveal">Stories from <em>the manor</em></h1>
        <p class="lead reveal">Six original tales, six different kinds of dark. Each one opens a door and leaves it ajar — read the opening chapter, then decide whether you want to go further in.</p>
        <div class="page-head-rule"></div>
      </div>
    </section>

    <section class="section library" style="padding-top:clamp(40px,5vw,64px)">
      <div class="shell">
        <div class="card-grid">
%(cards)s
        </div>
      </div>
    </section>''' % {"cards": cards}
    return page(
        "Stories — MANOR TALES", "Six original gothic stories from MANOR TALES: gothic horror, psychological thriller, mystery, dark fantasy, dark romance and supernatural horror.",
        prefix, body, active="stories", canonical=SITE + "/stories/",
    )


def articles_index():
    prefix = "../"
    cards = "\n".join(article_card(a, prefix) for a in ARTICLES)
    body = '''    <section class="page-head">
      <div class="shell">
        <p class="eyebrow reveal"><span class="eyebrow-line"></span>Editorial</p>
        <h1 class="section-title reveal">Notes on the <em>dark</em></h1>
        <p class="lead reveal">Five long-form essays on gothic architecture, the psychology of horror, the history of haunted houses, dark romance, and the thin line between mystery and madness.</p>
        <div class="page-head-rule"></div>
      </div>
    </section>

    <section class="section library" style="padding-top:clamp(40px,5vw,64px)">
      <div class="shell">
        <div class="card-grid card-grid-2">
%(cards)s
        </div>
      </div>
    </section>''' % {"cards": cards}
    return page(
        "Editorial — MANOR TALES", "Long-form essays on gothic architecture, horror psychology, haunted house history, dark romance and the line between mystery and madness.",
        prefix, body, active="articles", canonical=SITE + "/articles/",
    )


def about_page():
    prefix = ""
    body = '''    <section class="page-head">
      <div class="shell">
        <p class="eyebrow reveal"><span class="eyebrow-line"></span>About the house</p>
        <h1 class="section-title reveal">We build the rooms <em>they live in</em></h1>
        <p class="lead reveal">MANOR TALES is the storytelling home of Fameliya Liebi Labs — an independent studio making gothic horror you can walk through, not just read.</p>
        <div class="page-head-rule"></div>
      </div>
    </section>

    <section class="section library" style="padding-top:clamp(40px,5vw,64px)">
      <div class="shell">
        <div class="about-grid">
          <div class="about-visual reveal">
            <figure class="framed">
              <img src="images/manor-library.png" alt="A candlelit gothic library with a leather armchair, tall bookshelves and burgundy curtains" width="928" height="1152" loading="lazy">
              <figcaption>
                <span class="fig-no">Fig. 01</span>
                <span>The reading room, after midnight.</span>
              </figcaption>
            </figure>
          </div>
          <div class="about-copy">
            <p class="lead reveal">We begin with a place: a corridor that is one door too long, a portrait whose eyes are not quite level, a house that knows you have arrived. Then we hand you the candle and let you decide where to go next.</p>
            <p class="reveal">Our work sits between a novel and a night walk. It is slow where it should be slow, sharp where it should be sharp, and always more interested in what you fear than in what jumps out at you.</p>
            <p class="reveal">MANOR TALES publishes original fiction and long-form editorial about the gothic — the architecture, the psychology, the history, and the strange persistence of the dark in the stories we tell. Everything on this site is written for the house, and everything in the house is meant to be read slowly.</p>
            <ul class="creed reveal">
              <li>
                <span class="creed-no">I</span>
                <div><h3>Atmosphere first</h3><p>Dread is a craft. We build it from candlelight, silence and the wrong detail in the right place.</p></div>
              </li>
              <li>
                <span class="creed-no">II</span>
                <div><h3>Choices that cost something</h3><p>No filler decisions. Every path through a MANOR TALES story changes what you know and who is waiting at the end.</p></div>
              </li>
              <li>
                <span class="creed-no">III</span>
                <div><h3>Made to be remembered</h3><p>Short enough for one long night. Layered enough that the second visit feels like a different house.</p></div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section developer">
      <div class="shell">
        <div class="developer-grid">
          <div class="developer-mark reveal">
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <path d="M24 3 43 12v18c0 8-8 13-19 15C13 43 5 38 5 30V12L24 3Z" fill="none" stroke="currentColor" stroke-width="1.4"/>
              <path d="M15 32V18l9 8 9-8v14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
              <circle cx="24" cy="30" r="1.6" fill="currentColor"/>
            </svg>
            <blockquote>“Fameliya Liebi Labs is an independent creative studio developing digital applications and immersive storytelling experiences.”</blockquote>
            <cite>Fameliya Liebi Labs</cite>
          </div>
          <div>
            <p class="eyebrow reveal"><span class="eyebrow-line"></span>Developer profile</p>
            <h2 class="section-title reveal">The studio behind <em>the manor</em></h2>
            <p class="lead reveal" style="margin-top:22px">Fameliya Liebi Labs is an independent creative studio developing digital applications and immersive storytelling experiences.</p>
            <p class="reveal" style="color:var(--bone-dim);margin-top:18px">The studio works at the intersection of fiction and software: interactive stories that respond to the reader, apps built to be used in the dark, and a publishing arm that writes about the gothic tradition it draws from. MANOR TALES is its flagship series.</p>
            <dl class="developer-facts reveal">
              <div><dt>Studio</dt><dd>Fameliya Liebi Labs</dd></div>
              <div><dt>Series</dt><dd>MANOR TALES</dd></div>
              <div><dt>Domain</dt><dd>ameliongtalesmanor.web.id</dd></div>
            </dl>
          </div>
        </div>
      </div>
    </section>'''
    return page(
        "About — MANOR TALES", "About MANOR TALES and Fameliya Liebi Labs, an independent creative studio developing digital applications and immersive storytelling experiences.",
        prefix, body, active="about", canonical=SITE + "/about.html",
    )


# ---------------------------------------------------------------- homepage
def homepage():
    prefix = ""
    featured = STORIES[0]
    latest = STORIES[1:4]
    latest_cards = "\n".join(story_card(s, prefix) for s in latest)
    article_cards = "\n".join(article_card(a, prefix) for a in ARTICLES[:3])

    body = '''    <!-- ============ HERO ============ -->
    <section class="hero" id="home" aria-labelledby="hero-title">
      <div class="hero-media" aria-hidden="true">
        <img src="images/manor-hero.png" alt="" width="1376" height="768" fetchpriority="high">
      </div>
      <div class="hero-veil" aria-hidden="true"></div>
      <div class="hero-grain" aria-hidden="true"></div>

      <div class="shell hero-inner">
        <div class="hero-copy">
          <p class="eyebrow reveal"><span class="eyebrow-line"></span>Fameliya Liebi Labs presents</p>
          <h1 class="hero-title" id="hero-title">
            <span class="hero-title-line">Manor</span>
            <span class="hero-title-line hero-title-accent">Tales</span>
          </h1>
          <p class="hero-lede reveal">A house of interactive gothic horror. Every door hides a story, every choice leaves a mark, and the night is never quite over.</p>
          <div class="hero-actions reveal">
            <a class="btn btn-gold" href="#tales-manor">
              <span>Discover TALES MANOR</span>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </a>
            <a class="btn btn-line" href="stories/index.html">Read the stories</a>
          </div>
        </div>

        <aside class="hero-aside reveal" aria-label="At a glance">
          <span class="hero-aside-label">Volume I</span>
          <span class="hero-aside-rule"></span>
          <p class="hero-aside-text">Candlelit corridors.<br>Unreliable narrators.<br>Endings you choose.</p>
        </aside>
      </div>

      <div class="shell hero-foot">
        <a class="scroll-cue" href="#featured" aria-label="Scroll to the story">
          <span class="scroll-cue-line" aria-hidden="true"></span>
          <span>Turn the page</span>
        </a>
        <dl class="hero-facts">
          <div><dt>Genre</dt><dd>Gothic horror</dd></div>
          <div><dt>Format</dt><dd>Interactive fiction</dd></div>
          <div><dt>Studio</dt><dd>Fameliya Liebi Labs</dd></div>
        </dl>
      </div>
    </section>

    <!-- ============ TICKER ============ -->
    <div class="ticker" aria-hidden="true">
      <div class="ticker-track">
        <span>Stories that keep the lights on</span><i>✦</i>
        <span>Choose your path</span><i>✦</i>
        <span>Every room remembers</span><i>✦</i>
        <span>Stories that keep the lights on</span><i>✦</i>
        <span>Choose your path</span><i>✦</i>
        <span>Every room remembers</span><i>✦</i>
      </div>
    </div>

    <!-- ============ FEATURED STORY ============ -->
    <section class="section library" id="featured" aria-labelledby="featured-title">
      <div class="shell">
        <header class="library-head">
          <div>
            <p class="eyebrow reveal"><span class="eyebrow-line"></span>Featured story</p>
            <h2 class="section-title reveal" id="featured-title">This month's <em>door</em></h2>
          </div>
          <p class="section-note reveal">One story we cannot stop thinking about — and the first chapter, free to read.</p>
        </header>

        <article class="feature-story reveal">
          <a class="feature-story-media" href="stories/%(fslug)s.html" aria-label="%(ftitle)s">
            <img src="images/%(fcover)s" alt="%(falt)s" width="1376" height="768" loading="lazy">
          </a>
          <div class="feature-story-body">
            <span class="tag">%(fgenre)s</span>
            <h3 class="card-title"><a href="stories/%(fslug)s.html">%(ftitle)s</a></h3>
            <p class="card-text">%(fsyn)s</p>
            <a class="card-link" href="stories/%(fslug)s.html">Read the opening chapter <span aria-hidden="true">→</span></a>
          </div>
        </article>
      </div>
    </section>

    <!-- ============ LATEST STORIES ============ -->
    <section class="section library library-alt" id="latest" aria-labelledby="latest-title">
      <div class="shell">
        <header class="library-head">
          <div>
            <p class="eyebrow reveal"><span class="eyebrow-line"></span>Latest stories</p>
            <h2 class="section-title reveal" id="latest-title">Fresh from <em>the east wing</em></h2>
          </div>
          <a class="text-link reveal" href="stories/index.html">All six stories <span aria-hidden="true">→</span></a>
        </header>
        <div class="card-grid">
%(latest)s
        </div>
      </div>
    </section>

    <!-- ============ EDITORIAL ARTICLES ============ -->
    <section class="section library" id="editorial" aria-labelledby="editorial-title">
      <div class="shell">
        <header class="library-head">
          <div>
            <p class="eyebrow reveal"><span class="eyebrow-line"></span>Editorial articles</p>
            <h2 class="section-title reveal" id="editorial-title">Notes on the <em>dark</em></h2>
          </div>
          <a class="text-link reveal" href="articles/index.html">All five essays <span aria-hidden="true">→</span></a>
        </header>
        <div class="card-grid">
%(articles)s
        </div>
      </div>
    </section>

    <!-- ============ ABOUT ============ -->
    <section class="section about" id="about" aria-labelledby="about-title">
      <div class="shell">
        <div class="about-grid">
          <div class="about-visual reveal">
            <figure class="framed">
              <img src="images/manor-library.png" alt="A candlelit gothic library with a leather armchair, tall bookshelves and burgundy curtains" width="928" height="1152" loading="lazy">
              <figcaption>
                <span class="fig-no">Fig. 01</span>
                <span>The reading room, after midnight.</span>
              </figcaption>
            </figure>
            <div class="about-seal" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <defs><path id="sealPath" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"/></defs>
                <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" stroke-width="1"/>
                <circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" stroke-width=".5" opacity=".6"/>
                <text><textPath href="#sealPath" startOffset="0%%">FAMELIYA LIEBI LABS · MANOR TALES · </textPath></text>
                <path d="M60 40v40M48 52l12-12 12 12M48 68l12 12 12-12" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
          </div>

          <div class="about-copy">
            <p class="eyebrow reveal"><span class="eyebrow-line"></span>About the house</p>
            <h2 class="section-title reveal" id="about-title">We do not write ghost stories.<br><em>We build the rooms they live in.</em></h2>
            <p class="lead reveal">MANOR TALES is the storytelling home of Fameliya Liebi Labs — an independent studio making gothic horror you can walk through, not just read.</p>
            <p class="reveal">We begin with a place: a corridor that is one door too long, a portrait whose eyes are not quite level, a house that knows you have arrived. Then we hand you the candle and let you decide where to go next.</p>
            <p class="reveal">Our work sits between a novel and a night walk. It is slow where it should be slow, sharp where it should be sharp, and always more interested in what you fear than in what jumps out at you.</p>

            <ul class="creed reveal">
              <li>
                <span class="creed-no">I</span>
                <div><h3>Atmosphere first</h3><p>Dread is a craft. We build it from candlelight, silence and the wrong detail in the right place.</p></div>
              </li>
              <li>
                <span class="creed-no">II</span>
                <div><h3>Choices that cost something</h3><p>No filler decisions. Every path through a MANOR TALES story changes what you know and who is waiting at the end.</p></div>
              </li>
              <li>
                <span class="creed-no">III</span>
                <div><h3>Made to be remembered</h3><p>Short enough for one long night. Layered enough that the second visit feels like a different house.</p></div>
              </li>
            </ul>
            <p class="reveal" style="margin-top:26px"><a class="text-link" href="about.html">More about the studio <span aria-hidden="true">→</span></a></p>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ DEVELOPER PROFILE ============ -->
    <section class="section developer" id="developer" aria-labelledby="developer-title">
      <div class="shell">
        <div class="developer-grid">
          <div class="developer-mark reveal">
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <path d="M24 3 43 12v18c0 8-8 13-19 15C13 43 5 38 5 30V12L24 3Z" fill="none" stroke="currentColor" stroke-width="1.4"/>
              <path d="M15 32V18l9 8 9-8v14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
              <circle cx="24" cy="30" r="1.6" fill="currentColor"/>
            </svg>
            <blockquote>“Fameliya Liebi Labs is an independent creative studio developing digital applications and immersive storytelling experiences.”</blockquote>
            <cite>Fameliya Liebi Labs</cite>
          </div>
          <div>
            <p class="eyebrow reveal"><span class="eyebrow-line"></span>Developer profile</p>
            <h2 class="section-title reveal" id="developer-title">The studio behind <em>the manor</em></h2>
            <p class="lead reveal" style="margin-top:22px">Fameliya Liebi Labs is an independent creative studio developing digital applications and immersive storytelling experiences.</p>
            <p class="reveal" style="color:var(--bone-dim);margin-top:18px">The studio works at the intersection of fiction and software: interactive stories that respond to the reader, apps built to be used in the dark, and a publishing arm that writes about the gothic tradition it draws from. MANOR TALES is its flagship series.</p>
            <dl class="developer-facts reveal">
              <div><dt>Studio</dt><dd>Fameliya Liebi Labs</dd></div>
              <div><dt>Series</dt><dd>MANOR TALES</dd></div>
              <div><dt>Domain</dt><dd>ameliongtalesmanor.web.id</dd></div>
            </dl>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ APPS ============ -->
    <section class="section apps" id="apps" aria-labelledby="apps-title">
      <div class="shell">
        <header class="section-head">
          <div>
            <p class="eyebrow reveal"><span class="eyebrow-line"></span>The library</p>
            <h2 class="section-title reveal" id="apps-title">Apps from the <em>Manor</em></h2>
          </div>
          <p class="section-note reveal">Each app is a self-contained volume of the MANOR TALES world — built to be read in the dark, offline, at your own pace.</p>
        </header>

        <div class="app-grid">
          <article class="app-card app-card-feature reveal">
            <div class="app-card-top">
              <span class="tag">Volume I · Flagship</span>
              <span class="status"><i></i>In the bindery</span>
            </div>
            <div class="app-card-body">
              <div class="app-icon" aria-hidden="true">
                <svg viewBox="0 0 64 64">
                  <rect x="2" y="2" width="60" height="60" rx="14" fill="#1a0d10" stroke="currentColor" stroke-width="1.2"/>
                  <path d="M32 14 48 22v14c0 8-7 12.5-16 14.5C23 48.5 16 44 16 36V22l16-8Z" fill="none" stroke="currentColor" stroke-width="1.3"/>
                  <path d="M24 40V27l8 7 8-7v13" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
                </svg>
              </div>
              <div>
                <h3 class="app-name">TALES MANOR</h3>
                <p class="app-tagline">An interactive gothic horror anthology. Enter the house, choose your door, live with what follows.</p>
              </div>
            </div>
            <ul class="app-meta">
              <li><span>Platform</span><strong>Mobile</strong></li>
              <li><span>Price</span><strong>Free to enter</strong></li>
              <li><span>Reading time</span><strong>20–40 min per tale</strong></li>
            </ul>
            <div class="app-card-foot">
              <a class="btn btn-gold" href="#tales-manor">Explore the app</a>
              <a class="text-link" href="%(apk)s" target="_blank" rel="noopener">Download APK <span aria-hidden="true">↗</span></a>
            </div>
          </article>

          <article class="app-card app-card-quiet reveal">
            <span class="tag">In the workshop</span>
            <h3 class="app-name app-name-sm">The next volume</h3>
            <p>New rooms are being drawn, new narrators are being listened to. The next MANOR TALES app will open its doors when the candles are lit.</p>
            <div class="workshop-mark" aria-hidden="true">
              <svg viewBox="0 0 200 60">
                <path d="M0 30h70M130 30h70" stroke="currentColor" stroke-width=".8"/>
                <path d="M100 12l14 18-14 18-14-18 14-18Z" fill="none" stroke="currentColor" stroke-width="1"/>
                <circle cx="100" cy="30" r="3" fill="currentColor"/>
              </svg>
            </div>
            <a class="text-link" href="#contact">Ask about the next chapter <span aria-hidden="true">→</span></a>
          </article>
        </div>
      </div>
    </section>

    <!-- ============ TALES MANOR SHOWCASE ============ -->
    <section class="section showcase" id="tales-manor" aria-labelledby="showcase-title">
      <div class="showcase-glow" aria-hidden="true"></div>
      <div class="shell">
        <div class="showcase-grid">
          <div class="showcase-copy">
            <p class="eyebrow reveal"><span class="eyebrow-line"></span>App showcase</p>
            <h2 class="section-title reveal" id="showcase-title">TALES <em>MANOR</em></h2>
            <p class="lead reveal">The house has been waiting for you. TALES MANOR is an anthology of interactive gothic horror, told one room at a time.</p>
            <p class="reveal">You arrive with nothing but a candle and a name that may not be yours. What you find in the east wing depends on what you choose in the west. Read slowly. The house is listening.</p>

            <ul class="feature-list">
              <li class="reveal">
                <span class="feature-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5v-13ZM20 5.5c0-.8-.7-1.5-1.5-1.5H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5v-13Z" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>
                </span>
                <div><h3>Branching tales</h3><p>Multiple routes through every story, with endings that are earned rather than unlocked.</p></div>
              </li>
              <li class="reveal">
                <span class="feature-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>
                </span>
                <div><h3>Written for the dark</h3><p>Low-light typography, quiet sound design and a reading rhythm that respects the story.</p></div>
              </li>
              <li class="reveal">
                <span class="feature-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10Z" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>
                </span>
                <div><h3>Yours to keep</h3><p>Your progress and discoveries stay on your device. No account, no noise, no interruptions.</p></div>
              </li>
            </ul>

            <div class="showcase-cta reveal" id="download">
              <a class="btn btn-gold btn-lg" href="%(apk)s" target="_blank" rel="noopener">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M4 20h16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
                <span>Download APK</span>
              </a>
              <p class="cta-note">First edition · Mobile · Free to enter</p>
            </div>
          </div>

          <div class="showcase-device reveal" aria-label="Preview of the TALES MANOR app">
            <div class="phone">
              <div class="phone-notch" aria-hidden="true"></div>
              <div class="phone-screen">
                <div class="phone-status" aria-hidden="true"><span>9:41</span><span>◐ ▮▮▮</span></div>
                <div class="phone-head">
                  <span class="phone-kicker">Chapter II</span>
                  <h3>The East Wing</h3>
                </div>
                <div class="phone-art" aria-hidden="true">
                  <svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice">
                    <rect width="300" height="150" fill="#120b0c"/>
                    <circle cx="232" cy="38" r="20" fill="#d9b877" opacity=".85"/>
                    <circle cx="240" cy="32" r="20" fill="#120b0c"/>
                    <path d="M0 150V96l28-22 22 16 30-34 26 22 34-40 30 30 26-18 30 26 24-14 30 22v66Z" fill="#1d1113"/>
                    <path d="M96 150V84l24-18 24 18v66ZM150 150V70l18-14 18 14v80Z" fill="#0b0708"/>
                    <rect x="108" y="100" width="8" height="12" fill="#c9a45c" opacity=".8"/>
                    <rect x="126" y="100" width="8" height="12" fill="#c9a45c" opacity=".5"/>
                    <rect x="160" y="92" width="7" height="11" fill="#c9a45c" opacity=".7"/>
                    <rect x="176" y="92" width="7" height="11" fill="#c9a45c" opacity=".4"/>
                    <path d="M0 150c40-14 80-10 120-2s90 8 180-6v8H0Z" fill="#0b0708"/>
                  </svg>
                </div>
                <p class="phone-text">The corridor bends left, though you are certain it did not a moment ago. Somewhere behind the wallpaper, something taps twice.</p>
                <div class="phone-choices">
                  <button type="button" class="phone-choice" data-choice="left"><span>Follow the corridor</span><i>→</i></button>
                  <button type="button" class="phone-choice" data-choice="door"><span>Open the nearest door</span><i>→</i></button>
                  <button type="button" class="phone-choice" data-choice="stay"><span>Stand still and listen</span><i>→</i></button>
                </div>
                <p class="phone-hint" id="phone-hint">Your choice changes what waits at the end.</p>
              </div>
            </div>
            <div class="device-caption">
              <span>Fig. 02</span>
              <span>A page from the app — try a choice.</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ CONTACT ============ -->
    <section class="section contact" id="contact" aria-labelledby="contact-title">
      <div class="shell">
        <div class="contact-grid">
          <div class="contact-copy">
            <p class="eyebrow reveal"><span class="eyebrow-line"></span>Correspondence</p>
            <h2 class="section-title reveal" id="contact-title">Write to <em>the house</em></h2>
            <p class="lead reveal">Questions about TALES MANOR, press, partnerships, or a story you cannot stop thinking about — the studio reads every letter.</p>
            <p class="reveal">This form opens your own email app with the message ready to send. Nothing is transmitted or stored by this website.</p>

            <dl class="contact-details reveal">
              <div>
                <dt>Studio</dt>
                <dd>Fameliya Liebi Labs</dd>
              </div>
              <div>
                <dt>Series</dt>
                <dd>MANOR TALES</dd>
              </div>
              <div>
                <dt>Web</dt>
                <dd>ameliongtalesmanor.web.id</dd>
              </div>
            </dl>
          </div>

          <form class="contact-form reveal" id="contact-form" novalidate>
            <div class="field-row">
              <div class="field">
                <label for="name">Your name</label>
                <input id="name" name="name" type="text" autocomplete="name" placeholder="Eleanor Vance" required>
              </div>
              <div class="field">
                <label for="email">Your email</label>
                <input id="email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required>
              </div>
            </div>
            <div class="field">
              <label for="subject">Subject</label>
              <select id="subject" name="subject">
                <option value="A question about TALES MANOR">A question about TALES MANOR</option>
                <option value="Press &amp; media">Press &amp; media</option>
                <option value="Partnership">Partnership</option>
                <option value="Something else">Something else</option>
              </select>
            </div>
            <div class="field">
              <label for="message">Your message</label>
              <textarea id="message" name="message" rows="5" placeholder="Tell us what you saw in the east wing…" required></textarea>
            </div>
            <p class="form-error" id="form-error" role="alert" hidden></p>
            <div class="form-foot">
              <button class="btn btn-gold" type="submit">
                <span>Open in email app</span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v12H4zM4 7l8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
              </button>
              <button class="btn btn-line btn-copy" type="button" id="copy-email" data-email="admin@ameliongtalesmanor.web.id">Copy address</button>
            </div>
            <p class="form-note" id="form-note" aria-live="polite"></p>
          </form>
        </div>
      </div>
    </section>''' % {
        "apk": APK,
        "fslug": featured["slug"], "ftitle": esc(featured["title"]), "fcover": featured["cover"],
        "falt": esc(featured["cover_alt"]), "fgenre": esc(featured["genre"]), "fsyn": esc(featured["synopsis"]),
        "latest": latest_cards, "articles": article_cards,
    }

    return page(
        "MANOR TALES — Interactive Gothic Horror by Fameliya Liebi Labs",
        "MANOR TALES is a house of interactive gothic horror. Read original stories and essays, meet TALES MANOR, and wander the candlelit halls of Fameliya Liebi Labs.",
        "", body, active="home", canonical=SITE + "/",
    )


def write(path, content):
    full = os.path.join(ROOT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w", encoding="utf-8") as f:
        f.write(content)
    print("wrote", path, len(content))


def main():
    write("index.html", homepage())
    write("about.html", about_page())
    write("stories/index.html", stories_index())
    write("articles/index.html", articles_index())
    for s in STORIES:
        write("stories/%s.html" % s["slug"], reading_page(s, "story", "../", STORIES, "More stories", "stories/"))
    for a in ARTICLES:
        write("articles/%s.html" % a["slug"], reading_page(a, "article", "../", ARTICLES, "More essays", "articles/"))


if __name__ == "__main__":
    main()
