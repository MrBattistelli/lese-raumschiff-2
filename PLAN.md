# Plan: Das Lese-Raumschiff 2, Kurs auf den Mars

Browserbasiertes Lernspiel für eine 5. Klasse (Deutsch, IGS Niedersachsen), Fortsetzung von „Das Lese-Raumschiff“.
Schwerpunkt: **sinnentnehmendes Lesen von Sachtexten und diskontinuierlichen Texten.** Jede Steuerentscheidung ist nur mit einer Information aus einem Text lösbar.
Stand: Entwurf zur Freigabe (01.12.2026). Programmiert wird erst nach Ihrer Freigabe. Die Endfassung aller Texte steht später in `data.js`.

## 1. Was aus Teil 1 übernommen wird und was neu ist

**Übernommen (Technik und Bausteine aus Teil 1):** zwei Dateien `index.html` und `data.js`, kein Build-Schritt, Content-Security-Policy ohne Verbindungen nach außen, Systemschriften, selbst gezeichnete SVGs, eigene Fenster statt `alert`, Profile pro Gerät, Speichercode mit Prüfzeichen, Lehrkräftebereich mit Code `LEHRER`, Point-and-Click-Szenen (Ansehen, Nehmen, Sprechen, Benutzen, Rucksack, Gespräche mit Auswahlantworten), „Tipp von LEO“ mit drei Stufen, Logbuch im Papier-Stil mit nummerierten Absätzen, Urkunde mit Druckansicht, Playwright-Tests in Chromium und WebKit.

**Neu in Teil 2:**

* Cockpit-Perspektive mit Frontfenster und Steuerpult, eigene Farbwelt mit Mars-Tönen.
* Vier Etappen statt fünf Kapitel, jede mit einer anderen Textsorte.
* Steuer-Aufgaben, deren Lösung im Text steht, mit sichtbaren Folgen (Anzeigen für Schild und Treibstoff, kein Game Over).
* Etappen-Check mit 3 Fragen aus einem Pool von 6, je eine Frage pro Anforderungsstufe, ab 2 richtigen Antworten weiter.
* Wortspeicher, Lese-Werkzeugkasten im Rucksack, Vorlesefunktion (nur mit Stimmen, die auf dem Gerät selbst laufen).
* Neue Figuren: Funkerin Selin, Technikerin Kim, Forscherin Dr. Rana.

## 2. Ablauf und geschätzte Spieldauer

Ablauf jeder Etappe:

1. **Ankunft und Problem:** kurze Szene, eine Figur oder LEO meldet das Problem.
2. **Erkunden:** Cockpit-Szene mit antippbaren Dingen, höchstens 2 bis 3 nötige Aktionen. Dabei finden die Kinder den Text.
3. **Lesen:** Logbuch auf hellem Papier: Sachtext (3 bis 4 nummerierte Absätze) plus eine diskontinuierliche Grafik.
4. **Steuern:** kleine Steuer-Aufgabe, Logbuch jederzeit aufrufbar.
5. **Folgen:** Richtig: Das Schiff kommt sichtbar weiter. Falsch: Schild oder Treibstoff sinkt um ein Feld, LEO nennt den Absatz oder die Zeile mit der Lösung, neuer Versuch.
6. **Etappen-Check:** 3 Fragen, ab 2 richtigen Antworten geschafft.
7. **Speichercode**, zurück zur Flugroute.

Schätzung bei einem Lesetempo von 60 bis 120 Wörtern pro Minute (durchschnittlich etwa 90):

| Teil | Wörter zum Lesen (Sachtext + Grafik) | Lesen | Erkunden | Steuern | Check | Ankunft, Folgen, Code | Summe |
|---|---|---|---|---|---|---|---|
| Intro mit LEO, Profil anlegen | | | | | | 1,5 min | **1,5 min** |
| Etappe 1 Start | ca. 110 + 40 | 1,3 bis 2,5 min | 2 min | 2 min | 2 min | 1,5 min | **9 bis 10 min** |
| Etappe 2 Sonnensturm | ca. 115 + 55 | 1,4 bis 2,8 min | 2 min | 2 min | 2 min | 1,5 min | **9 bis 10 min** |
| Etappe 3 Funkstille | ca. 105 + 50 | 1,3 bis 2,6 min | 2 min | 2,5 min | 2 min | 1,5 min | **9,5 bis 11 min** |
| Etappe 4 Landung | ca. 130 + 35 | 1,4 bis 2,8 min | 2 min | 2,5 min | 2 min | 1,5 min | **10 bis 11 min** |
| Finale und Urkunde | | | | | | 2 min | **2 min** |
| **Gesamt** | | | | | | | **ca. 41 bis 46 min** |

Langsame Leserinnen und Leser (60 Wörter pro Minute) liegen eher bei 50 Minuten. Für sie gibt es die Vorlesefunktion und den Wortspeicher. Schnelle Leserinnen und Leser schaffen es in etwa 35 Minuten. Wer nicht fertig wird, macht mit dem Speichercode in der nächsten Stunde weiter.

## 3. Geschichte und Figuren

Die Kinder sind diesmal **am Steuer** des Lese-Raumschiffs. Mit LEO fliegen sie von der Erde zum Mars. LEO hilft, nimmt aber keine Entscheidung ab: „Ich bin nur der Roboter. Am Steuer sitzt du!“
Die Anrede im Spiel ist geschlechtsneutral. Den Titel (Mars-Pilotin, Mars-Pilot, Mars-Pilot/in) wählt das Kind wie in Teil 1 erst für die Urkunde.

| Figur | Rolle | Aussehen (SVG im Stil von LEO) | Auftritt |
|---|---|---|---|
| **LEO** | Bordroboter aus Teil 1 | Bildschirmgesicht, Antenne, neu: **Funk-Headset** mit Mikrofonbügel. Neue Gesichter: staunen (runde Augen, O-Mund), warnen (gelbes Ausrufezeichen auf dem Bildschirm, schräge Augen), jubeln (Bogen-Augen, Arme hoch) | überall |
| **Selin Aydın** | Funkerin der Bodenstation | Headset, Pferdeschwanz, Jacke mit Bodenstation-Abzeichen, erscheint auf dem Funk-Bildschirm | Etappe 1 bis 3 |
| **Kim Lindqvist** | Technikerin an der Startrampe | Overall, Werkzeuggürtel, Schutzhelm | Etappe 1 |
| **Dr. Rana Haddad** | Forscherin in der Mars-Station „Rote Düne“ | Marsanzug mit Helm, Klemmbrett | Etappe 4, Finale |
| Herbert | die Pflanze aus dem Wolkenlabor (Teil 1) | Topfpflanze im Cockpit | kleiner Gruß aus Teil 1, keine Rolle für die Lösung |

