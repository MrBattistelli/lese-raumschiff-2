// Hilfsfunktionen: Das Testskript spielt wie ein Kind (Klicks und Tippen).
// Die richtigen Lösungen kennt es aus data.js, so wie ein Kind, das die Texte gut gelesen hat.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { expect } = require('@playwright/test');

const BASE = 'http://127.0.0.1:4174/index.html';

function loadData() {
  const code = fs.readFileSync(path.join(__dirname, '..', 'data.js'), 'utf8');
  const ctx = { window: {} };
  vm.runInNewContext(code, ctx);
  return ctx.window.MARS_DATA;
}
const DATA = loadData();
const ET = DATA.etappen;
const STEPS = ['ankunft', 'szene', 'lesen', 'steuern', 'folge', 'checkIntro'];

// Nachbau des Code-Schemas, nur um im Test Codes für bestimmte Stände zu erzeugen.
const ALPHA = '23456789ACDEFHJKMNPRTWXY';
const PREFIX = ['START', 'SONNE', 'FUNK', 'MARS'];
function makeCode(level, n = 0) {
  const v = (97 * n + 211 * level + 53) % 576;
  return PREFIX[level - 1] + '-' + ALPHA[n] + ALPHA[Math.floor(v / 24)] + ALPHA[v % 24];
}
function isValidCode(code) {
  const m = /^([A-Z]+)-(.)(.)(.)$/.exec(code);
  if (!m) return false;
  const level = PREFIX.indexOf(m[1]) + 1;
  if (!level) return false;
  const n = ALPHA.indexOf(m[2]);
  if (n < 0 || ALPHA.indexOf(m[3]) < 0 || ALPHA.indexOf(m[4]) < 0) return false;
  return makeCode(level, n) === code;
}

// Text einer Fundstelle (A3 = Absatz 3, C2 = Zeile 2 der Grafik mit Kürzel C, D = ganze Grafik)
function grafikRows(g) {
  if (g.art === 'diagramm') return g.werte.map((w) => w.x + ': etwa ' + w.y + ' ' + g.einheit + '.');
  if (g.art === 'karte') return g.plaetze.map((p) => 'Platz ' + p.id + ': ' + p.gelaende + '. Große Steine: ' + p.steine + '. Lage: ' + p.lage + '.');
  const rows = g.zeilen.map((z, i) => (g.art === 'regeln' ? 'Regel ' + (i + 1) + ': ' + z : z));
  if (g.achtung) rows.push('Achtung: ' + g.achtung);
  return rows;
}
function woExists(et, code) {
  const m = /^([A-Z])(\d*)$/.exec(code);
  if (!m) return false;
  if (m[1] === 'A') return !!m[2] && Number(m[2]) >= 1 && Number(m[2]) <= et.text.absaetze.length;
  const g = et.text.grafiken.find((x) => x.kurz === m[1]);
  if (!g) return false;
  if (!m[2]) return true;
  const n = Number(m[2]);
  const len = g.art === 'diagramm' ? g.werte.length : g.art === 'karte' ? g.plaetze.length : g.zeilen.length;
  return n >= 1 && n <= len;
}
function woTextContent(et, code) {
  const m = /^([A-Z])(\d*)$/.exec(code);
  if (m[1] === 'A') return et.text.absaetze[Number(m[2]) - 1].join(' ');
  const g = et.text.grafiken.find((x) => x.kurz === m[1]);
  const rows = grafikRows(g);
  if (!m[2]) return rows.join(' ');
  if (g.art === 'checkliste' && Number(m[2]) === g.zeilen.length) return rows.slice(Number(m[2]) - 1).join(' ');
  return rows[Number(m[2]) - 1];
}
function woLabel(et, code) {
  const m = /^([A-Z])(\d*)$/.exec(code);
  if (m[1] === 'A') return 'Absatz ' + m[2];
  const g = et.text.grafiken.find((x) => x.kurz === m[1]);
  if (!m[2]) return g.name;
  const n = Number(m[2]);
  if (g.art === 'karte') return g.name + ', Platz ' + g.plaetze[n - 1].id;
  if (g.art === 'diagramm') return g.name + ', Säule ' + g.werte[n - 1].x;
  return g.name + ', ' + g.zeileWort + ' ' + n;
}

