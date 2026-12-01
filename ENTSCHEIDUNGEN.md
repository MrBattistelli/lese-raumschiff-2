# Entscheidungen, die ich ohne Rückfrage getroffen habe

Jede Entscheidung mit kurzer Begründung. Alles lässt sich später ändern. Stand: Planung (01.12.2026), wird während der Umsetzung ergänzt.

## Ablage und Technik

1. **Teil 2 bekommt einen eigenen Ordner und ein eigenes Repository** (Vorschlag: `lese-raumschiff-2`). So bleibt Teil 1 unverändert online, und beide Spiele haben eigene Links und eigene README-Dateien.
2. **Technik wie Teil 1:** `index.html` und `data.js`, kein Build-Schritt, gleiche Content-Security-Policy ohne Verbindungen nach außen, nur Systemschriften, alle Grafiken als selbst gezeichnete SVGs, keine Emojis als Grafik.
3. **Speicherschlüssel `leseRaumschiff2.v1`.** Alle GitHub-Pages-Seiten eines Kontos laufen unter derselben Adresse (`benutzername.github.io`). Der Browser-Speicher gilt pro Adresse, Teil 1 und Teil 2 teilen sich also denselben Speicher. Mit eigenem Schlüssel stören sie sich nicht.
4. **Die Daten heißen `window.MARS_DATA` statt `window.LESE_DATA`.** Wird versehentlich die `data.js` aus Teil 1 neben die `index.html` aus Teil 2 gelegt, erkennt das Spiel das und zeigt eine verständliche Meldung statt eines kaputten Spiels.

## Speichercode

5. **Format `ETAPPE-XYZ` mit den Präfixen `START`, `SONNE`, `FUNK`, `MARS`.** Der Präfix nennt die zuletzt geschaffte Etappe (`MARS` heißt: alles geschafft). Alle Codes sind 8 oder 9 Zeichen lang.
6. **Gleiches Prüfverfahren wie Teil 1** (Zeichen ohne Verwechslungsgefahr, ein Zufallszeichen, zwei Prüfzeichen). Weil die Prüfzeichen von der Etappe abhängen, ändert sich auch die Endung von Etappe zu Etappe. Ihr Beispiel `START-4K7`, `SONNE-4K7` mit gleicher Endung ist deshalb so nicht möglich. Dafür kann niemand aus `START-4K7` einfach `MARS-4K7` machen.
7. **Codes aus Teil 1 werden erkannt** (Präfixe MERKUR bis PLUTO). LEO erklärt dann freundlich, dass das ein Code aus dem ersten Teil ist, statt nur „falsch“ zu melden.

## Spielablauf