Alle Namen, Figuren und Witze sind neu erfunden. Die Reise ist ausgedacht, die Sachtexte stimmen. Wo das Spiel vereinfacht, sagt LEO es einmal freundlich (Kasten „Echt oder Spiel?“).

## 4. Die Etappen im Detail

Zu jeder Etappe: Situation, Erkunden, Text im Entwurf, Grafik, Steuer-Aufgabe, Folgen, Wortspeicher, Werkzeugkasten, Check.
Kennzeichnung im Check: **Stufe 1** Informationen entnehmen, **Stufe 2** Zusammenhänge herstellen, **Stufe 3** eine Schlussfolgerung ziehen. „A2“ heißt Absatz 2, „G3“ heißt Zeile 3 der Grafik. Die richtige Antwort steht jeweils zuerst (im Spiel wird gemischt).

### Etappe 1: Start („Countdown auf der Startrampe“)

**Textsorte:** Anleitung mit Reihenfolge (Start-Checkliste) und Sachtext.
**Leseanforderung:** Schritte und ihre Reihenfolge aus einer Anleitung entnehmen, Bedingungen beachten („warten, bis …“, „nie ohne …“).
**Aussicht im Frontfenster:** Startrampe mit Stahlturm, Kim auf der Plattform, blauer Himmel am Horizont.

**Ankunft:** Kim funkt: „Der Startcomputer hat einen Wackelkontakt. Die Startschritte musst du heute per Hand machen. Die Checkliste steht im Bordhandbuch.“

**Erkunden (2 nötige Aktionen):** Fach unter dem Sitz (Nehmen: Bordhandbuch), Lesepult am Steuerpult (Benutzen: Bordhandbuch, öffnet das Logbuch). Weitere Dinge: Fenster mit Kim (Gespräch), Funkgerät mit Selin, Helm, Herbert, LEO. Witzige Antworten bei unsinnigen Aktionen wie in Teil 1.

**Sachtext (Entwurf, ca. 108 Wörter): „Startklar für den Mars“**

1. Der Mars ist ein Nachbarplanet der Erde. Bisher war noch kein Mensch dort. Raumsonden und Roboter erforschen ihn aber schon seit vielen Jahren.
2. Erde und Mars kreisen auf verschiedenen Bahnen um die Sonne. Nur etwa alle 26 Monate stehen sie günstig zueinander. Dann braucht ein Raumschiff für den Flug am wenigsten Treibstoff. Fachleute nennen diese Zeit ein Startfenster.
3. Die Reise zum Mars dauert etwa sieben Monate. Vor dem Start prüft die Crew das Raumschiff ganz genau. Dabei hilft eine Checkliste. Sie zeigt alle Schritte in der richtigen Reihenfolge.
4. Eine Checkliste liest man Schritt für Schritt. Man darf keinen Schritt auslassen und nichts vertauschen. Sonst kann beim Start etwas schiefgehen.

**Grafik: Start-Checkliste** (Klemmbrett mit nummerierten Schritten und Kästchen zum Abhaken)

1. Helm aufsetzen und Gurt schließen.
2. Bordstrom einschalten. Warten, bis die Anzeige grün leuchtet.
3. Treibstoffpumpen einschalten.
4. Funkgerät einschalten und die Startfreigabe abwarten.
5. Triebwerke zünden.

Achtung: Triebwerke nie ohne Startfreigabe der Bodenstation zünden!

**Steuer-Aufgabe „Schalterpult“:** Sechs große Kippschalter in gemischter Anordnung: Helm und Gurt, Bordstrom, Treibstoffpumpen, Funkgerät, Triebwerke, Bordmusik. Das Kind schaltet in der richtigen Reihenfolge.
Nach „Bordstrom“ leuchtet die Anzeige zuerst gelb („startet“) und nach etwa 2 Sekunden grün. Nach „Funkgerät“ meldet Selin nach etwa 2 Sekunden „Startfreigabe!“. Das ist kein Zeitdruck: Wer wartet, macht alles richtig. Wer zu früh weiterschaltet, hat die Bedingung überlesen.

* Falscher Schalter oder zu früh: Treibstoff sinkt um ein Feld. LEO: „Stopp! Schau in der Checkliste in Schritt 2 nach.“ (immer der Schritt, der als Nächstes dran war). Die Schalter springen zurück auf den letzten richtigen Stand.
* „Bordmusik“: kostet nichts. LEO: „Musik steht nicht auf der Checkliste. Später vielleicht!“
* Tipps von LEO: (1) „Schau in die Start-Checkliste. Welcher Schritt kommt zuerst?“ (2) „Nach Helm und Gurt kommt der Bordstrom. Warte, bis die Anzeige grün ist.“ (3) „Die Reihenfolge: Helm und Gurt, Bordstrom, Pumpen, Funkgerät, Triebwerke.“

**Folgen:** Countdown 3, 2, 1, die Rakete hebt ab, im Fenster wird die Erde kleiner (bei reduzierter Bewegung ein Standbild).
**Echt oder Spiel?** „Übrigens: Bei echten Raketen zündet ein Computer die Triebwerke. Im Spiel darfst du das selbst machen. Und bisher war noch kein Mensch auf dem Mars, das hast du in Absatz 1 gelesen.“

**Wortspeicher:** Raumsonde, Startfenster, Treibstoff, Crew, Checkliste.
**Werkzeugkasten (Tipps):** Überfliegen: „Lies die Überschrift und den ersten Satz jedes Absatzes. Dann weißt du: Es geht um den Weg zum Mars und um die Checkliste.“ Fragen stellen: „Frag die Checkliste: Was kommt zuerst? Was darf ich nie tun?“ Wörter klären: „Startfenster wird im Satz davor erklärt.“ Markieren: „Bei einer Anleitung sind die Zahlen der Schritte das Wichtigste.“ Zusammenfassen: „Ein Satz reicht: Vor dem Start arbeitet die Crew die Checkliste Schritt für Schritt ab.“

**Etappen-Check (Pool):**

