import React from 'react';
import './MixedPage.css';
import { newGroups, FREE_CLASS_LABEL } from '../../features/newGroups/newGroupsData';

// The mixed course is for beginners, so every CTA leads to the next Salsa & Bachata group
const NEW_GROUP = newGroups[0];

const benefits = [
    { 
        title: "2 Stiluri în 1", 
        description: "Înveți simultan bazele a două dintre cele mai populare dansuri latino: Salsa și Bachata.", 
        icon: "🔥"
    },
    { 
        title: "Start Accelerat", 
        description: "Cel mai bun mod de a te integra rapid la petreceri (Social Parties) știind să dansezi pe orice muzică.", 
        icon: "🚀"
    },
    { 
        title: "Baze Solide", 
        description: "Îți dezvolți ritmul și coordonarea, pregătindu-te pentru nivelurile intermediare dedicate fiecărui stil.", 
        icon: "✨"
    },
];

function MixedPage() {
    return (
        <div className="mixed-page-container">
            {/* Hero Section */}
            <section className="mixed-hero-section">
                <div className="hero-content-mixed">
                    <h1 className="mixed-title">
                        Curs Mixt <span className="accent-text-mixed">Salsa & Bachata</span>
                    </h1>
                    <p className="mixed-pitch">
                        Nu știi ce să alegi? Începe cu amândouă! 
                        Cursul ideal pentru începători care vor să prindă rapid gustul distracției latino.
                    </p>
                    <p className="mixed-pitch"><strong>Grupa nouă începe {NEW_GROUP.startsOn}.</strong></p>
                    <a href={NEW_GROUP.page} data-area="hero" className="cta-page-main-mixed">{FREE_CLASS_LABEL}</a>
                </div>
            </section>

            {/* Benefits / Why Section */}
            <section id="detalii" data-section="benefits" className="mixed-benefits-section">
                <h2 className="section-heading-mixed">De ce să alegi Cursul Mixt?</h2>
                <div className="benefits-card-container">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="benefit-card">
                            <div className="benefit-icon">{benefit.icon}</div>
                            <h3>{benefit.title}</h3>
                            <p>{benefit.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Call to Action Section */}
            <section className="mixed-promo-section">
                <div className="promo-content-mixed">
                    <h2 className="promo-title-mixed">Ești gata de distracție?</h2>
                    <p className="promo-description-mixed">
                        Alătură-te comunității Dance Xplosion și descoperă o nouă pasiune alături de oameni faini.
                    </p>
                    <a href={NEW_GROUP.page} data-area="final_cta" className="cta-final-mixed">{FREE_CLASS_LABEL}</a>
                </div>
            </section>
        </div>
    );
}

export default MixedPage;