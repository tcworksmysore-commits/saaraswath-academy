import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Quote, ArrowRight, Landmark, Building2, ShieldCheck, GraduationCap, Feather, Play, PhoneCall, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { openEnquiry } from './Enquire';
import { LeadForm } from './LeadForm';
import { getAssetUrl, ACADEMY_INFO, INITIAL_FACULTY, VISITING_FACULTY, getWhatsAppLink } from '../../utils/constants';
import { BrandIcon } from './Brand';

// Visual building blocks for the premium layer (styles in styles/polish.css).
// All render the same on server and client (no window/document during render).

const web = (name) => getAssetUrl(`/images/web/${name}`);

// Named photos: 720px + 420px WebP versions live in public/images/web/
export const PHOTOS = {
  readingHall: { k: 'reading-hall', h: 540, alt: 'Reading hall with study desks at Saaraswath Academy, Kuvempunagar' },
  classroomA: { k: 'classroom-a', h: 540, alt: 'Classroom at Saaraswath IAS/KAS Academy, Mysuru' },
  studyHall: { k: 'study-hall', h: 540, alt: 'Self-study hall with individual desks' },
  classroomB: { k: 'classroom-b', h: 540, alt: 'Bright classroom with desks and whiteboard' },
  seminar: { k: 'seminar', h: 540, alt: 'Guidance seminar for aspirants in Mysuru' },
  front: { k: 'academy-front', h: 540, alt: 'Saaraswath Academy building, Panchamantra Road, Kuvempunagar' },
  group: { k: 'batch-group', h: 540, alt: 'Students and mentors of a Saaraswath batch' },
  stage: { k: 'event-stage', h: 617, alt: 'Academy programme on stage' },
  inauguration: { k: 'inauguration', h: 477, alt: 'Inauguration of a new batch' },
};

export const Photo = ({ p, sizes = '(min-width: 960px) 520px, 90vw', eager = false, className }) => (
  <img
    className={className}
    src={web(`${p.k}-720.webp`)}
    srcSet={`${web(`${p.k}-420.webp`)} 420w, ${web(`${p.k}-720.webp`)} 720w`}
    sizes={sizes}
    alt={p.alt}
    width="720"
    height={p.h}
    loading={eager ? 'eager' : 'lazy'}
    fetchpriority={eager ? 'high' : undefined}
    decoding={eager ? 'sync' : 'async'}
  />
);

// One large, straight framed photo with a small mentor card overlapping its lower-left corner.
export const PhotoStack = ({ photo = PHOTOS.readingHall, tag = 'Kuvempunagar, Mysuru', mentor = true, eager = false }) => (
  <div className={`pstack${mentor ? ' has-m' : ''}`}>
    <figure className="frame f-main">
      <Photo p={photo} eager={eager} />
      {tag && <span className="ptag"><MapPin size={14} /> {tag}</span>}
    </figure>
    {mentor && (
      <div className="f-mentor">
        <img src={web('founder-360.webp')} alt={ACADEMY_INFO.founder} width="56" height="56" loading={eager ? 'eager' : 'lazy'} decoding="async" />
        <span><b>{ACADEMY_INFO.founder}</b>Founder &amp; mentor</span>
      </div>
    )}
  </div>
);

// "Choose your exam" tiles: one per course landing page.
const EXAM_TILE = {
  UPSC: [Landmark, 'Civil Services: Prelims, Mains, Interview'],
  KAS: [Building2, 'KPSC Gazetted Probationers, Karnataka focus'],
  PSI: [ShieldCheck, 'Karnataka Police PSI and constable exams'],
  Foundation: [GraduationCap, 'Alongside your degree, over three years'],
  Optional: [Feather, 'Kannada Literature optional for Mains'],
};
export const ExamTiles = ({ items }) => (
  <div className="exams">
    {items.map(l => {
      const [Icon, d] = EXAM_TILE[l.exam] || [Landmark, ''];
      return (
        <Link key={l.slug} to={`/${l.slug}`} className="exam">
          <span className="exam-ic"><Icon size={22} /></span>
          <b>{l.short}</b>
          <small>{d}</small>
          <ArrowRight className="exam-go" size={18} />
        </Link>
      );
    })}
  </div>
);

