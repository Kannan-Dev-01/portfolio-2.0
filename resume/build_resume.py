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
    "headline": "Software Engineer | Full-Stack Developer | Angular | TypeScript | Native Apps",
    "contact": [
        "Chennai, India",
        "+91 9150152227",
        "kannan231600@gmail.com",
        "linkedin.com/in/gokulakannan03",
        "github.com/Kannan-Dev-01",
    ],
    "summary": (
        "Software Engineer with 1.8+ years of experience building full-stack and native applications. "
        "I deliver complete products on my own: database, REST APIs, Angular web apps, and native apps "
        "for iOS, macOS, Android and Windows. I use Claude Code every day to build faster, and I own the "
        "requirements, the plan and the code review. B.E. in Electronics and Communication Engineering."
    ),
    "skills": [
        ("Frontend", "Angular, TypeScript, JavaScript, RxJS, Signals, React, HTML5, SCSS, Responsive Design"),
        ("Backend and Database", "REST APIs, Python, SQL, PostgreSQL, Schema Design, Migrations, Real-Time Sync"),
        ("Native and Mobile", "Swift (iOS, macOS), Kotlin and Java (Android), C# (Windows), Capacitor"),
        ("AI-Assisted Development", "Claude Code, AI Pair Programming, AI Code Review"),
        ("Tools and Practices", "Git, GitHub, Code Review, Unit and Integration Testing, Agile/Scrum"),
    ],
    "experience": [
        {
            "title": "Software Engineer",
            "company": "Muoooum Software (formerly Triyom Software Private Limited), Chennai",
            "dates": "March 2025 – Present",
            "bullets": [
                "Build products end to end: requirements, planning, database, APIs, UI, testing and release.",
                "Develop eight connected Clinic Management apps, releasing database, server and UI together.",
                "Build the VIYU app natively for macOS and iOS (Swift), Android (Kotlin) and Windows (C#).",
                "Design schemas and migrations, build REST APIs, and sync data to all users in real time.",
                "Build responsive screens for phone, tablet and desktop, in light and dark themes.",
                "Built the Niral enterprise platform and a 20+ component Angular UI library in my first year.",
                "Improved Angular performance with lazy loading, code splitting and change detection tuning.",
                "Work with product owners and testers in an Agile team, from requirements to release.",
            ],
        }
    ],
    "projects": [
        {
            "name": "Clinic Management – 8 Connected Applications",
            "tech": "Angular, TypeScript, Python, SQL, Real-Time Sync",
            "bullets": [
                "Eight apps for daily clinic operations on one data model, with approval flows and live updates.",
            ],
        },
        {
            "name": "VIYU – Native App on Four Platforms",
            "tech": "Swift, Kotlin, C#, Real-Time Chat, Push Notifications",
            "bullets": [
                "One product on four platforms, with real-time chat and a built-in app store for business apps.",
            ],
        },
        {
            "name": "Niral – Enterprise Management Platform",
            "tech": "Angular, TypeScript, REST APIs",
            "bullets": [
                "One platform for users, content and applications, with role-based routing and lazy-loaded modules.",
            ],
        },
        {
            "name": "Nenai and KanakX – Personal Android Apps",
            "tech": "React, Angular, TypeScript, Capacitor, Java",
            "bullets": [
                "Nenai: offline medicine reminder with a native alarm that rings until answered, even in Do Not Disturb.",
                "KanakX: offline budget and bill-splitting app with Excel, CSV and PDF export and AES-256 encrypted backups.",
            ],
        },
        {
            "name": "Live Websites – Triyom Software, Triyom Media, Sara Preschool",
            "tech": "Angular, HTML5, SCSS",
            "bullets": [
                "Responsive public websites built with reusable components.",
            ],
        },
    ],
    "education": [
        {
            "degree": "Bachelor of Engineering (B.E.) – Electronics and Communication Engineering",
            "school": "University College of Engineering, Ramanathapuram (Anna University)",
            "dates": "2020 – 2024",
            "score": "CGPA: 7.77",
        }
    ],
    "additional": [
        ("Languages", "Tamil, English"),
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
    out.append(f"<p class='contact'>{' | '.join(esc(c) for c in r['contact'])}</p>")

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

    out.append("<h2>Projects</h2>")
    for p in r["projects"]:
        out.append(f"<h3>{esc(p['name'])}</h3>")
        out.append(f"<p class='tech'>Technologies: {esc(p['tech'])}</p><ul>")
        out.extend(f"<li>{esc(b)}</li>" for b in p["bullets"])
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
  @page {{ size: A4; margin: 10mm 14mm; }}
  body {{ font-family: Calibri, Arial, Helvetica, sans-serif; font-size: 10pt; line-height: 1.3; color: #000; margin: 0; }}
  h1 {{ font-size: 20pt; margin: 0; text-align: center; letter-spacing: 0.5pt; }}
  .headline {{ text-align: center; font-size: 11pt; margin: 2pt 0; }}
  .contact {{ text-align: center; font-size: 10pt; margin: 0 0 6pt; }}
  h2 {{ font-size: 11.5pt; text-transform: uppercase; border-bottom: 1px solid #000; margin: 8pt 0 3pt; padding-bottom: 1pt; }}
  h3 {{ font-size: 10pt; margin: 4pt 0 1pt; }}
  p {{ margin: 0 0 3pt; }}
  .dates, .tech {{ margin: 0 0 2pt; }}
  ul {{ margin: 0 0 3pt; padding-left: 16pt; }}
  li {{ margin: 0 0 1pt; }}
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
    sec.top_margin = sec.bottom_margin = Mm(10)
    sec.left_margin = sec.right_margin = Mm(14)

    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal.font.size = Pt(10)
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
    para(" | ".join(r["contact"]), size=10, align=WD_ALIGN_PARAGRAPH.CENTER, after=4)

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
    for p in r["projects"]:
        para(p["name"], bold=True, after=0)
        para("Technologies: " + p["tech"], after=1)
        for b in p["bullets"]:
            bullet(b)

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
