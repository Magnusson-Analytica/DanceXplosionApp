import React, { useState, useEffect } from 'react';
import './StickyCta.css';
import { isDanceLandUpcoming } from '../../../features/danceland/danceLandData';
import { navigate } from '../../../router';
import { track } from '../../../services/analytics';
import { newGroups, FREE_CLASS_LABEL } from '../../../features/newGroups/newGroupsData';

// These visitors came for something else, or for kizomba, so they see the list of new groups
const OTHER_PAGES = ['/kizomba', '/copii', '/dansul-mirilor', '/cursuri-private'];

// Mobile-only bar that appears once the visitor scrolls past the hero. It points to the new
// beginner group's page, or on the kids page to DanceLand while sign-ups are open.
function StickyCta({ path }) {
    const isKidsPage = path === '/copii';
    const showList = OTHER_PAGES.includes(path);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsVisible(window.scrollY > 500);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const showDanceLand = isKidsPage && isDanceLandUpcoming();
    const handleClick = showDanceLand
        ? () => document.getElementById('danceland')?.scrollIntoView({ behavior: 'smooth' })
        : () => { track('Sign Up Link Clicked', { cta_location: 'sticky_bar' }); navigate(showList ? '/#grupe-noi' : newGroups[0].page); };

    return (
        <div className={`sticky-cta ${isVisible ? 'visible' : ''}`} aria-hidden={!isVisible}>
            <button
                className="sticky-cta-button"
                onClick={handleClick}
                tabIndex={isVisible ? 0 : -1}
            >
                {showDanceLand
                    ? 'Înscrie copilul la DanceLand'
                    : showList ? 'Grupe noi în ianuarie · Înscrie-te' : FREE_CLASS_LABEL}
            </button>
        </div>
    );
}

export default StickyCta;
