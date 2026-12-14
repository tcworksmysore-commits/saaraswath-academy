import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Users, BookOpen, PenLine, CalendarClock, MessagesSquare, Phone, ArrowRight, Gift, MapPin, CalendarDays, Armchair } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { SEO, faqLd } from '../components/common/SEO';
import { sortedArticles } from '../data/articles';
import { LANDINGS } from '../data/courses';
import { LeadForm } from '../components/common/LeadForm';
import { openEnquiry, TIMED_OFFER } from '../components/common/Enquire';
import { BrandIcon } from '../components/common/Brand';
import { PhotoStack, HeroCtaM, PHOTOS, Teachers, GalleryStrip, MoreLink, ExamTiles, ResultsStrip, VideoPair, CallbackCard } from '../components/common/Visual';
import { GoogleBadge, HeroFaces, PathQuiz, DownloadCards } from '../components/common/Leads';
import { DOWNLOADS } from '../data/downloads';
import { ACADEMY_INFO, INITIAL_ACHIEVERS, getWhatsAppLink, telLink } from '../utils/constants';

// What a student actually gets after joining (only things the academy already offers).
const FEATURES = [
  [Users, 'A mentor who tracks you', `Small batches and one-to-one guidance from ${ACADEMY_INFO.founder} and team. Someone knows where you stand.`],
  [BookOpen, 'Classes from the basics', 'NCERT to standard books, each subject by its own teacher, in Kannada and English, with notes.'],
  [PenLine, 'Answer writing and tests', 'Mains answers checked line by line every week, plus regular Prelims mock tests.'],
  [MessagesSquare, 'Daily current affairs', 'National and Karnataka news, editorials and the budget, explained simply.'],
  [Armchair, 'A quiet place to study', 'Reading hall and self-study desks at the study centre in Kuvempunagar.'],
  [CalendarClock, 'A batch that fits your day', 'Morning, evening and weekend batches; classroom in Mysuru or online.'],
];

const FAQS = [
  ['Which courses do you offer?', 'UPSC Civil Services (IAS/IPS), KPSC KAS, Karnataka Police PSI/PC, a 3-year Degree + IAS/KAS foundation programme and Kannada Literature optional.'],
  ['Are classes in Kannada or English?', 'Both. Teaching and notes are bilingual, so Kannada-medium and English-medium aspirants learn together comfortably.'],
  ['Can I attend online?', 'Yes. Most programmes run in the classroom at Kuvempunagar, Mysuru, with online / hybrid options. Ask us for the current online batch.'],
  ['What are the fees?', 'Fees depend on the batch and mode. We tell you the exact fee on the first call, so no visit is needed.'],
  ['When does the next batch start?', 'New batches start through the year. Ask us on a call or on WhatsApp and we will tell you the next date for your course.'],
  ['Can I see the academy before I join?', 'Yes. Book a free visit for a day that suits you. A mentor shows you the classrooms and reading hall and answers your questions.'],
  ['I am still in my degree. Is it too early?', 'No. The 3-year Degree + IAS/KAS foundation runs on weekends and evenings, so it never clashes with college.'],
];

