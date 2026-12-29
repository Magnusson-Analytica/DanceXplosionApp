import React from 'react';
import './SalsaPage.css';
import { newGroups, waitlistMessage } from '../../features/newGroups/newGroupsData';


const levels = [
    { name: "Beginner", description: "Bazele absolute: ritm, pași de bază și conexiunea partenerilor.", target: "#beginner" },
    { name: "Improver", description: "Consolidarea bazei, figuri sociale simple și rotații.", target: "#improver" },
    { name: "Intermediate", description: "Tehnică avansată, muzicalitate complexă și figuri dinamice.", target: "#intermediate" },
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
    : openInscriere(`Bună ziua! Aș dori detalii despre grupa de Salsa ${level.name}.`, {
        enquiry: { enquiry_topic: 'salsa', enquiry_detail: level.name, cta_location: 'level_card' },
    });

function SalsaPage({ openInscriere }) {
    return (
        <div className="salsa-page-container">
            <section className="salsa-hero-section">
                <div className="hero-content-salsa">
                    <h1 className="salsa-title">Salsa <span className="accent-text">Ritmul Latin de care te vei îndrăgosti.</span></h1>
                    <button onClick={() => joinNewGroup(openInscriere, 'hero')} className="cta-page-main" style={{ border: 'none', cursor: 'pointer' }}>Înscrie-te în grupa din 12 ianuarie</button>
                </div>
            </section>

            <section id="levels" data-section="levels" className="salsa-levels-section">
                <div className="levels-card-container">
                    {levels.map((level, index) => (
                        <div key={level.name} className="level-card">
                            <span className="level-number">{index + 1}</span>
                            <h3>{level.name}</h3>
                            <p>{level.description}</p>
                            <button className="cta-level" onClick={() => askAboutLevel(openInscriere, level)}>{level.name === "Beginner" ? "Grupa nouă din 12 ianuarie" : `Detalii ${level.name}`}</button>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default SalsaPage;