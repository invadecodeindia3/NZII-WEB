#!/usr/bin/env python3
"""Build the branded HTML for the NZII Open Calls PDFs.

Reads the documents NZII sent (converted to HTML with `textutil`, in raw/) and writes one print-ready HTML file
per PDF into build/. render.mjs then prints each one to PDF with headless Chrome. See README.md.
"""
import html
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(HERE, 'raw')
BUILD = os.path.join(HERE, 'build')
LOGO = os.path.abspath(os.path.join(HERE, '..', '..', 'public', 'assets', 'logos', 'nzii-logo-colour.svg'))

# The six calls: source file, output file, short theme and its brand colour (the same colours as the website)
CALLS = [
    (1, 'NZII_Round_2_Call_1_Agent_Based_Modelling', 'NZII_RFN_Call_1_Agent_Based_Modelling', 'Agent-based modelling', '#f28482'),
    (2, 'NZII_Round_2_Call_2_Biodiversity_Habitat_Modelling', 'NZII_RFN_Call_2_Biodiversity_Habitat', 'Biodiversity', '#a7c957'),
    (3, 'NZII_Round_2_Call_3_Capital_Mobilisation', 'NZII_RFN_Call_3_Capital_Mobilisation', 'Capital mobilisation', '#2b9d8f'),
    (4, 'NZII_Round_2_Call_4_Employment_Shifts', 'NZII_RFN_Call_4_Employment_Shifts', 'Employment', '#e76f51'),
    (5, 'NZII_Round_2_Call_5_Subnational_Equity', 'NZII_RFN_Call_5_Sub_national_Equity', 'Sub-national equity', '#a7c957'),
    (6, 'NZII_Round_2_Call_6_Open_Topic', 'NZII_RFN_Call_6_Open_Topic', 'Open topic', '#1d3658'),
]
STAY = '3 to 12 months, based mainly at IIT Delhi'
TBC = 'To be confirmed'

HEADINGS = {
    'NZII Academic Lead', 'Description of the open call theme', 'Indicative Scope of Research',
    'Indicative Research Deliverables', 'Relevant Expertise Sought', 'Nature of Collaboration and Research Support',
    'How to Express Interest', 'Important Dates - Refer to website', 'What Your EOI Should Explain', 'Explore the Open Calls',
}


def tidy(s):
    """Typographic fixes only: the wording stays exactly as sent."""
    s = s.replace(' ,', ',')
    s = re.sub(r"(\w)'(\w)", '\\1’\\2', s)          # straight apostrophes to curly, as in most of the text
    s = re.sub(r"(\w)'(\s|\.|,)", '\\1’\\2', s)     # plural possessive (Sciences')
    return s.strip()


def inline(inner):
    """Keep bold and italic, drop the rest of textutil's markup."""
    inner = re.sub(r'<span[^>]*>|</span>', '', inner)
    inner = re.sub(r'<br>', ' ', inner)
    inner = re.sub(r'<(?!/?(b|i)>)[^>]+>', '', inner)
    inner = html.unescape(inner)
    inner = html.escape(inner, quote=False).replace('&lt;b&gt;', '<b>').replace('&lt;/b&gt;', '</b>') \
        .replace('&lt;i&gt;', '<i>').replace('&lt;/i&gt;', '</i>')
    return tidy(inner)


def plain(inner):
    return re.sub('<[^>]+>', '', inline(inner)).strip()


def blocks(path, consolidated=False):
    """The document as a list of (kind, content): title, h, p, note, ul."""
    s = open(path, encoding='utf-8').read()
    body = s[s.index('<body'):]
    # a list inside a list item (Call 5, "Sectoral Application"): fold its items into that item as markers,
    # so the outer list is read whole
    def fold(m):
        subs = re.findall(r'<li[^>]*>(.*?)</li>', m.group(1), re.S)
        return ''.join('{{SUB}}' + x + '{{/SUB}}' for x in subs) + '</li>'
    body = re.sub(r'</li>\s*<ul[^>]*>(.*?)</ul>', fold, body, flags=re.S)
    out = []
    for m in re.finditer(r'<(p|ul)\b([^>]*)>(.*?)</\1>', body, re.S):
        tag, inner = m.group(1), m.group(3)
        if tag == 'ul':
            out.append(('ul', [inline(li) for li in re.findall(r'<li[^>]*>(.*?)</li>', inner, re.S)]))
            continue
        text = plain(inner)
        if not text:
            continue
        bold_only = re.fullmatch(r'\s*(<span[^>]*>)?\s*<b>.*</b>\s*(</span>)?\s*', inner, re.S) is not None
        stripped = inner.strip()
        if re.match(r'Call \d: ', text) and (consolidated and ('<b>' not in inner) or not consolidated and not out):
            out.append(('title', text))
        elif text in HEADINGS or (not consolidated and bold_only):
            out.append(('h', text))
        elif stripped.startswith('<i>') and stripped.endswith('</i>'):
            out.append(('note', inline(inner)[3:-4]))
        else:
            out.append(('p', inline(inner)))
    return out


