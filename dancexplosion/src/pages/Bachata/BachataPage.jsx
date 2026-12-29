import React from 'react';
import './BachataPage.css';
import { newGroups, waitlistMessage } from '../../features/newGroups/newGroupsData';



const levels = [
    { name: "Beginner", description: "Învață ritmul, pașii de bază și mișcarea șoldului, esențiale pentru dansul social.", target: "#beginner" },
    { name: "Improver", description: "Stăpânirea figurilor simple, valuri corporale (body waves) și styling de bază.", target: "#improver" },
    { name: "Intermediar", description: "Tehnică modernă și sensual, muzicalitate, variații de ritm și izolari avansate.", target: "#intermediate" },
];


// Beginners join the waiting list for the next new group; other levels ask about their level
const NEW_GROUP = newGroups[0];
const joinNewGroup = (openInscriere, cta_location) => openInscriere(waitlistMessage(NEW_GROUP), {
    title: `Lista de așteptare: ${NEW_GROUP.name}`,
    subtitle: `Grupa nouă începe ${NEW_GROUP.startsOn}. Scrie-ne și te anunțăm înainte de start.`,
    enquiry: { enquiry_topic: 'salsa_bachata_beginners', cta_location },
});
const askAboutLevel = (openInscriere, level) => level.name === "Beginner"
    ? joinNewGroup(openInscriere, 'level_card')
    : openInscriere(`Bună ziua! Aș dori detalii despre grupa de Bachata ${level.name}.`, {
        enquiry: { enquiry_topic: 'bachata', enquiry_detail: level.name, cta_location: 'level_card' },
    });

function BachataPage({ openInscriere }) {
    return (
        <div className="bachata-page-container">
            {}
            <section className="bachata-hero-section">
                <div className="hero-content-bachata">
                    <h1 className="bachata-title">
                        Bachata: <span className="accent-text-bachata">Pasiune și Eleganță.</span>
                    </h1>
                    <p className="bachata-pitch">
                        Stilul de dans social care pune accentul pe conexiunea cu partenerul, fluiditate și senzualitate.
                    </p>
                    <button onClick={() => joinNewGroup(openInscriere, 'hero')} className="cta-page-main-bachata" style={{ border: 'none', cursor: 'pointer' }}>
                        Înscrie-te în grupa din 12 ianuarie
                    </button>
                </div>
            </section>

            {}
            <section id="levels" data-section="levels" className="bachata-levels-section">
                <h2 className="section-heading-bachata">Alege-ți Nivelul de Bachata</h2>
                <div className="levels-card-container-bachata">
                    {levels.map((level, index) => (
                        <div key={level.name} className="level-card-bachata">
                            <span className="level-number">{index + 1}</span>
                            <h3>{level.name}</h3>
                            <p>{level.description}</p>
                            <button className="cta-level-bachata" onClick={() => askAboutLevel(openInscriere, level)}>
                                {level.name === "Beginner" ? "Grupa nouă din 12 ianuarie" : `Detalii ${level.name}`}
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {}
            <section className="mixt-promo-section-bachata">
                <div className="mixt-content-bachata">
                    <h2 className="mixt-title-bachata">Clasa Mixtă Beginner</h2>
                    <p className="mixt-description-bachata">
                        Combină bazele Salsa și Bachata într-un singur program accelerat. Excelent pentru un start rapid!
                    </p>
                    <button className="cta-mixt-bachata" onClick={() => openInscriere(waitlistMessage(newGroups[0]), { enquiry: { enquiry_topic: 'salsa_bachata_beginners', cta_location: 'mixed_course_banner' } })}>Salsa & Bachata din 12 ianuarie</button>
                </div>
            </section>
        </div>
    );
}

export default BachataPage;