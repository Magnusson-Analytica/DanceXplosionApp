import React, { useState, useEffect } from 'react';
import './CookieConsent.css';
import { initAmplitude, stopAmplitude } from '../../../services/analytics';
import { COOKIE_SETTINGS_EVENT } from './cookieSettings';

// `quiet` (landing page): a small bar instead of a popup, placed where it never covers the sign-up form.
// Nothing optional runs before a choice either way.
function CookieConsent({ quiet = false }) {
    const [isVisible, setIsVisible] = useState(false);
    const [showCustomize, setShowCustomize] = useState(false);
    
    // Default preferences (GDPR: defaults must be unchecked/false, except necessary)
    const [preferences, setPreferences] = useState({
        necessary: true, // Always true & disabled
        functionality: false,
        analytics: false,
        marketing: false
    });

    useEffect(() => {
        // We use a new key 'cookieConsent' to store the JSON object
        const storedConsent = localStorage.getItem('cookieConsent');
        
        if (!storedConsent) {
            // Delay appearance by 2 seconds as requested; the landing page's bar is smaller and comes sooner
            const timer = setTimeout(() => {
                setIsVisible(true);
            }, quiet ? 1000 : 2000);
            return () => clearTimeout(timer);
        }
    }, [quiet]);

    // "Setări cookie-uri" in the footer: show the current choice and let people change it
    useEffect(() => {
        const open = () => {
            try {
                const stored = JSON.parse(localStorage.getItem('cookieConsent')) || {};
                setPreferences({ necessary: true, functionality: !!stored.functionality, analytics: !!stored.analytics, marketing: !!stored.marketing });
            } catch { /* keep the defaults */ }
            setShowCustomize(true);
            setIsVisible(true);
        };
        window.addEventListener(COOKIE_SETTINGS_EVENT, open);
        return () => window.removeEventListener(COOKIE_SETTINGS_EVENT, open);
    }, []);

    const togglePreference = (key) => {
        if (key === 'necessary') return; 
        setPreferences(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    const handleAcceptAll = () => {
        const allAccepted = {
            necessary: true,
            functionality: true,
            analytics: true,
            marketing: true,
            timestamp: new Date().toISOString()
        };
        saveAndClose(allAccepted);
    };

    const handleSavePreferences = () => {
        const consentData = {
            ...preferences,
            timestamp: new Date().toISOString()
        };
        saveAndClose(consentData);
    };

    const saveAndClose = (consentData) => {
        localStorage.setItem('cookieConsent', JSON.stringify(consentData));
        
        // Only initialize Amplitude if the analytics category was accepted
        if (consentData.analytics) {
            initAmplitude();
        } else {
            stopAmplitude();
        }

        setIsVisible(false);
        setShowCustomize(false);
    };

    if (!isVisible) return null;

    if (quiet && !showCustomize) {
        return (
            <div className="cookie-bar" role="region" aria-label="Cookie-uri">
                <p>Folosim cookie-uri de analiză doar dacă ești de acord. <button onClick={() => setShowCustomize(true)}>Personalizează</button></p>
                <div>
                    <button onClick={handleSavePreferences} className="cookie-btn btn-customize">Doar necesare</button>
                    <button onClick={handleAcceptAll} className="cookie-btn btn-accept">Accept toate</button>
                </div>
            </div>
        );
    }

    return (
        <div className="cookie-modal-overlay">
            <div className="cookie-modal-content">
                {!showCustomize ? (
                    // --- INITIAL VIEW ---
                    <>
                        <h2 className="cookie-title">Politica de Cookie-uri</h2>
                        <p className="cookie-text">
                            Folosim cookie-uri pentru a îmbunătăți experiența ta și pentru a analiza traficul.
                            Poți accepta toate cookie-urile sau îți poți personaliza preferințele detaliate.
                        </p>
                        <div className="cookie-actions">
                            <button 
                                onClick={() => setShowCustomize(true)} 
                                className="cookie-btn btn-customize"
                            >
                                Personalizează
                            </button>
                            <button 
                                onClick={handleAcceptAll} 
                                className="cookie-btn btn-accept"
                            >
                                Accept Toate
                            </button>
                        </div>
                    </>
                ) : (
                    // --- CUSTOMIZE VIEW ---
                    <>
                        <h2 className="cookie-title">Preferințe Cookie-uri</h2>
                        <p className="cookie-subtitle">
                            Alege tipurile de cookie-uri pe care ești de acord să le utilizăm.
                        </p>
                        
                        <div className="cookie-toggles-container">
                            
                            {/* Strictly Necessary */}
                            <div className="cookie-toggle-row">
                                <div className="toggle-info">
                                    <span className="toggle-label">Strict Necesare</span>
                                    <span className="toggle-desc">Esențiale pentru funcționarea site-ului</span>
                                </div>
                                <div className="toggle-switch disabled">
                                    <input type="checkbox" checked readOnly />
                                    <span className="slider round"></span>
                                </div>
                            </div>

                            {/* Functionality */}
                            <div className="cookie-toggle-row">
                                <div className="toggle-info">
                                    <span className="toggle-label">Funcționalitate</span>
                                    <span className="toggle-desc">Pentru a ține minte preferințele tale.</span>
                                </div>
                                <label className="toggle-switch">
                                    <input 
                                        type="checkbox" 
                                        checked={preferences.functionality}
                                        onChange={() => togglePreference('functionality')}
                                    />
                                    <span className="slider round"></span>
                                </label>
                            </div>

                            {/* Analytics / GDPR */}
                            <div className="cookie-toggle-row">
                                <div className="toggle-info">
                                    <span className="toggle-label">Analiză și Trafic</span>
                                    <span className="toggle-desc">Vedem ce pagini și butoane folosești, inclusiv prin înregistrări ale vizitei, ca să îmbunătățim site-ul.</span>
                                </div>
                                <label className="toggle-switch">
                                    <input 
                                        type="checkbox" 
                                        checked={preferences.analytics}
                                        onChange={() => togglePreference('analytics')}
                                    />
                                    <span className="slider round"></span>
                                </label>
                            </div>

                            {/* Marketing */}
                            <div className="cookie-toggle-row">
                                <div className="toggle-info">
                                    <span className="toggle-label">Publicitate</span>
                                    <span className="toggle-desc">Pentru a-ți afișa reclame relevante.</span>
                                </div>
                                <label className="toggle-switch">
                                    <input 
                                        type="checkbox" 
                                        checked={preferences.marketing}
                                        onChange={() => togglePreference('marketing')}
                                    />
                                    <span className="slider round"></span>
                                </label>
                            </div>

                        </div>

                        <div className="cookie-actions-customize">
                            <button 
                                onClick={() => setShowCustomize(false)} 
                                className="cookie-btn btn-back"
                            >
                                Înapoi
                            </button>
                            <button 
                                onClick={handleSavePreferences} 
                                className="cookie-btn btn-save"
                            >
                                Salvează Preferințele
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default CookieConsent;