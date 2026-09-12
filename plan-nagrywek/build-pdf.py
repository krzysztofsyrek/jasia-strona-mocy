#!/usr/bin/env python3
"""Skleja pliki z plan-nagrywek/ w jeden PDF do udostępnienia."""

import re
import shutil
import subprocess
import sys
from pathlib import Path

import markdown

HERE = Path(__file__).parent
OUT_PDF = HERE / "Jas-plan-nagrywek.pdf"

DOCS = [
    ("README.md", "Jak korzystać z tego dokumentu",
     "struktura odcinka, praca z gościem, checklisty, zasady rzetelności"),
    ("01-jak-widza-zwierzeta.md", None, None),
    ("02-jak-powstaly-liczby.md", None, None),
    ("03-grawitacja-cykl.md", None,
     "dlaczego spadamy w dół i dlaczego planety nie spadają na Słońce"),
    ("04-lego.md", None, None),
    ("05-sporty-cykl.md", None,
     "koszykówka, siatkówka, piłka nożna i narty – kto je wymyślił"),
]

CSS = """
@page { size: A4; margin: 18mm 16mm 20mm 16mm; }

body {
  font-family: "DejaVu Sans", "Liberation Sans", sans-serif;
  font-size: 10.5pt;
  line-height: 1.55;
  color: #1d2230;
  margin: 0;
}

/* --- okładka --- */
.cover {
  height: 245mm;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  page-break-after: always;
}
.cover .kicker {
  font-size: 12pt; letter-spacing: .28em; text-transform: uppercase;
  color: #b0453c; font-weight: 700; margin-bottom: 10mm;
}
.cover h1 { font-size: 40pt; line-height: 1.1; margin: 0 0 6mm; border: 0; color: #14324f; }
.cover .sub { font-size: 14pt; color: #4d5666; max-width: 130mm; margin: 0 auto 18mm; line-height: 1.5; }
.cover .rule { width: 30mm; height: 3px; background: #b0453c; margin: 0 auto 18mm; }
.cover .meta { font-size: 10pt; color: #6b7382; }

/* --- spis treści --- */
.toc { page-break-after: always; }
.toc h1 { border: 0; }
.toc ol { list-style: none; padding: 0; counter-reset: ep; }
.toc > ol > li {
  counter-increment: ep;
  padding: 3.5mm 0;
  border-bottom: 1px solid #e6e9ef;
}
.toc > ol > li > .t {
  font-size: 13pt; font-weight: 700; color: #14324f;
  display: flex; align-items: baseline; gap: 3mm;
}
.toc > ol > li > .t::before {
  content: counter(ep) ". ";
  color: #b0453c;
}
.toc .pg {
  margin-left: auto; font-size: 10pt; font-weight: 700; color: #b0453c;
}
.toc .d { font-size: 9.5pt; color: #6b7382; margin-top: 1mm; }

/* --- treść --- */
.doc { page-break-before: always; }

h1 {
  font-size: 21pt; color: #14324f; margin: 0 0 5mm;
  padding-bottom: 3mm; border-bottom: 3px solid #b0453c;
  page-break-after: avoid;
}
h2 {
  font-size: 14pt; color: #14324f; margin: 9mm 0 3mm;
  page-break-after: avoid;
}
h3 {
  font-size: 11.5pt; color: #b0453c; margin: 6mm 0 2mm;
  page-break-after: avoid;
}
p { margin: 0 0 3mm; }
ul, ol { margin: 0 0 3mm; padding-left: 6mm; }
li { margin-bottom: 1.5mm; }

strong { color: #0f2740; }
code {
  font-family: "DejaVu Sans Mono", monospace; font-size: 9pt;
  background: #f2f4f8; padding: 0.5mm 1.2mm; border-radius: 2px;
}

blockquote {
  margin: 4mm 0; padding: 3mm 5mm;
  background: #fdf6ec; border-left: 4px solid #e0a23c;
  page-break-inside: avoid;
}
blockquote p:last-child { margin-bottom: 0; }

table {
  width: 100%; border-collapse: collapse; margin: 4mm 0;
  font-size: 9pt; page-break-inside: avoid;
}
th {
  background: #14324f; color: #fff; text-align: left;
  padding: 2mm 2.5mm; font-weight: 700;
}
td { padding: 2mm 2.5mm; border-bottom: 1px solid #e6e9ef; vertical-align: top; }
tr:nth-child(even) td { background: #f7f9fc; }

hr { border: 0; border-top: 1px solid #e6e9ef; margin: 7mm 0; }

a { color: #14324f; text-decoration: none; word-break: break-all; }

/* źródła drobniejszym drukiem */
.doc h2#zrodla ~ ul { font-size: 8.5pt; line-height: 1.45; }
"""


