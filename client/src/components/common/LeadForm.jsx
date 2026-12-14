import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Loader2, Download, PhoneCall, CalendarCheck, ExternalLink, ArrowRight } from 'lucide-react';
import { enquiryService } from '../../services/enquiryService';
import { ACADEMY_INFO, LEAD_URL, getWhatsAppLink, telLink } from '../../utils/constants';
import { BrandIcon } from './Brand';
import { downloadById, booklistFor } from '../../data/downloads';

export const COURSE_OPTIONS = [
  'UPSC Civil Services (IAS/IPS)',
  'KPSC KAS',
  'PSI / PC (Karnataka Police)',
  'Degree + IAS/KAS Foundation (3 years)',
  'Kannada Literature Optional',
  'Not sure, need counselling',
];

const REACH = ['Call', 'WhatsApp only', 'I will visit'];
const TIMES = ['Morning', 'Evening', 'Weekend'];
const SLOTS = ['Morning', 'Evening'];
// Next 6 days (from tomorrow) as short labels, e.g. "Tue, 16 Dec".
const nextDays = () => Array.from({ length: 6 }, (_, i) => {
  const d = new Date(); d.setDate(d.getDate() + i + 1);
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
});
const fmt = (n) => `${n.slice(0, 5)} ${n.slice(5)}`; // 7619415566 -> 76194 15566
const MAIN = fmt(ACADEMY_INFO.phoneNumbers[0]);

// Remember that this visitor already sent a form, so the pop-ups never ask again.
export const markLead = () => { try { localStorage.setItem('sa-lead', String(Date.now())); } catch { /* private mode */ } };

// What happens after the form is sent (shown under the form and on the thank-you screen).
const NextSteps = () => (
  <ol className="nextsteps" aria-label="What happens next">
    <li>A mentor calls you from {MAIN} to talk about your course and batch.</li>
    <li>You get the exact fee and the next start date, and can visit the study centre first.</li>
    <li>Your seat is confirmed only when you decide to join. No payment now, no pressure.</li>
  </ol>
);

const Chips = ({ legend, name, options, value, onChange }) => (
  <fieldset>
    <legend>{legend}</legend>
    <div className="chips">
      {options.map(o => (
        <label key={o}>
          <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} />
          <span>{o}</span>
        </label>
      ))}
    </div>
  </fieldset>
);

// WhatsApp text carrying the whole enquiry (used while the sheet URL is not set, and as a faster option).
const waText = (f, phone, visit, dl) => [
  visit ? 'Hello Saaraswath Academy, I would like to visit the study centre.' : dl ? 'Hello Saaraswath Academy, please share the free material.' : 'Hello Saaraswath Academy, I would like to apply for a seat.',
  `Name: ${f.name.trim()}`,
  `Mobile: ${phone}`,
  f.course && `Course: ${f.course}`,
  visit && f.day && `Visit: ${f.day}, ${f.slot}`,
  !visit && f.reach && `Reach me by: ${f.reach}`,
  !visit && f.time && `Best time: ${f.time}`,
  dl && `Asked for: ${dl.title}`,
  f.note && `Note: ${f.note}`,
  f.mode && `Mode: ${f.mode}`,
  f.message && `Message: ${f.message.trim()}`,
].filter(Boolean).join('\n');

/**
 * One lead form for the whole site.
 * variant: 'short' (name, phone, course, how to reach, best time) | 'full' (adds email, mode, message)
 *        | 'brochure' (gated brochure) | 'download' (gated file or official link, see `dl`) | 'visit' (book a study-centre visit)
 * dl: a DOWNLOADS id, a DOWNLOADS item, or 'booklist' (the booklist that fits the chosen course).
 * note: extra context sent with the lead (e.g. the path-chooser answers).
 */