| Stufe | Ort | Frage | richtig | falsch | falsch |
|---|---|---|---|---|---|
| 1 | A3 | Wie lange dauert die Reise zum Mars? | etwa sieben Monate | etwa sieben Tage | etwa 26 Monate |
| 1 | G2 | Was machst du direkt nach dem Einschalten des Bordstroms? | Warten, bis die Anzeige grün leuchtet. | Die Triebwerke zünden. | Den Helm absetzen. |
| 2 | A2 | Warum fliegt man nur etwa alle 26 Monate zum Mars? | Dann stehen Erde und Mars günstig, und das Schiff braucht am wenigsten Treibstoff. | Dann ist auf dem Mars Sommer. | Dann scheint die Sonne nicht so hell. |
| 2 | A3 | Wozu braucht die Crew eine Checkliste? | Sie zeigt alle Schritte in der richtigen Reihenfolge. | Sie zeigt den Weg zum Mars. | Sie erklärt, wie der Mars aussieht. |
| 3 | G (Achtung) | Die Bodenstation hat noch keine Startfreigabe gemeldet. Was folgt daraus? | Du darfst die Triebwerke noch nicht zünden. | Du kannst sofort starten. | Du musst den Helm wieder absetzen. |
| 3 | A1 | Stell dir vor, eine Crew landet wirklich auf dem Mars. Was wäre daran besonders? | Sie wären die ersten Menschen auf dem Mars. | Sie wären die ersten Roboter auf dem Mars. | Sie wären die ersten Menschen im Weltall. |

### Etappe 2: Sonnensturm

**Textsorte:** Funkspruch (Anweisung mit Signalwörtern für die Reihenfolge) und Sachtext.
**Leseanforderung:** Reihenfolge aus Signalwörtern erschließen („zuerst“, „danach“, „erst, wenn“), auch wenn die Sätze nicht in zeitlicher Reihenfolge stehen. Ursache und Wirkung verstehen.
**Aussicht:** dunkles All, rechts die Sonne mit einem hellen Ausbruch, leuchtende Teilchen funkeln auf das Fenster zu.

**Ankunft:** „Drei Wochen nach dem Start“ (Einblendung). Eine gelbe Warnlampe blinkt, LEO macht sein Warn-Gesicht: „Die Bodenstation will uns etwas sagen, aber das Funkgerät knistert so laut!“

**Erkunden (2 nötige Aktionen):** LEO (Sprechen: LEO leiht dir sein Headset), Funkgerät (Benutzen: Headset, Selins Funkspruch kommt klar an und öffnet das Logbuch). Weitere Dinge: Warnlampe, Fenster mit funkelnden Teilchen, Tür zum Schutzraum, Vorratsschrank, Herbert.

**Sachtext (Entwurf, ca. 115 Wörter): „Wenn die Sonne stürmt“**

1. Die Sonne ist eine riesige Kugel aus heißem Gas. Manchmal gibt es auf ihr gewaltige Ausbrüche. Dabei schleudert sie Wolken aus winzigen Teilchen ins Weltall. Das nennt man einen Sonnensturm.
2. Die Teilchen sind sehr schnell und tragen viel Energie. Man spricht deshalb von Strahlung. Sie kann Menschen krank machen und Computer stören.
3. Auf der Erde sind wir gut geschützt. Das Magnetfeld der Erde lenkt die meisten Teilchen ab, wie ein unsichtbarer Schirm. Manche Teilchen bringen hoch oben die Luft zum Leuchten. Dann sieht man Polarlichter.
4. Im Weltall fehlt dieser Schutz. Deshalb richtet sich die Crew bei einem Sonnensturm einen Schutzraum ein. Wasser, Essen und andere Vorräte an den Wänden halten einen Teil der Strahlung ab.

**Grafik: Funkspruch** (Funkzettel mit Kopfzeile „Bodenstation an Lese-Raumschiff“, Uhrzeit, nummerierte Zeilen)

1. Achtung, hier spricht Selin! Ein Sonnensturm kommt auf euch zu.
2. Geht erst in den Schutzraum, wenn alles vorbereitet ist.
3. Schaltet zuerst die empfindlichen Geräte in den Schlafmodus.
4. Packt danach die Wassersäcke und Vorratstaschen an die Wände des Schutzraums.
5. Lasst das Funkgerät an. So hört ihr unsere Entwarnung.
6. Ende.

**Steuer-Aufgabe „Schutzplan“:** Fünf Karten mit Maßnahmen: „Geräte in den Schlafmodus schalten“, „Wassersäcke und Vorräte an die Wände packen“, „In den Schutzraum gehen“, „Funkgerät ausschalten“, „Kekse essen“. Das Kind tippt drei Karten in der richtigen Reihenfolge in die Felder 1, 2, 3 (antippen statt ziehen, damit es auf allen Geräten geht, Antippen eines Feldes leert es wieder). Dann „Schutzplan ausführen“.

* Falsch: Schild sinkt um ein Feld, im Fenster blitzt es kurz. LEO nennt die Zeile: „Lies Zeile 3: Was steht dort ganz vorne?“ oder bei „Funkgerät ausschalten“: „Lies Zeile 5.“
* „Kekse essen“: kostet nichts. LEO: „Später! Erst kommt der Schutz.“
* Tipps: (1) „Achte im Funkspruch auf die Wörter zuerst, danach und erst.“ (2) „Zeile 3 sagt, was zuerst kommt. Zeile 4 sagt, was danach kommt.“ (3) „Erst Geräte in den Schlafmodus, dann Wassersäcke an die Wände, zuletzt in den Schutzraum.“

**Folgen:** Das Cockpit wird abgedunkelt, die Kinder sehen den Schutzraum mit gestapelten Säcken, draußen funkelt der Sturm. Nach einem Moment funkt Selin die Entwarnung, der Schild bleibt stabil.
**Echt oder Spiel?** Nicht nötig, der Schutzraum aus Vorräten entspricht dem Plan der NASA für das Orion-Raumschiff (siehe FAKTEN.md).

**Wortspeicher:** Ausbruch, Strahlung, Magnetfeld, Polarlichter, Schlafmodus, Entwarnung.
**Werkzeugkasten:** Überfliegen: „Überschrift und erste Sätze sagen dir: Es geht um Sonnenstürme und um Schutz.“ Fragen stellen: „Frag den Funkspruch: Was zuerst? Was danach? Was zuletzt?“ Wörter klären: „Strahlung wird im Satz davor erklärt.“ Markieren: „Die Wörter zuerst, danach und erst zeigen die Reihenfolge.“ Zusammenfassen: „Ein Sonnensturm schickt gefährliche Teilchen. Im Weltall schützt ein Schutzraum.“