// Achievers as straight portrait cards (shown exactly as listed in constants.js).
// Endless gliding row on Home (loop) or a plain grid elsewhere.
export const ResultsStrip = ({ items, loop = false }) => {
  const card = (a, i, dup) => (
    <li key={`${a.id}${dup ? '-d' : ''}`} className="rcard" aria-hidden={dup || undefined}>
      <img src={a.image} alt={dup ? '' : a.name} width="300" height="375" loading="lazy" decoding="async" draggable="false" />
      <div className="rcap"><b>{a.name}</b><span>{a.exam}</span>{a.batch && <small>{a.batch}</small>}{a.studied && <small className="studied">{a.studied}</small>}</div>
    </li>
  );
  if (loop) return <LoopRow items={items} label="Our students" render={card} listClass="rstrip rloop" wrapClass="trow-wrap rwrap" speed={0.5} />;
  return <ul className="rstrip">{items.map((a, i) => card(a, i, false))}</ul>;
};

// Vertical academy videos: poster first, the video loads only after a tap.
export const VIDEOS = {
  tour: { k: 'campus-tour', t: 'A walk through the academy', d: 'Classrooms, library and study hall' },
  mentor: { k: 'mentor-talk', t: 'Sri Narasimha Murthy', d: 'Modern History and Polity' },
};
export const VideoCard = ({ v }) => {
  const [on, setOn] = useState(false);
  return (
    <figure className="vcard">
      <div className="vbox">
        {on ? (
          <video src={getAssetUrl(`/videos/${v.k}.mp4`)} poster={getAssetUrl(`/videos/${v.k}.webp`)} controls autoPlay playsInline preload="none" width="540" height="960" />
        ) : (
          <button type="button" onClick={() => setOn(true)} aria-label={`Play video: ${v.t}`}>
            <img src={getAssetUrl(`/videos/${v.k}.webp`)} alt={`Video still: ${v.t}, Saaraswath Academy, Kuvempunagar, Mysuru`} width="540" height="960" loading="lazy" decoding="async" />
            <span className="vplay"><Play size={24} fill="currentColor" /></span>
          </button>
        )}
      </div>
      <figcaption><b>{v.t}</b>{v.d}</figcaption>
    </figure>
  );
};
export const VideoPair = () => (
  <div className="vpair"><VideoCard v={VIDEOS.tour} /><VideoCard v={VIDEOS.mentor} /></div>
);

// Phone-only hero buttons, shown above the fold (the hero form sits below the photo on phones).
export const HeroCtaM = ({ waMsg }) => (
  <div className="hero-cta-m">
    <a className="b b-gold" href="#enquire">Apply for your seat</a>
    <a className="b b-wa" href={getWhatsAppLink(waMsg)} target="_blank" rel="noopener noreferrer"><BrandIcon name="whatsapp" /> WhatsApp us</a>
  </div>
);

// Short "request a call back" card placed mid-page (same LeadForm, no popup).
export const CallbackCard = ({ course = '', form = 'callback', title = 'Ready to start?' }) => (
  <div className="cbk">
    <div className="cbk-txt">
      <span className="cbk-ic"><PhoneCall size={22} /></span>
      <h2>{title}</h2>
      <p>Applying is free and takes a minute. A mentor, not a salesperson, calls you to talk about the course, the batch and the fee. You join only if it feels right.</p>
      <ul>
        <li><Check size={16} /> Free to apply, no payment now</li>
        <li><Check size={16} /> Limited seats in each batch, so every student is known by name</li>
        <li><Check size={16} /> Kannada or English, as you prefer</li>
      </ul>
    </div>
    <div className="cbk-form"><LeadForm title="Apply for your seat" course={course} formName={form} /></div>
  </div>
);

// Numbered exam-stage timeline (vertical on phones, horizontal on desktop).
export const Timeline = ({ items, vertical = false, as: H = 'h3' }) => (
  <ol className={`tl${vertical ? ' tl-v' : ''}`} style={{ '--n': items.length }}>
    {items.map(([t, d], i) => (
      <li key={t}>
        <span className="tl-dot">{i + 1}</span>
        <div className="tl-body"><H className="h3">{t}</H><p>{d}</p></div>
      </li>
    ))}
  </ol>
);

