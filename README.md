# Das Lese-Raumschiff 2: Kurs auf den Mars

Ein Lernspiel im Browser für die 5. Klasse (Deutsch). Die Kinder sitzen diesmal selbst am Steuer des Lese-Raumschiffs und fliegen mit dem Roboter LEO in vier Etappen von der Erde zum Mars. Unterwegs fällt immer wieder etwas aus, oder es droht Gefahr. Die Lösung steht jedes Mal in einem Text. Wer genau liest, steuert das Schiff sicher. Am Ende gibt es eine Urkunde als Mars-Pilotin oder Mars-Pilot.

Schwerpunkt ist das **sinnentnehmende Lesen von Sachtexten und diskontinuierlichen Texten**.

| Etappe | Situation | Textsorte | Was die Kinder steuern | Dauer |
|---|---|---|---|---|
| 1 Start | Countdown auf der Startrampe | Start-Checkliste (Anleitung) und Sachtext | sechs Schalter in der Reihenfolge der Checkliste, dabei auf die grüne Anzeige und die Startfreigabe warten | etwa 10 min |
| 2 Sonnensturm | Warnung der Bodenstation | Funkspruch und Sachtext | drei Schutzmaßnahmen in die richtige Reihenfolge bringen, eine Maßnahme widerspricht dem Funkspruch | etwa 10 min |
| 3 Funkstille | Die Antwort von der Erde dauert zu lange | Sachtext, Säulendiagramm, Regeln aus dem Bordhandbuch | entscheiden, ob man warten kann, dann Richtung und Schubdauer einstellen | etwa 11 min |
| 4 Landung | Anflug auf den Mars | Sachtext und Karte mit Legende | Landeplatz auf der Karte wählen, drei Landeschritte in der richtigen Reihenfolge auslösen | etwa 11 min |

**Geschätzte Spieldauer:** etwa 45 Minuten (eine Schulstunde) für durchschnittliche Leserinnen und Leser, mit Intro und Urkunde. Schnelle Leserinnen und Leser brauchen etwa 35 Minuten, langsame etwa 50 Minuten. Wer nicht fertig wird, macht in der nächsten Stunde mit dem Speichercode weiter.

**Ablauf jeder Etappe:**

1. Ankunft: Eine Figur oder LEO meldet das Problem.
2. Erkunden: Die Kinder tippen im Cockpit Dinge an, nehmen sie in den Rucksack und sprechen mit Figuren (höchstens zwei bis drei nötige Aktionen). So finden sie den Text.
3. Lesen: Sachtext auf hellem Papier mit nummerierten Absätzen, darunter die Grafik.
4. Steuern: Die richtige Einstellung ergibt sich nur aus dem Text.
5. Folgen: Falsche Entscheidungen kosten ein Feld Schild oder Treibstoff, die Anzeigen fallen aber nie unter 1. Es gibt kein Game Over. LEO nennt den Absatz oder die Zeile, in der die Lösung steht. Jede Etappe beginnt wieder mit vollen Anzeigen.
6. Kontroll-Check: 3 Fragen aus einem Pool von 6, je eine pro Anforderungsstufe (Informationen entnehmen, Zusammenhänge herstellen, Schlussfolgerung ziehen). Ab 2 richtigen Antworten ist die Etappe geschafft. Sonst markiert LEO die Fundstellen im Logbuch, und es gibt einen neuen Versuch mit anderen Fragen.
7. Speichercode.

**Hilfen für alle:** Tipp von LEO in drei immer deutlicheren Stufen, Logbuch jederzeit aufrufbar, Wortspeicher (schwierige Wörter antippen und erklärt bekommen), Lese-Werkzeugkasten mit den fünf Werkzeugen aus Teil 1 (freiwillig) und eine Vorlesefunktion, wenn das Gerät eine passende Stimme hat.

## Welche Dateien gehören auf GitHub?

**Hochladen (Pflicht):**

* `index.html`
* `data.js`

Beide Dateien müssen im selben Ordner liegen, sonst startet das Spiel nicht. Bitte nicht die `data.js` aus Teil 1 verwenden. Das Spiel erkennt eine Verwechslung und zeigt dann einen Hinweis.

**Darf mit hoch, muss aber nicht:** `README.md` (diese Anleitung).

**Nicht hochladen:**

* den Ordner `tests/` (automatische Tests, nur für die Entwicklung)
* `PLAN.md`, `PRUEFPROTOKOLL.md`, `ENTSCHEIDUNGEN.md`, `FAKTEN.md` (Arbeits- und Protokolldateien)

## Schritt für Schritt: Veröffentlichen mit GitHub Pages