**Etappen-Check (Pool):**

| Stufe | Ort | Frage | richtig | falsch | falsch |
|---|---|---|---|---|---|
| 1 | A1 | Was schleudert die Sonne bei einem Sonnensturm ins Weltall? | Wolken aus winzigen Teilchen | große Gesteinsbrocken | heißes Wasser |
| 1 | G3 | Was soll die Crew laut Funkspruch zuerst tun? | die empfindlichen Geräte in den Schlafmodus schalten | in den Schutzraum gehen | das Funkgerät ausschalten |
| 2 | A3 | Warum sind wir auf der Erde gut geschützt? | Das Magnetfeld der Erde lenkt die meisten Teilchen ab. | Die Wolken fangen alle Teilchen auf. | Die Erde ist zu weit von der Sonne entfernt. |
| 2 | A4 | Warum packt die Crew Wassersäcke an die Wände des Schutzraums? | Wasser hält einen Teil der Strahlung ab. | Die Crew will dort baden. | So fliegt das Raumschiff schneller. |
| 3 | A3, A4 | Warum ist ein Sonnensturm für eine Crew im Weltall gefährlicher als für Kinder auf der Erde? | Im Weltall fehlt der Schutz durch das Magnetfeld. | Im Weltall ist es wärmer. | Kinder auf der Erde tragen Helme. |
| 3 | G5 | Warum soll das Funkgerät an bleiben? | Sonst hört die Crew nicht, wann die Gefahr vorbei ist. | Sonst geht der Strom aus. | Sonst wird das Funkgerät kalt. |

### Etappe 3: Funkstille

**Textsorte:** Sachtext und Säulendiagramm, dazu zwei Regeln aus dem Bordhandbuch.
**Leseanforderung:** Werte aus einem Diagramm ablesen, mit einer Aussage im Text verknüpfen (Hin- und Rückweg), daraus eine Entscheidung ableiten. Eine Regel anwenden.
**Aussicht:** tiefes All, die Erde nur noch ein kleiner blauer Punkt, vorne ein winziger roter Mars.

**Ankunft:** „Vier Monate nach dem Start.“ Alarmton, LEO staunt: „Der Kurs stimmt nicht mehr! Wir sollten die Bodenstation fragen.“

**Erkunden (2 nötige Aktionen):** Funkgerät (Sprechen: „Bodenstation, bitte kommen!“, es kommt keine Antwort, LEO: „Die Antwort ist unterwegs. Das kann dauern.“), Bordhandbuch im Fach (Nehmen und am Lesepult Benutzen, öffnet das Logbuch). Weitere Dinge: Datenbildschirm (Abstand und Abweichung), Fenster mit der kleinen Erde, Herbert.

**Sachtext (Entwurf, ca. 105 Wörter): „Warum die Antwort so lange dauert“**

1. Das Raumschiff hält über Funk Kontakt mit der Erde. Funksignale sind sehr schnell. Sie fliegen mit Lichtgeschwindigkeit, also etwa 300 000 Kilometer in einer Sekunde.
2. Doch der Weg zum Mars ist sehr weit. Erde und Mars kreisen auf verschiedenen Bahnen um die Sonne. Mal sind sie sich näher, mal sind sie weiter voneinander entfernt.
3. Ein Funkspruch braucht deshalb von der Erde zum Mars zwischen etwa 3 und 22 Minuten. Die Antwort braucht für den Rückweg noch einmal genauso lange.
4. In dieser Zeit kann viel passieren. Bei Gefahr kann die Crew nicht auf eine Antwort warten. Sie muss selbst entscheiden. Dabei helfen ihr die Daten im Bordcomputer.

**Grafik 1: Säulendiagramm „So lange braucht ein Funkspruch für einen Weg“** (Werte stehen auch als Zahl über jeder Säule und darunter als kleine Tabelle, damit niemand Säulenhöhen schätzen muss)

| Abstand zur Erde | 60 Mio. km | 100 Mio. km | 150 Mio. km | 200 Mio. km | 300 Mio. km | 400 Mio. km |
|---|---|---|---|---|---|---|
| Funkspruch braucht etwa | 3 Minuten | 6 Minuten | 8 Minuten | 11 Minuten | 17 Minuten | 22 Minuten |

**Grafik 2: Aus dem Bordhandbuch, Kurskorrektur**

* Regel 1: Eine Kursabweichung muss spätestens nach 10 Minuten korrigiert sein.
* Regel 2: Steuere in die Gegenrichtung. Für jedes Grad Abweichung gibst du 2 Sekunden Schub.

**Steuer-Aufgabe „Kurskorrektur“ in zwei Schritten.** Der Datenbildschirm zeigt: „Abstand zur Erde: 150 Millionen Kilometer. Kursabweichung: 3 Grad nach links.“

* Schritt A, Entscheidung: „Auf die Antwort der Bodenstation warten“ oder „Selbst korrigieren“. Richtig ist „Selbst korrigieren“: 8 Minuten hin und 8 Minuten zurück sind 16 Minuten, das ist mehr als 10 Minuten.
  Falsch („Warten“): Treibstoff sinkt um ein Feld („Die Abweichung wird größer. Das kostet Treibstoff.“), LEO: „Lies Absatz 3. Wie lange braucht die Antwort zurück?“
* Schritt B, Steuern: zwei große Richtungspfeile (links, rechts) und ein Regler für die Schubdauer (1 bis 10 Sekunden, mit Plus- und Minus-Knopf, also ohne feines Ziehen bedienbar). Richtig: rechts, 6 Sekunden.
  Falsch: Treibstoff sinkt um ein Feld, die Kursanzeige zeigt die neue Abweichung, LEO: „Lies Regel 2 im Bordhandbuch.“
* Tipps Schritt A: (1) „Wie weit ist die Erde weg? Schau dann ins Diagramm.“ (2) „Bei 150 Millionen Kilometern braucht ein Funkspruch etwa 8 Minuten. Und die Antwort zurück?“ (3) „8 plus 8 sind 16 Minuten. Das ist mehr als 10 Minuten. Du musst selbst steuern.“
  Tipps Schritt B: (1) „Lies Regel 2 im Bordhandbuch.“ (2) „Das Schiff weicht nach links ab. Die Gegenrichtung ist rechts.“ (3) „Nach rechts steuern, 3 Grad mal 2 Sekunden sind 6 Sekunden Schub.“

