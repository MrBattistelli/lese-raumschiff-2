// Spieltests: Das Testskript spielt das Spiel durch wie ein Kind (Klicks, Tippen, Neuladen).
const { test, expect } = require('@playwright/test');
const H = require('./helpers');
const { DATA, ET } = H;

/* ------------------------------------------------------------------ */
test('G01 Spiel lädt ohne Fehler und ohne Verbindung nach außen', async ({ page }) => {
  const errors = H.trackErrors(page);
  await H.gotoStart(page);
  await expect(page).toHaveTitle('Das Lese-Raumschiff 2');
  await expect(page.locator('h1')).toContainText('Das Lese-Raumschiff 2');
  await expect(page.getByTestId('storage-notice')).toHaveCount(0);
  const csp = await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');
  expect(csp).toContain("default-src 'none'");
  expect(csp).not.toContain('connect-src');
  await page.getByTestId('new-profile').click();
  await page.getByTestId('back').click();
  await page.getByTestId('have-code').click();
  await page.getByTestId('back').click();
  await H.expectScreen(page, 'start');
  expect(errors).toEqual([]);
});

/* ------------------------------------------------------------------ */
test('G02 Profil anlegen, Intro, Flugroute mit gesperrten Etappen', async ({ page }) => {
  const errors = H.trackErrors(page);
  await H.gotoStart(page);
  await page.getByTestId('new-profile').click();
  await page.getByTestId('name-submit').click();
  await expect(page.getByTestId('name-error')).toContainText('Bitte gib deinen Namen ein.');
  await page.getByTestId('name-input').fill('  Mia  ');
  await page.getByTestId('name-submit').click();
  await H.expectScreen(page, 'intro');
  await expect(page.locator('.bubble')).toContainText('Hallo, Mia!');
  for (let i = 0; i < DATA.intro.length; i++) await page.getByTestId('next').click();
  await H.expectRouteStates(page, 0);
  await expect(page.getByTestId('route-0')).toHaveAttribute('data-current', 'true');
  await expect(page.getByTestId('route-1')).toHaveAttribute('data-state', 'open');
  await expect(page.getByTestId('route-2')).toHaveAttribute('data-state', 'locked');
  await page.getByTestId('etappe-card-3').click();
  await expect(page.getByTestId('modal')).toContainText('noch gesperrt');
  await page.getByTestId('locked-ok').click();
  await page.getByTestId('etappe-card-finale').click();
  await expect(page.getByTestId('modal')).toContainText('alle vier Etappen');
  await page.getByTestId('locked-ok').click();
  await page.getByTestId('my-code').click();
  await expect(page.getByTestId('modal')).toContainText('noch keinen Speichercode');
  await page.getByTestId('code-modal-close').click();
  await page.getByTestId('switch-profile').click();
  await page.getByTestId('new-profile').click();
  await page.getByTestId('name-input').fill('mia');
  await page.getByTestId('name-submit').click();
  await expect(page.getByTestId('name-error')).toContainText('gibt es auf diesem Gerät schon');
  expect(errors).toEqual([]);
});

