"""Build the ATS-friendly resume as HTML (printed to PDF by Chrome) and DOCX.

One source of truth: edit RESUME below, then run
  python3 resume/build_resume.py        (needs python-docx for the .docx)
"""

from __future__ import annotations

import html
import pathlib
import subprocess

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent
NAME_FILE = "Gokulakannan_A_Software_Engineer_Resume"

RESUME = {
    "name": "GOKULAKANNAN A",
    "headline": "Software Engineer | Angular | TypeScript | Frontend Development | AI-Assisted Development",
    "contact": [
        ("Chennai, India", None),
        ("+91 9150152227", "tel:+919150152227"),
        ("kannan231600@gmail.com", "mailto:kannan231600@gmail.com"),
        ("linkedin.com/in/gokulakannan03", "https://linkedin.com/in/gokulakannan03"),
        ("github.com/Kannan-Dev-01", "https://github.com/Kannan-Dev-01"),
        ("Portfolio: kannan-dev-01.github.io/portfolio-2.0", "https://kannan-dev-01.github.io/portfolio-2.0/"),
    ],
    "summary": (
        "Software Engineer with 1.8+ years of experience and strong hands-on skills in Angular and "
        "TypeScript. Uses AI-assisted development (Claude Code) to deliver full-stack features and native "
        "apps for iOS, macOS, Android and Windows. Delivered an eight-application clinic management suite "
        "and a 20+ component Angular UI library."
    ),
    "skills": [
        ("Frontend", "Angular, TypeScript, JavaScript (ES6+), RxJS, Angular Signals, React, HTML5, CSS3, SCSS, Responsive Design"),
        ("Backend and Database", "REST API Integration, PostgreSQL, SQL (Basics), Java (Basics), Schema Design and SQL Migrations (with Claude Code)"),
        ("AI-Assisted Development", "Claude Code for full-stack and native iOS, macOS, Android and Windows apps"),
        ("Quality and Practices", "Git, GitHub Pull Requests with CI Checks, Unit Testing, SQL Smoke Tests, Code Review, Accessibility, Responsive Testing (360–1440 px), Agile/Scrum"),
    ],
    "experience": [
        {
            "title": "Software Engineer",
            "company": "Muoooum Software (formerly Triyom Software), Chennai",
            "dates": "Mar 2025 – Present",
            "bullets": [
                "Build Angular and TypeScript features by hand, from UI components to REST API integration.",
                "Built a reusable library of 20+ Angular components with labelled controls and keyboard support.",
                "Improved page load performance with lazy loading and code splitting.",
                "Deliver full-stack features with Claude Code: plan PostgreSQL schema changes, review server APIs and SQL migrations, and test each migration twice on a database copy.",
                "Built an eight-application clinic suite on a shared data model, with real-time updates across users.",
                "Test screens at 360 to 1440 px; run unit and SQL smoke tests; ship via pull requests with CI checks.",
                "Develop VIYU, a native app for iOS, macOS, Android and Windows, using Claude Code.",
                "Collaborate with product owners and QA in Agile sprints.",
            ],
        }
    ],
    "projects": [
        ("Clinic Management Suite", "Angular, TypeScript, PostgreSQL, Claude Code", "Eight connected apps for daily clinic operations."),
        ("VIYU Cross-Platform App", "iOS, macOS, Android, Windows, Claude Code", "Real-time chat app with a built-in app store."),
        ("Niral Enterprise Platform", "Angular, TypeScript, REST APIs", "Platform for managing users, content and apps."),
        ("Nenai", "React, Capacitor, Java", "Offline Android medicine reminder app."),
        ("KanakX", "Angular, Capacitor", "Offline Android budget and bill-splitting app."),
        ("Company Websites", "Angular, SCSS", "Responsive sites for Triyom Software, Triyom Media, Sara Preschool."),
    ],
    "education": [
        {
            "degree": "Bachelor of Engineering (B.E.), Electronics and Communication Engineering",
            "school": "University College of Engineering, Ramanathapuram (Anna University)",
            "dates": "2020 – 2024",
            "score": "CGPA: 7.77",
        }
    ],
    "additional": [
        ("Languages", "English, Tamil"),
        ("Notice Period", "30 days"),
        ("Relocation", "Open to relocation"),
    ],
}