**Folgen:** Die Kursanzeige springt auf „0 Grad, Kurs stimmt“, im Fenster rückt der Mars in die Mitte. Etwas später kommt Selins Antwort an: „Hier Bodenstation. Ihr habt alles richtig gemacht!“ (zeigt die Verzögerung).
**Echt oder Spiel?** „Echte Kurskorrekturen berechnen Fachleute und Computer sehr genau. Die Regeln aus unserem Bordhandbuch sind für das Spiel ausgedacht. Dass Funksprüche Minuten brauchen, stimmt aber wirklich.“

**Wortspeicher:** Funkspruch, Lichtgeschwindigkeit, Bordcomputer, Abweichung, Schub.
**Werkzeugkasten:** Überfliegen: „Lies zuerst die Überschrift des Diagramms und die Beschriftungen.“ Fragen stellen: „Frag dich: Wie lange dauert es, bis eine Antwort zurück ist?“ Wörter klären: „Lichtgeschwindigkeit wird im selben Satz erklärt, gleich nach dem Wort also.“ Markieren: „Such im Diagramm die Säule für 150 Millionen Kilometer.“ Zusammenfassen: „Funksprüche zum Mars brauchen Minuten. Darum muss die Crew oft selbst entscheiden.“

**Etappen-Check (Pool):**

| Stufe | Ort | Frage | richtig | falsch | falsch |
|---|---|---|---|---|---|
| 1 | A1 | Wie schnell sind Funksignale? | etwa 300 000 Kilometer in einer Sekunde | etwa 300 Kilometer in einer Stunde | etwa so schnell wie ein Flugzeug |
| 1 | G1 | Wie lange braucht ein Funkspruch bei einem Abstand von 400 Millionen Kilometern? | etwa 22 Minuten | etwa 3 Minuten | etwa 400 Minuten |
| 2 | A2 | Warum braucht ein Funkspruch zum Mars nicht immer gleich lange? | Erde und Mars sind mal näher und mal weiter voneinander entfernt. | Funksignale werden nachts langsamer. | Die Bodenstation spricht mal schneller und mal langsamer. |
| 2 | G1 | Was zeigt das Diagramm? | Je weiter das Raumschiff weg ist, desto länger braucht der Funkspruch. | Je weiter das Raumschiff weg ist, desto schneller ist der Funkspruch. | Ein Funkspruch braucht immer 8 Minuten. |
| 3 | A3, G1 | Das Raumschiff ist 100 Millionen Kilometer von der Erde entfernt. Wie lange dauert es, bis die Antwort auf eine Frage zurück ist? | etwa 12 Minuten | etwa 6 Minuten | etwa 100 Minuten |
| 3 | A3, A4 | Warum muss die Crew bei Gefahr selbst entscheiden? | Eine Antwort von der Erde käme zu spät. | Die Bodenstation ist nachts geschlossen. | Funkgeräte funktionieren im Weltall nicht. |

### Etappe 4: Landung

**Textsorte:** Sachtext und Karte mit Legende.
**Leseanforderung:** Mehrere Bedingungen aus dem Text sammeln und auf einer Karte prüfen (Ausschlussverfahren), Reihenfolge aus einem Sachtext entnehmen.
**Aussicht:** Der rote Mars füllt das ganze Fenster, man erkennt Krater und eine Schlucht.

**Ankunft:** „Sieben Monate nach dem Start.“ Dr. Rana funkt von der Station „Rote Düne“: „Willkommen am Mars! Sucht euch einen sicheren Landeplatz. Ich komme dann mit dem Rover zu euch.“

**Erkunden (2 nötige Aktionen):** Kartenfach (Nehmen: Landekarte), Datenbildschirm (Benutzen: Landekarte, die Karte erscheint im Bordcomputer und das Logbuch öffnet sich). Weitere Dinge: Funkgerät mit Dr. Rana, Fenster mit Mars, Herbert.

**Sachtext (Entwurf, ca. 130 Wörter): „Landung auf dem roten Planeten“**

1. Der Mars ist etwa halb so groß wie die Erde. Er sieht rot aus, weil in seinem Staub viel gerostetes Eisen steckt. Es gibt dort hohe Berge und tiefe Schluchten. Der Vulkan Olympus Mons ist etwa 25 Kilometer hoch, so hoch wie kein anderer bekannter Vulkan.
2. Die Luft auf dem Mars ist sehr dünn. Sie besteht vor allem aus Kohlenstoffdioxid. Ein Fallschirm allein kann ein Raumschiff darum nicht genug abbremsen.
3. Die Landung hat deshalb drei Schritte. Zuerst bremst der Hitzeschild in der Luft und schützt vor der Hitze. Dann öffnet sich der Fallschirm. Zum Schluss zünden die Bremsraketen.
4. Ein guter Landeplatz ist flach und hat wenige große Steine. Schluchten und Berghänge sind gefährlich. Außerdem sollte der Platz möglichst tief liegen. Dort ist mehr Luft über dem Boden, und der Fallschirm bremst besser.

**Grafik: Landekarte** (ausgedachte Landezone, keine echten Ortsnamen; Symbole und Beschriftungen, nie nur Farbe)

| Platz | Gelände | Große Steine | Lage |
|---|---|---|---|
| A | Hochebene, flach | wenige | sehr hoch |
| B | Schlucht mit steilen Wänden | einige | sehr tief |
| C | Ebene, flach | wenige | tief |
| D | Steinfeld, flach | sehr viele | tief |

**Steuer-Aufgabe „Landeanflug“ in zwei Schritten:**

* Schritt A: Landeplatz auf der Karte antippen (jeder Platz ist ein großer Knopf mit Buchstabe und Kurzbeschreibung), dann „Landeplatz bestätigen“. Richtig: C.
  Falsch: Treibstoff sinkt um ein Feld („Neuer Anflug kostet Treibstoff“), LEO nennt die Bedingung: bei A „Lies den letzten Teil von Absatz 4: Wo ist mehr Luft?“, bei B „Absatz 4, Satz 2“, bei D „Absatz 4, Satz 1“.
* Schritt B: drei Knöpfe in gemischter Anordnung (Hitzeschild, Fallschirm, Bremsraketen), Höhenanzeige läuft schrittweise herunter. Richtig: Hitzeschild, Fallschirm, Bremsraketen.
  Falsch: Schild sinkt um ein Feld, LEO: „Lies Absatz 3. Was kommt zuerst?“