/* ------------------------------------------------------------------ */
test('G03 Alle vier Etappen durchspielen, jeder Speichercode setzt in einem frischen Browser den Stand fort, Urkunde', async ({ page, browser }) => {
  test.setTimeout(360000);
  const errors = H.trackErrors(page);
  await H.gotoStart(page);
  await H.createProfile(page, 'Mia');
  const codes = [];
  const positions = [];
  for (const et of ET) {
    await H.expectRouteStates(page, et.nr - 1);
    // In Etappe 2 nur 2 von 3 richtig: das reicht
    const plan = et.nr === 2 ? [true, false, true] : [true, true, true];
    const { code, shown } = await H.passEtappe(page, et, plan);
    // Jeder Versuch prüft alle drei Stufen
    expect(shown.map((s) => s.stufe).sort()).toEqual([1, 2, 3]);
    shown.forEach((s) => positions.push(s.pos));
    expect(code).toMatch(new RegExp('^' + H.PREFIX[et.nr - 1] + '-[' + H.ALPHA + ']{3}$'));
    expect(code.length).toBeLessThanOrEqual(10);
    expect(H.isValidCode(code)).toBe(true);
    codes.push(code);

    const ctx = await browser.newContext();
    const p2 = await ctx.newPage();
    const e2 = H.trackErrors(p2);
    await H.gotoStart(p2);
    await expect(p2.getByTestId('no-profiles')).toBeVisible();
    await H.resumeWithCode(p2, code, 'Mia');
    await H.expectRouteStates(p2, et.nr);
    await p2.getByTestId('my-code').click();
    await expect(p2.getByTestId('modal').getByTestId('save-code')).toHaveText(code);
    await p2.getByTestId('code-modal-close').click();
    if (et.nr < ET.length) {
      await p2.getByTestId('etappe-card-' + (et.nr + 1)).click();
      await H.expectScreen(p2, 'step');
    }
    expect(e2).toEqual([]);
    await ctx.close();
    if (et.nr < ET.length) await H.expectScreen(page, 'route');
  }
  expect(new Set(codes).size).toBe(4);
  expect(new Set(positions).size).toBeGreaterThan(1);

  await H.expectScreen(page, 'finale');
  await expect(page.getByTestId('view')).toHaveAttribute('data-view', 'finale');
  await page.getByTestId('to-certificate').click();
  await H.expectScreen(page, 'title-choice');
  await H.clickOption(page, 'Mars-Pilotin');
  await H.expectScreen(page, 'certificate');
  await expect(page.getByTestId('cert-name')).toHaveText('Mia');
  await expect(page.getByTestId('cert-title')).toHaveText('Mars-Pilotin');
  await expect(page.getByTestId('cert-code')).toHaveText(codes[3]);
  const d = new Date();
  const today = String(d.getDate()).padStart(2, '0') + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + d.getFullYear();
  await expect(page.getByTestId('cert-date')).toHaveText(today);
  await page.emulateMedia({ media: 'print' });
  await expect(page.getByTestId('certificate')).toBeVisible();
  await expect(page.getByTestId('print')).toBeHidden();
  await expect(page.locator('#topbar')).toBeHidden();
  await page.emulateMedia({ media: 'screen' });
  await page.getByTestId('change-title').click();
  await H.clickOption(page, 'Mars-Pilot/in');
  await expect(page.getByTestId('cert-title')).toHaveText('Mars-Pilot/in');
  await page.getByTestId('cert-route').click();
  await H.expectRouteStates(page, 4);
  await expect(page.getByTestId('route-4')).toHaveAttribute('data-current', 'true');
  await page.getByTestId('etappe-card-finale').click();
  await H.expectScreen(page, 'finale');
  expect(errors).toEqual([]);
});

/* ------------------------------------------------------------------ */
// Steuern mit Fehlern: Anzeige sinkt, LEO nennt die Fundstelle, nie unter 1, danach richtig lösen
const WRONG = {
  async schalter(page, et, st) {
    // Falscher Schalter am Anfang
    await page.getByTestId('switch-zuenden').click();
    return st.fehler[st.reihenfolge[0]];
  },
  async reihenfolge(page, et, st) {
    for (const id of ['schutz', 'wasser', 'schlaf']) await page.getByTestId('card-' + id).click();
    await page.getByTestId('run-plan').click();
    // danach Felder wieder leeren
    return st.fehler.pos1;
  },
  async kurs(page, et, st) {
    await page.getByTestId('kurs-opt-warten').click();
    return st.optionenA.find((o) => o.id === 'warten').fehler;
  },
  async landung(page, et, st) {
    await page.getByTestId('platz-D').click();
    await page.getByTestId('confirm-platz').click();
    return st.fehlerPlatz.D;
  }
};
const KIND = { schalter: 'treibstoff', reihenfolge: 'schild', kurs: 'treibstoff', landung: 'treibstoff' };

