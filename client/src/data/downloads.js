import { getAssetUrl } from '../utils/constants';

// Free downloads behind the form. Own files are written by the academy team; papers and syllabus always come from the
// official websites (we only link to them, never re-host or count downloads).
export const DOWNLOADS = [
  { id: 'upsc-booklist', title: 'UPSC booklist', text: 'One page: the NCERTs and one standard book per subject, for Prelims, Mains and CSAT.', file: getAssetUrl('/downloads/upsc-booklist.pdf'), name: 'Saaraswath-UPSC-Booklist.pdf', course: 'UPSC Civil Services (IAS/IPS)', kind: 'PDF' },
  { id: 'kas-booklist', title: 'KAS booklist', text: 'The core list plus the Karnataka portion: history, economy, budget and language papers.', file: getAssetUrl('/downloads/kas-booklist.pdf'), name: 'Saaraswath-KAS-Booklist.pdf', course: 'KPSC KAS', kind: 'PDF' },
  { id: 'upsc-papers', title: 'UPSC previous papers', text: 'Official question papers of past Civil Services exams, on the UPSC website.', url: 'https://upsc.gov.in/examinations/previous-question-papers', course: 'UPSC Civil Services (IAS/IPS)', kind: 'Official link' },
  { id: 'kas-syllabus', title: 'KAS syllabus and papers', text: 'The KPSC syllabus, notifications and past papers, on the official KPSC website.', url: 'https://kpsc.kar.nic.in', course: 'KPSC KAS', kind: 'Official link' },
  { id: 'brochure', title: 'Academy brochure', text: 'Courses, batches, teachers and the study centre, in one PDF.', file: getAssetUrl('/brochures/academy-brochure.pdf'), name: 'Saaraswath-Academy-Brochure.pdf', course: '', kind: 'PDF' },
];

export const downloadById = (id) => DOWNLOADS.find(d => d.id === id);

// Booklist that fits the chosen course (KAS and PSI aspirants get the Karnataka list).
export const booklistFor = (course = '') => downloadById(/KAS|PSI|Kannada/i.test(course) ? 'kas-booklist' : 'upsc-booklist');
