# Energy Trend Radar

Interaktiver Trendradar für Energietechnologien, zuerst für Photovoltaik aus Sicht von Solarteuren. Entwickelt mit Claude.

Der Radar zeigt 29 Trends in vier Ringen (Handeln, Vorbereiten, Erkunden, Beobachten) und vier Segmenten. Zu jedem Trend stehen Begründung, Empfehlung und, wo vorhanden, die Quelle dabei.

## Starten

`index.html` im Browser öffnen. Es gibt keine Installation und keinen Server.

## Eigene Trends eintragen

In `index.html` steht unter `DATEN` das Objekt `RADARS`. Ein Trend ist eine Zeile:

```js
['Name', segment, ring, bewegung, 'Was ist das?', 'Warum hier?', 'Was tun?', 'quelle']
```

| Feld | Werte |
| --- | --- |
| `segment` | 0 bis 3, Reihenfolge wie in `segments` |
| `ring` | 0 Handeln, 1 Vorbereiten, 2 Erkunden, 3 Beobachten |
| `bewegung` | 1 nach innen, 0 stabil, -1 nach außen |
| `quelle` | Schlüssel aus `SRC`, optional |

Für eine neue Technologie, etwa Windkraft, legst du in `RADARS` einen weiteren Eintrag mit derselben Struktur an. Er erscheint dann automatisch in der Auswahl.

## Grenzen

Ringe und Bewegungen sind redaktionelle Einschätzungen aus Sicht von Solarteuren in Deutschland, Stand 23. Dezember 2026. Trends ohne Link beruhen nur auf Einschätzung.