* Tipps A: (1) „Lies Absatz 4: Wie ist ein guter Landeplatz?“ (2) „Flach, wenige große Steine, tief. Prüfe jeden Platz auf der Karte.“ (3) „Nur Platz C ist flach, hat wenige Steine und liegt tief.“
  Tipps B: (1) „Lies Absatz 3.“ (2) „Zuerst kommt der Hitzeschild.“ (3) „Hitzeschild, Fallschirm, Bremsraketen.“

**Folgen:** Landeanimation: Glühen am Hitzeschild, Fallschirm, Bremsflammen, eine Staubwolke, dann Stille. LEO jubelt.
**Echt oder Spiel?** „Echte Mars-Landungen steuert der Bordcomputer ganz allein. Ein Funkspruch von der Erde käme viel zu spät, das weißt du aus Etappe 3.“

**Wortspeicher:** Vulkan, Schlucht, Kohlenstoffdioxid, Hitzeschild, Bremsraketen.
**Werkzeugkasten:** Überfliegen: „Absatz 3 und 4 sind für die Landung am wichtigsten.“ Fragen stellen: „Frag dich: Welcher Platz erfüllt alle Bedingungen?“ Wörter klären: „Beim Hitzeschild steht im Satz, was er tut.“ Markieren: „Merk dir drei Merkmale: flach, wenige Steine, tief.“ Zusammenfassen: „Die Luft ist dünn. Darum landet man in drei Schritten auf einem flachen, tief gelegenen Platz.“

**Etappen-Check (Pool):**

| Stufe | Ort | Frage | richtig | falsch | falsch |
|---|---|---|---|---|---|
| 1 | A2 | Woraus besteht die Luft auf dem Mars vor allem? | aus Kohlenstoffdioxid | aus Sauerstoff | aus Wasserdampf |
| 1 | A1 | Wie hoch ist der Vulkan Olympus Mons? | etwa 25 Kilometer | etwa 25 Meter | etwa 2500 Kilometer |
| 2 | A1 | Warum sieht der Mars rot aus? | In seinem Staub steckt viel gerostetes Eisen. | Auf dem Mars ist es sehr heiß. | Die Sonne färbt ihn rot. |
| 2 | A2, A3 | Warum braucht ein Raumschiff auf dem Mars Bremsraketen? | Die Luft ist so dünn, dass der Fallschirm allein nicht genug bremst. | Auf dem Mars gibt es keinen Boden. | Bremsraketen machen das Schiff leichter. |
| 3 | A4, Karte | Platz D ist flach und liegt tief. Warum ist er trotzdem keine gute Wahl? | Dort liegen sehr viele große Steine. | Dort ist es zu dunkel. | Dort gibt es zu viel Luft. |
| 3 | A4, Karte | Platz A ist flach, liegt aber sehr hoch. Warum ist das ein Problem? | Dort ist weniger Luft, und der Fallschirm bremst schlechter. | Dort ist der Boden zu weich. | Dort ist der Mars nicht rot. |

### Finale: Ankunft auf dem Mars

Szene auf der Mars-Oberfläche: gelandetes Raumschiff, die Staubwolke hat sich gelegt, Dr. Rana kommt mit dem Rover, LEO jubelt.
LEO fasst zusammen, welche Texte die Kinder gelesen haben (Checkliste, Funkspruch, Diagramm, Karte, vier Sachtexte).
Titelwahl „Mars-Pilotin“, „Mars-Pilot“ oder „Mars-Pilot/in“, dann Urkunde im Mars-Look (Rahmen in Rost und Sand, kleiner Mars und gelandetes Schiff, Name, Titel, die vier Etappen mit Textsorte, Datum, Speichercode, Unterschrift von LEO und Dr. Rana). Druckansicht nur mit der Urkunde.

## 5. Grafik und Design

### Farbwelt

| Rolle | Farbe | Verwendung |
|---|---|---|
| Hintergrund | Nachtblau #0a1230, Paneele #15214a | Weltraum, Cockpit-Verkleidung |
| Mars-Akzente | Rostrot #c4501f, Orange #f08a3c, Sandbraun #d9a56b | Ränder, Überschriften-Akzente, Route, Urkunde |
| Warnung | Gelb #ffd166 mit Ausrufezeichen-Symbol | Warnlampe, Hinweise |
| Erfolg | Grün #8ff0b0 mit Häkchen | richtige Antworten, Anzeige „grün“ |
| Fehler | Hellrot #ffc4ba mit Kreuz | falsche Antworten |
| Papier | #fffaf0 mit Schrift #1b2236 | Lesetexte, Grafiken im Logbuch |

Alle Kombinationen werden auf mindestens 4,5 : 1 (WCAG AA) geprüft. Zustände stehen immer zusätzlich als Text oder Symbol da (zum Beispiel „Schild 3 von 5“, Häkchen, Schloss).

### Skizze der Cockpit-Szene

```
┌───────────────────────────────────────────────────────────────────┐
│ Lese-Raumschiff 2 · Mia          [Wortspeicher] [Rucksack] [Route] │
│ Erde ●━━━ Start ━━━ Sonnensturm ━━━ Funkstille ━━━ Mars   (Schiff ▶)│
├───────────────────────────────────────────────────────────────────┤
│   ╭───────────────────── FRONTFENSTER ─────────────────────╮      │
│   │  Aussicht je Etappe: Startrampe, Sonnensturm mit        │      │
│   │  funkelnden Teilchen, tiefes All mit kleiner Erde,      │      │
│   │  roter Mars beim Anflug                                 │      │
│   │        [Fenster]                    [Kim / Mars]        │      │
│   ╰─────────────────────────────────────────────────────────╯      │
│ ┌─────────────────────────── STEUERPULT ─────────────────────────┐ │
│ │ SCHILD ▮▮▮▮▯ 4/5   TREIBSTOFF ▮▮▮▮▮ 5/5   ┌Datenschirm┐  LEO  │ │
│ │ [Funkgerät]  [Lesepult/Bordhandbuch]  [Fach]  └──────────┘ Herbert│ │
│ └────────────────────────────────────────────────────────────────┘ │
│ Rechts daneben (Tablet quer, PC) oder darunter (Handy):            │
│ Erzählkasten · Aktionen (Ansehen, Nehmen, Sprechen, Benutzen)      │
│ Rucksack · [Tipp von LEO] · [Weiter]                               │
└───────────────────────────────────────────────────────────────────┘
```