for (const et of ET) {
  test('G04 Etappe ' + et.nr + ' (' + et.name + '): falsch steuern kostet ein Feld, LEO nennt die Fundstelle, kein Game Over', async ({ page }) => {
    const errors = H.trackErrors(page);
    const st = et.steuern;
    await H.gotoStart(page);
    if (et.nr === 1) await H.createProfile(page, 'Tim');
    else await H.resumeWithCode(page, H.makeCode(et.nr - 1, 7), 'Tim');
    await page.getByTestId('etappe-card-' + et.nr).click();
    await H.playUntil(page, et, 'steuern');
    const kind = KIND[st.art];
    const gauge = page.getByTestId('gauge-' + kind);
    await expect(gauge).toHaveAttribute('data-value', '5');
    const f = await WRONG[st.art](page, et, st);
    await expect(page.getByTestId('feedback-no')).toContainText(f.text);
    await expect(gauge).toHaveAttribute('data-value', '4');
    // Logbuch markiert die Fundstelle
    await page.getByTestId('logbook-open').click();
    const modal = page.getByTestId('modal');
    for (const w of f.wo) {
      if (/^A\d$/.test(w)) await expect(modal.locator('.para[data-para="' + w.slice(1) + '"]')).toHaveClass(/hl/);
      else if (/\d$/.test(w)) await expect(modal.locator('[data-ref="' + w + '"]')).toHaveClass(/hl-row/);
    }
    await page.getByTestId('logbook-close').click();
    // Tipps kommen der Reihe nach
    const tips = st.tipps || st.tippsA;
    for (let i = 0; i < 3; i++) {
      await page.getByTestId('steer-hint-btn').click();
      await expect(page.getByTestId('steer-hint')).toContainText(tips[i]);
    }
    // Viele weitere Fehler: Die Anzeige bleibt bei 1 stehen
    for (let i = 0; i < 5; i++) {
      if (st.art === 'reihenfolge') {
        for (let k = 1; k <= 3; k++) await page.getByTestId('slot-' + k).click();
        await WRONG.reihenfolge(page, et, st);
      } else if (st.art === 'kurs') {
        // Die falsche Entscheidung ist jetzt gesperrt, also falsch steuern
        if (i === 0) { await page.getByTestId('kurs-opt-selbst').click(); await page.getByTestId('dir-links').click(); }
        await page.getByTestId('thrust').click();
      } else {
        await WRONG[st.art](page, et, st);
      }
    }
    await expect(gauge).toHaveAttribute('data-value', '1');
    await expect(page.getByTestId('feedback-no')).toContainText('Reserve');
    if (st.art === 'reihenfolge') { for (let k = 1; k <= 3; k++) await page.getByTestId('slot-' + k).click(); }
    await H.STEER[st.art](page, et, st);
    await expect(page.locator('main > .screen')).toHaveAttribute('data-solved', 'true');
    await page.getByTestId('next').click();
    await expect(page.locator('main > .screen')).toHaveAttribute('data-step-type', 'folge');
    await expect(page.getByTestId('gauge-' + kind)).toHaveAttribute('data-value', '1');
    if (et.folge.echt) await expect(page.getByTestId('echt')).toContainText(et.folge.echt);
    // Nächste Etappe beginnt mit vollen Anzeigen
    expect(errors).toEqual([]);
  });
}

/* ------------------------------------------------------------------ */
test('G05 Etappe 1: Wer nicht auf die grüne Anzeige wartet, bekommt den Hinweis auf Schritt 2, Bordmusik kostet nichts', async ({ page }) => {
  const errors = H.trackErrors(page);
  const et = ET[0], st = et.steuern;
  await H.gotoStart(page);
  await H.createProfile(page, 'Lea');
  await page.getByTestId('etappe-card-1').click();
  await H.playUntil(page, et, 'steuern');
  await page.getByTestId('switch-musik').click();
  await expect(page.getByTestId('feedback-info')).toContainText('Musik steht nicht auf der Checkliste');
  await expect(page.getByTestId('gauge-treibstoff')).toHaveAttribute('data-value', '5');
  await page.getByTestId('switch-helm').click();
  await page.getByTestId('switch-strom').click();
  await expect(page.getByTestId('switch-strom')).toHaveAttribute('data-state', 'wait');
  await page.getByTestId('switch-pumpen').click();
  await expect(page.getByTestId('feedback-no')).toContainText(st.zuFrueh.strom.text);
  await expect(page.getByTestId('gauge-treibstoff')).toHaveAttribute('data-value', '4');
  await expect(page.getByTestId('switch-strom')).toHaveAttribute('data-state', 'on');
  await page.getByTestId('switch-pumpen').click();
  await page.getByTestId('switch-funk').click();
  await page.getByTestId('switch-zuenden').click();
  await expect(page.getByTestId('feedback-no')).toContainText(st.zuFrueh.funk.text);
  await expect(page.getByTestId('switch-funk')).toHaveAttribute('data-state', 'on');
  await expect(page.getByTestId('switch-status')).toContainText('Selin');
  await page.getByTestId('switch-zuenden').click();
  await expect(page.locator('main > .screen')).toHaveAttribute('data-solved', 'true');
  await expect(page.getByTestId('gauge-treibstoff')).toHaveAttribute('data-value', '3');
  expect(errors).toEqual([]);
});

