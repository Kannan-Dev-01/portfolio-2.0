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
    "headline": "Software Engineer | Full-Stack Developer | AI-Assisted Development | Angular | TypeScript",
    "contact": [
        "Chennai, Tamil Nadu, India",
        "+91 9150152227",
        "kannan231600@gmail.com",
        "linkedin.com/in/gokulakannan03",
        "github.com/Kannan-Dev-01",
    ],
    "summary": (
        "Software Engineer with 1.8+ years of experience building complete, responsive full-stack "
        "applications: database, server APIs, web UI and native apps. Uses AI-assisted development "
        "(Claude, Claude Code) every day to take a product from requirements to release independently, "
        "covering database schema and migrations, REST APIs, real-time data sync, Angular and TypeScript "
        "front ends, and native apps for iOS, macOS, Android and Windows. Strong in component-based "
        "architecture, responsive design, testing and Agile delivery. Bachelor of Engineering in "
        "Electronics and Communication Engineering."
    ),
    "skills": [
        ("Frontend", "Angular, TypeScript, JavaScript (ES6+), RxJS, Angular Signals, React, HTML5, CSS3, SCSS, Responsive Web Design, Mobile-First UI"),
        ("Backend and Database", "REST API Development, Python, SQL, PostgreSQL, Database Schema Design, Database Migrations, Real-Time Data Sync"),
        ("Native and Mobile", "Swift (iOS, macOS), Kotlin and Java (Android), C# (Windows), Capacitor, Signed App Releases"),
        ("AI-Assisted Development", "Claude, Claude Code, AI Pair Programming, Agentic Workflows, Prompt Engineering, AI Code Review"),
        ("Tools and Practices", "Git, GitHub, Pull Request Reviews, Unit and Integration Testing, Agile/Scrum, Component-Based Architecture, Performance Optimization"),
    ],
    "experience": [
        {
            "title": "Software Engineer",
            "company": "Muoooum Software (formerly Triyom Software Private Limited), Chennai",
            "dates": "March 2025 – Present",
            "bullets": [
                "Build complete full-stack applications end to end with AI-assisted development (Claude Code): requirements, planning, database, server, UI, testing and release.",
                "Developed a Clinic Management domain of eight connected applications, delivering database migrations, server APIs and user interface together for each release.",
                "Build the VIYU native app for macOS and iOS (Swift), Android (Kotlin) and Windows (C#), with real-time messaging and push notifications that behave the same on every platform.",
                "Design database schemas and re-runnable migrations, write REST APIs, and push data changes to every signed-in user in real time.",
                "Make every screen responsive from 360 px phones to 1440 px desktops, in light and dark themes.",
                "Write and run database, server and full-flow tests, and resolve pull-request review comments before each release.",
                "Built Niral, a centralized Angular enterprise platform, and a reusable UI component library of 20+ components during the first year as a frontend developer.",
                "Improved Angular performance with lazy loading, deferred loading, change detection strategies and code splitting.",
                "Work with product owners, business analysts and testers in Agile/Scrum from first concept to release.",
            ],
        }
    ],
    "projects": [
        {
            "name": "Clinic Management Domain – 8 Connected Applications",
            "tech": "Full-Stack, SQL, Python, Angular, TypeScript, Real-Time Sync, Claude Code",
            "bullets": [
                "Eight applications covering a clinic's daily work on one shared data model.",
                "Database migrations, server APIs and UI built and released together for every app, with request and approval flows and instant updates for all users.",
            ],
        },
        {
            "name": "VIYU – Native App on Four Platforms",
            "tech": "Swift, Kotlin, C#, Real-Time Chat, Push Notifications",
            "bullets": [
                "Native apps for macOS and iOS, Android and Windows designed as one product, with real-time messaging and push notifications.",
                "Hosts business applications installed from its built-in app store.",
            ],
        },
        {
            "name": "Niral – Centralized Enterprise Management Platform",
            "tech": "Angular, TypeScript, REST APIs, HttpClient",
            "bullets": [
                "Architected the Angular shell with role-based routing and lazy-loaded feature modules.",
                "Built User Management, Content Management, API Tester and Application Control modules, replacing several siloed internal tools.",
            ],
        },
        {
            "name": "Custom UI Component Library",
            "tech": "Angular, TypeScript, SCSS, Component-Driven Architecture",
            "bullets": [
                "Reusable form controls, file and image upload and dynamic UI elements with consistent APIs and theming.",
                "Built an internal component testing tool to check each component in isolation.",
            ],
        },
        {
            "name": "Nenai – Eye-Drop and Routine Tracker (Personal Android App)",
            "tech": "React, TypeScript, Capacitor, Java",
            "bullets": [
                "Per-medicine schedules and tapers with a native Android alarm that rings until answered, even in Do Not Disturb; fully offline.",
            ],
        },
        {
            "name": "KanakX – Budget and Expense Splitting App (Personal Android App)",
            "tech": "Angular, Signals, Capacitor, SVG Charts",
            "bullets": [
                "Budgets, friend splits and settlements; exports to Excel, CSV, PDF and image, with AES-256 encrypted backups.",
            ],
        },
        {
            "name": "Live Websites – Triyom Software, Triyom Media, Sara Preschool",
            "tech": "Angular, HTML5, SCSS, Responsive Design",
            "bullets": [
                "Designed and built fully responsive public websites with reusable components and smooth, fast-loading layouts.",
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

    out.append("<h2>Additional Information</h2><ul>")
    for label, value in r["additional"]:
        out.append(f"<li><strong>{esc(label)}:</strong> {esc(value)}</li>")
    out.append("</ul>")

    body = "\n".join(out)
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{esc(r['name'].title())} – Resume</title>
<style>
  @page {{ size: A4; margin: 14mm 15mm; }}
  body {{ font-family: Calibri, Arial, Helvetica, sans-serif; font-size: 10.5pt; line-height: 1.35; color: #000; margin: 0; }}
  h1 {{ font-size: 20pt; margin: 0; text-align: center; letter-spacing: 0.5pt; }}
  .headline {{ text-align: center; font-size: 11pt; margin: 2pt 0; }}
  .contact {{ text-align: center; font-size: 10pt; margin: 0 0 6pt; }}
  h2 {{ font-size: 11.5pt; text-transform: uppercase; border-bottom: 1px solid #000; margin: 10pt 0 4pt; padding-bottom: 1pt; }}
  h3 {{ font-size: 10.5pt; margin: 6pt 0 1pt; }}
  p {{ margin: 0 0 3pt; }}
  .dates, .tech {{ margin: 0 0 2pt; }}
  ul {{ margin: 0 0 3pt; padding-left: 16pt; }}
  li {{ margin: 0 0 1.5pt; }}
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
    sec.top_margin = sec.bottom_margin = Mm(14)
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
        p.paragraph_format.space_before = Pt(8)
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
    for label, value in r["additional"]:
        bullet(value, label)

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