* **Frontfenster** (oberes Drittel der Szene): großer abgerundeter Rahmen mit Nieten und Streben. Die Aussicht ist je Etappe ein eigenes SVG.
* **Steuerpult** (unteres Drittel): schräg gezeichnete Konsole mit den Anzeigen für Schild und Treibstoff (je 5 Felder, Zahl daneben), einem Datenbildschirm, Funkgerät, Lesepult, Fach und LEO auf seinem Platz. In den Erkunden-Szenen sind diese Dinge antippbar wie in Teil 1 (Namen stehen immer sichtbar im Bild, mindestens 44 Pixel groß).
* **Steuer-Aufgaben** erscheinen als eigenes großes „Pult“ unter dem Fenster: dunkle Konsole, darauf helle, große Bedienelemente (Kippschalter mit Beschriftung und Zustand „aus“/„an“ als Text, Karten, Pfeile, Plus-Minus-Regler, Kartenknöpfe).
* **Bildschirme im Cockpit** zeigen Daten im Bordcomputer-Stil (dunkler Grund, helle Schrift in Mono-Systemschrift). **Der eigentliche Lesetext bleibt auf hellem Papier.**
* **Fortschrittsleiste:** fünf Stationen „Erde, Start, Sonnensturm, Funkstille, Mars“, das Raumschiff-Symbol steht bei der aktuellen Etappe, geschaffte Stationen mit Häkchen, gesperrte mit Schloss, immer auch als Text.
* **Hub „Flugroute“** statt der Sternenkarte: vier Etappen-Karten und das Finale, Knöpfe „Mein Speichercode“, „Wortspeicher“, „Profil wechseln“.
* **Logbuch:** wie Teil 1 (Papier, nummerierte Absätze, Schrift mindestens 20 px auf dem Handy, Zeilenlänge höchstens etwa 65 Zeichen). Neu: schwierige Wörter sind gepunktet unterstrichen und antippbar, neben jedem Absatz ein Lautsprecher-Knopf (nur wenn Vorlesen möglich ist), darunter die Grafik.
* **Diskontinuierliche Texte** als HTML (Checkliste, Funkzettel, Tabellen) oder SVG (Diagramm, Karte), immer mit Text-Werten, nie nur über Farbe oder Höhe lesbar. Zeilen sind nummeriert, damit LEO sie benennen kann.
* **Animationen** sparsam und kurz: Raketenstart, funkelnde Sonnenteilchen, Kursanzeige, Landung mit Staubwolke, LEOs Antenne. Bei „reduzierte Bewegung“ alles aus (Standbilder).

## 6. Datenstruktur (`data.js`)

`data.js` setzt `window.MARS_DATA`. Alles, was Kinder lesen, steht dort. Kommentare in der Datei erklären jedes Feld.

```js
window.MARS_DATA = {
  version: 1,
  intro: ['Hallo, {name}! Erinnerst du dich an mich? …', …],
  figuren: { selin: { name: 'Selin', rolle: 'Funkerin der Bodenstation' }, … },
  etappen: [{
    id: 'start', nr: 1, name: 'Start', code: 'START',
    textsorte: 'Anleitung (Start-Checkliste) und Sachtext',
    leseanforderung: 'Schritte und ihre Reihenfolge aus einer Anleitung entnehmen',
    minuten: 10,
    aussicht: 'startrampe',
    ankunft: [['kim', 'Der Startcomputer hat einen Wackelkontakt. …'], ['leo', '…']],
    szene: { intro, goal, items, hotspots, dialogs, hints, solution },   // wie Teil 1
    text: {
      titel: 'Startklar für den Mars',
      absaetze: [['Der Mars ist ein Nachbarplanet der Erde.', '…'], …],   // Absätze als Satzlisten
      grafik: { art: 'checkliste', titel: 'Start-Checkliste', zeilen: ['Helm aufsetzen und Gurt schließen.', …], achtung: '…' }
    },
    woerter: [{ w: 'Startfenster', erklaerung: 'So heißt die Zeit, in der …' }, …],   // Wort genau so, wie es im Text steht
    werkzeuge: { ueberfliegen: '…', fragen: '…', klaeren: '…', markieren: '…', zusammenfassen: '…' },
    steuern: { art: 'schalter', auftrag: '…', schalter: [...], reihenfolge: [...], kosten: 'treibstoff', fehler: {...}, tipps: ['…', '…', '…'], erfolg: '…' },
    folge: { text: '…', animation: 'start' },
    echt: 'Übrigens: Bei echten Raketen …',
    check: [
      { id: 'st1', stufe: 1, wo: ['A3'], q: 'Wie lange dauert die Reise zum Mars?',
        options: [{ t: 'etwa sieben Monate', ok: true }, { t: 'etwa sieben Tage' }, { t: 'etwa 26 Monate' }] },
      …
    ]
  }, …]
};
```

* `wo`: Liste von Fundstellen. `A1` bis `A4` = Absatz, `G1` bis `Gn` = Zeile der Grafik. Das Spiel macht daraus LEOs Hinweis („Lies Absatz 3“, „Schau in der Start-Checkliste bei Schritt 2“) und markiert die Stelle im Logbuch gelb.
* `stufe`: 1 Informationen entnehmen, 2 Zusammenhänge herstellen, 3 Schlussfolgerung ziehen. Pro Stufe zwei Fragen.
* `rechnen: true` bei Fragen, deren richtige Zahl im Text nicht wörtlich steht (zum Beispiel 6 plus 6 Minuten). Nur dort entfällt die automatische Zahlenprüfung.
* Steuer-Arten: `schalter` (Etappe 1), `reihenfolge` (Etappe 2), `kurs` (Etappe 3), `landung` (Etappe 4). Jede Art hat ihre Felder für richtige Lösung, Fehlermeldungen mit Fundstelle und drei Tipps.

Speicherstand in `localStorage` unter **`leseRaumschiff2.v1`** (immer in try/catch, sonst nur im Arbeitsspeicher):

```js
{ v: 1, settings: { vorlesen: true },
  profiles: [{ id, name, passed: 0..4, lastCode: 'FUNK-4K7' | null, unlockedAll: false,
               introSeen: true, title: 'Mars-Pilotin' | …, finishedAt: '2026-12-01',
               woerter: ['Startfenster', 'Strahlung'] }] }
```

Schild und Treibstoff werden nicht gespeichert: Jede Etappe beginnt mit vollen Anzeigen.