export const Home = () => (
  <PageLayout>
    <SEO
      fullTitle="IAS & KAS Coaching in Mysuru | Saaraswath IAS/KAS Academy"
      description="Saaraswath IAS/KAS Academy, Kuvempunagar, Mysuru: UPSC Civil Services, KPSC KAS, PSI/PC coaching in Kannada and English. Apply for a seat or get the free booklist. ಮೈಸೂರಿನಲ್ಲಿ ಐಎಎಸ್, ಕೆಎಎಸ್ ತರಬೇತಿ."
      jsonLd={faqLd(FAQS)}
      preload="academy-front"
    />

    {/* 1. Hero: who we are, proof, one clear next step */}
    <section className="hero hero-lp" id="top">
      <span className="blob b1" aria-hidden="true" /><span className="blob b2" aria-hidden="true" />
      <div className="wrap hg hg-lp">
        <div className="hg-intro rise">
          <span className="pill"><i /> Admissions open · Limited seats in each batch</span>
          <h1>IAS &amp; KAS coaching in Mysuru, <em>with a mentor who knows you.</em></h1>
          <p className="kn">ನಿಮ್ಮ ಐಎಎಸ್ / ಕೆಎಎಸ್ ಕನಸಿಗೆ ಸರಿಯಾದ ಮಾರ್ಗದರ್ಶನ</p>
          <p className="mby">
            <img src={ACADEMY_INFO.founderPhoto.replace('/images/founder/dr-vasanth-kumar.webp', '/images/web/founder-360.webp')} alt="" width="44" height="44" />
            <span>Mentorship by <b>{ACADEMY_INFO.founder}</b> and team</span>
          </p>
          <div className="proof proof-m">
            <GoogleBadge />
            <HeroFaces />
          </div>
          <HeroCtaM />
        </div>
        <div className="hg-photo rise d1"><PhotoStack photo={PHOTOS.front} tag="Panchamantra Road, Kuvempunagar" mentor={false} eager /></div>
        <div className="hg-extra">
          <div className="proof proof-d">
            <GoogleBadge />
            <HeroFaces />
          </div>
          <ul className="ticks">
            <li><CheckCircle2 size={20} /> A free call with a mentor before you join</li>
            <li><CheckCircle2 size={20} /> Classroom in Kuvempunagar, Mysuru · online option</li>
            <li><CheckCircle2 size={20} /> Morning, evening &amp; weekend batches</li>
          </ul>
          <div className="hero-actions">
            <button className="b b-navy" onClick={() => openEnquiry(TIMED_OFFER)}><Gift size={18} /> Free booklist</button>
            <a className="b b-line" href={telLink(ACADEMY_INFO.phoneNumbers[0])}><Phone size={18} /> Call {ACADEMY_INFO.phoneNumbers[0]}</a>
          </div>
        </div>
        <div className="lead-card hg-form rise d2" id="enquire">
          <LeadForm title="Apply for your seat" subtitle="Free to apply. A mentor calls you to confirm your course, batch and fee." formName="hero" />
        </div>
      </div>
    </section>

    {/* 2. Is this for me? Pick the exam, or answer three taps */}
    <section className="sec exam-sec">
      <div className="wrap pick">
        <div>
          <h2 className="mini-h">Which exam are you preparing for?</h2>
          <p className="kn-sub">ನೀವು ಯಾವ ಪರೀಕ್ಷೆಗೆ ತಯಾರಿ ನಡೆಸುತ್ತಿದ್ದೀರಿ?</p>
          <ExamTiles items={LANDINGS} />
        </div>
        <div className="pick-quiz">
          <h2 className="mini-h">Not sure yet? Three quick taps</h2>
          <PathQuiz />
        </div>
      </div>
    </section>

    {/* 3. Results: people like you, from these classrooms */}
    <section className="sec sec-navy" id="results">
      <div className="wrap">
        <div className="sh">
          <span className="tag">Results</span>
          <h2>Our students in service</h2>
          <p>Selections from Saaraswath classrooms in Mysuru.</p>
          <p className="kn-sub">ನಮ್ಮ ವಿದ್ಯಾರ್ಥಿಗಳು ಇಂದು ಸೇವೆಯಲ್ಲಿ</p>
        </div>
        <ResultsStrip items={INITIAL_ACHIEVERS} loop />
        <div className="after-results">
          <p>They started where you are now. Want a seat in the next batch?</p>
          <button className="b b-gold" onClick={() => openEnquiry({ form: 'after-results' })}>Apply for your seat</button>
          <Link className="b b-ghost" to="/achievements">See all results</Link>
        </div>
      </div>
    </section>

    {/* 4. Mentor and teachers */}
    <section className="sec">
      <div className="wrap">
        <div className="sh">
          <span className="tag">Your teachers</span>
          <h2>The people who will teach you</h2>
          <p>A mentor who knows you by name, and a teacher for every subject: history, polity, geography, economy, science, current affairs and aptitude.</p>
          <p className="kn-sub">ನಿಮಗೆ ಪಾಠ ಮಾಡುವ ಶಿಕ್ಷಕರು</p>
        </div>
        <Teachers />
        <MoreLink to="/faculty">Meet the faculty</MoreLink>
      </div>
    </section>

    {/* 5. What you get + next batch */}
    <section className="sec sec-alt">
      <div className="wrap">
        <div className="sh">
          <span className="tag">When you join</span>
          <h2>What you get at Saaraswath</h2>
          <p>No big promises. This is simply what your days here look like.</p>
          <p className="kn-sub">ಸೇರಿದ ಮೇಲೆ ನಿಮಗೆ ಸಿಗುವುದು</p>
        </div>
        <div className="grid g3">
          {FEATURES.map(([Icon, t, d], i) => (
            <div key={t} className={`card feat feat-x rv c${i % 3}`}><span className="ic"><Icon size={22} /></span><div><h3>{t}</h3><p>{d}</p></div></div>
          ))}
        </div>
        <div className="nextbatch">
          <span className="nb-ic"><CalendarDays size={24} /></span>
          <div><h3>New batches start through the year</h3><p>Tell us your course and we will tell you the next start date and the exact fee.</p></div>
          <button className="b b-navy" onClick={() => openEnquiry({ form: 'next-batch', title: 'Ask for the next batch date', sub: 'We tell you the next start date and the exact fee for your course on a short call.' })}>Ask the next batch date</button>
        </div>
      </div>
    </section>

    {/* 6. Free downloads (small first step) */}
    <section className="sec">
      <div className="wrap">
        <div className="sh">
          <span className="tag">Free</span>
          <h2>Free booklists and official papers</h2>
          <p>Our one-page booklists, and links to the official UPSC and KPSC papers. Leave your number once and it opens.</p>
          <p className="kn-sub">ಉಚಿತ ಪುಸ್ತಕ ಪಟ್ಟಿ ಮತ್ತು ಹಳೆಯ ಪ್ರಶ್ನೆಪತ್ರಿಕೆಗಳು</p>
        </div>
        <DownloadCards items={DOWNLOADS.filter(d => d.id !== 'brochure')} />
        <div className="guides">
          <h3>Free guides</h3>
          <ul>
            {sortedArticles().slice(0, 4).map(a => <li key={a.slug}><Link to={`/articles/${a.slug}`}>{a.title} <ArrowRight size={15} /></Link></li>)}
          </ul>
          <Link className="b b-line" to="/articles">All articles</Link>
        </div>
      </div>
    </section>

    {/* 7. Visit the study centre */}
    <section className="sec sec-deco" id="visit">
      <div className="wrap">
        <div className="visit">
          <div className="visit-txt">
            <span className="tag">Visit us</span>
            <h2>See the study centre before you decide</h2>
            <p className="kn-sub kn-l">ಸೇರುವ ಮೊದಲು ಒಮ್ಮೆ ಬಂದು ನೋಡಿ</p>
            <p>Walk through the classrooms and the reading hall, sit with a mentor for a few minutes, and ask anything. Free, and no obligation to join.</p>
            <p className="addr"><MapPin size={18} /> <span>{ACADEMY_INFO.address}. <a href={ACADEMY_INFO.mapsUrl} target="_blank" rel="noopener noreferrer">Open in Maps</a></span></p>
            <VideoPair />
          </div>
          <div className="lead-card visit-form">
            <LeadForm variant="visit" title="Book a free visit" subtitle="Pick a day and a time. We call you to confirm." formName="home-visit" />
          </div>
        </div>
        <div style={{ marginTop: 36 }}><GalleryStrip /></div>
        <div className="home-follow">
          <Link className="b b-line" to="/gallery">Open the gallery <ArrowRight size={16} /></Link>
          <a className="b b-line" href={ACADEMY_INFO.socials.youtube} target="_blank" rel="noopener noreferrer"><BrandIcon name="youtube" /> Free classes on YouTube</a>
          <a className="b b-line" href={ACADEMY_INFO.socials.telegram} target="_blank" rel="noopener noreferrer"><BrandIcon name="telegram" /> Join Telegram</a>
        </div>
      </div>
    </section>

    {/* 8. Last doubts + the form */}
    <section className="sec sec-alt">
      <div className="wrap">
        <div className="sh"><span className="tag">FAQ</span><h2>Questions aspirants ask us</h2><p className="kn-sub">ಆಕಾಂಕ್ಷಿಗಳು ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು</p></div>
        <div className="faq">
          {FAQS.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </div>
    </section>
    <section className="sec sec-tight">
      <div className="wrap">
        <CallbackCard form="home-apply" title="Ready to start? Apply for your seat" />
        <div className="end-acts">
          <GoogleBadge compact />
          <a className="b b-wa" href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer"><BrandIcon name="whatsapp" /> WhatsApp us</a>
        </div>
      </div>
    </section>
  </PageLayout>
);

export default Home;
