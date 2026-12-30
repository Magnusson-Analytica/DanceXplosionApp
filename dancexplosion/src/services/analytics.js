// Everything we send to Amplitude goes through this file. Nothing is sent before the visitor
// accepts analytics cookies, and never a name, phone number or message text.
//
// The path we measure:  Page Viewed  ->  Enquiry Started  ->  Contact Channel Opened
// "Contact Channel Opened" is the conversion: WhatsApp opened with a message ready, or a call was
// tapped. Whether the message was then sent can only be seen in WhatsApp.
import * as amplitude from '@amplitude/analytics-browser';
import { sessionReplayPlugin } from '@amplitude/plugin-session-replay-browser';

const AMPLITUDE_API_KEY = '71877f985de6e4b8c8fb11ae17a76e4a';
const LIVE_HOST = /(^|\.)dancexplosionacademy\.ro$/;
const TEAM_KEY = 'dxaTeamDevice';
const CAMPAIGN_PARAM = /[?&](utm_[a-z]+|fbclid|gclid)=/;

// Where this visit began, kept in memory only: moving between pages drops the campaign tags from
// the address, and cookies are often accepted a page or two later
const landing = { path: window.location.pathname, search: window.location.search };

// Our ad links carry utm_medium=paid. fbclid alone proves nothing: Facebook and Instagram add it to
// ordinary posts and profile links too.
export const cameFromAd = () => /[?&](gclid=|utm_medium=(paid|cpc|ads?)([^a-z]|$))/i.test(landing.search);

let started = false; // the SDK has been set up on this page load
let collecting = false; // and the visitor currently agrees

// Team devices are left out: open any page once with ?echipa=da (or ?echipa=nu to undo it)
const isTeamDevice = () => {
    const choice = new URLSearchParams(landing.search).get('echipa');
    try {
        if (choice === 'da') localStorage.setItem(TEAM_KEY, '1');
        if (choice === 'nu') localStorage.removeItem(TEAM_KEY);
        return localStorage.getItem(TEAM_KEY) === '1';
    } catch {
        return choice === 'da';
    }
};
const teamDevice = isTeamDevice();

export const initAmplitude = async () => {
    // Only the live site: local copies and preview builds would mix test clicks into real numbers
    if (import.meta.env.DEV || !LIVE_HOST.test(window.location.hostname) || teamDevice) return;

    collecting = true;
    if (started) {
        amplitude.setOptOut(false);
        return;
    }
    started = true;

    // Put the campaign tags back for a moment so the visit is credited to the right ad
    const here = window.location.pathname + window.location.search + window.location.hash;
    const restoreTags = CAMPAIGN_PARAM.test(landing.search) && !CAMPAIGN_PARAM.test(window.location.search);
    if (restoreTags) window.history.replaceState(window.history.state, '', window.location.pathname + landing.search + window.location.hash);

    amplitude.add(sessionReplayPlugin({ sampleRate: 1, privacyConfig: { defaultMaskLevel: 'medium' } }));
    const ready = amplitude.init(AMPLITUDE_API_KEY, undefined, {
        optOut: false,
        autocapture: {
            attribution: true,
            sessions: true,
            // Jumping to a section (/#preturi) isn't a new page
            pageViews: { trackHistoryChanges: 'pathOnly' },
            formInteractions: true,
            elementInteractions: true,
            frustrationInteractions: true,
            webVitals: true,
            fileDownloads: false,
        },
    }).promise;

    // Opening WhatsApp leaves the page, so hand over anything still waiting
    window.addEventListener('pagehide', () => {
        amplitude.setTransport('beacon');
        amplitude.flush();
    });

    await ready;
    if (restoreTags && window.location.search === landing.search) window.history.replaceState(window.history.state, '', here);
};

// The visitor changed their mind: stop, and remove Amplitude's cookies
export const stopAmplitude = () => {
    collecting = false;
    if (!started) return;
    amplitude.setOptOut(true);
    // The SDK notes the opt-out in its cookie first, so clear up once it has
    setTimeout(() => {
        if (collecting) return;
        document.cookie.split('; ').map((c) => c.split('=')[0]).filter((name) => name.startsWith('AMP_')).forEach((name) => {
            for (const domain of ['', '; domain=.dancexplosionacademy.ro']) {
                document.cookie = `${name}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT${domain}`;
            }
        });
    }, 500);
};

export const track = (name, properties = {}) => {
    if (!collecting) return;
    amplitude.track(name, { ...properties, landing_page: landing.path, came_from_ad: cameFromAd() });
};

// `enquiry` is { enquiry_topic, enquiry_detail?, cta_location }, the same on both steps so a funnel
// can be split by course or by button
export const trackEnquiryStarted = (enquiry) => track('Enquiry Started', enquiry);

export const trackContactOpened = (channel, enquiry) => {
    track('Contact Channel Opened', { channel, ...enquiry });
    if (collecting) amplitude.flush();
};

const locationOf = (element) => element.closest('[data-area]')?.dataset.area
    || element.closest('section[id]')?.id
    || 'page';

const LINK_TYPES = [
    [/app\.dancexplosionacademy\.ro/, 'app'],
    [/google\.[a-z.]+\/maps/, 'map'],
    [/instagram\.com/, 'instagram'],
    [/facebook\.com/, 'facebook'],
];

const onLinkClick = (event) => {
    const link = event.target.closest?.('a[href]');
    if (!link) return;
    const href = link.getAttribute('href');
    const cta_location = locationOf(link);
    if (href.startsWith('tel:')) {
        // The contact window reports its own choices, with the course attached
        if (cta_location === 'contact_window') return;
        trackEnquiryStarted({ enquiry_topic: 'general', cta_location });
        trackContactOpened('phone', { enquiry_topic: 'general', cta_location });
    } else if (href === '#inscriere' || href === '/#grupe-noi' || href === '/incepatori') {
        track('Sign Up Link Clicked', { cta_location });
    } else {
        const type = LINK_TYPES.find(([pattern]) => pattern.test(href));
        if (type) track('Outbound Link Clicked', { link_type: type[1], cta_location });
    }
};

const onQuestionToggle = (event) => {
    if (event.target.tagName !== 'DETAILS' || !event.target.open) return;
    track('Question Opened', { question_text: event.target.querySelector('summary')?.textContent.trim() });
};

export const startPageListeners = () => {
    document.addEventListener('click', onLinkClick, true);
    document.addEventListener('toggle', onQuestionToggle, true);
};

// Section Viewed: a section marked data-section stayed in the middle of the screen for a second.
// Returns a function that stops watching, for when the visitor moves to another page.
export const watchSections = () => {
    const timers = new Map();
    const observer = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
        clearTimeout(timers.get(target));
        if (!isIntersecting) return;
        timers.set(target, setTimeout(() => {
            if (!collecting) return;
            track('Section Viewed', { section_name: target.dataset.section });
            observer.unobserve(target);
        }, 1000));
    }), { rootMargin: '-40% 0px -40% 0px' });
    document.querySelectorAll('[data-section]').forEach((section) => observer.observe(section));
    return () => {
        observer.disconnect();
        timers.forEach(clearTimeout);
    };
};
