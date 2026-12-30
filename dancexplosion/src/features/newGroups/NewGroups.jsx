import React from 'react';
import './NewGroups.css';
import { newGroups, signUpMessage, FREE_CLASS_LABEL } from './newGroupsData';

function NewGroups({ openInscriere }) {
    return (
        <section className="new-groups-section" id="grupe-noi" data-section="new_groups">
            <h2 className="section-heading-dark">Grupe noi pentru începători</h2>
            <p className="new-groups-intro">
                În ianuarie pornim grupe noi de începători la salsa și bachata și la kizomba.
                Alege stilul care îți place și rezervă-ți locul.
            </p>
            <p className="new-groups-reassurance">
                Prima oră e gratuită · Nu ai nevoie de partener · Nu ai nevoie de experiență
            </p>

            <div className="new-groups-cards">
                {newGroups.map((group) => (
                    <div key={group.id} className="new-groups-card">
                        <p className="new-groups-label">Grupă nouă</p>
                        <h3 className="new-groups-name">
                            {group.style}
                            <span className="new-groups-level">Începători</span>
                        </h3>
                        <p className="new-groups-start">Începe {group.startsOn}</p>
                        {group.page ? (
                            <a href={group.page} className="new-groups-cta">{FREE_CLASS_LABEL}</a>
                        ) : (
                            <button
                                className="new-groups-cta"
                                onClick={() => openInscriere(signUpMessage(group), {
                                    title: `Înscriere: ${group.name}`,
                                    subtitle: `Grupa nouă începe ${group.startsOn}. Scrie-ne și îți păstrăm un loc.`,
                                    enquiry: { enquiry_topic: 'kizomba_beginners', cta_location: 'new_groups' },
                                })}
                            >
                                Rezervă un loc
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}

export default NewGroups;