/* ------------------------------------------------------------------ */
for (const et of ET) {
  test('G06 Etappe ' + et.nr + ' (' + et.name + '): Check absichtlich nicht bestehen, Hilfe, Logbuch, neue Fragen, nächste Etappe bleibt gesperrt', async ({ page }) => {
    const errors = H.trackErrors(page);
    await H.gotoStart(page);
    if (et.nr === 1) await H.createProfile(page, 'Ben');
    else await H.resumeWithCode(page, H.makeCode(et.nr - 1, 3), 'Ben');
    await page.getByTestId('etappe-card-' + et.nr).click();
    await H.playSteps(page, et);
    await page.getByTestId('logbook-open').click();
    await expect(page.getByTestId('modal').getByTestId('reading-text')).toContainText(et.text.titel);
    await page.getByTestId('logbook-close').click();
    const first = await H.answerCheck(page, et, [true, false, false]);
    await expect(page.locator('main > .screen')).toHaveAttribute('data-result', 'failed');
    await expect(page.getByTestId('to-code')).toHaveCount(0);
    const hint = page.getByTestId('fail-hint');
    const wrongWo = [].concat(first[1].q.wo, first[2].q.wo);
    for (const w of wrongWo) await expect(hint).toContainText(H.woLabel(et, w));
    await page.getByTestId('logbook-open').click();
    const modal = page.getByTestId('modal');
    for (const w of wrongWo) {
      if (/^A\d$/.test(w)) await expect(modal.locator('.para[data-para="' + w.slice(1) + '"]')).toHaveClass(/hl/);
      else if (/\d$/.test(w)) await expect(modal.locator('[data-ref="' + w + '"]')).toHaveClass(/hl-row/);
      else await expect(modal.getByTestId('grafik-' + w)).toHaveClass(/hl-row/);
    }
    await page.getByTestId('logbook-close').click();
    await page.getByTestId('retry').click();
    const second = await H.answerCheck(page, et, [false, false, false]);
    // Pro Stufe kommt beim neuen Versuch die andere Frage
    for (let i = 0; i < 3; i++) expect(second[i].id).not.toBe(first[i].id);
    await expect(page.locator('main > .screen')).toHaveAttribute('data-result', 'failed');
    await page.getByTestId('to-route').click();
    await page.getByTestId('confirm-route').click();
    await H.expectRouteStates(page, et.nr - 1);
    await page.reload();
    await page.getByTestId('profile-open').first().click();
    await H.expectRouteStates(page, et.nr - 1);
    expect(errors).toEqual([]);
  });
}

/* ------------------------------------------------------------------ */
test('G07 Wortspeicher: Wörter antippen, Erklärung lesen, Sammlung bleibt nach Neuladen erhalten', async ({ page }) => {
  const errors = H.trackErrors(page);
  const et = ET[1];
  await H.gotoStart(page);
  await H.resumeWithCode(page, H.makeCode(1, 5), 'Ida');
  await page.getByTestId('open-words').click();
  await expect(page.getByTestId('word-count')).toContainText('0 von');
  await page.getByTestId('words-close').click();
  await page.getByTestId('etappe-card-2').click();
  await H.playUntil(page, et, 'lesen');
  const wordBtns = page.getByTestId('wort');
  await expect(wordBtns).toHaveCount(et.woerter.length);
  for (const w of et.woerter.slice(0, 3)) {
    await page.locator('[data-testid="wort"][data-word="' + w.w + '"]').click();
    await expect(page.getByTestId('word-explain')).toHaveText(w.erklaerung);
    await expect(page.getByTestId('word-status')).toContainText('Neu in deinem Wortspeicher');
    await page.getByTestId('word-close').click();
  }
  await page.locator('[data-testid="wort"][data-word="' + et.woerter[0].w + '"]').click();
  await expect(page.getByTestId('word-status')).toContainText('schon in deinem Wortspeicher');
  await page.getByTestId('word-close').click();
  await page.getByTestId('open-words').click();
  await expect(page.getByTestId('word-count')).toContainText('3 von');
  for (const w of et.woerter.slice(0, 3)) await expect(page.getByTestId('word-list')).toContainText(w.erklaerung);
  await page.getByTestId('words-close').click();
  await page.reload();
  await page.getByTestId('profile-open').first().click();
  await page.getByTestId('route-words').click();
  await expect(page.getByTestId('word-count')).toContainText('3 von');
  expect(errors).toEqual([]);
});