LIST_ITEM = re.compile(r"^\s*(?:[-*+] |\d+\. )")


def clean(md: str) -> str:
    """Usuwa linki do plików .md (w PDF i tak nie działają) i tabelę odcinków z README."""
    md = re.sub(r"\[([^\]]+)\]\((?!https?:)[^)]*\)", r"\1", md)
    md = re.sub(r"^\| # \| Temat \|.*?\n\n", "", md, flags=re.S | re.M)
    return separate_lists(md)


def separate_lists(md: str) -> str:
    """Wstawia pustą linię przed listą, która w źródle przykleja się do linii wprowadzającej.

    Bez tego (przy włączonym nl2br) myślniki zostają w tekście jako zwykłe znaki.
    """
    out = []
    for line in md.split("\n"):
        prev = out[-1] if out else ""
        is_continuation = prev.startswith(("  ", "\t"))  # wcięty ciąg dalszy punktu listy
        if (
            LIST_ITEM.match(line)
            and prev.strip()
            and not LIST_ITEM.match(prev)
            and not is_continuation
            and not prev.startswith("|")
        ):
            out.append("")
        out.append(line)
    return "\n".join(out)


def slug(text: str) -> str:
    text = text.lower()
    for a, b in zip("ąćęłńóśźż", "acelnoszz"):
        text = text.replace(a, b)
    return re.sub(r"[^a-z0-9]+", "-", text).strip("-")


def main() -> int:
    chrome = next(
        (str(p) for p in (
            Path("/opt/pw-browsers/chromium-1194/chrome-linux/chrome"),
            Path("/opt/pw-browsers/chromium/chrome"),
        ) if p.exists()),
        shutil.which("chromium") or shutil.which("chromium-browser") or shutil.which("google-chrome"),
    )
    if not chrome:
        print("Nie znaleziono przeglądarki Chromium.", file=sys.stderr)
        return 1

    # nl2br: w źródłach pojedyncze złamania linii są celowe (metadane odcinka,
    # kwestie w scenariuszach) i muszą przetrwać do PDF-a.
    md = markdown.Markdown(extensions=["tables", "fenced_code", "sane_lists", "nl2br"])

    sections, toc = [], []
    for name, override, desc_override in DOCS:
        raw = clean((HERE / name).read_text(encoding="utf-8"))
        html = md.reset().convert(raw)

        title_match = re.search(r"<h1>(.*?)</h1>", html, re.S)
        title = override or re.sub(r"<[^>]+>", "", title_match.group(1)) if title_match else name
        if override:
            html = re.sub(r"<h1>.*?</h1>", f"<h1>{override}</h1>", html, count=1, flags=re.S)

        desc_match = re.search(r"<strong>Główne pytanie[^<]*</strong>\s*([^<]*)", html)
        desc = desc_override or (desc_match.group(1).strip() if desc_match else "")

        anchor = slug(title)
        html = html.replace("<h2>Źródła</h2>", '<h2 id="zrodla">Źródła</h2>')
        sections.append(f'<div class="doc" id="{anchor}">{html}</div>')
        toc.append((title, desc, anchor))

    def build(page_numbers: dict[str, int]) -> str:
        toc_html = "\n".join(
            f'<li><div class="t"><a href="#{a}">{t}</a>'
            + (f'<span class="pg">{page_numbers[a]}</span>' if a in page_numbers else "")
            + "</div>"
            + (f'<div class="d">{d}</div>' if d else "")
            + "</li>"
            for t, d, a in toc
        )
        return PAGE_TMPL.format(css=CSS, toc=toc_html, body="".join(sections))

    html_path = HERE / ".plan-nagrywek.html"

    def render(html: str) -> None:
        html_path.write_text(html, encoding="utf-8")
        if not render_with_playwright(html_path, chrome):
            subprocess.run(
                [chrome, "--headless", "--disable-gpu", "--no-sandbox",
                 "--no-pdf-header-footer", f"--print-to-pdf={OUT_PDF}", html_path.as_uri()],
                check=True, capture_output=True,
            )

    render(build({}))
    # drugi przebieg: numery stron w spisie treści trzeba najpierw zmierzyć na gotowym PDF-ie
    found = locate_sections([t for t, _, _ in toc], [a for _, _, a in toc])
    if found:
        render(build(found))
        add_bookmarks([(t, found[a]) for t, _, a in toc if a in found])

    html_path.unlink()
    print(f"Zapisano: {OUT_PDF} ({'z numeracją' if found else 'bez numeracji'} w spisie treści)")
    return 0


