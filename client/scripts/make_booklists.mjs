// Builds the free booklist PDFs (public/downloads/*.pdf) from the lists below, using headless Edge.
// Run: node scripts/make_booklists.mjs   (from client/)
import { writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const OUT = resolve('public/downloads');
mkdirSync(OUT, { recursive: true });

const COMMON_NOTE = 'A starting list, not a shopping list. Read the NCERTs first, then one standard book per subject, and revise it many times. Your mentor will adjust this list to your stage on the first call.';

const LISTS = {
  'upsc-booklist': {
    title: 'UPSC Civil Services: a simple booklist',
    sub: 'Prelims, Mains (GS 1 to 4), CSAT and current affairs',
    groups: [
      ['Start here (foundation)', [
        ['NCERT textbooks, Class 6 to 12', 'History, Geography, Polity, Economics and Science. Free at ncert.nic.in'],
        ['An atlas', 'Oxford School Atlas or any good school atlas, used daily with the news'],
      ]],
      ['History, art and culture (GS 1)', [
        ['A Brief History of Modern India', 'Rajiv Ahir (Spectrum)'],
        ["India's Struggle for Independence", 'Bipan Chandra and others'],
        ['India Since Independence', 'Bipan Chandra and others'],
        ['An Introduction to Indian Art', 'NCERT, Class 11 (Fine Arts)'],
        ['Indian Art and Culture', 'Nitin Singhania'],
        ['Mastering Modern World History', 'Norman Lowe (Mains world history)'],
      ]],
      ['Geography (GS 1)', [
        ['NCERT Geography, Class 11 and 12', 'Physical, human and Indian geography'],
        ['Certificate Physical and Human Geography', 'G. C. Leong'],
      ]],
      ['Polity and governance (GS 2)', [
        ['Indian Polity', 'M. Laxmikanth'],
        ['Second ARC reports (selected)', 'Summaries of key reports, for governance answers'],
      ]],
      ['Economy, environment, science (GS 3)', [
        ['Indian Economy', 'Ramesh Singh, or The Indian Economy by Sanjiv Verma'],
        ['Economic Survey and Union Budget', 'The latest year, read the summary chapters'],
        ['Environment', 'NCERT Class 12 Biology (ecology chapters) + one standard environment book'],
        ['Challenges to Internal Security of India', 'Ashok Kumar and Vipul'],
      ]],
      ['Ethics (GS 4)', [
        ['Lexicon for Ethics, Integrity and Aptitude', 'Chronicle'],
        ['Ethics in Governance', 'Second ARC, 4th report'],
      ]],
      ['CSAT (Paper 2)', [
        ['Quantitative Aptitude for Competitive Examinations', 'R. S. Aggarwal (selected chapters)'],
        ['Previous CSAT papers', 'upsc.gov.in, solve the last 10 years'],
      ]],
      ['Current affairs (daily)', [
        ['One national newspaper', 'The Hindu or The Indian Express'],
        ['PIB press releases', 'pib.gov.in, the government\u2019s own source'],
        ['Yojana and Kurukshetra', 'Monthly magazines, free on the Publications Division site'],
      ]],
      ['Most important', [
        ['UPSC previous question papers', 'upsc.gov.in/examinations/previous-question-papers. Read them before any book'],
      ]],
    ],
  },
  'kas-booklist': {
    title: 'KPSC KAS: a simple booklist',
    sub: 'Prelims, Mains and the Karnataka-specific portion',
    groups: [
      ['Start here (foundation)', [
        ['NCERT textbooks, Class 6 to 12', 'History, Geography, Polity, Economics and Science. Free at ncert.nic.in'],
        ['Karnataka state textbooks, Class 6 to 10', 'Social science and science, in Kannada or English. Free at textbooks.karnataka.gov.in'],
      ]],
      ['Karnataka (very important for KAS)', [
        ['A Concise History of Karnataka', 'Suryanath U. Kamath'],
        ['Karnataka Economic Survey', 'The latest year, Planning Department, Government of Karnataka'],
        ['Karnataka State Budget speech', 'The latest year, for schemes and numbers'],
        ['Karnataka geography', 'State textbooks + a Karnataka map, practised with the news'],
      ]],
      ['General studies (same core as UPSC)', [
        ['Indian Polity', 'M. Laxmikanth'],
        ['A Brief History of Modern India', 'Rajiv Ahir (Spectrum)'],
        ['Indian Economy', 'Ramesh Singh, or The Indian Economy by Sanjiv Verma'],
        ['Certificate Physical and Human Geography', 'G. C. Leong'],
        ['Indian Art and Culture', 'Nitin Singhania'],
      ]],
      ['Mental ability (Prelims)', [
        ['Quantitative Aptitude for Competitive Examinations', 'R. S. Aggarwal (selected chapters)'],
      ]],
      ['Language papers (qualifying)', [
        ['Kannada and English grammar', 'State Class 8 to 10 language textbooks; practise precis and letter writing'],
      ]],
      ['Current affairs (daily)', [
        ['One national + one Kannada newspaper', 'For example The Hindu and Prajavani'],
        ['PIB and Karnataka government press notes', 'Official sources for schemes'],
      ]],
      ['Most important', [
        ['KAS syllabus and previous papers', 'kpsc.kar.nic.in. Read the syllabus line by line before buying any book'],
      ]],
    ],
  },
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const page = ({ title, sub, groups }) => `<!doctype html><html><head><meta charset="utf-8"><title>${esc(title)} | Saaraswath Academy, Mysuru</title><style>
@page { size: A4; margin: 16mm 15mm; }
body { font: 11.5pt/1.45 "Segoe UI", Arial, sans-serif; color: #1d2433; }
header { border-bottom: 3px solid #c9971c; padding-bottom: 10px; margin-bottom: 14px; }
.brand { color: #0d2a5c; font-weight: 700; font-size: 12pt; letter-spacing: .3px; }
h1 { font: 600 22pt/1.2 Georgia, serif; color: #0d2a5c; margin: 6px 0 2px; }
.sub { color: #5b6476; margin: 0; }
.note { background: #fbf4e2; border-left: 4px solid #c9971c; padding: 8px 12px; margin: 0 0 12px; font-size: 10.5pt; }
h2 { font-size: 12.5pt; color: #0d2a5c; margin: 14px 0 6px; break-after: avoid; }
ul { margin: 0; padding: 0; list-style: none; }
li { display: flex; gap: 10px; padding: 5px 0; border-bottom: 1px solid #e7e9ef; break-inside: avoid; }
li::before { content: ""; flex: none; width: 11px; height: 11px; border: 1.5px solid #0d2a5c; border-radius: 2px; margin-top: 4px; }
li b { display: block; } li span { color: #5b6476; font-size: 10.5pt; }
footer { margin-top: 18px; padding-top: 10px; border-top: 1px solid #c9971c; font-size: 10pt; color: #3a4252; }
</style></head><body>
<header><div class="brand">SAARASWATH IAS/KAS ACADEMY &amp; STUDY CENTRE, MYSURU</div><h1>${esc(title)}</h1><p class="sub">${esc(sub)}</p></header>
<p class="note">${esc(COMMON_NOTE)}</p>
${groups.map(([g, items]) => `<h2>${esc(g)}</h2><ul>${items.map(([b, d]) => `<li><div><b>${esc(b)}</b><span>${esc(d)}</span></div></li>`).join('')}</ul>`).join('\n')}
<footer><b>Questions about your plan?</b> Call or WhatsApp 76194 15566 · No. 608, 1st Floor, P &amp; T Block, Panchamantra Road, Kuvempunagar, Mysuru 570023</footer>
</body></html>`;

const tmp = join(tmpdir(), 'sa-booklists');
mkdirSync(tmp, { recursive: true });
for (const [name, list] of Object.entries(LISTS)) {
  const html = join(tmp, `${name}.html`);
  writeFileSync(html, page(list));
  execFileSync(EDGE, ['--headless', '--disable-gpu', `--user-data-dir=${join(tmp, 'prof')}`, '--no-pdf-header-footer',
    `--print-to-pdf=${join(OUT, `${name}.pdf`)}`, 'file:///' + html.replace(/\\/g, '/')], { stdio: 'ignore' });
  console.log('wrote', name);
}