/* ------------------------------------------------------------------ */
test('G08 Lese-Werkzeugkasten: alle fünf Werkzeuge geben den Tipp zur aktuellen Etappe', async ({ page }) => {
  const errors = H.trackErrors(page);
  await H.gotoStart(page);
  await H.resumeWithCode(page, H.makeCode(2, 1), 'Ole');
  const et = ET[2];
  await page.getByTestId('etappe-card-3').click();
  await H.playUntil(page, et, 'lesen');
  await page.getByTestId('tools-open').click();
  for (const k of Object.keys(DATA.werkzeugNamen)) {
    await page.getByTestId('tool-' + k).click();
    await expect(page.getByTestId('tool-tip')).toContainText(et.werkzeuge[k]);
  }
  await page.getByTestId('tools-close').click();
  await expect(page.getByTestId('modal')).toHaveCount(0);
  expect(errors).toEqual([]);
});

/* ------------------------------------------------------------------ */
test('G09 Vorlesen: nur mit Stimme auf dem Gerät, liest den Absatz vor, abschaltbar im Lehrkräftebereich', async ({ browser }) => {
  // a) lokale deutsche Stimme vorhanden
  const ctx = await browser.newContext();
  await ctx.addInitScript(H.speechStub([{ name: 'Testa', lang: 'de-DE', localService: true }, { name: 'Online', lang: 'de-DE', localService: false }]));
  const page = await ctx.newPage();
  const errors = H.trackErrors(page);
  const et = ET[0];
  await H.gotoStart(page);
  await H.createProfile(page, 'Noa');
  await page.getByTestId('etappe-card-1').click();
  await H.playUntil(page, et, 'lesen');
  const speak = page.locator('[data-testid="speak"]:visible');
  await expect(speak).toHaveCount(et.text.absaetze.length + et.text.grafiken.length);
  await speak.first().click();
  await expect(speak.first()).toHaveAttribute('aria-pressed', 'true');
  const spoken = await page.evaluate(() => window.__spoken);
  expect(spoken[0]).toBe(et.text.absaetze[0].join(' '));
  await expect(speak.first()).toHaveAttribute('aria-pressed', 'false');
  // Lehrkraft schaltet das Vorlesen aus
  await page.goto(H.BASE);
  await page.getByTestId('teacher-link').click();
  await page.getByTestId('teacher-code').fill('LEHRER');
  await page.getByTestId('teacher-open').click();
  await expect(page.getByTestId('teacher-speech-state')).toContainText('eingeschaltet');
  await expect(page.getByTestId('teacher-speech-state')).toContainText('gibt es eine deutsche Stimme');
  await page.getByTestId('teacher-speech').click();
  await expect(page.getByTestId('teacher-speech-state')).toContainText('ausgeschaltet');
  await page.getByTestId('teacher-back').click();
  await page.getByTestId('profile-open').first().click();
  await page.getByTestId('etappe-card-1').click();
  await H.playUntil(page, et, 'lesen');
  await expect(page.locator('[data-testid="speak"]:visible')).toHaveCount(0);
  expect(errors).toEqual([]);
  await ctx.close();

  // b) nur Online-Stimmen: kein Vorlese-Knopf
  const ctx2 = await browser.newContext();
  await ctx2.addInitScript(H.speechStub([{ name: 'Online', lang: 'de-DE', localService: false }, { name: 'English', lang: 'en-US', localService: true }]));
  const p2 = await ctx2.newPage();
  await H.gotoStart(p2);
  await H.createProfile(p2, 'Max');
  await p2.getByTestId('etappe-card-1').click();
  await H.playUntil(p2, et, 'lesen');
  await expect(p2.getByTestId('reading-text')).toBeVisible();
  await expect(p2.locator('[data-testid="speak"]:visible')).toHaveCount(0);
  await ctx2.close();
});

