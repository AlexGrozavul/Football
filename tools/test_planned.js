// Me > Planned (match planner part 1, 2026-12-06). Headless Chromium, the clock fixed at
// Wednesday 2026-12-02 10:00 Berlin time, the fixture files and fixture-links.json replaced by
// the small fixtures below (the real holidays file is read: it covers 2026-07-30 to 2027-09-13).
// Checks: "Plan this match" on the club sheet's Fixtures (then "Planned"), adding by hand with
// its errors, the empty title showing "Home v Away", editing the title, the three kick-off
// statuses, the change note and "OK", a fixture gone from the data, the school-day and same-day
// marks, past ordering, delete with confirmation, the Me backup and the Matches export carrying
// the plans and an import that never overwrites a plan id, storage that throws, and 360 px in
// English and Romanian with a long title.
// Run: NODE_PATH=... node tools/test_planned.js .
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(process.argv[2] || '.');
const PORT = 8790, BASE = `http://localhost:${PORT}/Football/`;
const W = 360, H = 780;
const TYPES = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json',
  '.csv':'text/csv; charset=utf-8','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');
const results = [];
const check = (name, ok, detail = '') => { results.push(ok); console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail ? ' :: ' + detail : '')); };
const VFB = 'Q4512', KSC = 'Q105853', KEY = 'football-planner-planned';

// ---- the fixtures: VfB Stuttgart is football-data team 10 (BL1), Karlsruher SC is OpenLigaDB team 105 (bl2).
const team = (id, name) => ({id, name, shortName: name});
const VFBT = team(10, 'VfB Stuttgart'), FCB = team(5, 'FC Bayern München'), BVB = team(4, 'Borussia Dortmund'),
  SGE = team(19, 'Eintracht Frankfurt'), SCF = team(17, 'SC Freiburg');
const fd = (id, utcDate, status, home, away, matchday) => ({id, utcDate, status, matchday, stage: 'REGULAR_SEASON', group: null, home, away,
  homeGoals: status === 'FINISHED' ? 2 : null, awayGoals: status === 'FINISHED' ? 1 : null});
function bl1(variant){
  const m = [
    fd(9000, '2026-11-28T14:30:00Z', 'FINISHED', VFBT, SCF, 12),      // past
    fd(9001, '2026-12-12T14:30:00Z', 'TIMED', VFBT, FCB, 14),          // Sat: kick-off fixed
    fd(9002, '2026-12-19T00:00:00Z', 'SCHEDULED', BVB, VFBT, 15),      // placeholder midnight: not yet fixed
    fd(9003, '2026-12-15T19:30:00Z', 'TIMED', VFBT, SGE, 16),          // Tue, a school day
    fd(9004, '2027-01-16T14:30:00Z', 'POSTPONED', SCF, VFBT, 17),      // a status the docs do not describe: not known
  ];
  if(variant === 'moved') m[1] = fd(9001, '2026-12-13T16:30:00Z', 'TIMED', VFBT, FCB, 14);
  if(variant === 'gone') m.splice(3, 1);
  return {source: 'football-data.org v4', code: 'BL1', name: 'Bundesliga', teams: {}, matches: m};
}
const BL2 = {source: 'OpenLigaDB (api.openligadb.de)', shortcut: 'bl2', name: '2. Fußball-Bundesliga 2026/2027', teams: {}, matches: [
  {id: 777, utcDate: '2026-12-13T12:30:00Z', finished: false, round: '16. Spieltag', roundOrder: 16,
   home: team(105, 'Karlsruher SC'), away: team(7, 'Hertha BSC'), homeGoals: null, awayGoals: null, stadium: null, city: null}]};
const LINKS = {clubs: {
  [VFB]: {name: 'VfB Stuttgart', links: [{source: 'football-data', teamId: '10', teamName: 'VfB Stuttgart', basis: 'name', venue: null,
    competitions: [{code: 'BL1', file: 'data/fixtures/BL1.json', label: 'Bundesliga'}]}]},
  [KSC]: {name: 'Karlsruher SC', links: [{source: 'openligadb', teamId: '105', teamName: 'Karlsruher SC', basis: 'name', venue: null,
    competitions: [{code: 'bl2', file: 'data/fixtures/openligadb-bl2.json', label: '2. Bundesliga'}]}]}},
  notLinked: {}};

