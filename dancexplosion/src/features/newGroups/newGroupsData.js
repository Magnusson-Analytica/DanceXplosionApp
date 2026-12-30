// Upcoming beginner groups. Beginners can't join groups that are already running, so every
// beginner call-to-action on the site points here. A group with a `page` signs people up there;
// the others open WhatsApp. Update this list when new groups are announced.

// `start` reads after "din", `startsOn` after "începe"

export const newGroups = [
    { id: "salsa-bachata", style: "Salsa & Bachata", name: "Salsa & Bachata Începători", start: "12 ianuarie 2027", startsOn: "pe 12 ianuarie 2027", startsAt: "2027-01-12T19:00:00+02:00", page: "/incepatori" },
    { id: "kizomba", style: "Kizomba", name: "Kizomba Începători", start: "ianuarie 2027", startsOn: "în ianuarie 2027" },
];

export const signUpMessage = (group) =>
    `Bună ziua! Vreau să mă înscriu în grupa nouă de ${group.name} (${group.start}).`;

// The words on every button that leads to /incepatori
export const FREE_CLASS_LABEL = "Rezervă ora gratuită";

// Kizomba beginners go to the Kizomba group; salsa, bachata and mixed beginners to Salsa & Bachata
export const groupForStyle = (text) =>
    /kizomba/i.test(text) ? newGroups[1] : newGroups[0];
