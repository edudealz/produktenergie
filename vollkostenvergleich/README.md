# Vollkostenvergleich Heizung

Vergleicht Gasheizung, Luft-Wasser-Wärmepumpe, Pelletheizung und Fernwärme über die Nutzungsdauer statt nur nach Angebotspreis. Entwickelt mit Claude.

Der Rechner zeigt Investition nach Förderung, Energie, Gasnetz, CO₂-Preis, Wartung und Ersatzteile in drei Preisszenarien. Bei Vermietung zeigt er, welchen Teil Vermieter und Mieter tragen.

## Starten

`index.html` im Browser öffnen. Es gibt keine Installation und keinen Server.

## Startwerte ändern

In `index.html` steht unter `ANNAHMEN` das Objekt `START`: Gebäude (`b`), Preispfade (`paths`) und Heizungen (`sys`). Fördersätze stehen in `FUND`. Ändert sich ein Wert, auch den Abschnitt „Woher die Zahlen kommen“ und das Datum anpassen.

## Regelmäßig prüfen

- KfW-Förderung: sinkt laut KfW jeweils zum 1. Februar und 1. August
- CO₂-Preis 2027 und Übergang zum europäischen Emissionshandel 2028
- Energiepreise

## Grenzen

Die Preispfade sind Annahmen und keine Prognosen, Stand 24. Dezember 2026. Zinsen, Steuern, Restwert und Mieterhöhungen sind nicht enthalten. Der Rechner ersetzt keine Energie-, Rechts- oder Förderberatung.