// Icon steps strip ("how a batch runs").
export const Flow = ({ items }) => (
  <div className="flow">
    {items.map(({ Icon, t, d }, i) => (
      <div key={t} className="flow-i">
        <span className="flow-ic"><Icon size={22} /></span>
        <small>Step {i + 1}</small>
        <h3>{t}</h3>
        <p>{d}</p>
      </div>
    ))}
  </div>
);

// Round avatars of the teaching team.
export const FacultyRow = ({ items = INITIAL_FACULTY }) => (
  <div className="avrow">
    {items.map(f => {
      const file = f.image.split('/').pop();
      return (
        <figure key={f.id} className="av">
          <img src={web(`tc-${file}`)} alt={f.name} width="128" height="128" loading="lazy" decoding="async" />
          <figcaption><b>{f.name}</b><span>{f.specialization}</span></figcaption>
        </figure>
      );
    })}
  </div>
);

// Home "Your teachers": founder as a large mentor card, then every subject teacher as a portrait card.
export const Teachers = ({ items = [...INITIAL_FACULTY, ...VISITING_FACULTY] }) => (
  <>
    <div className="mentor">
      <figure className="mentor-ph"><img src={ACADEMY_INFO.founderPhoto} alt={ACADEMY_INFO.founder} width="420" height="420" loading="lazy" decoding="async" /></figure>
      <div className="mentor-tx">
        <span className="mentor-k">Your mentor</span>
        <h3>{ACADEMY_INFO.founder}</h3>
        <div className="mentor-r">{ACADEMY_INFO.founderTitle}, Saaraswath IAS/KAS Academy</div>
        <p>{ACADEMY_INFO.founderExperience}</p>
        <p>{ACADEMY_INFO.founderBio}</p>
        <div className="hero-actions">
          <button className="b b-gold" onClick={() => openEnquiry({ form: 'founder' })}>Apply for your seat</button>
          <Link className="b b-line" to="/about">About the academy</Link>
        </div>
      </div>
    </div>
    <h3 className="tgrid-h">Subject teachers and visiting faculty</h3>
    <TeacherRow items={items} />
  </>
);

// Endless, smoothly gliding row. Items are rendered twice; the scroll position wraps by one copy's width, so it never ends.
// Still swipeable (touch/trackpad native, mouse drag, arrows on desktop); it pauses while hovered or touched and resumes after.
export const LoopRow = ({ items, render, label, listClass = 'trow', wrapClass = 'trow-wrap', speed = 0.45 }) => {
  const ref = useRef(null);
  const st = useRef({ pos: 0, hold: 0, hover: false });
  const pause = (ms = 2500) => { st.current.hold = performance.now() + ms; };
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let vis = true;
    const io = 'IntersectionObserver' in window ? new IntersectionObserver(([e]) => { vis = e.isIntersecting; }) : null;
    io && io.observe(el);
    const period = () => (el.children[items.length] ? el.children[items.length].offsetLeft - el.children[0].offsetLeft : 0);
    let raf, last = performance.now();
    const tick = (t) => {
      const dt = Math.min(t - last, 64); last = t;
      const s = st.current, p = period();
      if (p > 0) {
        if (!calm && vis && !s.hover && t > s.hold && !el.classList.contains('dragging')) {
          s.pos += speed * dt / 16.7;
          if (s.pos >= p) s.pos -= p;
          el.scrollLeft = s.pos;
        } else {
          // user is in control: keep the loop endless in both directions
          if (el.scrollLeft >= p) el.scrollLeft -= p;
          else if (el.scrollLeft <= 0 && t < s.hold) el.scrollLeft += p;
          s.pos = el.scrollLeft;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io && io.disconnect(); };
  }, [items.length, speed]);
  const go = (d) => {
    pause(2200);
    const el = ref.current;
    el.scrollBy({ left: d * el.clientWidth * 0.6, behavior: 'smooth' });
  };
  // Mouse drag to scroll (touch and trackpads scroll natively).
  const drag = useRef(null);
  const down = (e) => {
    pause();
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag.current = { x: e.clientX, s: ref.current.scrollLeft, moved: false };
  };
  const move = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 5) { d.moved = true; ref.current.classList.add('dragging'); }
    if (d.moved) ref.current.scrollLeft = d.s - dx;
  };
  const up = () => {
    if (!drag.current) return;
    drag.current = null;
    ref.current.classList.remove('dragging');
    pause();
  };
  return (
    <div className={`${wrapClass} loop`}
      onPointerEnter={e => { if (e.pointerType === 'mouse') st.current.hover = true; }}
      onPointerLeave={e => { st.current.hover = false; up(e); }}>
      <button type="button" className="trow-nav prev" aria-label={`Previous: ${label}`} onClick={() => go(-1)}><ChevronLeft size={20} /></button>
      <ul className={`${listClass} loop-list`} ref={ref} tabIndex={0} aria-label={`${label}, swipe to see all`}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onTouchStart={() => pause(3000)} onWheel={() => pause()}
        onFocus={() => pause(6000)} onDragStart={e => e.preventDefault()}>
        {items.map((it, i) => render(it, i, false))}
        {items.map((it, i) => render(it, i, true))}
      </ul>
      <button type="button" className="trow-nav next" aria-label={`Next: ${label}`} onClick={() => go(1)}><ChevronRight size={20} /></button>
    </div>
  );
};