PAGE_TMPL = """<!doctype html>
<html lang="pl"><head><meta charset="utf-8">
<title>Plan nagrywek – Jaś</title><style>{css}</style></head><body>

<div class="cover">
  <div class="kicker">Kanał Jasia na YouTube</div>
  <h1>Plan nagrywek</h1>
  <div class="rule"></div>
  <div class="sub">Baza wiedzy, struktura odcinków i gotowe scenariusze
  do pięciu tematów z Twoich notatek</div>
  <div class="meta">Zwierzęta · Liczby · Grawitacja · LEGO · Sporty</div>
</div>

<div class="toc">
  <h1>Spis treści</h1>
  <ol>{toc}</ol>
</div>

{body}
</body></html>"""


def locate_sections(titles: list[str], anchors: list[str]) -> dict[str, int]:
    """Znajduje w gotowym PDF-ie stronę, na której zaczyna się każdy rozdział."""
    try:
        import pymupdf
    except ImportError:
        return {}

    found = {}
    with pymupdf.open(OUT_PDF) as doc:
        # spis treści też zawiera te tytuły – szukamy dopiero za nim
        start = next(
            (i + 1 for i in range(doc.page_count) if doc[i].search_for("Spis treści")),
            1,
        )
        for title, anchor in zip(titles, anchors):
            for i in range(start, doc.page_count):
                if doc[i].search_for(title, quads=False):
                    found[anchor] = i + 1
                    break
    return found


def add_bookmarks(entries: list[tuple[str, int]]) -> None:
    try:
        import pymupdf
    except ImportError:
        return
    with pymupdf.open(OUT_PDF) as doc:
        doc.set_toc([[1, title, page] for title, page in entries])
        doc.saveIncr()


FOOTER = """
<div style="width:100%;font-family:sans-serif;font-size:8pt;color:#8b93a1;
            padding:0 16mm;display:flex;justify-content:space-between;">
  <span>Plan nagrywek &middot; kanał Jasia</span>
  <span class="pageNumber"></span>
</div>"""


def render_with_playwright(html_path: Path, chrome: str) -> bool:
    """Wariant z numeracją stron w stopce. Zwraca False, gdy Playwright niedostępny."""
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        return False

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(executable_path=chrome, args=["--no-sandbox"])
            pg = browser.new_page()
            pg.goto(html_path.as_uri(), wait_until="load")
            pg.pdf(
                path=str(OUT_PDF),
                prefer_css_page_size=True,
                print_background=True,
                display_header_footer=True,
                header_template="<div></div>",
                footer_template=FOOTER,
            )
            browser.close()
        return True
    except Exception as exc:  # brak zgodnej przeglądarki itp. – zostaje wariant CLI
        print(f"Playwright niedostępny ({exc}), używam trybu CLI.", file=sys.stderr)
        return False


if __name__ == "__main__":
    sys.exit(main())