8. **Anrede ohne Geschlecht.** Im Spiel sagt LEO zum Beispiel „Ich bin nur der Roboter. Am Steuer sitzt du!“. Den Titel (Mars-Pilotin, Mars-Pilot, Mars-Pilot/in) wählt das Kind wie in Teil 1 erst für die Urkunde. So muss niemand am Anfang eine Angabe machen, und alle Texte in `data.js` bleiben einfach zu bearbeiten.
9. **Schild und Treibstoff:** je 5 Felder. Ein Fehler beim Steuern kostet 1 Feld, die Anzeige fällt aber nie unter 1 Feld (LEO: „Wir fliegen mit Reserve weiter“). Jede Etappe beginnt mit vollen Anzeigen. Die Anzeigen erscheinen nicht auf der Urkunde. Begründung: Folgen sollen sichtbar sein, aber niemand soll für Fehler dauerhaft bestraft werden.
10. **Etappen-Check mit 3 Fragen, je eine pro Anforderungsstufe** (Informationen entnehmen, Zusammenhänge herstellen, Schlussfolgerung ziehen). Der Pool hat 6 Fragen, also 2 pro Stufe. Ein neuer Versuch nimmt pro Stufe die Frage, die beim letzten Mal nicht dran war. Bestanden ab 2 von 3. So prüft jeder Versuch alle drei Stufen.
11. **Keine Fragen zur Lesemethode im Check.** Die 5-Schritt-Methode ist nicht mehr Thema. Sie taucht nur freiwillig im Werkzeugkasten auf.
12. **Der Check heißt „Kontroll-Check“** und zeigt drei Kontrolllampen, die bei richtigen Antworten grün werden (mit Häkchen und Text „2 von 3 richtig“). Das ersetzt den Treibstofftank aus Teil 1, weil Treibstoff jetzt eine Cockpit-Anzeige ist.
13. **Kein Zeitdruck.** In Etappe 1 springt die Bordstrom-Anzeige nach etwa 2 Sekunden auf Grün, und die Startfreigabe kommt nach etwa 2 Sekunden. Wer wartet, macht alles richtig. Das prüft das genaue Lesen der Bedingung „Warten, bis die Anzeige grün leuchtet“, nicht die Reaktionszeit.
14. **Steuer-Aufgaben mit Antippen statt Ziehen.** Reihenfolgen werden durch Antippen in nummerierte Felder gelegt, der Schub-Regler hat Plus- und Minus-Knöpfe. Ziehen ist auf älteren iPads und mit der Tastatur unzuverlässig.
15. **Unsinnige Bedienelemente als Lesekontrolle** („Bordmusik“, „Kekse essen“) kosten nichts. LEO sagt nur freundlich, dass das nicht im Text steht.
16. **Hub „Flugroute“ statt Sternenkarte.** Vier Etappen-Karten und das Finale, darüber die Fortschrittsleiste mit dem Raumschiff.
17. **Herbert, die Pflanze aus dem Wolkenlabor in Teil 1, fliegt im Cockpit mit.** Kleiner Gruß an Kinder, die Teil 1 kennen. Herbert spielt für die Lösungen keine Rolle.

## Lesen

18. **Sachtexte 100 bis 130 Wörter plus eine kurze Grafik.** Damit bleibt jede Etappe bei etwa 10 Minuten (Schätzung in PLAN.md).
19. **Fundstellen für Hinweise:** Absätze (A1 bis A4) und nummerierte Grafikzeilen (G1 bis Gn). Darum sind Checkliste, Funkspruch, Diagramm, Regeln und Karte durchnummeriert.
20. **Wortspeicher:** Das Wort wird in `data.js` genau so eingetragen, wie es im Text steht. Das Spiel findet es selbst im Text und unterstreicht es. Entdeckte Wörter werden pro Profil gespeichert und sind über die Kopfzeile jederzeit abrufbar.
21. **Werkzeugkasten nur mit Tipps.** Die fünf Werkzeuge aus Teil 1 geben einen Tipp zum aktuellen Text. Freiwillig, ohne Wertung, kein Einfluss auf den Fortschritt.
22. **Vorlesefunktion: ja, aber nur mit Stimmen, die auf dem Gerät selbst laufen.** Die Sprachausgabe (`speechSynthesis`) fällt nicht unter die Content-Security-Policy, die Sicherheitsregel bleibt also unverändert. Einige Browser bieten jedoch Online-Stimmen an (zum Beispiel „Google Deutsch“ in Chrome, „Online (Natural)“ in Edge), die den Text an einen Server schicken. Das Spiel verwendet deshalb nur deutsche Stimmen mit der Kennzeichnung `localService = true` (siehe MDN). Gibt es keine, erscheint kein Vorlese-Knopf. Lehrkräfte können das Vorlesen pro Gerät abschalten. Grenze: Das Spiel verlässt sich auf die Angabe des Browsers, ob eine Stimme lokal ist.

## Fakten und Vereinfachungen

