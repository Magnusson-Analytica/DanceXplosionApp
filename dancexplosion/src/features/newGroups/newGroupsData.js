// Upcoming beginner groups. Beginners can't join groups that are already running, so every
// beginner call-to-action on the site points here. Update this list when new groups are announced.

// `start` reads after "din", `startsOn` after "începe"

export const newGroups = [
    { id: "salsa-bachata", style: "Salsa & Bachata", name: "Salsa & Bachata Începători", start: "12 ianuarie 2027", startsOn: "pe 12 ianuarie 2027", startsAt: "2027-01-12T19:00:00+02:00" },
    { id: "kizomba", style: "Kizomba", name: "Kizomba Începători", start: "ianuarie 2027", startsOn: "în ianuarie 2027" },
];

export const waitlistMessage = (group) =>
    `Bună ziua! Doresc să mă înscriu pe lista de așteptare pentru grupa nouă de ${group.name} (${group.start}).`;

// Kizomba beginners go to the Kizomba group; salsa, bachata and mixed beginners to Salsa & Bachata
export const groupForStyle = (text) =>
    /kizomba/i.test(text) ? newGroups[1] : newGroups[0];