/* ------------------------------------------------------------------ */
test('G10 Mission: Ansehen, Nehmen, Sprechen, Rucksack, Tipps und freundliche Antworten', async ({ page }) => {
  const errors = H.trackErrors(page);
  const et = ET[0], st = et.szene;
  await H.gotoStart(page);
  await H.createProfile(page, 'Pia');
  await page.getByTestId('etappe-card-1').click();
  await H.playUntil(page, et, 'szene');
  const story = page.getByTestId('story');
  await expect(story).toContainText(st.intro);
  await expect(page.getByTestId('next')).toBeHidden();
  await page.getByTestId('hs-fenster').click();
  await page.getByTestId('act-look').click();
  await expect(story).toContainText(st.hotspots.find((x) => x.id === 'fenster').look);
  await page.getByTestId('act-take').click();
  await expect(story).toContainText('nicht einpacken');
  await page.getByTestId('hs-pult').click();
  await expect(page.locator('[data-testid^="act-use-"]')).toHaveCount(0);
  for (let i = 0; i < 2; i++) {
    await page.getByTestId('scene-hint').click();
    await expect(story).toContainText(st.hints[i]);
  }
  await page.getByTestId('hs-kim').click();
  await page.getByTestId('act-talk').click();
  await expect(story).toContainText('Ich bin Kim');
  await page.getByTestId('dlg-choice').filter({ hasText: 'Wo ist das Bordhandbuch?' }).click();
  await expect(story).toContainText('Fach unter deinem Sitz');
  await page.getByTestId('dlg-choice').filter({ hasText: 'Bis bald, Kim!' }).click();
  await expect(page.getByTestId('dlg-choice')).toHaveCount(0);
  await page.getByTestId('hs-fach').click();
  await page.getByTestId('act-take').click();
  await expect(page.getByTestId('bag-handbuch')).toBeVisible();
  await page.getByTestId('act-take').click();
  await expect(story).toContainText('nichts mehr zu holen');
  await page.getByTestId('hs-helm').click();
  await page.getByTestId('act-use-handbuch').click();
  await expect(page.getByTestId('scene')).not.toHaveAttribute('data-solved', 'true');
  await page.getByTestId('hs-pult').click();
  await page.getByTestId('act-use-handbuch').click();
  await expect(page.getByTestId('scene')).toHaveAttribute('data-solved', 'true');
  await page.getByTestId('next').click();
  await expect(page.locator('main > .screen')).toHaveAttribute('data-step-type', 'lesen');
  expect(errors).toEqual([]);
});

/* ------------------------------------------------------------------ */
test('G11 Neuladen, zwei Profile, Löschen im Spiel-Fenster', async ({ page }) => {
  const errors = H.trackErrors(page);
  await H.gotoStart(page);
  await H.createProfile(page, 'Anna');
  const { code: annaCode } = await H.passEtappe(page, ET[0]);
  await page.reload();
  const anna = page.getByTestId('profile-item').filter({ hasText: 'Anna' });
  await expect(anna.getByTestId('profile-status')).toContainText('1 von 4 Etappen');
  await anna.getByTestId('profile-open').click();
  await H.expectRouteStates(page, 1);
  await expect(page.getByTestId('route-1')).toHaveAttribute('data-current', 'true');
  await page.getByTestId('switch-profile').click();
  await H.createProfile(page, 'Ben');
  await H.expectRouteStates(page, 0);
  await page.getByTestId('switch-profile').click();
  const ben = page.getByTestId('profile-item').filter({ hasText: 'Ben' });
  await expect(ben.getByTestId('profile-status')).toContainText('0 von 4');
  let nativeDialog = false;
  page.on('dialog', (d) => { nativeDialog = true; d.dismiss(); });
  await anna.getByTestId('profile-delete').click();
  await page.getByTestId('delete-cancel').click();
  await expect(page.getByTestId('profile-item')).toHaveCount(2);
  await anna.getByTestId('profile-delete').click();
  await page.getByTestId('delete-confirm').click();
  await expect(page.getByTestId('profile-item')).toHaveCount(1);
  await page.reload();
  await expect(page.getByTestId('profile-item')).toHaveCount(1);
  await H.resumeWithCode(page, annaCode, 'Anna');
  await H.expectRouteStates(page, 1);
  expect(nativeDialog).toBe(false);
  expect(errors).toEqual([]);
});