def esc(s: str) -> str:
    return html.escape(s, quote=False)


def build_html(r: dict) -> str:
    out = []
    out.append(f"<h1>{esc(r['name'])}</h1>")
    out.append(f"<p class='headline'>{esc(r['headline'])}</p>")
    out.append("<p class='contact'>" + " | ".join(
        f"<a href='{h}'>{esc(t)}</a>" if h else esc(t) for t, h in r["contact"]) + "</p>")

    out.append("<h2>Professional Summary</h2>")
    out.append(f"<p>{esc(r['summary'])}</p>")

    out.append("<h2>Technical Skills</h2><ul>")
    for label, items in r["skills"]:
        out.append(f"<li><strong>{esc(label)}:</strong> {esc(items)}</li>")
    out.append("</ul>")

    out.append("<h2>Professional Experience</h2>")
    for job in r["experience"]:
        out.append(f"<h3>{esc(job['title'])} | {esc(job['company'])}</h3>")
        out.append(f"<p class='dates'>{esc(job['dates'])}</p><ul>")
        out.extend(f"<li>{esc(b)}</li>" for b in job["bullets"])
        out.append("</ul>")

    out.append("<h2>Projects</h2><ul>")
    for name, tech, line in r["projects"]:
        out.append(f"<li><strong>{esc(name)}</strong> ({esc(tech)}): {esc(line)}</li>")
    out.append("</ul>")

    out.append("<h2>Education</h2>")
    for e in r["education"]:
        out.append(f"<h3>{esc(e['degree'])}</h3>")
        out.append(f"<p>{esc(e['school'])} | {esc(e['dates'])} | {esc(e['score'])}</p>")

    out.append("<h2>Additional Information</h2>")
    out.append("<p>" + " | ".join(f"<strong>{esc(l)}:</strong> {esc(v)}" for l, v in r["additional"]) + "</p>")

    body = "\n".join(out)
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{esc(r['name'].title())} – Resume</title>
<style>
  @page {{ size: A4; margin: 12mm 15mm; }}
  body {{ font-family: Calibri, Arial, Helvetica, sans-serif; font-size: 10.5pt; line-height: 1.27; color: #000; margin: 0; }}
  h1 {{ font-size: 20pt; margin: 0; text-align: center; letter-spacing: 0.5pt; }}
  .headline {{ text-align: center; font-size: 11pt; margin: 2pt 0; }}
  .contact {{ text-align: center; font-size: 10pt; margin: 0 0 6pt; }}
  h2 {{ font-size: 11.5pt; text-transform: uppercase; border-bottom: 1px solid #000; margin: 9pt 0 3pt; padding-bottom: 1pt; }}
  h3 {{ font-size: 10.5pt; margin: 4pt 0 1pt; }}
  a {{ color: #000; text-decoration: none; }}
  p {{ margin: 0 0 3pt; }}
  .dates, .tech {{ margin: 0 0 2pt; }}
  ul {{ margin: 0 0 3pt; padding-left: 16pt; }}
  li {{ margin: 0 0 2pt; }}
  h2, h3 {{ break-after: avoid; }}
  li {{ break-inside: avoid; }}
</style>
</head>
<body>
{body}
</body>
</html>
"""


def build_docx(r: dict, path: pathlib.Path) -> None:
    from docx import Document
    from docx.enum.text import WD_ALIGN_PARAGRAPH
    from docx.oxml import OxmlElement
    from docx.oxml.ns import qn
    from docx.shared import Pt, Mm

    doc = Document()
    sec = doc.sections[0]
    sec.page_height, sec.page_width = Mm(297), Mm(210)
    sec.top_margin = sec.bottom_margin = Mm(12)
    sec.left_margin = sec.right_margin = Mm(15)

    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal.font.size = Pt(10.5)
    normal.paragraph_format.space_after = Pt(2)

    def para(text="", bold=False, size=None, align=None, after=2):
        p = doc.add_paragraph()
        if text:
            run = p.add_run(text)
            run.bold = bold
            if size:
                run.font.size = Pt(size)
        if align:
            p.alignment = align
        p.paragraph_format.space_after = Pt(after)
        return p

    def heading(text):
        p = para(text.upper(), bold=True, size=11.5, after=3)
        p.paragraph_format.space_before = Pt(6)
        p_pr = p._p.get_or_add_pPr()
        bdr = OxmlElement("w:pBdr")
        bottom = OxmlElement("w:bottom")
        for k, v in (("w:val", "single"), ("w:sz", "6"), ("w:space", "1"), ("w:color", "000000")):
            bottom.set(qn(k), v)
        bdr.append(bottom)
        p_pr.append(bdr)

    def bullet(text, label=None):
        p = doc.add_paragraph(style="List Bullet")
        if label:
            p.add_run(label + ": ").bold = True
        p.add_run(text)
        p.paragraph_format.space_after = Pt(1)

    para(r["name"], bold=True, size=20, align=WD_ALIGN_PARAGRAPH.CENTER, after=1)
    para(r["headline"], size=11, align=WD_ALIGN_PARAGRAPH.CENTER, after=1)
    def link(paragraph, text, url):
        rid = paragraph.part.relate_to(url, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", is_external=True)
        h = OxmlElement("w:hyperlink")
        h.set(qn("r:id"), rid)
        run = OxmlElement("w:r")
        rpr = OxmlElement("w:rPr")
        size = OxmlElement("w:sz")
        size.set(qn("w:val"), "20")
        rpr.append(size)
        run.append(rpr)
        t = OxmlElement("w:t")
        t.text = text
        t.set(qn("xml:space"), "preserve")
        run.append(t)
        h.append(run)
        paragraph._p.append(h)

    cp = para(align=WD_ALIGN_PARAGRAPH.CENTER, after=4)
    for i, (text, url) in enumerate(r["contact"]):
        if i:
            cp.add_run(" | ").font.size = Pt(10)
        if url:
            link(cp, text, url)
        else:
            cp.add_run(text).font.size = Pt(10)

    heading("Professional Summary")
    para(r["summary"])

    heading("Technical Skills")
    for label, items in r["skills"]:
        bullet(items, label)

    heading("Professional Experience")
    for job in r["experience"]:
        para(f"{job['title']} | {job['company']}", bold=True, after=0)
        para(job["dates"], after=2)
        for b in job["bullets"]:
            bullet(b)

    heading("Projects")
    for name, tech, line in r["projects"]:
        bullet(f"({tech}): {line}", name)

    heading("Education")
    for e in r["education"]:
        para(e["degree"], bold=True, after=0)
        para(f"{e['school']} | {e['dates']} | {e['score']}")

    heading("Additional Information")
    p = para(after=0)
    for i, (label, value) in enumerate(r["additional"]):
        if i:
            p.add_run(" | ")
        p.add_run(label + ": ").bold = True
        p.add_run(value)

    doc.core_properties.title = "Gokulakannan A – Software Engineer Resume"
    doc.core_properties.author = "Gokulakannan A"
    doc.save(path)


def main() -> None:
    html_path = HERE / f"{NAME_FILE}.html"
    html_path.write_text(build_html(RESUME), encoding="utf-8")

    pdf_path = ROOT / "public" / "assets" / "document" / f"{NAME_FILE}.pdf"
    chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    subprocess.run(
        [chrome, "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
         f"--print-to-pdf={pdf_path}", html_path.as_uri()],
        check=True, capture_output=True,
    )
    print("PDF ", pdf_path)

    try:
        docx_path = HERE / f"{NAME_FILE}.docx"
        build_docx(RESUME, docx_path)
        print("DOCX", docx_path)
    except ImportError:
        print("python-docx not installed; skipped the .docx")


if __name__ == "__main__":
    main()