1. **Anmelden:** Auf [github.com](https://github.com) mit dem Konto anmelden, in dem auch Teil 1 liegt.
2. **Neues Repository anlegen:** Oben rechts auf **+** und dann auf **New repository** klicken.
   * Bei **Repository name** zum Beispiel `lese-raumschiff-2` eintragen. Der Name taucht später im Link auf.
   * **Public** auswählen. Mit einem kostenlosen Konto funktioniert GitHub Pages nur bei öffentlichen Repositorys. Im Spiel stehen keine persönlichen Daten.
   * Unten auf **Create repository** klicken.
3. **Dateien hochladen:** Auf den Link **uploading an existing file** klicken, `index.html` und `data.js` in das Feld ziehen und unten auf **Commit changes** klicken.
4. **GitHub Pages einschalten:** **Settings**, dann links **Pages**. Bei **Source** die Einstellung **Deploy from a branch** wählen, bei **Branch** `main` und `/ (root)`, dann **Save**.
5. **Warten:** Nach ein bis zwei Minuten die Seite neu laden. Oben steht dann „Your site is live at …“. Der Link sieht so aus: `https://IHR-BENUTZERNAME.github.io/lese-raumschiff-2/`
6. **Link prüfen:** Den Link öffnen, ein Testprofil anlegen und die erste Etappe anspielen, am besten auch auf einem Tablet oder Handy. Danach das Testprofil wieder löschen.

**Teil 1 und Teil 2 auf demselben Gerät:** Beide Spiele liegen unter derselben Adresse `IHR-BENUTZERNAME.github.io` und teilen sich deshalb den Speicher des Browsers. Teil 2 speichert unter einem eigenen Namen. Die Profile der beiden Spiele stören sich also nicht.

**Später etwas ändern:** Die geänderte Datei über **Add file** und **Upload files** noch einmal hochladen. Eine Datei mit gleichem Namen wird ersetzt. Nach ein bis zwei Minuten ist die neue Fassung online.

## Link in itslearning einbinden

1. Im itslearning-Kurs zu den **Ressourcen** (oder in den gewünschten Plan oder Ordner) gehen.
2. Über **Hinzufügen** (je nach Version auch **Element hinzufügen** oder **Neu**) einen **Link** beziehungsweise **Weblink** anlegen.
3. Den GitHub-Pages-Link einfügen und einen Titel vergeben, zum Beispiel „Das Lese-Raumschiff 2“.
4. Wenn es die Option gibt: **in neuem Fenster öffnen** auswählen.

Bitte das Spiel nicht als eingebetteten Rahmen (iframe) in eine itslearning-Seite einbauen. Viele Browser, vor allem Safari auf iPad und iPhone, erlauben eingebetteten Seiten kein dauerhaftes Speichern. Das Spiel funktioniert dann zwar, der Fortschritt hält aber nur über den Speichercode.

## QR-Code erstellen

* **Chrome oder Edge am Computer:** Die Spielseite öffnen, mit der rechten Maustaste auf eine freie Stelle klicken und **QR-Code für diese Seite erstellen** wählen (in Chrome auch über das Teilen-Symbol in der Adresszeile). Den QR-Code herunterladen.
* Den QR-Code ausdrucken, ins Arbeitsblatt kopieren oder am Beamer zeigen.
* Online-Generatoren funktionieren auch. Der Link enthält keine persönlichen Daten.

## So funktioniert der Speichercode (bitte lesen)

Das Spiel speichert den Fortschritt im Browser des Geräts. Das ist bequem, aber nicht sicher genug: Kinder wechseln Geräte, teilen sich Tablets, und Safari auf iPhone und iPad löscht gespeicherte Daten einer Webseite, wenn sie einige Tage nicht besucht wurde. Deshalb gibt es den **Speichercode**.

* Nach jeder geschafften Etappe zeigt LEO einen Code, zum Beispiel `SONNE-4K7`. Vorne steht die zuletzt geschaffte Etappe: `START` (Etappe 1), `SONNE` (Etappe 2), `FUNK` (Etappe 3), `MARS` (alles geschafft).
* Die drei Zeichen hinten ändern sich mit jeder Etappe. So kann niemand aus `START-…` einfach `MARS-…` machen.
* **Die Kinder schreiben den Code ins Heft**, am besten immer an dieselbe Stelle und mit Datum. Auf der Flugroute zeigt **Mein Speichercode** ihn jederzeit noch einmal.
* **Weiterspielen auf einem anderen Gerät:** Auf der Startseite **Ich habe einen Speichercode** antippen, den Code eingeben und den Vornamen eintragen. Der Name steckt nicht im Code.
* Groß- oder Kleinschreibung, Leerzeichen und Bindestrich sind egal. Im Code kommen nie 0, O, 1, I oder L vor.
* Ein falsch abgeschriebenes Zeichen erkennt das Spiel und bittet freundlich darum, noch einmal ins Heft zu schauen. Gibt ein Kind einen Code aus Teil 1 ein (zum Beispiel `VENUS-6EY`), erklärt LEO, dass hier ein Code aus Teil 2 gebraucht wird.
* Grenzen: Ein Kind kann den Code eines anderen Kindes abschreiben. Ohne Server lässt sich das nicht verhindern.

**Mehrere Kinder an einem Gerät:** Jedes Kind legt auf der Startseite ein eigenes Profil an. Gibt es einen Namen schon, schlägt das Spiel vor, den ersten Buchstaben des Nachnamens anzuhängen (zum Beispiel „Mia K.“).

## Bereich für Lehrkräfte

Unten auf der Startseite steht der unauffällige Link **Für Lehrkräfte**. Der Code lautet **LEHRER**. Das ist nur ein Schutz gegen versehentliches Öffnen durch Kinder, kein echter Passwortschutz.

Dort finden Sie:

* eine kurze Erklärung des Spiels und die geschätzte Spieldauer,
* die **Übersicht der Etappen** mit Textsorte, Leseanforderung, Ablauf und Dauer,
* **Speichercode prüfen:** zeigt, ob ein Code gültig ist und welche Etappen geschafft sind,
* **Vorlesen ein- oder ausschalten** für dieses Gerät, mit dem Hinweis, ob das Gerät eine passende Stimme hat,
* **Alle Etappen freischalten** für ein Profil, zum Beispiel zum Vorführen am Beamer (zählt nicht als geschafft, lässt sich wieder aufheben),
* **Alle Profile auf diesem Gerät zurücksetzen**, zum Beispiel für geteilte Tablets am Schuljahresende.

## Vorlesefunktion

Neben jedem Absatz und jeder Grafik kann ein Lautsprecher-Knopf erscheinen. Das Spiel nutzt dafür die Sprachausgabe des Geräts, aber **nur Stimmen, die auf dem Gerät selbst laufen**. Manche Browser bieten zusätzlich Online-Stimmen an, die den Text an einen Server schicken (zum Beispiel „Google Deutsch“ in Chrome). Diese Stimmen werden nie verwendet. Gibt es auf einem Gerät keine passende deutsche Stimme, erscheint einfach kein Lautsprecher-Knopf. Auf iPads, Windows-Rechnern und den meisten Android-Geräten ist eine deutsche Stimme normalerweise vorhanden.

## Datenschutz

* Das Spiel schickt keine Daten weg. Es gibt keine Anmeldung, keine Cookies, kein Tracking und keine Werbung. Schriften und Grafiken werden nicht von fremden Servern geladen. Eine eingebaute Sicherheitsregel (Content-Security-Policy) verbietet der Seite technisch jede Verbindung nach außen.
* Profile mit Vornamen, Fortschritt und Wortspeicher liegen nur im Browser des jeweiligen Geräts.
* Bitte lassen Sie die Kinder nur ihren Vornamen eingeben.
* Hinweis zum Hosting: Wie jeder Webserver speichert auch GitHub (GitHub Inc., USA) beim Aufruf der Seite technisch bedingt Verbindungsdaten wie die IP-Adresse. Bitte klären Sie mit der oder dem Datenschutzbeauftragten Ihrer Schule, ob GitHub Pages genutzt werden darf. Da das Spiel nur aus zwei Dateien besteht, kann es auch auf jedem anderen Webspace liegen, zum Beispiel auf einem Schulserver.

## Inhalte anpassen

Alle Texte, Szenen, Steuer-Aufgaben und Fragen stehen in `data.js`. Sie können die Datei mit einem einfachen Texteditor öffnen. Oben in der Datei steht eine kurze Anleitung. Das Wichtigste:

* Bitte die Anführungszeichen, Kommas und Klammern stehen lassen.
* Absätze sind Listen von Sätzen.
* Bei jeder Check-Frage ist genau eine Antwort mit `ok: true` markiert. `stufe` ist die Anforderungsstufe (1, 2 oder 3), pro Stufe gibt es zwei Fragen.
* `wo` nennt die Fundstelle: `A3` heißt Absatz 3, `C2` heißt Schritt 2 der Checkliste, `F4` Zeile 4 des Funkspruchs, `D3` die dritte Säule im Diagramm, `R2` Regel 2, `K4` Platz D auf der Landekarte. LEO nennt diese Stellen als Hinweis und markiert sie im Logbuch.
* Wörter im Wortspeicher müssen genau so eingetragen werden, wie sie im Text stehen (zum Beispiel „Schluchten“, nicht „Schlucht“).

Alle Zahlen und Fakten der Sachtexte stehen mit Quellen in `FAKTEN.md`.

## Automatische Tests (für Technikinteressierte)

Im Ordner `tests/` liegen Playwright-Tests, die das Spiel wie ein Kind durchspielen (Chromium und WebKit), dazu Datentests für `data.js` und Layouttests in fünf Bildschirmgrößen. Voraussetzung ist Node.js ab Version 18.

```powershell
cd tests
npm install
npx playwright install chromium webkit
npm test
```
