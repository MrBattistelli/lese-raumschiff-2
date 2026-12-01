/*
  Das Lese-Raumschiff 2, Kurs auf den Mars: alle Inhalte (Texte, Szenen, Steuer-Aufgaben, Fragen)
  Diese Datei gehört zusammen mit index.html in denselben Ordner.

  Hinweise zum Ändern:
  * Bitte Anführungszeichen ('), Kommas und Klammern stehen lassen.
  * Absätze sind Listen von Sätzen: ['Satz 1.', 'Satz 2.'].
  * Fundstellen (wo): A1 bis A4 = Absatz 1 bis 4 des Sachtexts.
    Grafiken haben ein Kürzel (kurz): C = Start-Checkliste, F = Funkspruch, D = Diagramm,
    R = Regeln aus dem Bordhandbuch, K = Landekarte. C2 heißt Schritt 2 der Checkliste,
    R2 heißt Regel 2, K4 heißt Platz D auf der Karte. Nur der Buchstabe (zum Beispiel D) heißt: die ganze Grafik.
  * Check-Fragen: stufe 1 = Informationen entnehmen, 2 = Zusammenhänge herstellen, 3 = Schlussfolgerung ziehen.
    Pro Stufe zwei Fragen. Bei jeder Frage ist genau eine Antwort mit ok: true markiert.
    rechnen: true steht bei Fragen, deren Zahl man ausrechnen muss (sie steht nicht wörtlich im Text).
  * Wortspeicher (woerter): Das Wort genau so eintragen, wie es im Text steht (gleiche Endung).
*/
window.MARS_DATA = {
  version: 1,

  intro: [
    'Hallo, {name}! Erinnerst du dich an mich? Ich bin LEO, der Bordroboter. Schau mal, ich habe jetzt ein Funk-Headset!',
    'Diesmal sitzt du am Steuer des Lese-Raumschiffs. Wir fliegen von der Erde zum Mars, in vier Etappen.',
    'Unterwegs fällt immer wieder etwas aus, oder es droht Gefahr. Die Lösung steht immer in einem Text. Wer genau liest, steuert das Schiff sicher.',
    'Nach jeder Etappe zeige ich dir einen Speichercode. Schreib ihn in dein Heft! Damit kannst du auf jedem Gerät weiterspielen.',
    'Übrigens: Unsere Reise ist ausgedacht. Was in den Sachtexten steht, stimmt aber wirklich.'
  ],

  figuren: {
    leo: { name: 'LEO', rolle: 'Bordroboter' },
    selin: { name: 'Selin', rolle: 'Funkerin der Bodenstation' },
    kim: { name: 'Kim', rolle: 'Technikerin an der Startrampe' },
    rana: { name: 'Dr. Rana', rolle: 'Forscherin in der Mars-Station Rote Düne' }
  },

  werkzeugNamen: {
    ueberfliegen: 'Überfliegen',
    fragen: 'Fragen stellen',
    klaeren: 'Wörter klären',
    markieren: 'Markieren',
    zusammenfassen: 'Zusammenfassen'
  },

  etappen: [
    /* ================================================================ */
    {
      id: 'start', nr: 1, name: 'Start', code: 'START', color: '#7ec8ff',
      titel: 'Countdown auf der Startrampe',
      textsorte: 'Anleitung (Start-Checkliste) und Sachtext',
      leseanforderung: 'Schritte und ihre Reihenfolge aus einer Anleitung entnehmen, Bedingungen beachten („warten, bis …“, „nie ohne …“).',
      lehrkraft: 'Mission im Cockpit: Bordhandbuch im Fach finden und auf das Lesepult legen. Lesen: Sachtext „Startklar für den Mars“ und Start-Checkliste. Steuern: sechs Schalter in der Reihenfolge der Checkliste bedienen, dabei auf die grüne Anzeige und die Startfreigabe warten.',
      minuten: 10,
      aussicht: 'startrampe',
      ankunft: {
        zeit: 'Am Starttag',
        zeilen: [
          ['kim', 'Hallo im Cockpit! Hier spricht Kim von der Startrampe. Der Startcomputer hat einen Wackelkontakt. Die Startschritte musst du heute per Hand machen.'],
          ['leo', 'Per Hand? Kein Problem. Ich bin nur der Roboter. Am Steuer sitzt du! Und ich helfe dir beim Lesen.', 'jubeln']
        ]
      },
      szene: {
        intro: 'Du sitzt im Cockpit. Draußen steht der Startturm. Die Start-Checkliste steht im Bordhandbuch. Aber wo ist es? Tippe auf Dinge im Bild.',
        goal: 'Das Bordhandbuch liegt offen auf dem Lesepult. Jetzt kannst du die Start-Checkliste lesen!',
        items: { handbuch: { name: 'Bordhandbuch', icon: 'handbuch' } },
        hotspots: [
          { id: 'fenster', name: 'Fenster', art: 'none', x: 6, y: 6, w: 50, h: 44,
            look: 'Draußen steht der Startturm. Der Himmel ist blau. Heute geht es los!',
            takeNo: 'Den Himmel kannst du nicht einpacken. Er ist viel zu groß.',
            talkNo: 'Du winkst nach draußen. Eine Möwe fliegt vorbei. Sie winkt nicht zurück.' },
          { id: 'kim', name: 'Technikerin Kim', label: 'Kim', art: 'person', hat: true, color: '#ff8a3c', skin: '#e0ac69', hair: '#5a3a1a', x: 68, y: 8, w: 15, h: 42,
            look: 'Das ist Kim. Sie steht auf der Plattform am Startturm und kennt jede Schraube dieser Rakete.',
            takeNo: 'Kim muss auf der Startrampe bleiben. Durch das Fenster passt sie sowieso nicht.',
            talk: 'kim' },
          { id: 'funk', name: 'Funkgerät', art: 'radio', x: 2, y: 58, w: 17, h: 38,
            look: 'Das Funkgerät. Damit sprichst du mit Selin von der Bodenstation.',
            takeNo: 'Das Funkgerät ist fest eingebaut.',
            talk: 'selin' },
          { id: 'pult', name: 'Lesepult', art: 'pult', x: 22, y: 60, w: 18, h: 36,
            look: 'Ein Lesepult. Hier liegt sonst das Bordhandbuch. Jetzt ist es leer.',
            takeNo: 'Das Lesepult ist festgeschraubt. Es soll beim Start ja nicht herumfliegen.',
            talkNo: 'Das Lesepult schweigt. Es liest lieber.',
            use: { handbuch: { text: 'Du legst das Bordhandbuch auf das Lesepult und schlägst die Start-Checkliste auf.', goal: true } },
            useNo: 'Auf das Lesepult gehört etwas zum Lesen.' },
          { id: 'fach', name: 'Fach unter dem Sitz', label: 'Fach', art: 'fach', x: 44, y: 60, w: 18, h: 36,
            look: 'Im Fach liegt ein dickes Buch: das Bordhandbuch.',
            after: 'Ein leeres Fach. Nur ein Kaugummipapier liegt noch darin.',
            take: { item: 'handbuch', text: 'Du nimmst das Bordhandbuch aus dem Fach. Ab in den Rucksack!' },
            talkNo: 'Du sprichst mit dem Fach. Es klappert nur leise.' },
          { id: 'helm', name: 'Helm', art: 'helmet', x: 65, y: 58, w: 16, h: 38,
            look: 'Dein Helm. Den brauchst du gleich. Er steht bestimmt auf der Checkliste.',
            takeNo: 'Den Helm setzt du gleich am Schalterpult auf. Erst wird gelesen!',
            talkNo: 'Du sprichst in den Helm. Es klingt ein bisschen hohl.' },
          { id: 'leo', name: 'LEO', art: 'leo', x: 84, y: 52, w: 15, h: 44,
            look: 'Das ist LEO, dein Bordroboter. Er trägt sein neues Funk-Headset.',
            takeNo: 'LEO piept empört: „Ich bin doch kein Gepäck!“',
            talk: 'leo' }
        ],
        dialogs: {
          kim: { start: 'a', nodes: {
            a: { say: 'Hallo! Ich bin Kim, die Technikerin hier an der Startrampe. Der Startcomputer hat leider einen Wackelkontakt.', choices: [
              { t: 'Was bedeutet das für mich?', reply: 'Die Startschritte musst du heute per Hand machen. Die Start-Checkliste steht im Bordhandbuch.' },
              { t: 'Wo ist das Bordhandbuch?', reply: 'Im Fach unter deinem Sitz. Da liegt es immer, wenn niemand aufräumt.' },
              { t: 'Ist die Rakete startklar?', reply: 'Getankt, geputzt und poliert. Fehlt nur noch jemand am Steuer. Also du!' },
              { t: 'Bis bald, Kim!', reply: 'Guten Flug! Und lies die Checkliste ganz genau.', end: true }
            ] }
          } },
          selin: { start: 'a', nodes: {
            a: { say: 'Hier Bodenstation, Funkerin Selin. Ich höre dich gut!', choices: [
              { t: 'Wann dürfen wir starten?', reply: 'Sobald alle Schritte der Checkliste erledigt sind. Die Startfreigabe bekommst du von mir über Funk.' },
              { t: 'Wer bist du?', reply: 'Ich bin Selin. Ich halte die ganze Reise lang Funkkontakt mit euch. Mein Lieblingswort ist „Ende“. Damit hört jeder Funkspruch auf.' },
              { t: 'Ende.', reply: 'Ende! Genau so sagt man das am Funk.', end: true }
            ] }
          } },
          leo: { start: 'a', nodes: {
            a: { say: 'Piep! Bereit für den Mars?', choices: [
              { t: 'Kannst du nicht einfach starten, LEO?', reply: 'Ich bin nur der Roboter. Am Steuer sitzt du! Ich helfe dir aber beim Lesen.' },
              { t: 'Was hast du da auf dem Kopf?', reply: 'Mein neues Funk-Headset! Damit höre ich die Bodenstation besonders gut.' },
              { t: 'Bis gleich, LEO!', reply: 'Ich bin hier, wenn du mich brauchst.', end: true }
            ] }
          } }
        },
        hints: [
          'Frag Kim, wo das Bordhandbuch liegt.',
          'Das Bordhandbuch liegt im Fach unter dem Sitz. Tippe auf das Fach und dann auf „Nehmen“.',
          'Tippe auf das Lesepult und dann auf „Benutzen: Bordhandbuch“.'
        ],
        solution: [{ h: 'fach', a: 'take' }, { h: 'pult', a: 'use', item: 'handbuch' }]
      },
      text: {
        titel: 'Startklar für den Mars',
        absaetze: [
          ['Der Mars ist ein Nachbarplanet der Erde.', 'Bisher war noch kein Mensch dort.', 'Raumsonden und Roboter erforschen ihn aber schon seit vielen Jahren.'],
          ['Erde und Mars kreisen auf verschiedenen Bahnen um die Sonne.', 'Nur etwa alle 26 Monate stehen sie günstig zueinander.', 'Dann braucht ein Raumschiff für den Flug am wenigsten Treibstoff.', 'Fachleute nennen diese Zeit ein Startfenster.'],
          ['Die Reise zum Mars dauert etwa sieben Monate.', 'Vor dem Start prüft die Crew das Raumschiff ganz genau.', 'Dabei hilft eine Checkliste.', 'Sie zeigt alle Schritte in der richtigen Reihenfolge.'],
          ['Eine Checkliste liest man Schritt für Schritt.', 'Man darf keinen Schritt auslassen und nichts vertauschen.', 'Sonst kann beim Start etwas schiefgehen.']
        ],
        grafiken: [
          { art: 'checkliste', kurz: 'C', name: 'Start-Checkliste', zeileWort: 'Schritt', titel: 'Start-Checkliste',
            zeilen: [
              'Helm aufsetzen und Gurt schließen.',
              'Bordstrom einschalten. Warten, bis die Anzeige grün leuchtet.',
              'Treibstoffpumpen einschalten.',
              'Funkgerät einschalten und die Startfreigabe abwarten.',
              'Triebwerke zünden.'
            ],
            achtung: 'Triebwerke nie ohne Startfreigabe der Bodenstation zünden!' }
        ]
      },
      woerter: [
        { w: 'Raumsonden', erklaerung: 'Raumsonden sind Fluggeräte ohne Menschen an Bord. Sie fliegen ins Weltall und erforschen zum Beispiel Planeten.' },
        { w: 'Treibstoff', erklaerung: 'Das, was die Triebwerke verbrennen, damit ein Raumschiff fliegen kann. Beim Auto ist das zum Beispiel Benzin.' },
        { w: 'Startfenster', erklaerung: 'Die Zeit, in der Erde und Mars günstig zueinander stehen. Dann braucht ein Raumschiff am wenigsten Treibstoff.' },
        { w: 'Crew', erklaerung: 'Die Mannschaft an Bord eines Raumschiffs, eines Flugzeugs oder eines Schiffs.' },
        { w: 'Checkliste', erklaerung: 'Eine Liste mit Schritten, die man der Reihe nach erledigt und abhakt.' }
      ],
      werkzeuge: {
        ueberfliegen: 'Lies die Überschrift und den ersten Satz jedes Absatzes. Dann weißt du: Es geht um den Weg zum Mars und um die Checkliste.',
        fragen: 'Frag die Checkliste: Was kommt zuerst? Worauf muss ich warten? Was darf ich nie tun?',
        klaeren: 'Das Wort Startfenster wird im Satz davor erklärt. Unterstrichene Wörter kannst du antippen.',
        markieren: 'Bei einer Anleitung sind die Nummern der Schritte das Wichtigste. Merk dir auch die Wörter „warten“ und „nie“.',
        zusammenfassen: 'Ein Satz reicht: Vor dem Start arbeitet die Crew die Checkliste Schritt für Schritt ab.'
      },
      steuern: {
        art: 'schalter', titel: 'Das Schalterpult', kosten: 'treibstoff',
        auftrag: 'Bediene die Schalter in der Reihenfolge der Start-Checkliste. Tippe auf einen Schalter, um ihn einzuschalten.',
        schalter: [
          { id: 'pumpen', label: 'Treibstoffpumpen' },
          { id: 'helm', label: 'Helm und Gurt' },
          { id: 'zuenden', label: 'Triebwerke zünden' },
          { id: 'musik', label: 'Bordmusik', ablenkung: 'Musik steht nicht auf der Checkliste. Später vielleicht!' },
          { id: 'funk', label: 'Funkgerät', warten: { sekunden: 2, laeuft: 'Warte auf die Startfreigabe …', fertig: 'Selin: „Startfreigabe!“' } },
          { id: 'strom', label: 'Bordstrom', warten: { sekunden: 2, laeuft: 'Anzeige: gelb, der Bordstrom startet …', fertig: 'Anzeige: grün' } }
        ],
        reihenfolge: ['helm', 'strom', 'pumpen', 'funk', 'zuenden'],
        fehler: {
          helm: { wo: ['C1'], text: 'Stopp! Was kommt ganz am Anfang? Schau in der Start-Checkliste bei Schritt 1.' },
          strom: { wo: ['C2'], text: 'Stopp! Schau in der Start-Checkliste bei Schritt 2.' },
          pumpen: { wo: ['C3'], text: 'Stopp! Schau in der Start-Checkliste bei Schritt 3.' },
          funk: { wo: ['C4'], text: 'Stopp! Schau in der Start-Checkliste bei Schritt 4.' },
          zuenden: { wo: ['C5'], text: 'Stopp! Schau in der Start-Checkliste bei Schritt 5.' }
        },
        zuFrueh: {
          strom: { wo: ['C2'], text: 'Zu früh! Die Anzeige war noch gelb. In Schritt 2 steht: Warten, bis die Anzeige grün leuchtet.' },
          funk: { wo: ['C4'], text: 'Zu früh! Die Startfreigabe war noch nicht da. Lies Schritt 4 und den Achtung-Hinweis.' }
        },
        tipps: [
          'Schau in die Start-Checkliste. Welcher Schritt kommt zuerst?',
          'Nach Helm und Gurt kommt der Bordstrom. Warte, bis die Anzeige grün ist.',
          'Die Reihenfolge ist: Helm und Gurt, Bordstrom, Treibstoffpumpen, Funkgerät, Triebwerke zünden.'
        ],
        erfolg: 'Alle Schritte stimmen. Die Triebwerke laufen!'
      },
      folge: {
        animation: 'start', titel: 'Abgehoben!',
        text: '3, 2, 1, Start! Die Triebwerke donnern, und das Raumschiff hebt ab. Die Erde wird kleiner und kleiner.',
        echt: 'Bei echten Raketen zündet ein Computer die Triebwerke. Im Spiel darfst du das selbst machen. Und bisher war noch kein Mensch auf dem Mars. Das hast du in Absatz 1 gelesen.'
      },
      check: [
        { id: 'st1', stufe: 1, wo: ['A3'], q: 'Wie lange dauert die Reise zum Mars?',
          options: [{ t: 'etwa sieben Monate', ok: true }, { t: 'etwa sieben Tage' }, { t: 'etwa 26 Monate' }] },
        { id: 'st2', stufe: 1, wo: ['C2'], q: 'Was machst du direkt nach dem Einschalten des Bordstroms?',
          options: [{ t: 'Die Triebwerke zünden.' }, { t: 'Warten, bis die Anzeige grün leuchtet.', ok: true }, { t: 'Den Helm absetzen.' }] },
        { id: 'st3', stufe: 2, wo: ['A2'], q: 'Warum fliegt man nur etwa alle 26 Monate zum Mars?',
          options: [{ t: 'Dann ist auf dem Mars Sommer.' }, { t: 'Dann scheint die Sonne nicht so hell.' }, { t: 'Dann stehen Erde und Mars günstig, und das Schiff braucht am wenigsten Treibstoff.', ok: true }] },
        { id: 'st4', stufe: 2, wo: ['A3'], q: 'Wozu braucht die Crew eine Checkliste?',
          options: [{ t: 'Sie zeigt alle Schritte in der richtigen Reihenfolge.', ok: true }, { t: 'Sie zeigt den Weg zum Mars.' }, { t: 'Sie erklärt, wie der Mars aussieht.' }] },
        { id: 'st5', stufe: 3, wo: ['C4', 'C5'], q: 'Die Bodenstation hat noch keine Startfreigabe gemeldet. Was folgt daraus?',
          options: [{ t: 'Du kannst sofort starten.' }, { t: 'Du darfst die Triebwerke noch nicht zünden.', ok: true }, { t: 'Du musst den Helm wieder absetzen.' }] },
        { id: 'st6', stufe: 3, wo: ['A1'], q: 'Stell dir vor, eine Crew landet wirklich auf dem Mars. Was wäre daran besonders?',
          options: [{ t: 'Sie wären die ersten Roboter auf dem Mars.' }, { t: 'Sie wären die ersten Menschen im Weltall.' }, { t: 'Sie wären die ersten Menschen auf dem Mars.', ok: true }] }
      ]
    },

    /* ================================================================ */
    {
      id: 'sonne', nr: 2, name: 'Sonnensturm', code: 'SONNE', color: '#ffb627',
      titel: 'Sonnensturm!',
      textsorte: 'Funkspruch (Anweisung) und Sachtext',
      leseanforderung: 'Die Reihenfolge aus Signalwörtern erschließen („zuerst“, „danach“, „erst, wenn“), auch wenn die Sätze nicht in zeitlicher Reihenfolge stehen. Ursache und Wirkung verstehen.',
      lehrkraft: 'Mission im Cockpit: Das Funkgerät knistert, LEO leiht sein Headset. Lesen: Sachtext „Wenn die Sonne stürmt“ und Selins Funkspruch. Steuern: aus fünf Maßnahmen drei in die richtige Reihenfolge bringen (eine Maßnahme widerspricht dem Funkspruch).',
      minuten: 10,
      aussicht: 'sturm',
      ankunft: {
        zeit: 'Drei Wochen nach dem Start',
        zeilen: [
          ['leo', 'Achtung! Die Warnlampe blinkt gelb. Die Bodenstation will uns etwas sagen. Aber das Funkgerät knistert so laut!', 'warnen']
        ]
      },
      szene: {
        intro: 'Seit drei Wochen sind wir unterwegs. Plötzlich blinkt die Warnlampe. Die Bodenstation funkt, aber das Funkgerät knistert so laut, dass du nichts verstehst.',
        goal: 'Selins Funkspruch ist angekommen. Lies ihn ganz genau!',
        items: { headset: { name: 'Funk-Headset', icon: 'headset' } },
        hotspots: [
          { id: 'fenster', name: 'Fenster', art: 'none', x: 6, y: 6, w: 56, h: 44,
            look: 'Draußen funkeln winzige Lichtpunkte. Sie kommen von der Sonne.',
            takeNo: 'Die Lichtpunkte kann man nicht einsammeln. Und anfassen solltest du sie lieber nicht.',
            talkNo: 'Du rufst: „Hallo, Sonne!“ Die Sonne ist zu beschäftigt.' },
          { id: 'lampe', name: 'Warnlampe', art: 'warnlight', x: 68, y: 8, w: 16, h: 30,
            look: 'Die Warnlampe blinkt gelb. Gelb heißt bei uns: Achtung!',
            takeNo: 'Die Warnlampe bleibt, wo sie ist. Sonst warnt sie ja niemanden mehr.',
            talkNo: 'Du sagst: „Pssst!“ Die Lampe blinkt einfach weiter.' },
          { id: 'funk', name: 'Funkgerät', art: 'radio', x: 2, y: 58, w: 17, h: 38,
            look: 'Das Funkgerät knistert und rauscht. Ich verstehe nur „Achtung“ und „Sturm“.',
            takeNo: 'Das Funkgerät ist fest eingebaut.',
            talkNo: 'Es knistert zu laut. Ohne Headset verstehst du kein Wort.',
            use: { headset: { text: 'Du setzt LEOs Headset auf und drehst am Knopf. Jetzt hörst du Selin ganz klar. Sie schickt einen Funkspruch!', goal: true } },
            useNo: 'Das hilft nicht gegen das Knistern.' },
          { id: 'tuer', name: 'Tür zum Schutzraum', label: 'Schutzraum', art: 'hatch', x: 22, y: 58, w: 18, h: 38,
            look: 'Hinter dieser Tür liegt der Schutzraum. Noch ist er leer.',
            takeNo: 'Eine Tür passt in keinen Rucksack.',
            talkNo: 'Klopf, klopf. Niemand da. Der Schutzraum ist leer.' },
          { id: 'vorrat', name: 'Vorratsschrank', label: 'Vorräte', art: 'vorrat', x: 44, y: 58, w: 18, h: 38,
            look: 'Hier liegen Wassersäcke, Essen und Vorratstaschen. Ganz oben steht eine Dose Kekse.',
            takeNo: 'Die Vorräte bleiben erst einmal hier. Was damit passiert, steht bestimmt im Funkspruch.',
            talkNo: 'Die Wassersäcke gluckern leise. Das zählt nicht als Antwort.' },
          { id: 'herbert', name: 'Pflanze Herbert', label: 'Herbert', art: 'plant', x: 66, y: 58, w: 15, h: 38,
            look: 'Das ist Herbert, die Pflanze aus dem Wolkenlabor. Vela hat ihn dir für die Reise mitgegeben.',
            takeNo: 'Herbert bleibt auf seinem Platz. Da hat er die beste Aussicht.',
            talkNo: 'Herbert sagt nichts. Aber er sieht sehr tapfer aus.' },
          { id: 'leo', name: 'LEO', art: 'leo', mood: 'warnen', x: 84, y: 52, w: 15, h: 44,
            look: 'LEO macht sein Warn-Gesicht. Auf seinem Bildschirm leuchtet ein gelbes Ausrufezeichen.',
            takeNo: 'LEO piept: „Ich bleibe lieber auf meinem Platz!“',
            talk: 'leo' }
        ],
        dialogs: {
          leo: { start: 'a', nodes: {
            a: { say: 'Achtung, Achtung! Die Warnlampe blinkt. Und das Funkgerät knistert so laut!', choices: [
              { t: 'Wie kann ich Selin besser hören?', reply: 'Nimm mein Funk-Headset! Damit hörst du auch durch das Knistern hindurch.', give: 'headset', flag: 'headset', hideIf: 'headset' },
              { t: 'Was ist da draußen los?', reply: 'Ich weiß es nicht genau. Die Antwort steht bestimmt in Selins Funkspruch.' },
              { t: 'Danke, LEO!', reply: 'Gern! Und lies den Funkspruch ganz genau.', end: true }
            ] }
          } }
        },
        hints: [
          'Das Funkgerät knistert zu laut. Frag LEO, wie du Selin besser hören kannst.',
          'Sprich mit LEO. Er leiht dir sein Funk-Headset.',
          'Tippe auf das Funkgerät und dann auf „Benutzen: Funk-Headset“.'
        ],
        solution: [{ h: 'leo', a: 'talk', choices: ['Wie kann ich Selin besser hören?', 'Danke, LEO!'] }, { h: 'funk', a: 'use', item: 'headset' }]
      },
      text: {
        titel: 'Wenn die Sonne stürmt',
        absaetze: [
          ['Die Sonne ist eine riesige Kugel aus heißem Gas.', 'Manchmal gibt es auf ihr gewaltige Ausbrüche.', 'Dabei schleudert sie Wolken aus winzigen Teilchen ins Weltall.', 'Das nennt man einen Sonnensturm.'],
          ['Die Teilchen sind sehr schnell und tragen viel Energie.', 'Man spricht deshalb von Strahlung.', 'Sie kann Menschen krank machen und Computer stören.'],
          ['Auf der Erde sind wir gut geschützt.', 'Das Magnetfeld der Erde lenkt die meisten Teilchen ab, wie ein unsichtbarer Schirm.', 'Manche Teilchen bringen hoch oben die Luft zum Leuchten.', 'Dann sieht man Polarlichter.'],
          ['Im Weltall fehlt dieser Schutz.', 'Deshalb richtet sich die Crew bei einem Sonnensturm einen Schutzraum ein.', 'Wasser, Essen und andere Vorräte an den Wänden halten einen Teil der Strahlung ab.']
        ],
        grafiken: [
          { art: 'funkspruch', kurz: 'F', name: 'Funkspruch', zeileWort: 'Zeile', titel: 'Funkspruch',
            kopf: 'Bodenstation an Lese-Raumschiff', zeit: '14:32 Uhr',
            zeilen: [
              'Achtung, hier spricht Selin! Ein Sonnensturm kommt auf euch zu.',
              'Geht erst in den Schutzraum, wenn alles vorbereitet ist.',
              'Schaltet zuerst die empfindlichen Geräte in den Schlafmodus.',
              'Packt danach die Wassersäcke und Vorratstaschen an die Wände des Schutzraums.',
              'Lasst das Funkgerät an. So hört ihr unsere Entwarnung.',
              'Ende.'
            ] }
        ]
      },
      woerter: [
        { w: 'Ausbrüche', erklaerung: 'Bei einem Ausbruch schießt plötzlich etwas mit großer Kraft heraus. Bei der Sonne sind das Gas und winzige Teilchen.' },
        { w: 'Strahlung', erklaerung: 'Hier: sehr schnelle, winzige Teilchen mit viel Energie. Man kann sie nicht sehen.' },
        { w: 'Magnetfeld', erklaerung: 'Eine unsichtbare Kraft rund um die Erde. Sie lenkt die meisten Teilchen von der Sonne ab.' },
        { w: 'Polarlichter', erklaerung: 'Bunte Lichter am Nachthimmel. Man sieht sie vor allem im hohen Norden und im hohen Süden der Erde.' },
        { w: 'Schlafmodus', erklaerung: 'Ein Gerät im Schlafmodus ist fast ganz ausgeschaltet. Es braucht wenig Strom und kann schnell wieder aufwachen.' },
        { w: 'Entwarnung', erklaerung: 'Die Nachricht, dass eine Gefahr vorbei ist.' }
      ],
      werkzeuge: {
        ueberfliegen: 'Die Überschrift und die ersten Sätze sagen dir: Es geht um Sonnenstürme und darum, wie man sich schützt.',
        fragen: 'Frag den Funkspruch: Was zuerst? Was danach? Was zuletzt? Was soll man auf keinen Fall tun?',
        klaeren: 'Das Wort Strahlung wird im Satz davor erklärt. Bei Schlafmodus und Entwarnung hilft dir der Wortspeicher.',
        markieren: 'Die Wörter „zuerst“, „danach“ und „erst, wenn“ zeigen die Reihenfolge. Achte im Funkspruch genau auf sie.',
        zusammenfassen: 'Ein Sonnensturm schickt gefährliche Teilchen ins Weltall. Dort schützt sich die Crew in einem Schutzraum.'
      },
      steuern: {
        art: 'reihenfolge', titel: 'Der Schutzplan', kosten: 'schild',
        auftrag: 'Lege drei Maßnahmen in die richtige Reihenfolge. Tippe auf eine Karte, dann kommt sie in das nächste freie Feld. Tippst du auf ein Feld, wird es wieder frei.',
        karten: [
          { id: 'schutz', t: 'In den Schutzraum gehen' },
          { id: 'kekse', t: 'Kekse essen', ablenkung: 'Später! Erst kommt der Schutz.' },
          { id: 'wasser', t: 'Wassersäcke und Vorräte an die Wände packen' },
          { id: 'funkaus', t: 'Funkgerät ausschalten' },
          { id: 'schlaf', t: 'Geräte in den Schlafmodus schalten' }
        ],
        loesung: ['schlaf', 'wasser', 'schutz'],
        ausfuehren: 'Schutzplan ausführen',
        fehler: {
          funkaus: { wo: ['F5'], text: 'Halt! Das Funkgerät soll an bleiben. Lies Zeile 5 im Funkspruch.' },
          pos1: { wo: ['F3'], text: 'Das passt noch nicht. Lies Zeile 3 im Funkspruch: Was sollt ihr zuerst tun?' },
          pos2: { wo: ['F4'], text: 'Fast! Lies Zeile 4 im Funkspruch: Was kommt danach?' },
          pos3: { wo: ['F2'], text: 'Fast! Lies Zeile 2 im Funkspruch: Wann geht ihr in den Schutzraum?' }
        },
        tipps: [
          'Achte im Funkspruch auf die Wörter zuerst, danach und erst.',
          'Zeile 3 sagt, was zuerst kommt. Zeile 4 sagt, was danach kommt. Zeile 2 sagt, wann ihr in den Schutzraum geht.',
          'Erst die Geräte in den Schlafmodus, dann die Wassersäcke an die Wände, zuletzt in den Schutzraum.'
        ],
        erfolg: 'Der Schutzplan stimmt. Alle sind im Schutzraum, und das Funkgerät bleibt an!'
      },
      folge: {
        animation: 'schutz', titel: 'Sturm überstanden!',
        text: 'Du sitzt mit LEO und Herbert im Schutzraum. Draußen funkelt der Sturm. Nach einer Weile funkt Selin: „Entwarnung! Der Sturm ist vorbei.“'
      },
      check: [
        { id: 'so1', stufe: 1, wo: ['A1'], q: 'Was schleudert die Sonne bei einem Sonnensturm ins Weltall?',
          options: [{ t: 'große Gesteinsbrocken' }, { t: 'Wolken aus winzigen Teilchen', ok: true }, { t: 'heißes Wasser' }] },
        { id: 'so2', stufe: 1, wo: ['F3'], q: 'Was soll die Crew laut Funkspruch zuerst tun?',
          options: [{ t: 'die empfindlichen Geräte in den Schlafmodus schalten', ok: true }, { t: 'in den Schutzraum gehen' }, { t: 'das Funkgerät ausschalten' }] },
        { id: 'so3', stufe: 2, wo: ['A3'], q: 'Warum sind wir auf der Erde gut geschützt?',
          options: [{ t: 'Die Wolken fangen alle Teilchen auf.' }, { t: 'Die Erde ist zu weit von der Sonne entfernt.' }, { t: 'Das Magnetfeld der Erde lenkt die meisten Teilchen ab.', ok: true }] },
        { id: 'so4', stufe: 2, wo: ['A4'], q: 'Warum packt die Crew Wassersäcke an die Wände des Schutzraums?',
          options: [{ t: 'Wasser hält einen Teil der Strahlung ab.', ok: true }, { t: 'Die Crew will dort baden.' }, { t: 'So fliegt das Raumschiff schneller.' }] },
        { id: 'so5', stufe: 3, wo: ['A3', 'A4'], q: 'Warum ist ein Sonnensturm für eine Crew im Weltall gefährlicher als für Kinder auf der Erde?',
          options: [{ t: 'Im Weltall ist es wärmer.' }, { t: 'Im Weltall fehlt der Schutz durch das Magnetfeld.', ok: true }, { t: 'Kinder auf der Erde tragen Helme.' }] },
        { id: 'so6', stufe: 3, wo: ['F5'], q: 'Warum soll das Funkgerät an bleiben?',
          options: [{ t: 'Sonst geht der Strom aus.' }, { t: 'Sonst wird das Funkgerät kalt.' }, { t: 'Sonst hört die Crew nicht, wann die Gefahr vorbei ist.', ok: true }] }
      ]
    },

    /* ================================================================ */
    {
      id: 'funk', nr: 3, name: 'Funkstille', code: 'FUNK', color: '#a9b8ff',
      titel: 'Funkstille',
      textsorte: 'Sachtext, Säulendiagramm und Regeln aus dem Bordhandbuch',
      leseanforderung: 'Werte aus einem Diagramm ablesen, mit einer Aussage im Text verknüpfen (Hin- und Rückweg) und daraus eine Entscheidung ableiten. Eine Regel anwenden.',
      lehrkraft: 'Mission im Cockpit: Bordhandbuch im Fach finden und auf das Lesepult legen. Lesen: Sachtext „Warum die Antwort so lange dauert“, Säulendiagramm zur Funkzeit und zwei Regeln. Steuern: entscheiden, ob man auf die Bodenstation warten kann (8 Minuten hin und 8 zurück sind mehr als 10 Minuten), dann Richtung und Schubdauer nach Regel 2 einstellen.',
      minuten: 11,
      aussicht: 'tiefraum',
      ankunft: {
        zeit: 'Vier Monate nach dem Start',
        zeilen: [
          ['leo', 'Oh! Der Kurs stimmt nicht mehr. Wir sind ein kleines Stück vom Weg abgekommen.', 'staunen'],
          ['leo', 'Ich habe die Bodenstation schon angefunkt. Aber es kommt keine Antwort.']
        ]
      },
      szene: {
        intro: 'Vier Monate nach dem Start piept ein Alarm: Der Kurs stimmt nicht mehr! Die Bodenstation antwortet nicht. Im Bordhandbuch steht, was bei einer Kursabweichung zu tun ist.',
        goal: 'Das Bordhandbuch ist beim Kapitel Kurskorrektur aufgeschlagen. Lies genau!',
        items: { handbuch: { name: 'Bordhandbuch', icon: 'handbuch' } },
        hotspots: [
          { id: 'fenster', name: 'Fenster', art: 'none', x: 6, y: 6, w: 56, h: 44,
            look: 'Die Erde ist nur noch ein kleiner blauer Punkt. Vorne leuchtet ein winziger roter Punkt. Das ist der Mars!',
            takeNo: 'Die Erde passt nicht in den Rucksack. Auch wenn sie von hier so klein aussieht.',
            talkNo: 'Du winkst der Erde zu. Ob dort jemand zurückwinkt?' },
          { id: 'herbert', name: 'Pflanze Herbert', label: 'Herbert', art: 'plant', x: 67, y: 18, w: 15, h: 32,
            look: 'Herbert hat ein neues Blatt bekommen. Die lange Reise gefällt ihm.',
            takeNo: 'Herbert bleibt am Fenster. Er schaut so gern hinaus.',
            talkNo: 'Du erzählst Herbert vom Mars. Er hört sehr geduldig zu.' },
          { id: 'funk', name: 'Funkgerät', art: 'radio', x: 2, y: 58, w: 15, h: 38,
            look: 'Das Funkgerät ist an. Die Anzeige sagt: Nachricht gesendet. Antwort noch nicht da.',
            takeNo: 'Das Funkgerät ist fest eingebaut.',
            talkNo: 'Du funkst: „Bodenstation, bitte kommen!“ Es bleibt still. Die Antwort ist noch unterwegs. Das kann dauern.' },
          { id: 'pult', name: 'Lesepult', art: 'pult', x: 19, y: 60, w: 15, h: 36,
            look: 'Das Lesepult ist leer. Wo ist bloß das Bordhandbuch?',
            takeNo: 'Das Lesepult ist festgeschraubt.',
            talkNo: 'Das Lesepult schweigt. Es liest lieber.',
            use: { handbuch: { text: 'Du legst das Bordhandbuch auf das Lesepult und schlägst das Kapitel Kurskorrektur auf.', goal: true } },
            useNo: 'Auf das Lesepult gehört etwas zum Lesen.' },
          { id: 'fach', name: 'Fach unter dem Sitz', label: 'Fach', art: 'fach', x: 36, y: 60, w: 15, h: 36,
            look: 'Im Fach liegt das Bordhandbuch. Und ein Kaugummipapier.',
            after: 'Ein leeres Fach. Das Kaugummipapier liegt immer noch darin.',
            take: { item: 'handbuch', text: 'Du nimmst das Bordhandbuch aus dem Fach. Ab in den Rucksack!' },
            talkNo: 'Du sprichst mit dem Fach. Es klappert nur leise.' },
          { id: 'schirm', name: 'Datenbildschirm', label: 'Daten', art: 'screen', x: 54, y: 58, w: 20, h: 36,
            look: 'Auf dem Bildschirm steht: Abstand zur Erde 150 Millionen Kilometer. Kursabweichung 3 Grad nach links.',
            takeNo: 'Der Bildschirm ist fest eingebaut. Die Daten kannst du dir aber merken.',
            talkNo: 'Der Bildschirm zeigt nur Zahlen. Reden kann er nicht.' },
          { id: 'leo', name: 'LEO', art: 'leo', mood: 'staunen', x: 84, y: 52, w: 15, h: 44,
            look: 'LEO staunt. Seine Augen sind ganz rund.',
            takeNo: 'LEO piept: „Ich bleibe lieber auf meinem Platz!“',
            talk: 'leo' }
        ],
        dialogs: {
          leo: { start: 'a', nodes: {
            a: { say: 'Piep! Der Kurs stimmt nicht mehr. Und die Bodenstation antwortet nicht.', choices: [
              { t: 'Wie lange dauert eine Antwort?', reply: 'Das weiß ich nicht genau. Im Bordhandbuch steht bestimmt etwas dazu.' },
              { t: 'Kannst du den Kurs korrigieren?', reply: 'Ich bin nur der Roboter. Am Steuer sitzt du! Aber ich helfe dir beim Lesen.' },
              { t: 'Wo ist das Bordhandbuch?', reply: 'Im Fach unter deinem Sitz. Wie immer.' },
              { t: 'Bis gleich, LEO!', reply: 'Ich bin hier, wenn du mich brauchst.', end: true }
            ] }
          } }
        },
        hints: [
          'Im Bordhandbuch steht, was bei einer Kursabweichung zu tun ist. Wo liegt es?',
          'Das Bordhandbuch liegt im Fach. Tippe auf das Fach und dann auf „Nehmen“.',
          'Tippe auf das Lesepult und dann auf „Benutzen: Bordhandbuch“.'
        ],
        solution: [{ h: 'fach', a: 'take' }, { h: 'pult', a: 'use', item: 'handbuch' }]
      },
      text: {
        titel: 'Warum die Antwort so lange dauert',
        absaetze: [
          ['Das Raumschiff hält über Funk Kontakt mit der Erde.', 'Funksignale sind sehr schnell.', 'Sie fliegen mit Lichtgeschwindigkeit, also etwa 300 000 Kilometer in einer Sekunde.'],
          ['Doch der Weg zum Mars ist sehr weit.', 'Erde und Mars kreisen auf verschiedenen Bahnen um die Sonne.', 'Mal sind sie sich näher, mal sind sie weiter voneinander entfernt.'],
          ['Ein Funkspruch braucht deshalb von der Erde zum Mars zwischen etwa 3 und 22 Minuten.', 'Die Antwort braucht für den Rückweg noch einmal genauso lange.'],
          ['In dieser Zeit kann viel passieren.', 'Bei Gefahr kann die Crew nicht auf eine Antwort warten.', 'Sie muss selbst entscheiden.', 'Dabei helfen ihr die Daten im Bordcomputer.']
        ],
        grafiken: [
          { art: 'diagramm', kurz: 'D', name: 'Diagramm', zeileWort: 'Säule', titel: 'So lange braucht ein Funkspruch für einen Weg',
            achseX: 'Abstand zwischen Erde und Raumschiff', achseY: 'Minuten für einen Weg', einheit: 'Minuten',
            werte: [
              { x: '60 Mio. km', y: 3 },
              { x: '100 Mio. km', y: 6 },
              { x: '150 Mio. km', y: 8 },
              { x: '200 Mio. km', y: 11 },
              { x: '300 Mio. km', y: 17 },
              { x: '400 Mio. km', y: 22 }
            ],
            fussnote: 'Mio. km = Millionen Kilometer. Die Werte sind gerundet.' },
          { art: 'regeln', kurz: 'R', name: 'Bordhandbuch', zeileWort: 'Regel', titel: 'Aus dem Bordhandbuch: Kurskorrektur',
            zeilen: [
              'Eine Kursabweichung muss spätestens nach 10 Minuten korrigiert sein.',
              'Steuere in die Gegenrichtung. Für jedes Grad Abweichung gibst du 2 Sekunden Schub.'
            ] }
        ]
      },
      woerter: [
        { w: 'Lichtgeschwindigkeit', erklaerung: 'So schnell, wie sich Licht bewegt. Schneller geht nichts.' },
        { w: 'Funkspruch', erklaerung: 'Eine Nachricht, die per Funk geschickt wird.' },
        { w: 'Bordcomputer', erklaerung: 'Der Computer, der im Raumschiff eingebaut ist.' },
        { w: 'Kursabweichung', erklaerung: 'Das Raumschiff fliegt nicht mehr genau in die richtige Richtung. Es ist vom Kurs abgewichen.' },
        { w: 'Schub', erklaerung: 'Die Kraft, mit der ein Triebwerk das Raumschiff anschiebt.' }
      ],
      werkzeuge: {
        ueberfliegen: 'Lies zuerst die Überschrift des Diagramms und die Beschriftungen. Dann weißt du, was verglichen wird.',
        fragen: 'Frag dich: Wie lange dauert es, bis eine Antwort zurück ist? Hin und zurück!',
        klaeren: 'Lichtgeschwindigkeit wird im selben Satz erklärt, gleich nach dem Wort „also“.',
        markieren: 'Such im Diagramm die Säule für 150 Mio. km. Merk dir die Zahl darüber.',
        zusammenfassen: 'Funksprüche zum Mars brauchen mehrere Minuten. Darum muss die Crew oft selbst entscheiden.'
      },
      steuern: {
        art: 'kurs', titel: 'Kurskorrektur', kosten: 'treibstoff',
        anzeige: ['Abstand zur Erde: 150 Millionen Kilometer', 'Kursabweichung: 3 Grad nach links'],
        auftragA: 'Die Bodenstation hat noch nicht geantwortet. Was tust du?',
        optionenA: [
          { id: 'warten', t: 'Auf die Antwort der Bodenstation warten',
            fehler: { wo: ['A3', 'D3', 'R1'], text: 'Während du wartest, wird die Abweichung größer. Lies Absatz 3: Wie lange braucht die Antwort zurück? Vergleiche mit Regel 1.' } },
          { id: 'selbst', t: 'Selbst korrigieren', ok: true }
        ],
        okA: 'Richtig! 8 Minuten hin und 8 Minuten zurück sind 16 Minuten. Das ist länger als die 10 Minuten aus Regel 1. Du korrigierst selbst.',
        auftragB: 'Stell die Richtung und die Dauer des Schubs ein. Dann tippe auf „Schub geben“.',
        richtung: 'rechts', sekunden: 6, maxSekunden: 10,
        fehlerRichtung: { wo: ['R2'], text: 'Das Schiff driftet noch weiter ab. Lies Regel 2: In welche Richtung steuerst du?' },
        fehlerSekunden: { wo: ['R2'], text: 'Die Richtung stimmt, aber die Dauer nicht. Lies Regel 2: Wie viele Sekunden pro Grad?' },
        tippsA: [
          'Wie weit ist die Erde weg? Schau auf den Datenbildschirm und dann ins Diagramm.',
          'Bei 150 Mio. km braucht ein Funkspruch etwa 8 Minuten. Und wie lange braucht die Antwort zurück?',
          '8 Minuten hin und 8 Minuten zurück sind 16 Minuten. Das ist mehr als 10 Minuten. Du musst selbst korrigieren.'
        ],
        tippsB: [
          'Lies Regel 2 im Bordhandbuch.',
          'Das Schiff weicht nach links ab. Die Gegenrichtung ist rechts.',
          'Steuere nach rechts. 3 Grad mal 2 Sekunden sind 6 Sekunden Schub.'
        ],
        erfolg: 'Die Kursanzeige springt auf 0 Grad. Der Kurs stimmt wieder!'
      },
      folge: {
        animation: 'kurs', titel: 'Kurs korrigiert!',
        text: 'Die Kursanzeige zeigt 0 Grad. Der Mars ist jetzt genau vorne. Viele Minuten später kommt Selins Antwort an: „Hier Bodenstation. Ihr habt alles richtig gemacht!“',
        echt: 'Echte Kurskorrekturen berechnen Fachleute und Computer sehr genau. Die Regeln aus unserem Bordhandbuch sind für das Spiel ausgedacht. Dass Funksprüche mehrere Minuten brauchen, stimmt aber wirklich.'
      },
      check: [
        { id: 'fu1', stufe: 1, wo: ['A1'], q: 'Wie schnell sind Funksignale?',
          options: [{ t: 'etwa 300 000 Kilometer in einer Sekunde', ok: true }, { t: 'etwa 300 Kilometer in einer Stunde' }, { t: 'etwa so schnell wie ein Flugzeug' }] },
        { id: 'fu2', stufe: 1, wo: ['D6'], q: 'Wie lange braucht ein Funkspruch bei einem Abstand von 400 Millionen Kilometern?',
          options: [{ t: 'etwa 3 Minuten' }, { t: 'etwa 22 Minuten', ok: true }, { t: 'etwa 400 Minuten' }] },
        { id: 'fu3', stufe: 2, wo: ['A2'], q: 'Warum braucht ein Funkspruch zum Mars nicht immer gleich lange?',
          options: [{ t: 'Funksignale werden nachts langsamer.' }, { t: 'Die Bodenstation spricht mal schneller und mal langsamer.' }, { t: 'Erde und Mars sind mal näher und mal weiter voneinander entfernt.', ok: true }] },
        { id: 'fu4', stufe: 2, wo: ['D'], q: 'Was zeigt das Diagramm?',
          options: [{ t: 'Je weiter das Raumschiff weg ist, desto länger braucht der Funkspruch.', ok: true }, { t: 'Je weiter das Raumschiff weg ist, desto schneller ist der Funkspruch.' }, { t: 'Ein Funkspruch braucht immer 8 Minuten.' }] },
        { id: 'fu5', stufe: 3, wo: ['A3', 'D2'], rechnen: true, q: 'Das Raumschiff ist 100 Millionen Kilometer von der Erde entfernt. Wie lange dauert es, bis die Antwort auf eine Frage zurück ist?',
          options: [{ t: 'etwa 6 Minuten' }, { t: 'etwa 12 Minuten', ok: true }, { t: 'etwa 100 Minuten' }] },
        { id: 'fu6', stufe: 3, wo: ['A3', 'A4'], q: 'Warum muss die Crew bei Gefahr selbst entscheiden?',
          options: [{ t: 'Die Bodenstation ist nachts geschlossen.' }, { t: 'Funkgeräte funktionieren im Weltall nicht.' }, { t: 'Eine Antwort von der Erde käme zu spät.', ok: true }] }
      ]
    },

    /* ================================================================ */
    {
      id: 'mars', nr: 4, name: 'Mars', code: 'MARS', color: '#f08a3c',
      titel: 'Landung auf dem Mars',
      textsorte: 'Sachtext und Karte mit Legende',
      leseanforderung: 'Mehrere Bedingungen aus dem Text sammeln und auf einer Karte prüfen (Ausschlussverfahren). Eine Reihenfolge aus einem Sachtext entnehmen.',
      lehrkraft: 'Mission im Cockpit: Landekarte aus dem Kartenfach nehmen und in den Datenbildschirm stecken. Lesen: Sachtext „Landung auf dem roten Planeten“ und Landekarte. Steuern: den Platz wählen, der flach ist, wenige große Steine hat und tief liegt, dann die drei Landeschritte in der Reihenfolge aus Absatz 3 auslösen.',
      minuten: 11,
      aussicht: 'mars',
      ankunft: {
        zeit: 'Sieben Monate nach dem Start',
        zeilen: [
          ['rana', 'Hier spricht Dr. Rana aus der Station Rote Düne. Willkommen am Mars! Sucht euch einen sicheren Landeplatz. Ich komme dann mit dem Rover zu euch.'],
          ['leo', 'Wow, der Mars! Jetzt wird es spannend.', 'staunen']
        ]
      },
      szene: {
        intro: 'Sieben Monate nach dem Start ist der Mars ganz nah! Dr. Rana wartet in ihrer Station. Jetzt brauchst du einen sicheren Landeplatz.',
        goal: 'Der Bordcomputer zeigt die Landekarte und den Text über die Landung. Lies genau!',
        items: { karte: { name: 'Landekarte', icon: 'karte' } },
        hotspots: [
          { id: 'fenster', name: 'Fenster', art: 'none', x: 6, y: 6, w: 56, h: 44,
            look: 'Der rote Mars füllt das ganze Fenster. Du siehst Krater und eine lange Schlucht.',
            takeNo: 'Den Mars einpacken? Da bräuchtest du einen sehr, sehr großen Rucksack.',
            talkNo: 'Du rufst: „Hallo, Mars!“ Der Mars antwortet nicht. Aber Dr. Rana vielleicht, über Funk.' },
          { id: 'herbert', name: 'Pflanze Herbert', label: 'Herbert', art: 'plant', x: 67, y: 18, w: 15, h: 32,
            look: 'Herbert drückt seine Blätter an die Scheibe. Er will auch hinunterschauen.',
            takeNo: 'Herbert bleibt am Fenster. Er will die Landung sehen.',
            talkNo: 'Du flüsterst: „Gleich sind wir da, Herbert.“ Er wackelt ein bisschen mit einem Blatt.' },
          { id: 'funk', name: 'Funkgerät', art: 'radio', x: 2, y: 58, w: 16, h: 38,
            look: 'Das Funkgerät. Dr. Rana ist gut zu hören. Der Mars ist ja schon ganz nah.',
            takeNo: 'Das Funkgerät ist fest eingebaut.',
            talk: 'rana', speaker: 'Dr. Rana' },
          { id: 'kartenfach', name: 'Kartenfach', art: 'mapbox', x: 22, y: 60, w: 18, h: 36,
            look: 'Im Kartenfach steckt eine zusammengerollte Landekarte.',
            after: 'Ein leeres Kartenfach. Die Landekarte hast du schon.',
            take: { item: 'karte', text: 'Du nimmst die Landekarte aus dem Fach. Ab in den Rucksack!' },
            talkNo: 'Das Kartenfach raschelt. Mehr hat es nicht zu sagen.' },
          { id: 'schirm', name: 'Datenbildschirm', label: 'Daten', art: 'screen', x: 46, y: 58, w: 20, h: 36,
            look: 'Auf dem Bildschirm blinkt: Bitte Landekarte einlegen.',
            takeNo: 'Der Bildschirm ist fest eingebaut.',
            talkNo: 'Der Bildschirm blinkt nur: Bitte Landekarte einlegen.',
            use: { karte: { text: 'Du schiebst die Landekarte in den Leseschlitz. Der Bordcomputer zeigt die Landezone und den Text über die Landung.', goal: true } },
            useNo: 'Der Bildschirm braucht eine Landekarte.' },
          { id: 'leo', name: 'LEO', art: 'leo', mood: 'jubeln', x: 84, y: 52, w: 15, h: 44,
            look: 'LEOs Antenne leuchtet doppelt so hell wie sonst. Er ist aufgeregt.',
            takeNo: 'LEO piept: „Ich bleibe lieber auf meinem Platz!“',
            talk: 'leo' }
        ],
        dialogs: {
          rana: { start: 'a', nodes: {
            a: { say: 'Hier spricht Dr. Rana aus der Station Rote Düne. Willkommen am Mars!', choices: [
              { t: 'Wo sollen wir landen?', reply: 'Das entscheidest du. Auf der Landekarte sind vier Plätze eingezeichnet. Lies vorher genau, was einen guten Landeplatz ausmacht.' },
              { t: 'Was erforschst du hier?', reply: 'Steine, Staub und Wetter. Am liebsten den Staub. Er ist überall, sogar in meinen Socken.' },
              { t: 'Bis gleich, Dr. Rana!', reply: 'Bis gleich! Ich hole euch mit dem Rover ab.', end: true }
            ] }
          } },
          leo: { start: 'a', nodes: {
            a: { say: 'Wow! Siehst du den Mars? Gleich landen wir!', choices: [
              { t: 'Wie landen wir?', reply: 'Das steht im Text über die Landung. Den zeigt der Bordcomputer, sobald er die Landekarte hat.' },
              { t: 'Bist du aufgeregt?', reply: 'Meine Antenne leuchtet doppelt so hell. Das heißt: ja!' },
              { t: 'Bis gleich, LEO!', reply: 'Ich bin hier, wenn du mich brauchst.', end: true }
            ] }
          } }
        },
        hints: [
          'Frag Dr. Rana über Funk, wo ihr landen sollt.',
          'Im Kartenfach liegt die Landekarte. Tippe auf das Kartenfach und dann auf „Nehmen“.',
          'Tippe auf den Datenbildschirm und dann auf „Benutzen: Landekarte“.'
        ],
        solution: [{ h: 'kartenfach', a: 'take' }, { h: 'schirm', a: 'use', item: 'karte' }]
      },
      text: {
        titel: 'Landung auf dem roten Planeten',
        absaetze: [
          ['Der Mars ist etwa halb so groß wie die Erde.', 'Er sieht rot aus, weil in seinem Staub viel gerostetes Eisen steckt.', 'Es gibt dort hohe Berge und tiefe Schluchten.', 'Der Vulkan Olympus Mons ist etwa 25 Kilometer hoch, so hoch wie kein anderer bekannter Vulkan.'],
          ['Die Luft auf dem Mars ist sehr dünn.', 'Sie besteht vor allem aus Kohlenstoffdioxid.', 'Ein Fallschirm allein kann ein Raumschiff darum nicht genug abbremsen.'],
          ['Die Landung hat deshalb drei Schritte.', 'Zuerst bremst der Hitzeschild in der Luft und schützt vor der Hitze.', 'Dann öffnet sich der Fallschirm.', 'Zum Schluss zünden die Bremsraketen.'],
          ['Ein guter Landeplatz ist flach und hat wenige große Steine.', 'Schluchten und Berghänge sind gefährlich.', 'Außerdem sollte der Platz möglichst tief liegen.', 'Dort ist mehr Luft über dem Boden, und der Fallschirm bremst besser.']
        ],
        grafiken: [
          { art: 'karte', kurz: 'K', name: 'Landekarte', zeileWort: 'Platz', titel: 'Landekarte (ausgedachte Landezone)',
            plaetze: [
              { id: 'A', typ: 'hochebene', gelaende: 'Hochebene, flach', steine: 'wenige', lage: 'sehr hoch', x: 22, y: 26 },
              { id: 'B', typ: 'schlucht', gelaende: 'Schlucht mit steilen Wänden', steine: 'einige', lage: 'sehr tief', x: 52, y: 44 },
              { id: 'C', typ: 'ebene', gelaende: 'Ebene, flach', steine: 'wenige', lage: 'tief', x: 30, y: 76 },
              { id: 'D', typ: 'steinfeld', gelaende: 'Steinfeld, flach', steine: 'sehr viele', lage: 'tief', x: 78, y: 70 }
            ] }
        ]
      },
      woerter: [
        { w: 'Schluchten', erklaerung: 'Tiefe, enge Täler mit steilen Wänden.' },
        { w: 'Vulkan', erklaerung: 'Ein Berg, aus dem heißes, flüssiges Gestein aus dem Inneren eines Planeten kommen kann. Das flüssige Gestein heißt Lava.' },
        { w: 'Kohlenstoffdioxid', erklaerung: 'Ein Gas. Wir Menschen atmen es aus.' },
        { w: 'Hitzeschild', erklaerung: 'Ein Schutzschild außen am Raumschiff. Er hält die große Hitze ab, wenn das Schiff in die Luft eines Planeten eintaucht.' },
        { w: 'Bremsraketen', erklaerung: 'Kleine Raketentriebwerke, die nach unten feuern. Sie bremsen das Raumschiff kurz vor dem Boden ab.' }
      ],
      werkzeuge: {
        ueberfliegen: 'Absatz 3 und Absatz 4 sind für die Landung am wichtigsten. Die Überschrift verrät dir das Thema.',
        fragen: 'Frag dich: Welcher Platz auf der Karte erfüllt alle Bedingungen aus Absatz 4?',
        klaeren: 'Beim Hitzeschild steht im selben Satz, was er tut. Bei Kohlenstoffdioxid hilft dir der Wortspeicher.',
        markieren: 'Merk dir drei Merkmale für einen guten Landeplatz: flach, wenige große Steine, tief.',
        zusammenfassen: 'Die Luft auf dem Mars ist dünn. Darum landet man in drei Schritten auf einem flachen, tief gelegenen Platz.'
      },
      steuern: {
        art: 'landung', titel: 'Landeanflug', kostenPlatz: 'treibstoff', kostenSchritte: 'schild',
        auftragA: 'Wähle auf der Landekarte einen Landeplatz. Tippe ihn an und bestätige ihn.',
        platz: 'C',
        fehlerPlatz: {
          A: { wo: ['A4', 'K1'], text: 'Neuer Anflug! Platz A liegt sehr hoch. Lies den Schluss von Absatz 4: Wo bremst der Fallschirm besser?' },
          B: { wo: ['A4', 'K2'], text: 'Neuer Anflug! Platz B ist eine Schlucht. Lies Absatz 4, Satz 2.' },
          D: { wo: ['A4', 'K4'], text: 'Neuer Anflug! Auf Platz D liegen sehr viele große Steine. Lies Absatz 4, Satz 1.' }
        },
        auftragB: 'Steuere die Landung. Tippe die drei Landeschritte in der richtigen Reihenfolge an.',
        schritte: [
          { id: 'raketen', t: 'Bremsraketen zünden' },
          { id: 'schild', t: 'Hitzeschild nach vorn' },
          { id: 'schirm', t: 'Fallschirm öffnen' }
        ],
        reihenfolge: ['schild', 'schirm', 'raketen'],
        hoehen: ['Eintritt in die Luft des Mars', 'Hoch über dem Boden', 'Kurz über dem Boden', 'Gelandet!'],
        fehlerSchritte: { wo: ['A3'], text: 'Das war der falsche Schritt. Lies Absatz 3: Was kommt zuerst, was danach, was zum Schluss?' },
        tippsA: [
          'Lies Absatz 4: Wie ist ein guter Landeplatz?',
          'Ein guter Platz ist flach, hat wenige große Steine und liegt tief. Prüfe jeden Platz auf der Karte.',
          'Nur Platz C ist flach, hat wenige große Steine und liegt tief.'
        ],
        tippsB: [
          'Lies Absatz 3.',
          'Zuerst kommt der Hitzeschild.',
          'Die Reihenfolge ist: Hitzeschild, Fallschirm, Bremsraketen.'
        ],
        erfolg: 'Aufgesetzt! Das Raumschiff steht sicher auf dem Mars.'
      },
      folge: {
        animation: 'landung', titel: 'Gelandet!',
        text: 'Der Hitzeschild glüht, der Fallschirm öffnet sich, die Bremsraketen fauchen. Eine Staubwolke steigt auf. Dann ist alles still. Wir sind auf dem Mars gelandet!',
        echt: 'Echte Mars-Landungen steuert der Bordcomputer ganz allein. Ein Funkspruch von der Erde käme viel zu spät. Das weißt du aus Etappe 3.'
      },
      check: [
        { id: 'ma1', stufe: 1, wo: ['A2'], q: 'Woraus besteht die Luft auf dem Mars vor allem?',
          options: [{ t: 'aus Sauerstoff' }, { t: 'aus Kohlenstoffdioxid', ok: true }, { t: 'aus Wasserdampf' }] },
        { id: 'ma2', stufe: 1, wo: ['A1'], q: 'Wie hoch ist der Vulkan Olympus Mons?',
          options: [{ t: 'etwa 25 Kilometer', ok: true }, { t: 'etwa 25 Meter' }, { t: 'etwa 2500 Kilometer' }] },
        { id: 'ma3', stufe: 2, wo: ['A1'], q: 'Warum sieht der Mars rot aus?',
          options: [{ t: 'Auf dem Mars ist es sehr heiß.' }, { t: 'Die Sonne färbt ihn rot.' }, { t: 'In seinem Staub steckt viel gerostetes Eisen.', ok: true }] },
        { id: 'ma4', stufe: 2, wo: ['A2', 'A3'], q: 'Warum braucht ein Raumschiff auf dem Mars Bremsraketen?',
          options: [{ t: 'Die Luft ist so dünn, dass der Fallschirm allein nicht genug bremst.', ok: true }, { t: 'Auf dem Mars gibt es keinen Boden.' }, { t: 'Bremsraketen machen das Schiff leichter.' }] },
        { id: 'ma5', stufe: 3, wo: ['A4', 'K4'], q: 'Platz D ist flach und liegt tief. Warum ist er trotzdem keine gute Wahl?',
          options: [{ t: 'Dort ist es zu dunkel.' }, { t: 'Dort liegen sehr viele große Steine.', ok: true }, { t: 'Dort gibt es zu viel Luft.' }] },
        { id: 'ma6', stufe: 3, wo: ['A4', 'K1'], q: 'Platz A ist flach, liegt aber sehr hoch. Warum ist das ein Problem?',
          options: [{ t: 'Dort ist der Boden zu weich.' }, { t: 'Dort ist der Mars nicht rot.' }, { t: 'Dort ist weniger Luft, und der Fallschirm bremst schlechter.', ok: true }] }
      ]
    }
  ],

  finale: {
    titel: 'Willkommen auf dem Mars!',
    zeilen: [
      ['rana', 'Da seid ihr ja! Perfekt gelandet. Willkommen auf dem Mars!'],
      ['leo', 'Wir haben es geschafft! Unterwegs hast du eine Checkliste, einen Funkspruch, ein Diagramm, Regeln, eine Karte und vier Sachtexte gelesen.', 'jubeln'],
      ['leo', 'Und jedes Mal hast du mit dem, was du gelesen hast, das Raumschiff sicher gesteuert. Jetzt bekommst du deine Urkunde!', 'jubeln']
    ]
  }
};
