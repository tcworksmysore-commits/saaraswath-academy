import React, { useState } from 'react';
import { Star, Download, ExternalLink, ArrowLeft, RotateCcw, FileText, Link2 } from 'lucide-react';
import { ACADEMY_INFO, INITIAL_ACHIEVERS } from '../../utils/constants';
import { DOWNLOADS } from '../../data/downloads';
import { LeadForm } from './LeadForm';
import { openEnquiry } from './Enquire';

// Real Google rating (numbers kept in constants.js, updated by hand).
export const GoogleBadge = ({ compact = false }) => {
  const g = ACADEMY_INFO.google;
  return (
    <a className={`gbadge${compact ? ' gb-c' : ''}`} href={g.url} target="_blank" rel="noopener noreferrer" aria-label={`Rated ${g.rating} out of 5 on Google from ${g.reviews} reviews. Read the reviews`}>
      <span className="g-g" aria-hidden="true">G</span>
      <b>{g.rating}</b>
      <span className="g-stars" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={14} fill="currentColor" />)}</span>
      <span className="g-n">{g.reviews} Google reviews</span>
    </a>
  );
};

// Small row of real selections for the hero ("people like me did it here").
export const HeroFaces = () => (
  <a className="hfaces" href="#results">
    <span className="hf-imgs">
      {INITIAL_ACHIEVERS.slice(0, 5).map(a => <img key={a.id} src={a.image} alt="" width="40" height="40" loading="lazy" decoding="async" />)}
    </span>
    <span><b>Our students in service</b><small>IAS, police and state posts</small></span>
  </a>
);

// Three taps, then a suggested course and a short form. Answers travel with the lead as a note.
const Q = [
  ['Where are you now?', ['In PU or degree', 'Graduate', 'Working', 'Already preparing']],
  ['Which exam interests you?', ['UPSC (IAS/IPS)', 'KPSC KAS', 'Police PSI / PC', 'Not sure yet']],
  ['Which language suits you?', ['Kannada', 'English', 'Both']],
];
const suggest = ([stage, exam]) => {
  if (exam === 'Police PSI / PC') return ['PSI / PC (Karnataka Police)', 'Focused coaching for the Karnataka Police written papers, with regular practice tests.'];
  if (stage === 'In PU or degree') return ['Degree + IAS/KAS Foundation (3 years)', 'Start early, alongside college: evenings and weekends, so it never clashes with your classes.'];
  if (exam === 'UPSC (IAS/IPS)') return ['UPSC Civil Services (IAS/IPS)', stage === 'Working' ? 'Many working aspirants prepare with weekend and evening batches plus a study plan that fits their job.' : 'A full programme for Prelims, Mains and the interview, with weekly answer writing.'];
  if (exam === 'KPSC KAS') return ['KPSC KAS', 'KAS needs the core GS plus a strong Karnataka portion. Our KAS course covers both.'];
  return ['Not sure, need counselling', 'That is normal. A 10-minute call with a mentor usually makes the choice clear.'];
};

export const PathQuiz = () => {
  const [a, setA] = useState([]);
  const step = a.length;
  if (step < Q.length) {
    const [q, opts] = Q[step];
    return (
      <div className="quiz" aria-live="polite">
        <div className="qz-top">
          <span className="qz-step">Question {step + 1} of {Q.length}</span>
          <span className="qz-bar"><i style={{ width: `${(step / Q.length) * 100}%` }} /></span>
        </div>
        <h3>{q}</h3>
        <div className="qz-opts">
          {opts.map(o => <button key={o} type="button" onClick={() => setA([...a, o])}>{o}</button>)}
        </div>
        {step > 0 && <button type="button" className="qz-back" onClick={() => setA(a.slice(0, -1))}><ArrowLeft size={15} /> Back</button>}
      </div>
    );
  }
  const [course, why] = suggest(a);
  return (
    <div className="quiz qz-done" aria-live="polite">
      <span className="qz-step">Suggested for you</span>
      <h3>{course === 'Not sure, need counselling' ? 'Talk to a mentor first' : course}</h3>
      <p>{why} Classes in {a[2] === 'Both' ? 'Kannada and English' : a[2]} are available.</p>
      <LeadForm course={course} formName="path-quiz" note={`Quiz: ${a.join(' / ')}`} />
      <button type="button" className="qz-back" onClick={() => setA([])}><RotateCcw size={15} /> Start again</button>
    </div>
  );
};

// Free downloads, each behind the short form (file opens or official link shows after it).
export const DownloadCards = ({ items = DOWNLOADS }) => (
  <div className="dls">
    {items.map(d => (
      <button key={d.id} type="button" className="dl rv" onClick={() => openEnquiry({ variant: 'download', dl: d.id, course: d.course, form: `dl-${d.id}`, title: `Free: ${d.title}`, sub: d.text })}>
        <span className="dl-ic">{d.url ? <Link2 size={22} /> : <FileText size={22} />}</span>
        <span className="dl-t"><b>{d.title}</b><small>{d.text}</small></span>
        <span className="dl-k">{d.url ? <><ExternalLink size={14} /> {d.kind}</> : <><Download size={14} /> Free {d.kind}</>}</span>
      </button>
    ))}
  </div>
);
