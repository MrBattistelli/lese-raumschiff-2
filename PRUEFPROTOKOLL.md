# Prüfprotokoll (Teil 2)

## Zusammenfassung für Sie

**Was ist fertig?**
Das komplette Spiel „Das Lese-Raumschiff 2: Kurs auf den Mars“: Profilauswahl, Intro mit LEO (jetzt mit Funk-Headset und vier Gesichtern), Flugroute mit Fortschrittsleiste „Erde, Start, Sonnensturm, Funkstille, Mars“, vier Etappen mit je sechs Teilen (Ankunft, Erkunden im Cockpit, Lesen im Logbuch, Steuern, Folgen, Kontroll-Check), Anzeigen für Schild und Treibstoff ohne Game Over, Wortspeicher, Lese-Werkzeugkasten, Vorlesefunktion nur mit Stimmen auf dem Gerät, Speichercode nach jeder Etappe, Finale auf dem Mars, Urkunde mit Druckansicht und der Bereich für Lehrkräfte (Code `LEHRER`). Dazu `README.md`, `FAKTEN.md`, `ENTSCHEIDUNGEN.md`, `PLAN.md` und dieses Protokoll.

**Welche Tests laufen?**
36 automatische Tests, jeweils in Chromium (Chrome, Edge, Android) und WebKit (die Technik von Safari auf iPhone und iPad), zusammen 72 Testläufe:

* 10 Datentests für `data.js`: 6 Fragen pro Etappe mit 2 pro Stufe, genau eine richtige Antwort, Fundstellen existieren, Zahlen in richtigen Antworten stehen an der Fundstelle, Sachtexte 100 bis 150 Wörter in 3 bis 4 Absätzen, jedes Wortspeicher-Wort steht so im Text, Szenen mit höchstens 3 nötigen Aktionen und ohne überlappende Ziele, Steuer-Aufgaben vollständig (Lösung, Fehlermeldung mit Fundstelle, drei Tipps), keine Gedankenstriche, Speichercode-Schema für alle 96 Codes, und im Spiel erkennt der Lehrkräftebereich alle 96 Codes.
* 21 Spieltests, die wie ein Kind klicken: alle vier Etappen durchspielen und jeden Speichercode in einem frischen Browser einlösen, jede Steuer-Aufgabe zuerst falsch (Anzeige sinkt, LEO nennt die Fundstelle, das Logbuch markiert sie, die Anzeige bleibt bei 1 stehen), jeden Check absichtlich nicht bestehen (Hinweise, Markierungen, neue Fragen pro Stufe, nächste Etappe bleibt gesperrt), Warten auf die grüne Anzeige, Wortspeicher, Werkzeugkasten, Vorlesen mit nachgebauter Stimme, Mission mit Rucksack und Gesprächen, Neuladen, zwei Profile, blockierter Speicher, falsche Codes und Codes aus Teil 1, Lehrkräftebereich, reduzierte Bewegung. Außerdem prüfen die Tests, dass die Seite keine einzige Anfrage nach außen stellt.
* 5 Layouttests in den Größen 360, 375, 768, 1366 und 1920 Pixel Breite mit Screenshots: kein seitliches Scrollen, nichts ragt heraus, alle Bedienelemente mindestens 44 Pixel, Lesetext mindestens 17,5 Pixel.

Letzter Stand: siehe Durchlauf 5 unten.

**Was konnte nicht getestet werden?**

* Echte Geräte: iPad, iPhone, Android-Tablet, Schul-Laptop, Beamer. WebKit unter Windows kommt Safari sehr nahe, ist aber nicht identisch. Bitte einmal auf einem echten iPad und einem Handy ausprobieren.
* Ältere iPads mit iOS unter 14.5: Das Spiel läuft dort, aber manche Abstände zwischen Knöpfen können fehlen (ältere Safari-Versionen kennen eine CSS-Eigenschaft für Abstände in Zeilen nicht). Nicht getestet.
* Die echte Sprachausgabe: In den Tests ist sie nachgebaut. Auf diesem Windows-Rechner hat Chromium eine deutsche Stimme gefunden, die ohne Internet läuft, deshalb erscheinen die Lautsprecher-Knöpfe in den Screenshots. Wie gut die Stimme auf einem iPad klingt, sollten Sie selbst anhören.
* Bedienung mit dem Finger: Die Tests klicken mit Touch-Unterstützung, echte Fingergesten nicht.
* Bildschirmleser (VoiceOver, TalkBack).
* Ausdruck auf Papier: geprüft ist nur die Druckansicht im Browser.
* GitHub Pages selbst, die Einbindung in itslearning und das automatische Löschen durch Safari nach einigen Tagen.

**Welche Fakten sollten Sie vor dem Einsatz prüfen?**
In `FAKTEN.md` stehen alle Zahlen mit Quellen. Alle Links wurden aufgerufen und die zitierten Aussagen dort nachgelesen. Mit „bitte prüfen“ markiert sind:

* Olympus Mons „etwa 25 Kilometer“: Die Quellen nennen je nach Bezugspunkt 22 bis 26 Kilometer.
* Funkzeit „zwischen etwa 3 und 22 Minuten“: so die NASA, die ESA nennt 4 bis 25 Minuten.
* Reisedauer „etwa sieben Monate“: je nach Flugbahn 6 bis 9 Monate.
* „Bisher war noch kein Mensch dort“: Stand Dezember 2026.
* Die Sonne als „Kugel aus heißem Gas“ (genau: Plasma) und die drei Landeschritte (vereinfacht, Abwurf des Hitzeschilds und Seilkran fehlen).