/* ------------------------------------------------------------------ */
test('G12 Spiel funktioniert mit blockiertem Speicher, Weiterspielen über Speichercode', async ({ browser }) => {
  const ctx = await browser.newContext();
  await ctx.addInitScript(() => {
    const thrower = function () { throw new DOMException('Speichern ist blockiert', 'SecurityError'); };
    try { Object.defineProperty(window, 'localStorage', { configurable: true, get: thrower }); } catch (e) { /* ignorieren */ }
    try { Storage.prototype.setItem = thrower; Storage.prototype.getItem = thrower; Storage.prototype.removeItem = thrower; } catch (e) { /* ignorieren */ }
  });
  const page = await ctx.newPage();
  const errors = H.trackErrors(page);
  await H.gotoStart(page);
  await expect(page.getByTestId('storage-notice')).toBeVisible();
  await H.createProfile(page, 'Noah');
  const { code } = await H.passEtappe(page, ET[0]);
  await page.reload();
  await expect(page.getByTestId('no-profiles')).toBeVisible();
  await H.resumeWithCode(page, code, 'Noah');
  await H.expectRouteStates(page, 1);
  expect(errors).toEqual([]);
  await ctx.close();
});

/* ------------------------------------------------------------------ */
test('G13 Falsche Codes werden freundlich abgelehnt, Codes aus Teil 1 werden erkannt, Schreibvarianten akzeptiert', async ({ page }) => {
  const errors = H.trackErrors(page);
  await H.gotoStart(page);
  const good = H.makeCode(3, 11);
  const suffix = good.split('-')[1];
  const bad = [];
  for (let i = 0; i < 3; i++) {
    const other = H.ALPHA[(H.ALPHA.indexOf(suffix[i]) + 5) % H.ALPHA.length];
    bad.push('FUNK-' + suffix.slice(0, i) + other + suffix.slice(i + 1));
  }
  bad.push('MARS-' + suffix, 'FUNK-' + suffix[1] + suffix[0] + suffix[2], 'MARS-AAA', 'START-0O1', 'JUPITER-ABC', 'FUNK-4K', 'FUNK-4K7PP', '');
  for (const b of bad) {
    if (H.isValidCode(b)) continue;
    await page.getByTestId('have-code').click();
    await page.getByTestId('code-input').fill(b);
    await page.getByTestId('code-submit').click();
    await H.expectScreen(page, 'code-entry');
    await expect(page.getByTestId('code-error')).not.toBeEmpty();
    await page.getByTestId('back').click();
  }
  await page.getByTestId('have-code').click();
  await page.getByTestId('code-input').fill('VENUS-6EY');
  await page.getByTestId('code-submit').click();
  await expect(page.getByTestId('code-error')).toContainText('aus dem ersten Teil');
  await page.getByTestId('code-input').fill('start-0o1');
  await page.getByTestId('code-submit').click();
  await expect(page.getByTestId('code-error')).toContainText('nie 0, O, 1, I oder L');
  await page.getByTestId('back').click();
  for (const v of [good.toLowerCase(), good.replace('-', ''), '  ' + good.toLowerCase().replace('-', ' ') + '  ', good.split('').join(' ')]) {
    await page.getByTestId('have-code').click();
    await page.getByTestId('code-input').fill(v);
    await page.getByTestId('code-submit').click();
    await H.expectScreen(page, 'code-name');
    await expect(page.locator('.bubble')).toContainText('Etappen 1 bis 3');
    await page.getByTestId('back').click();
  }
  expect(errors).toEqual([]);
});

