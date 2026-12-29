import React, { useEffect, useRef, useState } from 'react';
import { track, trackEnquiryStarted, trackContactOpened, cameFromAd } from '../../services/analytics';
import './BeginnersPage.css';
import { newGroups } from '../../features/newGroups/newGroupsData';
import { whatsappUrl, PHONE_TEL, PHONE_DISPLAY } from '../../contact';

// Landing page for the ads: one offer, one action. The form writes a WhatsApp message to the
// school, so nothing is stored on the website.
const GROUP = newGroups[0];
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Dance%20Xplosion%20Academy%20Sibiu';
// From the school's Google listing on 29 December 2026
const GOOGLE_RATING = '4,9';
// Short extracts from real Google reviews, word for word. Don't edit the wording.
const reviews = [
    { about: 'Despre curs', text: 'Cursurile sunt adaptate pe nivelul cursanților, iar profii sunt foarte înțelegători', name: 'Allex' },
    { about: 'Despre comunitate', text: 'Recomand cu căldură atât pentru ceea ce înveți dar și ca mediu de socializare', name: 'Valentin' },
    { about: 'Despre petreceri', text: 'Oameni calzi, dansatori talentați și cele mai faine party-uri!!', name: 'Emanuela' },
];

const COMPANY = [
    { id: 'alone', label: 'Singur(ă)', message: 'Vin singur(ă).' },
    { id: 'couple', label: 'În pereche', message: 'Venim în pereche.' },
    { id: 'friends', label: 'Cu prieteni', message: 'Vin cu prieteni.' },
];

const questions = [
    { q: 'Trebuie să vin cu cineva?', a: 'Nu. La curs schimbăm partenerii prin rotație, așa că dansezi cu mai mulți oameni din grupă. E valabil și dacă vii în pereche.' },
    { q: 'Nu am dansat niciodată. E o problemă?', a: 'Nu, grupa e pentru oameni care n-au mai dansat. Pornim toți de la primul pas.' },
    { q: 'Cu ce mă îmbrac?', a: 'Cu haine comode. Adu și o pereche de încălțăminte de schimb, diferită de cea de afară. Pot fi adidași, nu trebuie să fie pantofi de dans.' },
    { q: 'Cât costă după prima oră?', a: '240 lei pe lună, pentru două ore pe săptămână. Plătești doar dacă vrei să continui.' },
];

const ENQUIRY = { enquiry_topic: 'salsa_bachata_beginners', cta_location: 'landing_form' };

// The last sentence lets the school see in WhatsApp which conversations started from an ad
const buildMessage = ({ name, company, upcoming }) => {
    const visit = upcoming
        ? 'Vreau să vin la prima oră gratuită de salsa și bachata, marți, 12 ianuarie, la 19:00.'
        : 'Vreau să vin la prima oră gratuită de salsa și bachata, la grupa de începători.';
    return `Bună! Sunt ${name}. ${visit} ${company.message}${cameFromAd() ? ' V-am găsit printr-o reclamă.' : ''}`;
};