export const LeadForm = ({ variant = 'short', course = '', title, subtitle, formName, onDone, dl: dlProp, note = '' }) => {
  const [f, setF] = useState({ name: '', phone: '', course: course || '', email: '', mode: '', message: '', reach: 'Call', time: '', day: '', slot: 'Morning', website: '' });
  const [days] = useState(nextDays);
  const [err, setErr] = useState({});
  const [state, setState] = useState('idle'); // idle | sending | done | fail
  const [viaWa, setViaWa] = useState(false);
  const full = variant === 'full';
  const visit = variant === 'visit';
  const apply = variant === 'short'; // compact 'Apply for your seat' form: name, mobile, course
  const dl = variant === 'brochure' ? downloadById('brochure')
    : dlProp === 'booklist' ? booklistFor(f.course)
    : typeof dlProp === 'string' ? downloadById(dlProp) : dlProp || null;
  const fx = { ...f, note };

  // Name: letters (English or Kannada), spaces, dot only. Phone: digits only (a leading + allowed), max 13.
  const CLEAN = {
    name: (v) => v.replace(/[^\p{L}\p{M} .']/gu, '').replace(/\s{2,}/g, ' ').slice(0, 60),
    phone: (v) => v.replace(/(?!^\+)[^\d]/g, '').slice(0, 13),
  };
  const set = (k) => (e) => {
    const v = CLEAN[k] ? CLEAN[k](e.target.value) : e.target.value;
    setF({ ...f, [k]: v });
    if (err[k]) setErr({ ...err, [k]: undefined });
  };
  const pick = (k) => (v) => { setF({ ...f, [k]: v }); if (err[k]) setErr({ ...err, [k]: undefined }); };

  const validate = () => {
    const e = {};
    if (f.name.replace(/[^\p{L}]/gu, '').length < 2) e.name = 'Please enter your name (letters only)';
    const ph = f.phone.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
    if (!/^[6-9]\d{9}$/.test(ph)) e.phone = 'Enter a valid 10-digit mobile number';
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Check the email address';
    if (visit && !f.day) e.day = 'Pick a day for your visit';
    setErr(e);
    return Object.keys(e).length === 0 ? ph : null;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    const phone = validate();
    if (!phone || f.website) return;
    // No sheet connected yet: open WhatsApp with the details filled in (inside the click, so it is not blocked).
    if (!LEAD_URL) {
      window.open(getWhatsAppLink(waText(fx, phone, visit, dl)), '_blank', 'noopener');
      setViaWa(true);
    }
    setState('sending');
    const extra = [
      visit ? `Visit: ${f.day}, ${f.slot}` : !apply && f.reach && `Reach by: ${f.reach}`,
      !visit && f.time && `Best time: ${f.time}`,
      apply && 'Applied for a seat',
      dl && `Wants: ${dl.title}`,
      note,
    ].filter(Boolean).join(' · ');
    try {
      await enquiryService.submitEnquiry({ ...f, phone, message: [extra, f.message].filter(Boolean).join(' | '), form: formName || (dl ? dl.id : variant) });
      setState('done');
      markLead();
      if (dl && dl.file) {
        const a = document.createElement('a');
        a.href = dl.file;
        a.download = dl.name;
        document.body.appendChild(a); a.click(); a.remove();
      }
      onDone && onDone();
    } catch {
      setState('fail');
    }
  };

  if (state === 'done') {
    const phone = f.phone.replace(/\D/g, '').slice(-10);
    const got = dl && dl.file ? `Your ${dl.title} is downloading. ` : '';
    return (
      <div className="ok">
        <div className="tick"><CheckCircle2 size={36} /></div>
        <h2>{apply ? `Your application is in, ${f.name.trim().split(' ')[0]}` : `Thank you, ${f.name.trim().split(' ')[0]}`}</h2>
        {visit && <p>Your visit for <b>{f.day}, {f.slot.toLowerCase()}</b> is noted. We will call {fmt(phone)} to confirm the time.</p>}
        {viaWa
          ? <p>{got}WhatsApp has opened with your details. Please tap <b>Send</b> there so the message reaches us.</p>
          : !visit && <p>{got}We have your details and will reach you on {fmt(phone)}.</p>}
        {visit && <p className="fine" style={{ textAlign: 'left' }}>{ACADEMY_INFO.address}. <a href={ACADEMY_INFO.mapsUrl} target="_blank" rel="noopener noreferrer">Open in Maps</a></p>}
        {dl && dl.file && <a className="b b-navy b-block" href={dl.file} download={dl.name} style={{ marginBottom: 10 }}><Download size={18} /> Download {dl.title}</a>}
        {dl && dl.url && <a className="b b-navy b-block" href={dl.url} target="_blank" rel="noopener noreferrer" style={{ marginBottom: 10 }}><ExternalLink size={18} /> Open {dl.title} (official site)</a>}
        {!visit && <NextSteps />}
        <a className="b b-wa b-block" href={getWhatsAppLink(waText(fx, phone, visit, dl))} target="_blank" rel="noopener noreferrer">
          <BrandIcon name="whatsapp" /> {viaWa ? 'Open WhatsApp again' : 'Want a faster reply? WhatsApp us'}
        </a>
      </div>
    );
  }

  return (
    <form className="lf" onSubmit={submit} noValidate>
      {title && <div><h2>{title}</h2>{subtitle && <p className="sub" style={{ margin: '4px 0 2px' }}>{subtitle}</p>}</div>}
      <label>Full name
        <input className={err.name ? 'bad' : ''} value={f.name} onChange={set('name')} autoComplete="name" placeholder="Your name" inputMode="text" maxLength={60} />
        {err.name && <span className="err">{err.name}</span>}
      </label>
      <label>Mobile number
        <input className={err.phone ? 'bad' : ''} value={f.phone} onChange={set('phone')} type="tel" inputMode="numeric" pattern="[+0-9]*" autoComplete="tel" placeholder="10-digit mobile" maxLength={13} />
        {err.phone && <span className="err">{err.phone}</span>}
      </label>
      <label>Course interested in
        <select value={f.course} onChange={set('course')}>
          <option value="">Select a course</option>
          {COURSE_OPTIONS.map(c => <option key={c}>{c}</option>)}
          {course && !COURSE_OPTIONS.includes(course) && <option>{course}</option>}
        </select>
      </label>
      {visit && (
        <>
          <Chips legend="Which day suits you?" name={`day-${formName || variant}`} options={days} value={f.day} onChange={pick('day')} />
          {err.day && <span className="err">{err.day}</span>}
          <Chips legend="Morning or evening?" name={`slot-${formName || variant}`} options={SLOTS} value={f.slot} onChange={pick('slot')} />
        </>
      )}
      {full && <Chips legend="How should we reach you?" name={`reach-${formName || variant}`} options={REACH} value={f.reach} onChange={pick('reach')} />}
      {full && <Chips legend="Best time (optional)" name={`time-${formName || variant}`} options={TIMES} value={f.time} onChange={pick('time')} />}
      {full && (
        <>
          <div className="row2">
            <label>Email (optional)
              <input className={err.email ? 'bad' : ''} value={f.email} onChange={set('email')} type="email" autoComplete="email" placeholder="you@example.com" />
              {err.email && <span className="err">{err.email}</span>}
            </label>
            <label>Preferred mode
              <select value={f.mode} onChange={set('mode')}>
                <option value="">Any</option>
                <option>Classroom (Mysuru)</option>
                <option>Online</option>
                <option>Weekend batch</option>
              </select>
            </label>
          </div>
          <label>Message (optional)
            <textarea value={f.message} onChange={set('message')} placeholder="Your question, preferred batch time, etc." />
          </label>
        </>
      )}
      <input className="hp" tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} aria-hidden="true" name="website" />
      <button className="b b-gold b-block" type="submit" disabled={state === 'sending'}>
        {state === 'sending' ? <><Loader2 size={18} className="spin" /> Sending…</>
          : visit ? <><CalendarCheck size={18} /> Book my visit</>
          : dl ? <><Download size={18} /> {dl.url ? 'Get the official link' : dl.id === 'brochure' ? 'Get the brochure' : `Get the free ${dl.title}`}</>
          : full ? <><PhoneCall size={18} /> Send my enquiry</>
          : <>Apply for your seat <ArrowRight size={18} /></>}
      </button>
      {state === 'fail' && <p className="err" style={{ textAlign: 'center' }}>Could not send. Please call <a href={telLink(ACADEMY_INFO.phoneNumbers[0])}>{MAIN}</a>.</p>}
      {full && <NextSteps />}
      {apply
        ? <p className="fine apply-fine"><span>Free to apply · No payment now · Limited seats in each batch</span><span>Your number is never shared. <Link to="/privacy-policy">Privacy</Link></span><span>Have a question? <a href={telLink(ACADEMY_INFO.phoneNumbers[0])}>Call {MAIN}</a> · <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a></span></p>
        : <p className="fine">{visit ? 'Free visit, no obligation to join. ' : ''}One call from {MAIN}. No marketing SMS, and your number is never shared. <Link to="/privacy-policy">Privacy</Link></p>}
    </form>
  );
};

export default LeadForm;