function exactRe(t) { return new RegExp('^\\s*' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*$'); }

function trackErrors(page) {
  const errors = [];
  page.on('pageerror', (e) => errors.push('JavaScript-Fehler: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('Konsole: ' + m.text()); });
  page.on('requestfailed', (r) => errors.push('Anfrage fehlgeschlagen: ' + r.url()));
  page.on('request', (r) => { if (!/^(http:\/\/127\.0\.0\.1:4174\/|data:|about:)/.test(r.url())) errors.push('Anfrage nach außen: ' + r.url()); });
  return errors;
}

async function expectScreen(page, name) {
  await expect(page.locator('main')).toHaveAttribute('data-screen', name);
}

async function gotoStart(page) {
  await page.goto(BASE);
  await expectScreen(page, 'start');
}

async function createProfile(page, name) {
  await page.getByTestId('new-profile').click();
  await expectScreen(page, 'new-profile');
  await page.getByTestId('name-input').fill(name);
  await page.getByTestId('name-submit').click();
  for (let i = 0; i < DATA.intro.length; i++) {
    await expectScreen(page, 'intro');
    await page.getByTestId('next').click();
  }
  await expectScreen(page, 'route');
}

async function resumeWithCode(page, code, name) {
  await page.getByTestId('have-code').click();
  await expectScreen(page, 'code-entry');
  await page.getByTestId('code-input').fill(code);
  await page.getByTestId('code-submit').click();
  await expectScreen(page, 'code-name');
  await page.getByTestId('name-input').fill(name);
  await page.getByTestId('name-submit').click();
  await expectScreen(page, 'route');
}

async function expectRouteStates(page, passed, unlockedAll = false) {
  await expectScreen(page, 'route');
  for (let nr = 1; nr <= ET.length; nr++) {
    const want = nr <= passed ? 'done' : (nr === passed + 1 || unlockedAll) ? 'open' : 'locked';
    await expect(page.getByTestId('etappe-card-' + nr)).toHaveAttribute('data-state', want);
  }
  await expect(page.getByTestId('etappe-card-finale')).toHaveAttribute('data-state', passed >= ET.length ? 'open' : 'locked');
}

async function clickOption(page, text, scope) {
  const root = scope || page;
  const opt = root.getByTestId('option').filter({ has: page.locator('.opt-text', { hasText: exactRe(text) }) });
  await expect(opt).toHaveCount(1);
  await opt.click();
}

// Steuer-Aufgaben richtig lösen
const STEER = {
  async schalter(page, et, st) {
    for (const id of st.reihenfolge) {
      const s = st.schalter.find((x) => x.id === id);
      await page.getByTestId('switch-' + id).click();
      await expect(page.getByTestId('switch-' + id)).toHaveAttribute('data-state', 'on');
      if (s.warten) await expect(page.getByTestId('switch-status')).toContainText(s.warten.fertig);
    }
  },
  async reihenfolge(page, et, st) {
    for (const id of st.loesung) await page.getByTestId('card-' + id).click();
    await page.getByTestId('run-plan').click();
  },
  async kurs(page, et, st) {
    const okBtn = page.getByTestId('kurs-opt-' + st.optionenA.find((o) => o.ok).id);
    if (!/is-correct/.test((await okBtn.getAttribute('class')) || '')) await okBtn.click();
    await page.getByTestId('dir-' + st.richtung).click();
    for (let i = 1; i < st.sekunden; i++) await page.getByTestId('sek-plus').click();
    await expect(page.getByTestId('sek-value')).toHaveText(st.sekunden + ' Sekunden');
    await page.getByTestId('thrust').click();
  },
  async landung(page, et, st) {
    await page.getByTestId('platz-' + st.platz).click();
    await page.getByTestId('confirm-platz').click();
    for (const id of st.reihenfolge) await page.getByTestId('step-' + id).click();
  }
};

const STEP = {
  async ankunft(page) { await page.getByTestId('next').click(); },
  async szene(page, et) {
    const st = et.szene;
    await expect(page.getByTestId('scene')).toBeVisible();
    for (const a of st.solution) {
      await page.getByTestId('hs-' + a.h).click();
      if (a.a === 'take') await page.getByTestId('act-take').click();
      else if (a.a === 'use') await page.getByTestId('act-use-' + a.item).click();
      else if (a.a === 'look') await page.getByTestId('act-look').click();
      else if (a.a === 'talk') {
        await page.getByTestId('act-talk').click();
        for (const t of a.choices) {
          await page.getByTestId('dlg-choice').filter({ has: page.locator('.opt-text', { hasText: exactRe(t) }) }).click();
        }
      }
    }
    await expect(page.getByTestId('scene')).toHaveAttribute('data-solved', 'true');
    await expect(page.getByTestId('feedback-ok')).toContainText(st.goal);
    await page.getByTestId('next').click();
  },
  async lesen(page, et) {
    await expect(page.getByTestId('reading-text')).toContainText(et.text.titel);
    await page.getByTestId('next').click();
  },
  async steuern(page, et) {
    await STEER[et.steuern.art](page, et, et.steuern);
    await expect(page.locator('main > .screen')).toHaveAttribute('data-solved', 'true');
    await page.getByTestId('next').click();
  },
  async folge(page) { await page.getByTestId('next').click(); },
  async checkIntro(page) { await page.getByTestId('check-start').click(); }
};

async function expectStep(page, et, i) {
  await expectScreen(page, 'step');
  await expect(page.locator('main > .screen')).toHaveAttribute('data-step-type', STEPS[i]);
  await expect(page.locator('main .kicker-step')).toHaveText('Teil ' + (i + 1) + ' von ' + STEPS.length);
}

// Spielt alle Schritte einer Etappe bis zum Start des Checks.
async function playSteps(page, et) {
  for (let i = 0; i < STEPS.length; i++) {
    await expectStep(page, et, i);
    await STEP[STEPS[i]](page, et);
  }
  await expectScreen(page, 'check-question');
}

// Spielt die Schritte ab Etappenbeginn, bis der gewünschte Schritt erreicht ist.
async function playUntil(page, et, type) {
  for (let i = 0; i < STEPS.length; i++) {
    await expectStep(page, et, i);
    if (STEPS[i] === type) return;
    await STEP[STEPS[i]](page, et);
  }
  throw new Error('Schritt nicht gefunden: ' + type);
}

// plan: Liste mit true (richtig antworten) oder false (falsch antworten)
async function answerCheck(page, et, plan) {
  const shown = [];
  for (let i = 0; i < plan.length; i++) {
    await expectScreen(page, 'check-question');
    await expect(page.getByTestId('question-count')).toHaveText('Frage ' + (i + 1) + ' von 3');
    const qtext = (await page.getByTestId('question-text').textContent()).trim();
    const q = et.check.find((x) => x.q === qtext);
    if (!q) throw new Error('Frage nicht im Fragenpool: ' + qtext);
    const optTexts = (await page.locator('[data-testid="option"] .opt-text').allTextContents()).map((t) => t.trim());
    const correct = q.options.find((o) => o.ok).t;
    shown.push({ id: q.id, stufe: q.stufe, pos: optTexts.indexOf(correct), q });
    const target = plan[i] ? correct : q.options.find((o) => !o.ok).t;
    await clickOption(page, target);
    await expect(page.getByTestId(plan[i] ? 'feedback-ok' : 'feedback-no')).toBeVisible();
    await expect(page.getByTestId('lamp-label')).toHaveText(plan.slice(0, i + 1).filter(Boolean).length + ' von 3 grün');
    await page.getByTestId('next').click();
  }
  await expectScreen(page, 'check-result');
  return shown;
}

async function passEtappe(page, et, plan = [true, true, true]) {
  await page.getByTestId('etappe-card-' + et.nr).click();
  await playSteps(page, et);
  const shown = await answerCheck(page, et, plan);
  await expect(page.locator('main > .screen')).toHaveAttribute('data-result', 'passed');
  await page.getByTestId('to-code').click();
  await expectScreen(page, 'save-code');
  const code = (await page.getByTestId('save-code').textContent()).trim();
  await page.getByTestId('code-written').click();
  return { code, shown };
}

// Nachgebaute Sprachausgabe für die Tests (der Browser im Test hat keine echten Stimmen)
function speechStub(voices) {
  return `(() => {
    window.__spoken = [];
    const voices = ${JSON.stringify(voices)};
    const stub = {
      getVoices: () => voices,
      speak: (u) => { window.__spoken.push(u.text); setTimeout(() => { if (u.onend) u.onend(); }, 300); },
      cancel: () => {},
      addEventListener: () => {},
      speaking: false
    };
    try { Object.defineProperty(window, 'speechSynthesis', { configurable: true, get: () => stub }); } catch (e) {}
    window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  })();`;
}

module.exports = {
  BASE, DATA, ET, STEPS, ALPHA, PREFIX, makeCode, isValidCode, grafikRows, woExists, woTextContent, woLabel, exactRe, trackErrors,
  expectScreen, gotoStart, createProfile, resumeWithCode, expectRouteStates, clickOption, STEER, STEP, expectStep,
  playSteps, playUntil, answerCheck, passEtappe, speechStub
};