const server = http.createServer((req, res) => {
  const p = decodeURIComponent(req.url.split('?')[0]);
  if(!p.startsWith('/Football/')){ res.writeHead(404); return res.end(); }
  let f = path.join(ROOT, p.slice('/Football/'.length)); if(p.endsWith('/')) f = path.join(f, 'index.html');
  fs.stat(f, (e, st) => {
    if(e || !st.isFile()){ res.writeHead(404); return res.end('nf'); }
    res.writeHead(200, {'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store'});
    fs.createReadStream(f).pipe(res);
  });
});

(async () => {
  await new Promise(r => server.listen(PORT, r));
  const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, headless: true});
  const errors = [];
  const state = {variant: 'base'};
  async function newCtx({blockStorage = false} = {}){
    const ctx = await browser.newContext({viewport: {width: W, height: H}, isMobile: true, hasTouch: true, deviceScaleFactor: 1,
      serviceWorkers: 'block', timezoneId: 'Europe/Berlin', acceptDownloads: true});
    await ctx.clock.setFixedTime(new Date('2026-12-02T09:00:00Z'));
    await ctx.route('https://tiles.stadiamaps.com/**', r => r.fulfill({status: 200, contentType: 'image/png', headers: {'Access-Control-Allow-Origin': '*'}, body: PNG}));
    await ctx.route('https://api.stadiamaps.com/**', r => r.abort());
    await ctx.route('**/Football/data/fixtures/BL1.json', r => r.fulfill({status: 200, contentType: 'application/json', body: JSON.stringify(bl1(state.variant))}));
    await ctx.route('**/Football/data/fixtures/openligadb-bl2.json', r => r.fulfill({status: 200, contentType: 'application/json', body: JSON.stringify(BL2)}));
    await ctx.route('**/Football/data/clubs/fixture-links.json', r => r.fulfill({status: 200, contentType: 'application/json', body: JSON.stringify(LINKS)}));
    if(blockStorage) await ctx.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', {get(){ throw new Error('storage blocked'); }});
    });
    return ctx;
  }
  async function open(ctx, page){
    page = page || await ctx.newPage();
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE);
    await page.waitForFunction(() => / z\d+/.test(document.getElementById('zoomChip').textContent), null, {timeout: 30000});
    return page;
  }
  async function sheetFixtures(page, q){
    await page.evaluate(q => openSheet(CLUBS.find(c => c.id === q)), q);
    await page.waitForFunction(() => document.querySelector('#sheetFix .fx'), null, {timeout: 15000});
  }
  async function planned(page){
    await page.evaluate(() => document.getElementById('sheet') && closeSheet && closeSheet());
    await page.click('nav button[data-pane=me]');
    await page.click('#meTabPlanned');
    await page.waitForSelector('#plTitle');
    await page.waitForTimeout(150);
  }
  const cards = page => page.$$eval('#plList .pcard', cs => cs.map(c => ({id: c.dataset.plan, past: c.classList.contains('past'),
    title: c.querySelector('h3').innerText.trim(), text: c.innerText.replace(/\s+/g, ' ')})));
  const stored = page => page.evaluate(k => JSON.parse(localStorage.getItem(k) || 'null'), KEY);
  const sideways = page => page.evaluate(() => {
    const el = document.getElementById('pane-me');
    const over = [...el.querySelectorAll('*')].filter(x => { const r = x.getBoundingClientRect(); return r.width > 0 && (r.right > innerWidth + 1 || r.left < -1); });
    return {sw: el.scrollWidth, cw: el.clientWidth, doc: document.documentElement.scrollWidth, over: over.slice(0, 4).map(x => x.tagName + '.' + x.className)};
  });
  const noSideways = (name, s) => check(name, s.sw <= s.cw && s.doc <= W && !s.over.length, JSON.stringify(s));
  // A label that overflows, sits off screen, or takes more lines than allowed (the first four: one line; the last: two).
  const subsFit = page => page.evaluate(() => [...document.querySelectorAll('#meSubs button')].map((b, i, all) => {
    const r = b.getBoundingClientRect(), g = document.createRange(); g.selectNodeContents(b);
    const lines = new Set([...g.getClientRects()].map(x => Math.round(x.top))).size;
    return {t: b.textContent, w: Math.round(r.width), lines, bad: b.scrollWidth > b.clientWidth + 1 || r.right > innerWidth + 1 || r.left < -1 || lines > (i === all.length - 1 ? 2 : 1)};
  })).then(a => a.some(x => x.bad) ? a.map(x => `${x.t}:${x.w}px:${x.lines}${x.bad ? '!' : ''}`) : []);

  // ---------------------------------------------------------------- planning from the fixture data
  const ctx = await newCtx();
  const page = await open(ctx);
  await page.evaluate(() => { try{ localStorage.removeItem('football-planner-planned'); }catch(e){} });
  await sheetFixtures(page, VFB);
  const b0 = await page.$$eval('#sheetFix .fx', rows => rows.map(r => ({who: r.innerText.replace(/\s+/g, ' '), btn: r.querySelector('button.pbtn')?.textContent || '', tag: r.querySelector('.ptag')?.textContent || ''})));
  check('Club sheet Fixtures: every upcoming row has a "Plan this match" button', b0.length >= 4 && b0.every(r => r.btn === 'Plan this match'), JSON.stringify(b0).slice(0, 300));
  for(const id of [9001, 9002, 9003, 9004]) await page.click(`#sheetFix button.pbtn[data-plan-key="football-data:${id}"]`);
  await page.waitForTimeout(300);
  const b1 = await page.$$eval('#sheetFix .fx .ptag', ts => ts.map(t => t.dataset.planKey + '=' + t.textContent));
  check('A planned fixture shows "Planned" instead of the button', ['football-data:9001', 'football-data:9002', 'football-data:9003', 'football-data:9004'].every(k => b1.includes(k + '=Planned')), b1.join(', '));
  await page.click('#sheetFix details summary').catch(() => {});
  const pastBtn = await page.$('#sheetFix button.pbtn[data-plan-key="football-data:9000"]');
  if(pastBtn) await pastBtn.click();
  await sheetFixtures(page, KSC);
  await page.click('#sheetFix button.pbtn[data-plan-key="openligadb:777"]');
  await page.waitForTimeout(300);
  await sheetFixtures(page, VFB);
  const b2 = await page.$$eval('#sheetFix .fx .ptag', ts => ts.length);
  check('Opening the sheet again: the planned fixtures still say "Planned"', b2 >= 4, String(b2));
  const mrow = await page.evaluate(() => meetingRow({id: 9003, utcDate: '2026-12-15T19:30:00Z', status: 'TIMED', home: {id: 10, name: 'VfB Stuttgart'}, away: {id: 19, name: 'Eintracht Frankfurt'},
    _comp: 'Bundesliga', _src: 'football-data', _file: 'data/fixtures/BL1.json'}) + meetingRow({id: 9010, utcDate: '2027-02-15T19:30:00Z', status: 'TIMED', home: {id: 10, name: 'VfB Stuttgart'},
    away: {id: 4, name: 'Borussia Dortmund'}, _comp: 'Bundesliga', _src: 'football-data', _file: 'data/fixtures/BL1.json'}));
  check('Derby meetings rows: "Planned" for a planned fixture, "Plan this match" for another', /class="ptag"[^>]*>Planned</.test(mrow) && /class="pbtn"[^>]*>Plan this match</.test(mrow), mrow.slice(0, 200));
  let st = await stored(page);
  const s9001 = st?.planned.find(p => p.fixtureId === 9001);
  check('Stored under football-planner-planned: kind, source, fixture id, file, snapshot of the date and time, empty title, created date',
    !!s9001 && s9001.kind === 'fixture' && s9001.source === 'football-data' && s9001.file === 'data/fixtures/BL1.json' &&
    s9001.snap.utcDate === '2026-12-12T14:30:00Z' && s9001.snap.status === 'TIMED' && s9001.title === '' && s9001.created === '2026-12-02', JSON.stringify(s9001));

  // ---------------------------------------------------------------- the Planned section
  await planned(page);
  let C = await cards(page);
  const c1 = C.find(c => c.text.includes('FC Bayern'));
  check('Empty title shows "Home v Away"', c1 && c1.title === 'VfB Stuttgart v FC Bayern München', c1?.title);
  check('A fixture plan shows competition and matchday, home v away, the ground from the club files, date and kick-off in German time',
    c1 && /Bundesliga · Matchday 14/.test(c1.text) && /Ground: MHPArena/.test(c1.text) && /12 Dec/.test(c1.text) && /15:30/.test(c1.text), c1?.text);
  check('Kick-off status: TIMED says "Kick-off fixed"', c1 && /Kick-off fixed/.test(c1.text), c1?.text);
  const c2 = C.find(c => c.text.includes('Borussia Dortmund'));
  check('Kick-off status: SCHEDULED says "Kick-off not yet fixed" and the placeholder midnight reads "time not set"', c2 && /Kick-off not yet fixed/.test(c2.text) && /time not set/.test(c2.text) && !/01:00/.test(c2.text), c2?.text);
  const c4 = C.find(c => c.text.includes('SC Freiburg v VfB'));
  check('Kick-off status: a status the documentation does not describe (POSTPONED) says "Kick-off status not known"', c4 && /Kick-off status not known/.test(c4.text), c4?.text);
  const cK = C.find(c => c.text.includes('Karlsruher SC'));
  check('Kick-off status: an OpenLigaDB fixture says "Kick-off status not known"; its round is shown; its ground from the club files',
    cK && /Kick-off status not known/.test(cK.text) && /16\. Spieltag/.test(cK.text) && /Ground: Wildparkstadion/.test(cK.text), cK?.text);
  const c3 = C.find(c => c.text.includes('Eintracht Frankfurt'));
  check('A Tuesday outside the school holidays is marked "School day", and the note says public holidays are not in the data',
    c3 && /School day/.test(c3.text) && await page.$eval('#plSchoolNote', n => /Public holidays/.test(n.textContent)).catch(() => false), c3?.text);
  check('A Saturday gets no school-day mark', c1 && !/School day/.test(c1.text), c1?.text);

  // title edit
  await page.click(`.pcard[data-plan="${c1.id}"] button[data-pl=edit]`);
  await page.fill(`.pcard[data-plan="${c1.id}"] input[name=title]`, 'Bayern at home');
  await page.click(`.pcard[data-plan="${c1.id}"] form.ptitlef button[type=submit]`);
  await page.waitForTimeout(150);
  C = await cards(page);
  check('Editing the title: the new title shows and is stored', C.find(c => c.id === c1.id)?.title === 'Bayern at home' &&
    (await stored(page)).planned.find(p => p.id === c1.id).title === 'Bayern at home', C.find(c => c.id === c1.id)?.title);

  // by hand: errors first, then a good one on the same day as 9003
  await page.click('#plAddBtn');
  await page.click('#plForm button[type=submit]');
  const errs = await page.$$eval('#plForm [data-err]', es => es.map(e => e.dataset.err).sort().join());
  check('Add by hand: home, away, competition and date are required; nothing is stored', errs === 'away,competition,date,home' && (await stored(page)).planned.length === 6, errs);
  await page.fill('#plForm input[name=home]', 'Universitatea Cluj');
  await page.fill('#plForm input[name=away]', 'CFR Cluj');
  await page.fill('#plForm input[name=competition]', 'Superliga');
  await page.fill('#plForm input[name=round]', 'Etapa 19');
  await page.fill('#plForm input[name=date]', '2026-12-15');
  await page.$eval('#plForm input[name=time]', i => { i.type = 'text'; i.value = '25:00'; });   // a browser without a time picker
  await page.click('#plForm button[type=submit]');
  check('Add by hand: a bad time is refused and the typed values stay', await page.$eval('#plForm [data-err=time]', e => !!e).catch(() => false) &&
    await page.$eval('#plForm input[name=home]', i => i.value) === 'Universitatea Cluj');
  await page.fill('#plForm input[name=time]', '');
  await page.click('#plForm button[type=submit]');
  await page.waitForTimeout(150);
  C = await cards(page);
  const cm = C.find(c => c.text.includes('CFR Cluj'));
  check('Add by hand: saved; empty title shows "Home v Away"; competition, round, "added by hand", "Ground not known", no kick-off status',
    cm && cm.title === 'Universitatea Cluj v CFR Cluj' && /Superliga · Etapa 19 · added by hand/.test(cm.text) && /Ground not known/.test(cm.text) && !/Kick-off/.test(cm.text), cm?.text);
  check('Two plans on the same date are both marked "2 planned matches this day" (and both are school days)',
    /2 planned matches this day/.test(cm.text) && /School day/.test(cm.text) && /2 planned matches this day/.test(C.find(c => c.text.includes('Eintracht'))?.text || ''), cm?.text);
  // more by hand: a past one, one inside the Christmas holidays, one after the holidays file ends, a long title
  const addHand = async (o) => {
    await page.click('#plAddBtn');
    for(const [k, v] of Object.entries(o)) await page.fill(`#plForm input[name=${k}]`, v);
    await page.click('#plForm button[type=submit]');
    await page.waitForTimeout(120);
  };
  await addHand({home: 'Rapid', away: 'Dinamo', competition: 'Superliga', date: '2026-11-20', time: '20:30', ground: 'Giulești'});
  await addHand({home: 'FCSB', away: 'Farul', competition: 'Cupa României', date: '2026-12-23', ground: 'Arena Națională'});
  await addHand({home: 'Petrolul', away: 'Oțelul', competition: 'Superliga', date: '2027-10-05'});
  const LONG = 'A very long title for a cup night in Ploiesti with friends from work, 80 chars!!';
  await addHand({title: LONG, home: 'Petrolul Ploiești', away: 'Universitatea Craiova', competition: 'Cupa României', date: '2027-02-10', time: '18:00'});
  C = await cards(page);
  const hol = C.find(c => c.text.includes('FCSB')), late = C.find(c => c.text.includes('Oțelul')), rapid = C.find(c => c.text.includes('Rapid'));
  check('A weekday inside the school holidays gets no school-day mark', hol && !/School day/.test(hol.text), hol?.text);
  check('A weekday the holidays file does not cover gets no school-day mark', late && !/School day/.test(late.text), late?.text);
  check('Manual time shown as entered, ground as entered', rapid && /20:30/.test(rapid.text) && /Ground: Giulești/.test(rapid.text), rapid?.text);
  check('The long title is kept whole (80 characters)', C.some(c => c.title === LONG), String(LONG.length));
  const order = C.map(c => (c.past ? 'P:' : 'U:') + c.text.slice(0, 0) + (c.text.match(/(\d{1,2} \w{3})/) || [''])[0]);
  const ids = C.map(c => c.id);
  const pastIdx = C.map((c, i) => c.past ? i : -1).filter(i => i >= 0);
  check('Order: upcoming first by date, then the past ones marked "past", most recent first',
    pastIdx.length === 2 && pastIdx[0] === C.length - 2 && /past/.test(C[C.length - 1].title) &&
    C[C.length - 2].text.includes('28 Nov') && C[C.length - 1].text.includes('Rapid') && C[0].text.includes('12 Dec') && C[1].text.includes('13 Dec'), order.join(' | '));
  noSideways('360 px, English, with a long title: no sideways scroll', await sideways(page));
  check('360 px, English: the five Me sub-tabs fit', !(await subsFit(page)).length, (await subsFit(page)).join());

  // ---------------------------------------------------------------- the change note, OK, and a fixture gone
  state.variant = 'moved';
  await page.reload();
  await page.waitForFunction(() => / z\d+/.test(document.getElementById('zoomChip').textContent), null, {timeout: 30000});
  await planned(page);
  const was = await page.evaluate(() => planWhen('2026-12-12T14:30:00Z', 'TIMED'));
  let cb = (await cards(page)).find(c => c.id === c1.id);
  check('Date or time changed in the data: "Changed: was <old>" in the fixtures\' format, the new time shown', cb && cb.text.includes('Changed: was ' + was) && /15:30/.test(was) && /17:30/.test(cb.text), cb?.text);
  check('The snapshot stays until OK', (await stored(page)).planned.find(p => p.id === c1.id).snap.utcDate === '2026-12-12T14:30:00Z');
  await page.click(`.pcard[data-plan="${c1.id}"] button[data-pl=ok]`);
  await page.waitForTimeout(150);
  cb = (await cards(page)).find(c => c.id === c1.id);
  check('"OK": the note goes and the snapshot becomes the new date', cb && !/Changed/.test(cb.text) && (await stored(page)).planned.find(p => p.id === c1.id).snap.utcDate === '2026-12-13T16:30:00Z', cb?.text);
  state.variant = 'gone';
  await page.reload();
  await page.waitForFunction(() => / z\d+/.test(document.getElementById('zoomChip').textContent), null, {timeout: 30000});
  await planned(page);
  const cg = (await cards(page)).find(c => c.text.includes('Eintracht'));
  check('A fixture gone from the data: "Not in the fixture data any more", with the last known values', cg && /Not in the fixture data any more/.test(cg.text) &&
    /Matchday 16/.test(cg.text) && /15 Dec/.test(cg.text) && /20:30/.test(cg.text), cg?.text);
  state.variant = 'moved';

  // ---------------------------------------------------------------- delete
  const del = (await cards(page)).find(c => c.text.includes('Oțelul'));
  await page.click(`.pcard[data-plan="${del.id}"] button[data-pl=del]`);
  check('Delete asks first', await page.$eval(`.pcard[data-plan="${del.id}"] .pdelq`, e => /Delete “Petrolul v Oțelul”\?/.test(e.textContent)).catch(() => false));
  await page.click(`.pcard[data-plan="${del.id}"] button[data-pl=cancel]`);
  check('Cancel keeps it', (await cards(page)).some(c => c.id === del.id));
  await page.click(`.pcard[data-plan="${del.id}"] button[data-pl=del]`);
  await page.click(`.pcard[data-plan="${del.id}"] button[data-pl=del-yes]`);
  await page.waitForTimeout(120);
  check('Delete removes it from the list and from storage', !(await cards(page)).some(c => c.id === del.id) && !(await stored(page)).planned.some(p => p.id === del.id));

  // ---------------------------------------------------------------- backup, export, import
  const nPlans = (await stored(page)).planned.length;
  await page.click('#meTabTix'); await page.waitForSelector('#meExport');
  let [dl] = await Promise.all([page.waitForEvent('download'), page.click('#meExport')]);
  const meFile = JSON.parse(fs.readFileSync(await dl.path(), 'utf8'));
  check('Me backup: the file holds the plans exactly as stored, still version 3', meFile.version === 3 && Array.isArray(meFile.planned) && meFile.planned.length === nPlans &&
    JSON.stringify(meFile.planned) === JSON.stringify((await stored(page)).planned), `${meFile.planned?.length} of ${nPlans}`);
  check('Me backup: the message counts the plans', await page.$eval('#meMsg', (e, n) => e.textContent.includes('Planned matches in the file: ' + n + '.'), nPlans));
  await page.click('#meTabMatches'); await page.waitForSelector('#aIo-matches');
  check('Matches export is enabled with plans only (no imported match)', await page.$eval('#aIo-matches button[data-io=export]', b => !b.disabled));
  [dl] = await Promise.all([page.waitForEvent('download'), page.click('#aIo-matches button[data-io=export]')]);
  const mFile = JSON.parse(fs.readFileSync(await dl.path(), 'utf8'));
  check('Matches export: kind football-planner-matches, version 1, with the plans', mFile.kind === 'football-planner-matches' && mFile.version === 1 && mFile.planned.length === nPlans, String(mFile.planned?.length));
  // import: an existing id with a changed title (must not overwrite) plus a new plan
  const imp = JSON.parse(JSON.stringify(mFile));
  imp.planned[0].title = 'OVERWRITTEN?';
  const newPlan = {id: 'plimported1', kind: 'manual', title: 'From the file', created: '2026-12-01', home: 'Sepsi', away: 'Hermannstadt', competition: 'Superliga', round: '', date: '2027-03-06', time: '', ground: ''};
  imp.planned.push(newPlan);
  const impPath = path.join(require('os').tmpdir(), 'pl-import.json');
  fs.writeFileSync(impPath, JSON.stringify(imp));
  await page.setInputFiles('#aIo-matches input[data-io=file]', impPath);
  await page.waitForSelector('#aIo-matches button[data-io=store]');
  check('Matches import: the confirmation counts 1 plan to add and the rest already here', await page.$eval('#aIo-matches .amsg', (e, n) => new RegExp(`1 planned matches to add, ${n} already on this device`).test(e.textContent), nPlans), await page.$eval('#aIo-matches .amsg', e => e.textContent));
  await page.click('#aIo-matches button[data-io=store]');
  await page.waitForTimeout(200);
  st = await stored(page);
  check('Matches import adds the new plan and never overwrites an existing plan id', st.planned.length === nPlans + 1 && st.planned.some(p => p.id === 'plimported1') &&
    st.planned.find(p => p.id === imp.planned[0].id).title !== 'OVERWRITTEN?', JSON.stringify(st.planned.find(p => p.id === imp.planned[0].id)?.title));
  // Me import of the backup file with a changed title: replaces memberships etc., plans only added
  const me2 = JSON.parse(JSON.stringify(meFile));
  me2.planned[0].title = 'OVERWRITTEN BY ME?';
  me2.planned.push(Object.assign({}, newPlan, {id: 'plimported2', title: 'From the Me file'}));
  const mePath = path.join(require('os').tmpdir(), 'pl-me.json');
  fs.writeFileSync(mePath, JSON.stringify(me2));
  await page.click('#meTabTix'); await page.waitForSelector('#meImport');
  await page.setInputFiles('#meFile', mePath);
  await page.waitForSelector('#meConfirm');
  await page.click('#meConfirm button[data-act=import-yes]');
  await page.waitForTimeout(200);
  st = await stored(page);
  check('Me import adds the new plan and never overwrites an existing plan id', st.planned.length === nPlans + 2 && st.planned.some(p => p.id === 'plimported2') &&
    st.planned.find(p => p.id === me2.planned[0].id).title !== 'OVERWRITTEN BY ME?', `${st.planned.length}`);
  const bad = JSON.parse(JSON.stringify(mFile)); bad.planned = [{id: 'x y', kind: 'manual'}];
  fs.writeFileSync(impPath, JSON.stringify(bad));
  await page.click('#meTabMatches'); await page.waitForSelector('#aIo-matches');
  await page.setInputFiles('#aIo-matches input[data-io=file]', impPath);
  await page.waitForTimeout(200);
  check('Matches import: a bad plan is refused with its reason and nothing is stored', await page.$eval('#aIo-matches .amsg.bad', e => /planned match 1: “id” is missing or not valid/.test(e.textContent)).catch(() => false) &&
    (await stored(page)).planned.length === nPlans + 2);

  // ---------------------------------------------------------------- Romanian at 360 px
  await page.evaluate(() => setLang('ro'));
  await page.click('#meTabPlanned'); await page.waitForSelector('#plTitle'); await page.waitForTimeout(150);
  const ro = await page.evaluate(() => ({h: document.getElementById('plTitle').textContent, tabs: [...document.querySelectorAll('#meSubs button')].map(b => b.textContent.trim()),
    first: document.querySelector('#plList .pcard')?.innerText.replace(/\s+/g, ' ')}));
  check('Romanian: the tab, the heading and the card texts change', ro.tabs.join() === 'Statistici,Meciuri,În plan,Evenimente,Bilete/Abonamente' && /^Meciuri planificate/.test(ro.h) && /Etapa 14/.test(ro.first) && /Ora de start stabilită/.test(ro.first), JSON.stringify(ro));
  noSideways('360 px, Romanian, with a long title: no sideways scroll', await sideways(page));
  check('360 px, Romanian: the five Me sub-tabs fit', !(await subsFit(page)).length, (await subsFit(page)).join());
  await page.evaluate(() => setLang('en'));
  await ctx.close();

  // ---------------------------------------------------------------- storage that throws
  const bctx = await newCtx({blockStorage: true});
  const bp = await open(bctx);
  await sheetFixtures(bp, VFB);
  await bp.click('#sheetFix button.pbtn[data-plan-key="football-data:9001"]');
  await bp.waitForTimeout(200);
  check('Storage that throws: "Plan this match" says plans cannot be kept, the page keeps working', await bp.$eval('#sheetFix .pfailmsg', e => /cannot be kept/.test(e.textContent)).catch(() => false));
  await planned(bp);
  check('Storage that throws: the Planned section opens and says so', await bp.$eval('#plBlocked', e => !!e).catch(() => false) && await bp.$eval('#plNone', e => !!e).catch(() => false));
  await bctx.close();

  check('No page errors', !errors.length, errors.slice(0, 3).join(' | '));
  await browser.close(); server.close();
  const failed = results.filter(r => !r).length;
  console.log(`\n${results.length - failed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