def lead_of(bl):
    for i, (k, v) in enumerate(bl):
        if k == 'h' and v == 'NZII Academic Lead':
            return bl[i + 1][1]
    return ''


# ---------- HTML pieces ----------
def head(title):
    return f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><title>{html.escape(title)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../style.css"></head><body>
<header class="mast"><img src="file://{LOGO}" alt="Net Zero India Initiative, led by IIT Delhi"><span>Research Frontiers Network<br>Round 2</span></header>
'''


def facts(rows, accent):
    cells = ''.join(f'<div><dt>{html.escape(k)}</dt><dd>{v}</dd></div>' for k, v in rows)
    return f'<dl class="facts" style="--a:{accent}">{cells}</dl>'


def scope_table(items):
    """'Label: text' bullets read better as a two-column table."""
    rows = ''
    for it in items:
        m = re.match(r'<b>(.*?):?</b>:?\s*(.*)', it, re.S)
        if not m:
            return None
        td = m.group(2)
        subs = re.findall(r'\{\{SUB\}\}(.*?)\{\{/SUB\}\}', td, re.S)
        if subs:
            td = td[:td.index('{{SUB}}')] + '<ul class="sub">' + ''.join(f'<li>{x}</li>' for x in subs) + '</ul>'
        rows += f'<tr><th scope="row">{m.group(1).rstrip(":")}</th><td>{td}</td></tr>'
    return f'<table class="kv"><thead><tr><th>Area</th><th>What it covers</th></tr></thead><tbody>{rows}</tbody></table>'


def render_body(bl, skip_title=True, accent='#2b9d8f'):
    """Sections: a heading and everything up to the next heading, kept together where it fits."""
    out, sec = [], None

    def close():
        if sec is not None:
            out.append(sec + '</section>')

    for k, v in bl:
        if k == 'title':
            continue
        if k == 'h':
            close()
            if v == 'NZII Academic Lead':
                sec = None
                continue
            if v.startswith('Important Dates'):
                sec = None
                out.append('<aside class="dates"><b>Important dates</b><span>Refer to website</span></aside>')
                continue
            sec = f'<section><h2>{html.escape(v)}</h2>'
            continue
        if sec is None:          # the lead's own line: it is in the key facts table instead
            continue
        if k == 'p':
            sec += f'<p>{v}</p>'
        elif k == 'note':
            sec += f'<p class="note">{v}</p>'
        elif k == 'ul':
            t = scope_table(v)
            sec += t if t else '<ul>' + ''.join(f'<li>{x}</li>' for x in v) + '</ul>'
    close()
    return '\n'.join(out)


def call_doc(no, src, theme, accent):
    bl = blocks(os.path.join(RAW, src + '.html'))
    title = bl[0][1]
    name = re.sub(r'^Call \d: ', '', title)
    lead = lead_of(bl)
    lead_html = lead
    if ',' in lead:
        who, role = lead.split(',', 1)
        lead_html = f'<b>{html.escape(who)}</b><span>{html.escape(role.strip())}</span>'
    doc = head(title)
    doc += f'<p class="kicker" style="--a:{accent}">Open call · Call {no} · {html.escape(theme)}</p>'
    doc += f'<h1>{html.escape(name)}</h1><hr class="bar" style="--a:{accent}">'
    doc += facts([('NZII Academic Lead', lead_html), ('Researcher', STAY), ('Deadline for EOIs', TBC), ('How to apply', 'Expression of interest, online form')], accent)
    doc += render_body(bl, accent=accent)
    return doc + '</body></html>', title


def consolidated():
    bl = blocks(os.path.join(RAW, 'NZII_Round_2_All_Open_Calls.html'), consolidated=True)
    # the opening: everything before the first call's own section
    first_call = next(i for i, (k, v) in enumerate(bl) if k == 'title')
    intro, rest = bl[:first_call], bl[first_call:]
    doc = head('NZII Research Frontiers Network: Round 2 open calls')
    doc = doc.replace('<body>', '<body class="c">', 1)   # the long document is set a little tighter
    texts = [v for k, v in intro]
    # opening lines as sent: "Round 2", "Consolidated open call themes", "Open calls for academic research collaboration"
    doc += f'<p class="kicker" style="--a:#e76f51">{plain(texts[0])} · {plain(texts[1])}</p>'
    doc += f'<h1>{plain(texts[2])}</h1><hr class="bar">'
    leads = {}
    for no, src, *_ in CALLS:
        leads[no] = lead_of(blocks(os.path.join(RAW, src + '.html')))
    sec, listed = None, False
    parts = []
    for k, v in intro[3:]:
        t = plain(v) if isinstance(v, str) else ''
        if k == 'h' or t in HEADINGS:
            if sec:
                parts.append(sec + '</section>')
            sec = None
            if t.startswith('Important Dates'):
                parts.append('<aside class="dates"><b>Important dates</b><span>Refer to website</span></aside>')
                continue
            sec = f'<section><h2>{html.escape(t)}</h2>'
            continue
        m = re.match(r'Call (\d): (.*)', t)
        if m:
            if not listed:
                rows = ''
                for no, src, out_name, theme, accent in CALLS:
                    ink = '#fffcf6' if accent == '#1d3658' else '#1d3658'   # the number on a navy badge is cream
                    c = next(re.sub(r'^Call \d: ', '', plain(x[1])) for x in intro if x[0] in ('p', 'title') and plain(x[1]).startswith(f'Call {no}:'))
                    who = leads[no].split(',')[0]
                    rows += f'<tr><td class="no" style="--a:{accent};--t:{ink}"><span>{no}</span></td><td><b>{html.escape(c)}</b><span class="th">{html.escape(theme)}</span></td><td>{html.escape(who)}</td></tr>'
                table = f'<table class="calls"><thead><tr><th>Call</th><th>Theme</th><th>NZII Academic Lead</th></tr></thead><tbody>{rows}</tbody></table>'
                sec = (sec or '<section>') + table
                listed = True
            continue
        if sec is None:
            parts.append(f'<p class="lead">{v}</p>')
        else:
            sec += f'<p>{v}</p>'
    if sec:
        parts.append(sec + '</section>')
    doc += '\n'.join(parts)
    # each call on its own page, as in the document
    idx = [i for i, (k, v) in enumerate(rest) if k == 'title'] + [len(rest)]
    for n, (a, b) in enumerate(zip(idx, idx[1:])):
        chunk = rest[a:b]
        no, src, out_name, theme, accent = CALLS[n]
        title = chunk[0][1]
        name = re.sub(r'^Call \d: ', '', title)
        lead = lead_of(chunk)
        lead_html = lead
        if ',' in lead:
            who, role = lead.split(',', 1)
            lead_html = f'<b>{html.escape(who)}</b><span>{html.escape(role.strip())}</span>'
        # the calls follow on from each other (no forced page breaks, so no half-empty pages);
        # each call's heading and key facts stay together
        doc += f'<div class="callhead"><p class="kicker" style="--a:{accent}">Call {no} · {html.escape(theme)}</p>'
        doc += f'<h1 class="h1s">{html.escape(name)}</h1><hr class="bar" style="--a:{accent}">'
        doc += facts([('NZII Academic Lead', lead_html), ('Researcher', STAY)], accent) + '</div>'
        doc += render_body(chunk, accent=accent)
    return doc + '</body></html>'


def guidelines():
    src = open(os.path.join(RAW, 'General_Guidelines_from_microsite.html'), encoding='utf-8').read()
    secs = dict(re.findall(r'<section class="section" id="(gl-[a-z]+)">(.*?)</section>', src, re.S))

    def clean(x):
        x = re.sub(r'<a class="link" href="mailto:([^"]+)">[^<]*</a>', r'\1', x)
        x = re.sub(r'<a class="link"[^>]*>(.*?)</a>', r'\1', x)
        x = re.sub(r'<span class="nb">(.*?)</span>', r'\1', x)
        return x.replace('&nbsp;', ' ')

    def body(key, skip_h=True):
        x = clean(secs[key])
        h = re.search(r'<h2>(.*?)</h2>', x).group(1)
        return h, x[x.index('</h2>') + 5:]

    doc = head('NZII Research Frontiers Network: General Guidelines')
    doc += '<p class="kicker" style="--a:#e76f51">NZII Research Frontiers Network</p>'
    doc += '<h1>General guidelines and application process</h1><hr class="bar">'
    doc += facts([('Who can apply', 'Faculty members or research scientists, at least five years after their PhD'),
                  ('What NZII funds', 'A researcher based mainly at IIT Delhi for 3 to 12 months'),
                  ('How to apply', 'Expression of interest through the online form'),
                  ('Deadline for EOIs', TBC)], '#2b9d8f')
    parts = []
    for key in ['gl-about', 'gl-collab']:
        h, b = body(key)
        parts.append(f'<section><h2>{h}</h2>{b}</section>')
    # the researcher: the two routes side by side as a table
    h, b = body('gl-researcher')
    routes = re.findall(r'<li><b>(.*?)</b><span>(.*?)</span></li>', b)
    pre = b[:b.index('<ol')]
    post = b[b.index('</ol>') + 5:]
    rows = ''.join(f'<tr><th scope="row">{r[0]}</th><td>{r[1]}</td></tr>' for r in routes)
    parts.append(f'<section><h2>{h}</h2>{pre}<table class="kv"><thead><tr><th>Route</th><th>Details</th></tr></thead><tbody>{rows}</tbody></table>{post}</section>')
    # what NZII funds: "For a new hire: …" bullets as a table
    h, b = body('gl-funds')
    items = re.findall(r'<li><b>(.*?):</b>\s*(.*?)</li>', b)
    pre = b[:b.index('<ul')]
    post = b[b.index('</ul>') + 5:]
    rows = ''.join(f'<tr><th scope="row">{i[0]}</th><td>{i[1]}</td></tr>' for i in items)
    parts.append(f'<section><h2>{h}</h2>{pre}<table class="kv"><thead><tr><th>Case</th><th>NZII funds</th></tr></thead><tbody>{rows}</tbody></table>{post}</section>')
    # who can apply: the three conditions as a checklist
    h, b = body('gl-who')
    pre = b[:b.index('<ul')]
    items = re.findall(r'<li>(.*?)</li>', b[b.index('<ul'):b.index('</ul>')])
    post = b[b.index('</ul>') + 5:]
    rows = ''.join(f'<tr><td class="no"><span>{n}</span></td><td>{i}</td></tr>' for n, i in enumerate(items, 1))
    parts.append(f'<section><h2>{h}</h2>{pre}<table class="check"><tbody>{rows}</tbody></table>{post}</section>')
    for key in ['gl-eoi']:  # 1 Dec 2026 guidelines: no selection-criteria section
        h, b = body(key)
        b = b.replace(' class="bullets"', '')
        parts.append(f'<section><h2>{h}</h2>{b}</section>')
    # process and timeline: a numbered table
    h, b = body('gl-process')
    steps = re.findall(r'<span class="sn"[^>]*>(\d+)</span><div class="sb"><h3>(.*?)</h3><p>(.*?)</p>', b)
    rows = ''.join(f'<tr><td class="no"><span>{s[0]}</span></td><th scope="row">{s[1]}</th><td>{s[2]}</td></tr>' for s in steps)
    parts.append(f'<section><h2>{h}</h2><table class="steps"><thead><tr><th>Step</th><th>Stage</th><th>What happens</th></tr></thead><tbody>{rows}</tbody></table></section>')
    h, b = body('gl-terms')
    b = b.replace(' class="bullets"', '')
    parts.append(f'<section><h2>{h}</h2>{b}</section>')
    h, b = body('gl-next')
    b = re.sub(r'<div style="[^"]*">.*?</div>', '', b, flags=re.S)
    q = re.sub('<[^>]+>', '', b).strip()
    parts.append(f'<aside class="dates q"><b>{h}</b><span>{q}</span></aside>')
    doc += '\n'.join(parts)
    return doc + '</body></html>'


def keep(doc):
    """A heading never ends a page: it is held together with the paragraph (or short table) after it."""
    return re.sub(r'<h2>(.*?)</h2>(<p[^>]*>.*?</p>|<table class="steps">.*?</table>|<table class="check">.*?</table>)',
                  r'<div class="keep"><h2>\1</h2>\2</div>', doc, flags=re.S)


def main():
    os.makedirs(BUILD, exist_ok=True)
    jobs = []
    for no, src, out_name, theme, accent in CALLS:
        doc, title = call_doc(no, src, theme, accent)
        open(os.path.join(BUILD, out_name + '.html'), 'w', encoding='utf-8').write(keep(doc))
        jobs.append(out_name)
    open(os.path.join(BUILD, 'NZII_RFN_Round_2_Open_Calls.html'), 'w', encoding='utf-8').write(keep(consolidated()))
    open(os.path.join(BUILD, 'NZII_RFN_General_Guidelines.html'), 'w', encoding='utf-8').write(keep(guidelines()))
    print('built', len(jobs) + 2, 'files in', BUILD)


if __name__ == '__main__':
    main()