## 7. Technik

* **Speichercode:** Format `ETAPPE-XYZ`, Präfixe `START`, `SONNE`, `FUNK`, `MARS` (zuletzt geschaffte Etappe, `MARS` = alles geschafft). Höchstens 9 Zeichen. Verfahren wie Teil 1: Zeichen ohne Verwechslungsgefahr, ein Zufallszeichen, zwei Prüfzeichen, die von der Etappe abhängen. Damit ändert sich auch die Endung mit jeder Etappe (`START-4K7` wird nicht einfach zu `MARS-4K7`). Ein falsch abgeschriebenes Zeichen, eine Vertauschung und ein ausgetauschter Etappenname werden immer erkannt.
  Gibt ein Kind einen Code aus Teil 1 ein (zum Beispiel `VENUS-6EY`), erklärt LEO freundlich, dass das ein Code aus dem ersten Teil ist.
* **Vorlesefunktion:** ja, mit Einschränkung. Die Sprachausgabe des Browsers (`speechSynthesis`) ist keine Datenabfrage im Sinne der Content-Security-Policy, die CSP bleibt unverändert. Manche Browser bieten aber Online-Stimmen an (zum Beispiel „Google Deutsch“ in Chrome oder „Online (Natural)“-Stimmen in Edge), die den Text an einen Server schicken. Deshalb nutzt das Spiel **nur Stimmen mit `localService === true`** und deutscher Sprache. Gibt es keine solche Stimme, erscheint kein Vorlese-Knopf. Die Lehrkraft kann das Vorlesen im Lehrkräftebereich für das Gerät abschalten. Begründung in ENTSCHEIDUNGEN.md.
* **Lehrkräftebereich** (Code `LEHRER`): Erklärung, Übersicht der Etappen mit Textsorte, Leseanforderung und geschätzter Dauer, Speichercode prüfen, alle Etappen für ein Profil freischalten (zählt nicht als geschafft), Vorlesen an oder aus, alle Profile auf dem Gerät zurücksetzen.
* **Kompatibilität:** wie Teil 1 (kein `<dialog>`, keine sehr neuen JavaScript-Funktionen, `100vh` als Rückfall, kein Hover nötig, Tastaturbedienung, sichtbarer Fokusrahmen, große Schaltflächen ab 48 px, Bedienelemente in Szenen ab 44 px).

## 8. Tests

Playwright in Chromium und WebKit, Aufbau wie in Teil 1 (`tests/` mit kleinem Testserver).

**Datentests (`data.spec.js`):** 4 Etappen; je 6 Check-Fragen, davon je 2 pro Stufe, genau eine richtige Antwort, Position der richtigen Antwort variiert; Zahlen in richtigen Antworten stehen in der angegebenen Fundstelle (außer `rechnen: true`); Sachtexte 100 bis 150 Wörter in 3 bis 4 Absätzen; jedes Wortspeicher-Wort kommt im Text vor; Fundstellen `A…`/`G…` existieren; Steuer-Daten vollständig (Lösung, drei Tipps, Fehlermeldungen); Hotspots groß genug; keine Gedankenstriche in `index.html`, `data.js`, `README.md`, `FAKTEN.md`; Speichercode-Schema für alle 96 Codes (Tippfehler, Vertauschung, falscher Präfix).

**Spieltests (`game.spec.js`), das Skript spielt wie ein Kind:**

1. Seite lädt ohne Fehler, keine Netzwerkanfrage nach außen.
2. Profil anlegen, Intro, Flugroute, gesperrte Etappen.
3. Alle vier Etappen durchspielen (Erkunden, Lesen, Steuern, Check), jeder Speichercode setzt in einem frischen Browser genau den Stand fort, Finale, Titelwahl, Urkunde, Druckansicht.
4. Jede Steuer-Aufgabe zuerst falsch: Anzeige sinkt, LEO nennt die Fundstelle, nach vielen Fehlern bleibt die Anzeige bei 1 (kein Game Over), danach richtig lösen.
5. Jeder Check absichtlich nicht bestanden: Hinweis mit Fundstellen, Logbuch markiert, neuer Versuch mit anderen Fragen, nächste Etappe bleibt gesperrt.
6. Wortspeicher: Wort antippen, Erklärung, Wort landet im Wortspeicher, bleibt nach Neuladen erhalten.
7. Werkzeugkasten: alle fünf Werkzeuge zeigen den Tipp der aktuellen Etappe.
8. Vorlesen: mit nachgebauter lokaler Stimme erscheint der Knopf und spricht den Absatz, mit nur entfernten Stimmen erscheint kein Knopf, im Lehrkräftebereich abschaltbar.
9. Neuladen, blockierter Speicher, zwei Profile, falsche Codes, Code aus Teil 1, Lehrkräftebereich (wie Teil 1).
10. Reduzierte Bewegung: keine Animationen.

**Layouttests (`layout.spec.js`):** fünf Bildschirmgrößen (360, 375, 768, 1366, 1920 px Breite) mit Screenshots, kein seitliches Scrollen, alle Bedienelemente ab 44 px, Lesetext ab 18 px, Kontraste der Farbtokens.

Hinweis: Auf diesem Rechner ist nur ein altes Node.js vorhanden. Für die Tests würde ich wie bei Teil 1 eine portable Node-Version in einen temporären Ordner laden (ohne Installation) und Sie vorher um Zustimmung zum Herunterladen bitten.

## 9. Arbeitsschritte nach Ihrer Freigabe

1. Ordner für Teil 2 festlegen (eigenes Repository, zum Beispiel `lese-raumschiff-2`, damit Teil 1 unverändert bleibt).
2. `data.js` mit allen Texten, Szenen, Steuer-Aufgaben und Fragen.
3. `index.html`: Grundgerüst aus Teil 1 übernehmen und anpassen (Profile, Speichercode, Fenster, Lehrkräfte), dann Cockpit, Logbuch mit Wortspeicher und Vorlesen, die vier Steuer-Arten, Check, Finale, Urkunde.
4. Tests schreiben und in Prüfschleifen laufen lassen, Screenshots ansehen, Fehler beheben, Protokoll in `PRUEFPROTOKOLL.md`.
5. Inhaltliche Endkontrolle (Rechtschreibung, Zeichensetzung, Kommas statt Gedankenstrichen, Fakten gegen `FAKTEN.md`).
6. `README.md` für Lehrkräfte.