function Icon({ name }) {
    const paths = {
        check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
        calendar: <path d="M4 9.5h16M8 3.5v4M16 3.5v4M5.5 5.5h13A1.5 1.5 0 0 1 20 7v11.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5V7a1.5 1.5 0 0 1 1.5-1.5Z" />,
        pin: <path d="M12 21s7-6.2 7-11.2A7 7 0 0 0 5 9.8C5 14.8 12 21 12 21Zm0-8.5a2.8 2.8 0 1 0 0-5.6 2.8 2.8 0 0 0 0 5.6Z" />,
        gift: <path d="M4 11.5h16V20H4zM3 7.5h18v4H3zM12 7.5V20M12 7.5S10.5 3 8 3.5 7 7.5 12 7.5Zm0 0S13.5 3 16 3.5 17 7.5 12 7.5Z" />,
        plus: <path d="M12 5v14M5 12h14" />,
    };
    return <svg className="inc-icon" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function SignUpForm({ upcoming, formRef }) {
    const [name, setName] = useState('');
    const [company, setCompany] = useState(COMPANY[0]);
    const [missing, setMissing] = useState(false);
    const [sentUrl, setSentUrl] = useState(null);
    const nameInput = useRef(null);
    const startedForm = useRef(false);

    const start = () => {
        if (startedForm.current) return;
        startedForm.current = true;
        trackEnquiryStarted(ENQUIRY);
    };

    const submit = (e) => {
        e.preventDefault();
        start();
        const clean = name.trim();
        if (!clean) {
            setMissing(true);
            track('Form Error Shown', { error_type: 'missing_name', cta_location: 'landing_form' });
            nameInput.current.focus();
            return;
        }
        const url = whatsappUrl(buildMessage({ name: clean, company, upcoming }));
        // The name goes only to WhatsApp, never to our statistics
        trackContactOpened('whatsapp', { ...ENQUIRY, coming_as: company.id });
        setSentUrl(url);
        // In the Instagram and Facebook browsers a new window can be blocked, so go there directly
        if (!window.open(url, '_blank')) window.location.href = url;
    };

    // A button, not a link: the address holds the visitor's name and links are recorded in our statistics
    const reopen = () => {
        track('WhatsApp Retry Clicked', ENQUIRY);
        window.location.href = sentUrl;
    };

    return (
        <form className="inc-form" id="inscriere" ref={formRef} onSubmit={submit} noValidate>
            <div className="inc-field">
                <label htmlFor="inc-name">Prenumele tău</label>
                <input
                    ref={nameInput}
                    id="inc-name"
                    type="text"
                    autoComplete="given-name"
                    maxLength={30}
                    value={name}
                    aria-invalid={missing}
                    aria-describedby={missing ? 'inc-name-error' : undefined}
                    onChange={(e) => { start(); setName(e.target.value); setMissing(false); }}
                />
                {missing && <p className="inc-error" id="inc-name-error" role="alert">Scrie-ți prenumele, ca să știm pe cine așteptăm.</p>}
            </div>
            <fieldset className="inc-field">
                <legend>Cum vii?</legend>
                <div className="inc-options">
                    {COMPANY.map((option) => (
                        <label key={option.label}>
                            <input type="radio" name="company" checked={company === option} onChange={() => { start(); setCompany(option); }} />
                            <span>{option.label}</span>
                        </label>
                    ))}
                </div>
            </fieldset>
            <button type="submit" className="inc-button">Rezervă ora gratuită</button>
            <p className="inc-hint" role="status">
                {sentUrl
                    ? <>Mesajul e scris, apasă „trimite” în WhatsApp. <button type="button" className="inc-retry" onClick={reopen}>Nu s-a deschis?</button></>
                    : 'Se deschide WhatsApp, cu mesajul gata scris.'}
            </p>
        </form>
    );
}

function BeginnersPage() {
    const [upcoming] = useState(() => new Date() < new Date(GROUP.startsAt));
    const [formInView, setFormInView] = useState(true);
    const form = useRef(null);

    // On phones a button stays at the bottom of the screen while the form is out of sight
    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => setFormInView(entry.isIntersecting));
        observer.observe(form.current);
        return () => observer.disconnect();
    }, []);

    return (
        <main className="inc">
            <header className="inc-top inc-wrap" data-area="menu">
                <a href="/" className="inc-brand">
                    <img src="/incepatori/logo.webp" width="52" height="52" alt="" />
                    <span>Dance Xplosion Academy</span>
                </a>
                <a href={`tel:${PHONE_TEL}`} className="inc-phone" aria-label={`Sună-ne la ${PHONE_DISPLAY}`}>{PHONE_DISPLAY}</a>
            </header>

            <section className="inc-hero inc-wrap">
                <div className="inc-pitch" data-area="hero">
                    <h1>Învață salsa și bachata de la zero</h1>
                    <p className="inc-lead">
                        {upcoming ? 'Grupă nouă de începători în Sibiu, din 12\u00a0ianuarie.' : 'Grupă de începători în Sibiu.'} Prima oră e gratuită și nu ai nevoie de partener.
                    </p>
                    <a className="inc-rating" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                        <span aria-hidden="true">★★★★★</span> <b>{GOOGLE_RATING}</b> pe Google
                    </a>
                </div>
                <img className="inc-hero-photo" src="/incepatori/curs.webp" width="1800" height="1013" fetchPriority="high" alt="Un instructor explicând o mișcare, cu cursanții în jurul lui, într-o oră la Dance Xplosion" />
                <SignUpForm upcoming={upcoming} formRef={form} />
            </section>

            <section className="inc-facts" data-section="when_where_price" data-area="when_where_price" aria-label="Detalii despre curs">
                <ul className="inc-wrap">
                    <li><Icon name="calendar" /><div><h2>Marți și joi, la 19:00</h2><p>{upcoming ? 'Prima oră e marți, 12 ianuarie' : 'Două ore pe săptămână'}</p></div></li>
                    <li><Icon name="pin" /><div><h2>Bulevardul Victoriei 42</h2><p>Etajul 3, Sibiu. <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">Vezi pe hartă</a></p></div></li>
                    <li><Icon name="gift" /><div><h2>Prima oră e gratuită</h2><p>Apoi 240 lei pe lună, dacă vrei să continui</p></div></li>
                </ul>
            </section>

            <section className="inc-section inc-wrap" data-section="first_class">
                <h2>Cum decurge prima oră</h2>
                <ol className="inc-steps">
                    <li>
                        <img src="/incepatori/pas.webp" width="1200" height="900" loading="lazy" alt="Cursanți în linie, învățând pasul de bază după doi instructori" />
                        <h3>Înveți pasul de bază</h3>
                        <p>Îl facem toți, în același timp, întâi fără muzică.</p>
                    </li>
                    <li>
                        <img src="/incepatori/pereche.webp" width="1200" height="900" loading="lazy" alt="Doi oameni dansând în pereche și privindu-se, într-o sală luminoasă" />
                        <h3>Dansezi cu toată grupa</h3>
                        <p>Schimbăm partenerii prin rotație, așa că dansezi cu toți, fie că ai venit singur(ă), fie în pereche.</p>
                    </li>
                    <li>
                        <img src="/incepatori/bate-palma.webp" width="1200" height="900" loading="lazy" alt="Doi cursanți râzând și bătând palma" />
                        <h3>Decizi dacă rămâi</h3>
                        <p>Dacă ți-a plăcut, continui cu aceeași grupă.</p>
                    </li>
                </ol>
            </section>

            <section className="inc-reviews inc-wrap" data-section="reviews" data-area="reviews">
                <h2>Ce spun cursanții</h2>
                {reviews.map(({ about, text, name }) => (
                    <figure key={name}>
                        <h3>{about}</h3>
                        <blockquote>„{text}”</blockquote>
                        <figcaption>{name}, <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">recenzie pe Google</a></figcaption>
                    </figure>
                ))}
            </section>

            <section className="inc-party" data-section="parties" data-area="parties">
                <div className="inc-wrap">
                    <div className="inc-party-text">
                        <h2>La petreceri folosești tot ce ai învățat</h2>
                        <p>Organizăm petreceri chiar în școală. Vii cu grupa ta și dansezi cu oameni pe care îi știi deja de la curs.</p>
                        <a className="inc-button" href="#inscriere">Rezervă ora gratuită</a>
                    </div>
                    <img src="/incepatori/petrecere.webp" width="1600" height="1071" loading="lazy" alt="Un grup de oameni dansând și râzând, cu brațele ridicate, la o petrecere în școală" />
                </div>
            </section>

            <section className="inc-section inc-wrap inc-questions" data-section="questions">
                <h2>Întrebări frecvente</h2>
                <div>
                    {questions.map(({ q, a }) => (
                        <details key={q}>
                            <summary>{q}<Icon name="plus" /></summary>
                            <p>{a}</p>
                        </details>
                    ))}
                </div>
            </section>

            <section className="inc-close" data-section="final_cta" data-area="final_cta">
                <div className="inc-wrap">
                    <h2>{upcoming ? 'Ne vedem marți, 12\u00a0ianuarie?' : 'Ne vedem la curs?'}</h2>
                    <p>Prima oră e gratuită. Dacă ai întrebări, sună-ne la <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>.</p>
                    <a className="inc-button" href="#inscriere">Rezervă ora gratuită</a>
                </div>
            </section>

            <div className="inc-bar" data-area="sticky_bar" data-show={!formInView} inert={formInView}>
                <a className="inc-button" href="#inscriere">Rezervă ora gratuită</a>
            </div>
        </main>
    );
}

export default BeginnersPage;
