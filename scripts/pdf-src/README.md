# NZII Open Calls PDFs

Branded PDFs of the Round 2 open call documents, made from the files NZII sent (Dec 2026).
Output: `public/assets/docs/open-calls/`.

| File | Made from |
|---|---|
| `NZII_RFN_Call_1…6_*.pdf` | `NZII PEN CALLS DOCUMENTS/NZII_Round_2_Call_*.docx` |
| `NZII_RFN_Round_2_Open_Calls.pdf` | `NZII_Round_2_All_Open_Calls.docx` |
| `NZII_RFN_General_Guidelines.pdf` | the guidelines text of the Open Calls microsite (`raw/General_Guidelines_from_microsite.html`, copied from the `#guidelines` view) |

The wording is the documents' own. The only additions are the key-facts boxes (lead, researcher stay, deadline,
how to apply) and the table of calls; the deadline reads "To be confirmed" until it is set in `gen.py` (`TBC`).

## Re-render after NZII sends a new version

1. Convert each changed .docx to HTML into `raw/` (macOS):
   `textutil -convert html -output "scripts/pdf-src/raw/<same name>.html" "NZII PEN CALLS DOCUMENTS/<file>.docx"`
2. `python3 scripts/pdf-src/gen.py` (writes `build/*.html`; open one in Chrome to preview)
3. `node scripts/pdf-src/render.mjs` (needs Google Chrome and internet for the Google Fonts)

Look: `style.css` (A4, brand colours only, Space Grotesk + Inter). Call colours and short theme names: `CALLS` in `gen.py`.