23. **Die Landekarte ist ausgedacht** (Plätze A bis D ohne echte Ortsnamen). Eine echte Marskarte mit erfundenen Eigenschaften hätte falsche Erdkunde vermittelt. Echte Fakten (Olympus Mons, Luft, Landeschritte) stehen nur im Sachtext.
24. **Die Regeln im Bordhandbuch sind ausgedacht** (Korrektur innerhalb von 10 Minuten, 2 Sekunden Schub pro Grad) und als „Bordhandbuch“ gekennzeichnet. LEO sagt in Etappe 3, dass sie für das Spiel erfunden sind.
25. **„Echt oder Spiel?“-Hinweise einmal pro Vereinfachung:** Start per Hand (Etappe 1), Kurskorrektur per Hand (Etappe 3), Landung per Hand (Etappe 4). Dazu im Intro der Satz, dass die Reise ausgedacht ist und die Sachtexte stimmen. In Etappe 2 ist kein Hinweis nötig, weil sich auch echte Crews bei Sonnenstürmen einen Schutzraum aus Vorräten bauen sollen.
26. **Zahlen mit unterschiedlichen Angaben in den Quellen** (Olympus Mons, Funkzeit, Reisedauer) sind gerundet und in FAKTEN.md mit allen Quellenwerten als „bitte prüfen“ markiert.
27. **Die Funkstille-Etappe spielt bei 150 Millionen Kilometern Abstand.** Dann braucht ein Funkspruch etwa 8 Minuten, hin und zurück also etwa 16 Minuten. Das passt zu einer Reise, die etwa zur Hälfte geschafft ist, und erzwingt das Zusammendenken von Diagramm und Absatz 3.

## Arbeitsweise

28. **Tests wie bei Teil 1:** Auf diesem Rechner gibt es nur Node.js 6. Mit Ihrer Zustimmung habe ich Node.js 22.23.5 (von nodejs.org, Prüfsumme kontrolliert) in einen temporären Ordner entpackt, ohne etwas zu installieren. Playwright 1.64.1 liegt nur in `tests/node_modules`. Die Browser Chromium und WebKit waren von Teil 1 noch vorhanden.
29. **Testserver auf Port 4174** (Teil 1 nutzt 4173). So können beide Testreihen auf demselben Rechner laufen.

## Während der Umsetzung entschieden

30. **Sechs Schritte pro Etappe:** Ankunft, Erkunden, Lesen, Steuern, Folgen, Kontroll-Check. Oben steht immer „Teil x von 6“. Wer eine Etappe mitten drin verlässt, fängt sie später von vorn an (das Spiel fragt vorher nach, wie in Teil 1).
31. **Kein eigener Raketenstart-Bildschirm nach dem Check** (anders als Teil 1). Die Folgen-Szene direkt nach dem Steuern zeigt schon, wie das Schiff weiterkommt (Start, Schutzraum, Kurs, Landung). Nach dem Check geht es gleich zum Speichercode.
32. **Fragen im Check von leicht nach schwer:** zuerst Stufe 1, dann 2, dann 3. Die Antworten werden gemischt.
33. **Wörter im Logbuch-Fenster sind nicht antippbar,** nur im Schritt Lesen. Sonst würde das Wort-Fenster das Logbuch-Fenster schließen. Schon entdeckte Wörter sind im Text grün statt blau unterstrichen.
34. **Das Säulendiagramm ist aus HTML gebaut, nicht als Bild.** So bleiben Zahlen und Beschriftungen auch auf dem Handy groß genug, und jede Säule hat ihren Wert als Text über sich.
35. **Auf der Landekarte beim Steuern** stehen nur die Buchstaben A bis D. Nach dem Antippen erscheinen Gelände, Steine und Lage des Platzes als Text darunter. Die vollständige Legende steht im Logbuch.
36. **Vorlese-Knopf auch für jede Grafik** (Checkliste, Funkspruch, Diagramm, Regeln, Karte), nicht nur für die Absätze. Die Karte wird als Liste der Plätze vorgelesen.
37. **Zeitangaben in der Geschichte passen zum Sachtext:** Sonnensturm drei Wochen nach dem Start, Funkstille nach vier Monaten, Landung nach sieben Monaten (Reisedauer „etwa sieben Monate“ aus Etappe 1).
38. **Urkunde im Mars-Look** mit Rahmen in Rostrot, kleinem Mars und Raumschiff, den vier Etappen mit ihren Textsorten, Datum der Landung, Speichercode und den Unterschriften von LEO und Dr. Rana. Gedruckt wird nur die Urkunde.
39. **Grundzustand jeder Animation ist das Endbild.** Bei „reduzierte Bewegung“ sind alle Animationen aus, und man sieht trotzdem das gelandete Schiff oder die gestartete Rakete.
40. **Der Kasten „Echt oder Spiel?“** steht in der Folgen-Szene der Etappen 1, 3 und 4, also direkt nach der vereinfachten Steuerhandlung.
