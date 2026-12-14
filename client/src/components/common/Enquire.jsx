import React, { useEffect, useState } from 'react';
import { X, Phone, Gift, MapPin } from 'lucide-react';
import { LeadForm } from './LeadForm';
import { BrandIcon } from './Brand';
import { ACADEMY_INFO, getWhatsAppLink, telLink } from '../../utils/constants';

// Open from anywhere: openEnquiry({ course, variant: 'brochure' | 'download' | 'visit', dl, title, sub, kicker, form })
export const openEnquiry = (detail = {}) => window.dispatchEvent(new CustomEvent('sa-enquire', { detail }));

const HEAD = {
  brochure: ['Download the brochure', 'Courses, batches and faculty in one PDF.'],
  visit: ['Visit the study centre', 'See the classrooms and reading hall, and meet a mentor. Free, and no obligation to join.'],
  download: ['Get it free', 'Leave your name and number and the file opens right away.'],
  short: ['Apply for your seat', 'Free to apply, no payment now. A mentor calls you to confirm the course, batch and fee.'],
};

export const EnquiryModal = () => {
  const [opts, setOpts] = useState(null);
  useEffect(() => {
    const on = (e) => setOpts(e.detail || {});
    window.addEventListener('sa-enquire', on);
    return () => window.removeEventListener('sa-enquire', on);
  }, []);
  useEffect(() => {
    if (!opts) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const esc = (e) => e.key === 'Escape' && setOpts(null);
    window.addEventListener('keydown', esc);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', esc); };
  }, [opts]);
  if (!opts) return null;
  const v = opts.variant || 'short';
  const [t, s] = HEAD[v] || HEAD.short;
  const Ic = opts.icon === 'gift' ? Gift : opts.icon === 'map' ? MapPin : null;
  return (
    <div className="modal-bg" onClick={() => setOpts(null)} role="dialog" aria-modal="true" aria-label={opts.title || t}>
      <div className={`lead-card modal${opts.kicker ? ' modal-offer' : ''}`} onClick={(e) => e.stopPropagation()}>
        <button className="x" onClick={() => setOpts(null)} aria-label="Close"><X size={20} /></button>
        {opts.kicker && <p className="kick">{Ic && <Ic size={16} />} {opts.kicker}</p>}
        <h3 style={{ paddingRight: 40 }}>{opts.title || t}</h3>
        <p className="sub">{opts.sub || s}</p>
        <LeadForm variant={v} course={opts.course} formName={opts.form} dl={opts.dl} note={opts.note} />
        {opts.kicker && <button className="nothanks" onClick={() => setOpts(null)}>No thanks</button>}
      </div>
    </div>
  );
};

// ---- Pop-ups: one timed offer (25 s after landing, once a week) and one exit offer (desktop, once a session).
// Never on top of an open form or modal, never after the visitor has already sent a form.
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } return null; };
const sess = (k, v) => { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch { return null; } return null; };
const WEEK = 7 * 864e5;
const busy = () => {
  if (document.querySelector('.modal-bg')) return true;
  const a = document.activeElement;
  return !!(a && a.closest && a.closest('form'));
};
const startedAt = typeof window !== 'undefined' ? (window.__saStart = window.__saStart || Date.now()) : 0;

export const TIMED_OFFER = {
  variant: 'download', dl: 'booklist', form: 'popup-booklist', icon: 'gift',
  kicker: 'Free for Mysuru aspirants',
  title: 'Get the free booklist + a call from a mentor',
  sub: 'A one-page list of what to read for UPSC or KAS, and a short call to plan your start. Pick your exam below.',
};
export const EXIT_OFFER = {
  variant: 'visit', form: 'exit-visit', icon: 'map',
  kicker: 'Before you go',
  title: 'Come and see the study centre',
  sub: 'Pick a day. A mentor shows you the classrooms and reading hall and answers your questions. Free, no obligation.',
};

export const LeadPopups = () => {
  useEffect(() => {
    if (store('sa-lead')) return undefined;
    let timer;
    const tryTimed = () => {
      if (store('sa-lead') || Date.now() - Number(store('sa-pop-t') || 0) < WEEK) return;
      if (busy()) { timer = setTimeout(tryTimed, 5000); return; }
      store('sa-pop-t', String(Date.now()));
      sess('sa-pop-now', '1');
      openEnquiry(TIMED_OFFER);
    };
    timer = setTimeout(tryTimed, Math.max(1000, 25000 - (Date.now() - startedAt)));

    // Exit intent: pointer leaves through the top of the window (desktop only).
    const desk = window.matchMedia('(pointer: fine) and (min-width: 960px)').matches;
    const onOut = (e) => {
      if (e.relatedTarget || e.clientY > 0) return;
      if (store('sa-lead') || sess('sa-exit') || sess('sa-pop-now') || Date.now() - startedAt < 8000 || busy()) return;
      sess('sa-exit', '1');
      openEnquiry(EXIT_OFFER);
    };
    if (desk) document.addEventListener('mouseout', onOut);
    return () => { clearTimeout(timer); document.removeEventListener('mouseout', onOut); };
  }, []);
  return null;
};

export const ContactBar = ({ whatsappMessage }) => (
  <>
    <div className="mbar">
      <a className="call" href={telLink(ACADEMY_INFO.phoneNumbers[0])}><Phone size={18} /> Call</a>
      <a className="wa" href={getWhatsAppLink(whatsappMessage)} target="_blank" rel="noopener noreferrer"><BrandIcon name="whatsapp" size={19} /> WhatsApp</a>
      <button className="enq" onClick={() => openEnquiry({ form: 'mobile-bar' })}>Apply</button>
    </div>
    <a className="fwa" href={getWhatsAppLink(whatsappMessage)} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><BrandIcon name="whatsapp" size={30} /></a>
  </>
);