**Welche Dateien kommen auf GitHub?**
Nur `index.html` und `data.js` (im selben Ordner), am besten in ein neues Repository, zum Beispiel `lese-raumschiff-2`. `README.md` darf mit, muss aber nicht. Nicht hochladen: den Ordner `tests/` sowie `PLAN.md`, `PRUEFPROTOKOLL.md`, `ENTSCHEIDUNGEN.md` und `FAKTEN.md`.

**Gültige Speichercodes zum Ausprobieren**
(Startseite, „Ich habe einen Speichercode“, dann einen beliebigen Namen eingeben)

| Code | Stand |
|---|---|
| `START-CYC` | Etappe 1 geschafft, weiter mit dem Sonnensturm |
| `SONNE-6EY` | Etappen 1 und 2 geschafft, weiter mit der Funkstille |
| `FUNK-N39` | Etappen 1 bis 3 geschafft, weiter mit der Landung |
| `MARS-FHW` | alles geschafft, Urkunde abholen |

Zum Testen der Fehlererkennung: `SONNE-6EX` (ein Zeichen falsch) oder `MARS-6EY` (Etappe ausgetauscht) werden freundlich abgelehnt, `sonne 6ey` wird angenommen. `VENUS-6EY` (ein Code aus Teil 1) erklärt LEO als Code aus dem ersten Teil.

## Durchläufe

### Durchlauf 1 (Chromium, Datentests)

* **Ergebnis:** 10 bestanden, 0 Fehler. Damit war auch klar, dass das Spiel lädt und der Lehrkräftebereich alle 96 Codes erkennt.

### Durchlauf 2 (Chromium, Spieltests)

* **Ergebnis:** 19 bestanden, 2 fehlgeschlagen. Beide Fehler lagen im Testskript, nicht im Spiel:
  1. Der Test wartete auf das Wort „Startfreigabe“. Das steht aber schon in der Wartemeldung („Warte auf die Startfreigabe …“). Der Test schaltete dadurch zu früh weiter, und das Spiel meldete korrekt „Zu früh!“. Der Test wartet jetzt, bis der Schalter wirklich auf „an“ steht.
  2. Nach einer richtigen Entscheidung ist der Antwortknopf in Etappe 3 gesperrt. Die Hilfsfunktion wollte ihn noch einmal drücken. Sie prüft jetzt vorher, ob er schon gewählt ist.
* **Nach der Änderung:** beide Tests erneut ausgeführt, grün.

### Durchlauf 3 (Chromium, Layouttests)

* **Ergebnis:** 1 bestanden, 4 fehlgeschlagen. Gefunden: Die Legende der Landekarte war mit 16,8 Pixeln kleiner als die übrigen Lesetexte.
* **Änderung:** Schrift der Legende auf 18,4 Pixel vergrößert. Danach 5 von 5 bestanden.
* **Screenshots angesehen** (alle Bildschirme in 1366 Pixeln, dazu Handy-Größe). Gefunden:
  1. Nach unterstrichenen Wörtern stand eine kleine Lücke vor dem Satzzeichen („Lichtgeschwindigkeit ,“). Innenabstand der Wort-Knöpfe verkleinert.
  2. Im Kasten „Echt oder Spiel?“ begann der Text noch einmal mit „Übrigens:“. Gestrichen.
  3. Die Startrampe im Frontfenster wirkte leer. Am Horizont stehen jetzt eine Bodenstation und eine Funkschüssel.
  4. Sonst: Cockpit, Schalterpult, Diagramm, Landekarte, Folgen-Szenen und Urkunde gut lesbar, nichts abgeschnitten, auch auf dem Handy.

### Durchlauf 4 (Chromium und WebKit, komplette Testreihe)

* **Ergebnis:** 71 bestanden, 1 übersprungen (die Prüfung aller 96 Codes im Spiel läuft absichtlich nur in Chromium), 0 Fehler.

### Inhaltliche Endkontrolle

Alle Texte in `data.js` und `index.html` gelesen und zusätzlich automatisch geprüft (1152 Texte: doppelte Leerzeichen, Leerzeichen vor Satzzeichen, fehlende Leerzeichen, doppelte Wörter, Gedankenstriche, gerade Anführungszeichen, Kommas vor „weil“, „dass“, „wenn“). Die Prüfung meldete nur Fehlalarme. Korrigiert:

* Bei falschen Steuerentscheidungen stand die Folge doppelt da („Das hat Treibstoff gekostet. Neuer Anflug, das kostet Treibstoff.“). Die Rückmeldungen nennen jetzt zuerst die Fundstelle und danach einmal, was es gekostet hat.
* Etappe 3: „Das ist zu lange“ ersetzt durch „Das ist länger als die 10 Minuten aus Regel 1“, damit die Begründung aus dem Text kommt.
* Lehrkräftebereich: Die Spieldauer steht jetzt einheitlich mit „etwa 45 Minuten“ da, wie in der README.

### Durchlauf 5 (Endkontrolle, Chromium und WebKit)

* **Ergebnis:** 71 bestanden, 1 übersprungen (die Prüfung aller 96 Codes im Spiel läuft absichtlich nur in Chromium), 0 Fehler. Chromium und WebKit, alle fünf Bildschirmgrößen. Die Prüfschleife endet damit nach 5 Durchläufen.