/* ------------------------------------------------------------------ */
test('G14 Lehrkräftebereich: nur mit LEHRER, Übersicht, Codes prüfen, Freischalten, Zurücksetzen', async ({ page }) => {
  const errors = H.trackErrors(page);
  await H.gotoStart(page);
  await H.createProfile(page, 'Clara');
  await page.getByTestId('switch-profile').click();
  for (const wrong of ['', 'LEHRERIN', 'Lehrkraft', '1234']) {
    await page.getByTestId('teacher-link').click();
    await page.getByTestId('teacher-code').fill(wrong);
    await page.getByTestId('teacher-open').click();
    await expect(page.getByTestId('teacher-error')).toHaveText('Der Code stimmt nicht.');
    await page.getByTestId('teacher-cancel').click();
    await H.expectScreen(page, 'start');
  }
  await page.getByTestId('teacher-link').click();
  await page.getByTestId('teacher-code').fill('lehrer');
  await page.getByTestId('teacher-code').press('Enter');
  await H.expectScreen(page, 'teacher');
  for (const et of ET) {
    await expect(page.getByTestId('teacher-etappen')).toContainText(et.textsorte);
    await expect(page.getByTestId('teacher-etappen')).toContainText(et.leseanforderung);
  }
  const res = page.getByTestId('teacher-check-result');
  for (let level = 1; level <= 4; level++) {
    await page.getByTestId('teacher-check-input').fill(H.makeCode(level, (level * 5) % 24).toLowerCase());
    await page.getByTestId('teacher-check').click();
    await expect(res).toHaveAttribute('data-valid', 'true');
    await expect(res).toHaveAttribute('data-level', String(level));
    for (let nr = 1; nr <= 4; nr++) await expect(res.getByTestId('teacher-et-' + nr)).toHaveAttribute('data-passed', String(nr <= level));
  }
  await page.getByTestId('teacher-check-input').fill('MARS-AAA');
  await page.getByTestId('teacher-check').click();
  await expect(res).toHaveAttribute('data-valid', 'false');
  const clara = page.getByTestId('teacher-profile').filter({ hasText: 'Clara' });
  await clara.getByTestId('teacher-unlock').click();
  await expect(page.getByTestId('teacher-profile').filter({ hasText: 'Clara' })).toContainText('alle Etappen freigeschaltet');
  await page.getByTestId('teacher-back').click();
  await page.getByTestId('profile-item').filter({ hasText: 'Clara' }).getByTestId('profile-open').click();
  await H.expectRouteStates(page, 0, true);
  await page.getByTestId('etappe-card-4').click();
  await H.expectScreen(page, 'step');
  await expect(page.locator('main > .screen')).toHaveAttribute('data-etappe', '4');
  await page.getByTestId('to-route').click();
  await page.getByTestId('confirm-route').click();
  await page.getByTestId('switch-profile').click();
  await page.getByTestId('teacher-link').click();
  await page.getByTestId('teacher-code').fill('LEHRER');
  await page.getByTestId('teacher-open').click();
  await page.getByTestId('teacher-reset').click();
  await page.getByTestId('reset-cancel').click();
  await expect(page.getByTestId('teacher-profile')).toHaveCount(1);
  await page.getByTestId('teacher-reset').click();
  await page.getByTestId('reset-confirm').click();
  await expect(page.getByTestId('teacher-no-profiles')).toBeVisible();
  await page.getByTestId('teacher-back').click();
  await expect(page.getByTestId('no-profiles')).toBeVisible();
  expect(errors).toEqual([]);
});

/* ------------------------------------------------------------------ */
test('G15 Reduzierte Bewegung: keine Animationen, Endbild ist trotzdem zu sehen', async ({ page }) => {
  const errors = H.trackErrors(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await H.gotoStart(page);
  await H.resumeWithCode(page, H.makeCode(3, 2), 'Eli');
  const et = ET[3];
  await page.getByTestId('etappe-card-4').click();
  await H.playUntil(page, et, 'folge');
  await expect(page.getByTestId('view')).toHaveAttribute('data-view', 'landung');
  const anims = await page.evaluate(() => Array.from(document.querySelectorAll('.land, .dust, .flame, .leo-antenna, .tw')).map((el) => getComputedStyle(el).animationName));
  expect(anims.length).toBeGreaterThan(0);
  for (const a of anims) expect(a).toBe('none');
  const t = await page.evaluate(() => getComputedStyle(document.querySelector('.land')).transform);
  expect(t === 'none' || t === 'matrix(1, 0, 0, 1, 0, 0)').toBe(true);
  expect(errors).toEqual([]);
});