const TeacherRow = ({ items }) => (
  <LoopRow items={items} label="Teachers" render={(f, i, dup) => (
    <li key={`${f.id}${dup ? '-d' : ''}`} className="tcir" aria-hidden={dup || undefined}>
      <span className="tcir-ph"><img src={web(`tc-${f.image.split('/').pop()}`)} alt={dup ? '' : f.name} width="320" height="320" loading="lazy" decoding="async" draggable="false" /></span>
      <b>{f.name}</b>
      <span className="tcir-sub">{f.specialization}</span>
      {f.visiting && <span className="tcir-tag">Visiting faculty</span>}
      {f.lead && <span className="tcir-tag lead">{f.lead}</span>}
    </li>
  )} />
);

// One large testimonial quote with a photo.
export const Testimonial = ({ a }) => (
  <figure className="testi">
    <Quote className="testi-q" size={40} aria-hidden="true" />
    <blockquote>{a.quote}</blockquote>
    <figcaption>
      <img src={a.image} alt={a.name} width="64" height="64" loading="lazy" decoding="async" />
      <span><b>{a.name}</b>{a.exam}{a.batch ? ` · ${a.batch}` : ''}</span>
    </figcaption>
  </figure>
);

// Thumbnail strip of academy photos linking to the gallery.
export const GalleryStrip = ({ items = [PHOTOS.front, PHOTOS.group, PHOTOS.readingHall, PHOTOS.stage] }) => (
  <div className="gstrip">
    {items.map((p, i) => (
      <Link key={p.k} to="/gallery" className="gthumb" aria-label={`${p.alt}, open gallery`}>
        <Photo p={p} sizes="(min-width: 900px) 280px, 45vw" />
      </Link>
    ))}
  </div>
);

// Desktop-only slim call-to-action bar that slides in below the header after the hero.
export const StickyCta = ({ label, course, form }) => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 640);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <div className={`scta${show ? ' on' : ''}`} aria-hidden={!show}>
      <div className="wrap">
        <b>{label}</b>
        <span className="scta-note">Free to apply · Limited seats · Kuvempunagar, Mysuru</span>
        <button className="b b-line" tabIndex={show ? 0 : -1} onClick={() => openEnquiry({ course, form: `${form}-fees` })}>Get fee details</button>
        <button className="b b-gold" tabIndex={show ? 0 : -1} onClick={() => openEnquiry({ course, form: `${form}-call` })}>Apply for your seat</button>
      </div>
    </div>
  );
};

export const MoreLink = ({ to, children }) => (
  <p className="more-link"><Link className="b b-line" to={to}>{children} <ArrowRight size={16} /></Link></p>
);
