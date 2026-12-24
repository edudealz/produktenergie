/* HIER ÄNDERST DU DIE WEBSITE.
   Texte stehen zwischen Anführungszeichen "…". Nach jeder schließenden } folgt ein Komma. */

/* Deine Profile. Solange ein Link leer ist, bleibt der Knopf auf der Website ausgeblendet. */
const LINKS = {
  linkedin: "",
  github: "https://github.com/edudealz/produktenergie"
};

/* Beiträge. Eigene Projekte (link beginnt mit #) erscheinen groß. Suche und Kategorien erscheinen ab vier Beiträgen.
   Neuer Beitrag: einen Block von { bis }, kopieren, darunter einfügen und anpassen.
   link: eine Adresse wie "https://www.linkedin.com/..." oder eine eigene Seite wie "mein-beitrag.html" */
const BEITRAEGE = [
  {
    titel: "Energy Trend Radar",
    text: "29 PV-Trends für Solarteure in vier Ringen: Was jetzt ins Angebot gehört und was warten kann. Interaktiv, mit Quellen und offenem Code.",
    kategorie: "KI-Projekte",
    link: "#trend-radar"
  },
  {
    titel: "Vollkostenvergleich Heizung",
    text: "Vier Heizungen über die ganze Nutzungsdauer: Investition, Förderung, Energie, CO₂ und Wartung. Mit drei Preisszenarien und offenen Annahmen.",
    kategorie: "KI-Projekte",
    link: "#vollkostenvergleich"
  },
];
