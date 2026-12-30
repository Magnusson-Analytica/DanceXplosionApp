import React from 'react';
import './SalsaPage.css';
import { newGroups, FREE_CLASS_LABEL } from '../../features/newGroups/newGroupsData';


const levels = [
    { name: "Beginner", description: "Bazele absolute: ritm, pași de bază și conexiunea partenerilor.", target: "#beginner" },
    { name: "Improver", description: "Consolidarea bazei, figuri sociale simple și rotații.", target: "#improver" },
    { name: "Intermediate", description: "Tehnică avansată, muzicalitate complexă și figuri dinamice.", target: "#intermediate" },
];


// Beginners sign up on the new group's page; other levels ask about their level
const NEW_GROUP = newGroups[0];
const askAboutLevel = (openInscriere, level) => openInscriere(`Bună ziua! Aș dori detalii despre grupa de Salsa ${level.name}.`, {
    enquiry: { enquiry_topic: 'salsa', enquiry_detail: level.name, cta_location: 'level_card' },
});

function SalsaPage({ openInscriere }) {
    return (
        <div className="salsa-page-container">
            <section className="salsa-hero-section">
                <div className="hero-content-salsa">
                    <h1 className="salsa-title">Salsa <span className="accent-text">Ritmul Latin de care te vei îndrăgosti.</span></h1>
                    <p className="salsa-start">Grupa nouă de începători pornește {NEW_GROUP.startsOn}.</p>
                    <a href={NEW_GROUP.page} data-area="hero" className="cta-page-main">{FREE_CLASS_LABEL}</a>
                </div>
            </section>

            <section id="levels" data-section="levels" className="salsa-levels-section">
                <div className="levels-card-container">
                    {levels.map((level, index) => (
                        <div key={level.name} className="level-card">
                            <span className="level-number">{index + 1}</span>
                            <h3>{level.name}</h3>
                            <p>{level.description}</p>
                            {level.name === "Beginner"
                                ? <a href={NEW_GROUP.page} data-area="level_card" className="cta-level">{FREE_CLASS_LABEL}</a>
                                : <button className="cta-level" onClick={() => askAboutLevel(openInscriere, level)}>{`Detalii ${level.name}`}</button>}
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default SalsaPage;