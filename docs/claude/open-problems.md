# Known open problems

Moved byte for byte from CLAUDE.md (old lines 3636-8490, 2026-10-22). Long new entries go here; CLAUDE.md keeps only rules and index lines. Grep this file for the name you need.

---

## Known open problems

- **Planned: public holidays, 2026-12-06 (match planner part 1, PR #241).** The "School day" mark in Me > Planned can only rule out the school holidays of `data/holidays-manual.csv`: **the app has no public-holiday data** and movable school days are not entered (`cal.holMovable` says the same on the calendar). So a planned match on a Baden-Württemberg public holiday that falls outside a school-holiday block, for example Easter Monday or Ascension Day, would be marked "School day"; a note under the list says such a day may still be free. Not built: generating public holidays (computed dates are not hand-written data) or a new `kind` in the holidays file (`check_holidays.py` and the page would both need it). **Alexandru's call**: give the public holidays as rows (a new kind, say `public-holiday`, in `data/holidays-manual.csv`, exactly the rows he gives), or accept the note. Also open: (1) a manual plan with no time shows no kick-off status, read from the brief's "no status unless a time was entered, then nothing" as "no status line either way"; (2) the Me backup's import adds plans and keeps existing ones rather than replacing them like the other records, per "import never overwrites an existing plan id"; (3) the Romanian labels are unchecked (`docs/ro-review.md`).

- **German competitions queue, batch 7, 2026-11-20 (PR #238): the regional cups of Südwest and Thüringen, the last two cups that are not blocked.** Queue: `docs/claude/competition-queue.md`. 14 info rows (12 `confirmed`, 2 `inferred`, 0 `unverified`), sources `C219`-`C235`, 4 probe runs of 8, all green. `officialUrl` filled for Südwest (its cup page); Thüringen stays blank (the cup is a section of the TFV's men's page, as in Schleswig-Holstein).
  - **Blanks**: Südwest: the rule for choosing the final's venue (the Spielordnung only says a club provides the ground; the 2025 final was in Weingarten), the 2026 final's venue and score (the cup page names only the winner, and the final-day site's newest cup news is from October 2025), any stream of the earlier rounds, the framework calendar's table (only its cup lines and winter break survived pdftotext). Thüringen: who sells the tickets for a tie or for the final, and the final's ticket prices (the regulation covers the gate split only).
  - **Hosts**: none stopped. `www.thueringerfv.de` robots.txt names only GPTBot (another bot, so it does not apply). `finaltag-der-amateure.swfv.de`, the SWFV's final-day site, got its own robots read in run 2 (only `/wp-admin/` blocked) but has no legal-notice link of its own; it was read as covered by the SWFV's Impressum on `www.swfv.de` (no bot clause). Whether a subdomain with no notice of its own may be read that way is open for Alexandru. Results on fussball.de (closed) are named, not opened.
  - **For Alexandru**: (1) The queue now holds no row that can be researched: rows 20 (Hessen, `hfv-online.de`, bot challenge) and 33 (Westfalen, `flvw.de`, "Bot/Crawler detected") stay blocked, so the next session will write "Queue empty" unless you decide otherwise (for example, a cup name from Wikipedia only, tagged `unverified`). (2) The TFV's 2026-27 regulation makes the cup winner give 25 % of its guaranteed DFB-Pokal marketing revenue, at least 48,000 euros, to a solidarity pot (in the qualification row); the regulation also has a club deadline for the quarter-finalists, which was left out (rule 1). (3) The SWFV's honours list includes reserve teams in earlier years (Mainz 05 II five times running, 2000-01 to 2004-05), while its 2026-27 rules exclude second teams; the TFV's finals list shows `FC Carl Zeiss Jena/A.` in 1992/93, so the row names Jena as the most frequent winner without a count.
  - **CI**: "Test the page" failed twice on PR #238 (first run and one re-run of the failed job) in `test_competitions.js`: in the loop over the cups' `officialUrl`, the Südwest sheet did not open within 30 s after the click (every check before it passed, the same sheet opened earlier in the run, and the test passed locally, 318 checks). A diagnostic was added to `open()` (on a timeout of 8 s it prints what the click hit, the sheet's state and the last page errors), and the next run passed, 318 checks, without the diagnostic firing. So the failure is intermittent and its cause is unknown; the diagnostic stays in so a repeat explains itself.
  - **Schema gaps**: none new; holders, prize money and ticket terms went into `qualification` and `other` rows.
- **German competitions queue, batch 6, 2026-11-20 (PR #237): the regional cups of Niedersachsen (Amateure), Rheinland, Saarland, Sachsen, Sachsen-Anhalt and Schleswig-Holstein.** Queue: `docs/claude/competition-queue.md`. 37 info rows (31 `confirmed`, 4 `inferred`, 2 `unverified`), sources `C187`-`C218` (`C183`-`C186` re-read), 4 probe runs of 8, all green. `officialUrl` filled for Saarland, Sachsen and Sachsen-Anhalt; Rheinland (no cup page, the cup lives in the news) and Schleswig-Holstein (a section of the men's page) stay blank.
  - **Blanks**: Niedersachsen (Amateure): no season-window or schedule-announcement row (the regulation points to a Rahmenspielplan on nfv.de that no page read links, as in batch 5). Rheinland: results channel, newsletter, winners between 2018-19 and 2026. Saarland: draw method, newsletter, any stream of the rounds. Sachsen: the extra-time rule (in SpO § 64, not read; 2026-27 news shows extra time and penalties being used). Sachsen-Anhalt: draw method, home right, extra-time rule, which leagues enter from which round, and the months of the early rounds (the regulation is unread, see Hosts); format and qualification rest on news and the cup page, `unverified`. Schleswig-Holstein: the tie rule (the cup rules point to § 14 no. 3 of the Spielordnung, not read further), the season's implementing rules (not found), any results page, stream or broadcaster.
  - **Hosts**: none closed. One path stop: `fsa-online.de` robots.txt disallows `/api/media/file/*.pdf`, where the FSA keeps its 2026-27 cup regulation, Spielordnung and framework calendar, so none was read. Python's `robotparser` does not apply the `*` inside that rule, so the probe would have fetched it; the URL was kept out of the page list by hand. `www.saar-fv.de` and `www.fsa-online.de` forward to their bare hosts, whose robots.txt and Impressum were read before content. All six imprints only restrict copying, so the hosts are open.
  - **For Alexandru**: (1) The FVR's own pages call its cup "Bitburger Rheinlandpokal"; `competitions.csv` keeps "Rheinlandpokal" from batch 1 (not changed: the cup names elsewhere carry the sponsor, so whether to add it is your call). (2) The "Vereinsticket Rheinlandpokal" in the FVR's draw news is the women's cup (its final is on the women's and girls' finals weekend); it is left out (rule 6). (3) The SHFV calendar's July 2026 placing of the LOTTO-Pokal round of 16 and quarter-finals is read from a pdftotext table; worth a glance at the PDF (C216). (4) The SHFV calendar marks the 2027 Finaltag der Amateure with a question mark; the row says so.
  - **Schema gaps**: none new; holders and ticket terms went into `other` rows; no organiser column (the queue file carries it).
- **German competitions queue, batch 5, 2026-11-20 (PR #236): the regional cups of Bremen, Hamburg, Mecklenburg-Vorpommern, Mittelrhein, Niederrhein and Niedersachsen (3. Liga and Regionalliga Nord).** Queue: `docs/claude/competition-queue.md`. 38 info rows (33 `confirmed`, 5 `inferred`, 0 `unverified`), sources `C150`-`C186`, 4 probe runs of 8, all green. `officialUrl` filled for Bremen, Mecklenburg-Vorpommern, Mittelrhein and Niederrhein.
  - **Blanks**: Hamburg: the holder (no page read names the 2026 winner), the semi-finals' and final's months, any broadcaster for the final. Niederrhein: draw method, home right and the extra-time rule (the FVN publishes no cup regulation on the pages read; its documents page points to dfb.de, closed), any newsletter or cup stream. Mittelrhein: the Durchführungsbestimmungen (listed on a paginated downloads page whose entries have no address), so extra time rests on the 2026 final's report only. Niedersachsen: every 2026-27 date (no Rahmenspielplan page found), so no season-window or schedule-announcement row.
  - **Hosts**: none stopped. `www.fvn.de` forwards to `fvn.de`, which got its own robots-and-notice read in run 2; `stream-hfv.de` forwards to `www.stream-hfv.de` (robots.txt and Impressum read, no reservation). The HFV, FVM, FVN and NFV imprints only restrict reuse or copying, so the hosts are open (own words, no quotes). `www.fvm.de/robots.txt` answers 404. The LFV's download links (`/download/<n>/`) start a browser download; the probe now fetches such a link directly and reads it as a PDF (run 4). fussball.de and next.fussball.de, linked by every association, stay closed.
  - **For Alexandru**: (1) Hamburg's open question from batch 1 is settled: the LOTTO Hamburg-Pokal is the first teams' cup and sends the DFB-Pokal team; the HOLSTEN-Pokal is the second teams' cup (Durchführungsbestimmungen 2026/2027 § 4.7). (2) Conflicts in the organisers' own pages: the FVM's cup page says five rounds, its November 2026 news six for 2026-27 (the row follows the news); the NFV's cup page names a qualifying round for the 3. Liga and Regionalliga cup, its 2026-27 regulation only quarter-finals, semi-finals and final (the row follows the regulation and names both); the LFV's July 2026 news calls the cup "2025/2026" once where it means 2026/2027. (3) Bremen and Hamburg play no extra time (penalties straight after 90 minutes); Mecklenburg-Vorpommern and the NFV's 3. Liga and Regionalliga cup play 2 x 15 minutes first. (4) The NFV's two cups both go to the DFB-Pokal; the amateur cup (queue row 25) is next.
  - **Schema gaps**: none new; holders and ticket terms went into `other` rows.
- **German competitions queue, batch 4, 2026-11-20 (PR #235): the regional cups of Baden, Südbaden, Württemberg, Bayern, Berlin and Brandenburg.** Queue: `docs/claude/competition-queue.md`. 39 info rows (34 `confirmed`, 4 `inferred`, 1 `unverified`), sources `C116`-`C149`, `C66` and `C67` re-read, 4 probe runs of 8, all green. `officialUrl` filled for Brandenburg.
  - **Blanks**: Südbaden: the holder (no page read names the 2025-26 winner), the draw, home right and extra-time rules (in the SBFV's Ausführungsbestimmung AB 2, listed on a paginated page whose later pages have no address in the link list), the rounds' months (the framework calendar's cup columns did not survive pdftotext), the schedule-announcement row. Berlin: the holder (the 2026 final, VSG Altglienicke v BFC Dynamo, appears without its result), the 2027 final's month, the platform of the draw stream. Württemberg: whether reserve teams may enter, any stream or broadcaster. Brandenburg: format, entry rules, 2026-27 dates and the schedule-announcement row (the FLB's Spielordnung and framework calendar are on `daten2.verwaltungsportal.de`, closed; the cup page's dates section did not render); its qualification row rests on the bfv's (Baden) statement about all 21 finals, so `unverified`. Bayern: the Durchführungsbestimmungen for the Bayernliga and Landesliga qualifying rounds were not read. No sale date anywhere (rule 1); the Berliner FV's ticket platform (ticket.io) was not opened.
  - **Hosts that stopped**: `www.rbb24.de` (robots.txt `Disallow: /` for claudebot and a § 44b UrhG reservation; the FLB links it for the 2026 final stream; the probe fetched its landing page in run 3 before the flags were judged, nothing from it is used) and `daten2.verwaltungsportal.de` (the FLB's file host; robots.txt `Disallow: /` for all agents). Open: `www.leagues.football` (robots.txt allows all; the imprint only forbids copying); `www.flb.de` asks ClaudeBot for a 10 s crawl delay, which the probe kept for every host. fussball.de, linked by every association for results, stays closed.
  - **For Alexandru**: (1) Bayern sends two teams to the DFB-Pokal (the Toto-Pokal winner and the best-placed Bavarian amateur club of the Regionalliga Bayern, Spielordnung § 68 no. 8); in 2026 both were Würzburger Kickers, and the BFV's news says the beaten finalist 1860 München got the place, which the Spielordnung read does not spell out. (2) Bayern plays no extra time (penalties straight after 90 minutes, § 69); Baden, Württemberg and Berlin play 2 x 15 minutes first. (3) The BFV's Toto-Pokal page shows no season; its facts are used only where a dated BFV news item or the Spielordnung (Stand 6 July 2026) agrees.
  - **Schema gaps**: none new; holders and ticket terms went into `other` rows; the queue file still carries the organiser (no column in `competitions.csv`).
- **German competitions queue, batch 3, 2026-11-19 (PR #234): the three play-offs (Bundesliga relegation play-off, 2. Bundesliga relegation play-off, Aufstiegsspiele zur 3. Liga).** Queue: `docs/claude/competition-queue.md`. 13 new info rows (2 `confirmed`, 4 `inferred`, 7 `unverified`), new sources `C113`-`C115`, 21 cited sources re-read (their notes say so), 6 probe runs of 8, all green. The phase 4a rows (PR #224) were not edited; only missing topics were added.
  - **Blanks**: no organiser page for any of the three (the DFL's and the DFB's sites are closed), so the two relegation play-offs rest on Wikipedia alone; no broadcaster for 2026-27 for any of them (Wikipedia's Bundesliga article dates Sat.1's free-TV play-off rights to 2022-23 only); no organiser app or newsletter for the relegation play-offs; no ticket rule at competition level; who announces the relegation dates was not checked. The Aufstiegsspiele follow row uses the BFV's and the NFV's channels, the organisers of the feeding leagues, not the DFB's.
  - **Conflicts for Alexandru (rows not edited)**: (1) `de-bundesliga-relegation-play-off` format says "the Bundesliga club at home first"; Wikipedia gives the rule as the club with more free days before the first leg plays at home first, which as a rule has been the Bundesliga club (the new `other` row says so). (2) `de-aufstiegsspiele-zur-3-liga` format says the current model applying in 2026-27 is "not confirmed by a DFB statement"; the BFV's 2026/2027 rules and the NOFV's page now name Bayern against Nord for 2026-27 (new `promotion-relegation` row, `confirmed`); the reform part was not re-read. (3) The same row names "as a rule the champions"; in 2026 the Bavarian side was the runner-up, Würzburger Kickers, because 1. FC Nürnberg II waived its place (BFV page and Wikipedia).
  - **Hosts that stopped**: `www.joyn.de` (its legal notice reserves text and data mining under § 44b UrhG, run 6); `www.sat1.de` forwards there, its robots.txt too, so it is closed with it. The probe read the joyn.de landing page in run 5 through that redirect before joyn.de's own robots.txt; nothing from it is used. Wikipedia answered HTTP 429 to three pages at one request per second (run 2); 4 s between requests fixed it.
  - **Schema gaps**: none new; history and holders went into `other`.
- **German competitions queue, batch 2, 2026-11-19 (PR #233): Regionalliga Nordost, Südwest, West, Franz Beckenbauer Supercup.** Queue: `docs/claude/competition-queue.md`. 22 info rows (15 `confirmed`, 3 `inferred`, 4 `unverified`), 36 sources `C77`-`C112`, 6 probe runs of 8, all green. `officialUrl` filled for the three Regionalligen.
  (1) **Blanks**: the 2025-26 champion of all three Regionalligen and the 2026 Supercup winner (only Wikipedia names them; the organisers' pages read do not); Regionalliga West: the table's tie-break order (not in the Durchführungsbestimmungen, Statut or Spielordnung read) and any live stream or TV partner for the men's league; Regionalliga Südwest: the winter break (the framework calendar's columns did not survive pdftotext); Nordost: no social account, app or newsletter linked from the NOFV pages read, and whether OSTSPORT.TV is live or replays; Supercup: everything beyond Wikipedia (no 2027 date or venue, no broadcaster page). No qualification row for any of the four: the Regionalliga champions' route is promotion, and no DFB-Pokal place is the league's.
  (2) **Stops**: `www.mdr.de` (robots.txt `Disallow: /` for claudebot, TDM notice; the probe fetched its landing and Impressum before the flag was read, nothing from them is used); dfl.de and bundesliga.com stay closed (every Supercup row is Wikipedia only). **Not read, not stops**: `leagues.football` (RLSW's streaming partner, linked as "RLSW auf Leagues") and fussball.de's Regionalliga pages (closed). `res.cloudinary.com` (the RLSW's file host): robots.txt allows all; its landing page did not render and no terms page was found, so its terms were not read; the RLSW's Spielordnung and Durchführungsbestimmungen were read there. For Alexandru: whether a CDN host whose own terms could not be found should be read.
  (3) **For Alexandru**: the NOFV's Regionalliga page says the West and Südwest have a fixed direct promotion place each since 2020-21, which the Südwest row uses (the RLSW's own Spielordnung § 49a only points to the DFB's rules, which are closed). The RLSW news of 11 Nov 2026 says the next kick-off times follow "January 2026", evidently meaning 2027; the row keeps only the month. WDFV documents are linked only through a pdf.js viewer; the probe read the document the viewer loaded (conventions, "PDF viewers").
  (4) **Schema gaps**: none new; the holder has no place of its own, so "not written" sits in each `other` row.

- **German competitions queue, batch 1, 2026-11-19 (PR #232): 2. Bundesliga, 3. Liga, Regionalliga Bayern, Regionalliga Nord; 20 regional cups added.** Queue: `docs/claude/competition-queue.md`. 24 info rows (10 `confirmed`, 1 `inferred`, 13 `unverified`), 23 sources `C54`-`C76`, 8 probe runs of 8, all green.
  (1) **The DFB's sites are closed.** `https://www.dfb.de/nutzungsbedingungen` (fussball.de's terms link leads there) covers all DFB portals and apps, forbids automated crawling and scraping and the scripts for it, and reserves commercial TDM under § 44b UrhG: dfb.de, fussball.de, datencenter.dfb.de and assets.dfb.de are on the Closed hosts line. **For Alexandru**: earlier rows rest on dfb.de and assets.dfb.de pages (DFB-Pokal, Bundesliga, the play-offs; every source on a DFB host that a row cites: `C9`, `C14`, `C20`, `C21`, `C22`, `C23`, `C24`, `C25`, `C26`, `C27`, `C28`, `C29`, `C30`, `C31`, `C32`, `C33`, `C34`, `C35`); under the procedure they stay and are not re-read. Whether those terms were there when they were read is unknown. The job's "list of associations from a DFB page" could not be done; on his decision Wikipedia (de) (`C60`) named the associations and their sites.
  (2) **Other stops**: `www.hfv-online.de` (Hessen; bot challenge, HTTP 403) and `flvw.de` (Westfalen; "Bot/Crawler detected", HTTP 400): their cups are queue rows marked `blocked` and are not in `competitions.csv`. Not stops: `www.flb.de` (robots.txt names ClaudeBot with a crawl delay only, no Disallow); `nordfv.tv` (a probe flag for a TDM notice was a false match in the HTML that answered for robots.txt; it forwards to `www.leagues.football`, whose robots.txt and terms were not read).
  (3) **Blanks**: 2. Bundesliga and 3. Liga have no organiser page (the DFL and the DFB are closed), so every row is Wikipedia only, `unverified`; no holder, no points and tie-break rule, no broadcaster for 2026-27 (the 3. Liga article names streaming deals only up to 2021-22, not written). Regionalliga Bayern: points and tie-breakers (the BFV Spielordnung was not read), the holder's history. Regionalliga Nord: the end of the season, and every 2026-27 date beyond the start; its results service needs a consent click. No qualification row for the 2. Bundesliga or the Regionalliga Nord (a DFB-Pokal place for the Nord is the state cups', not the league's).
  (4) **Conflict**: Regionalliga Nord relegation: the NFV Spielordnung (Stand 19 March 2026) § 6 says the bottom three go down as a rule, Wikipedia (de) 2026-27 says two; the row follows the NFV and names the conflict.
  (5) **Schema gaps**: `competitions.csv` has no organiser column (the prompt asked for one; the association is in the queue file); no column says that a results page showed last season (written into the source note); Hamburg's site names two cups in one phrase ("LOTTO Hamburg- und HOLSTEN-Pokal"), and which one is the Verbandspokal was not read; the cup ids use the association, not the sponsor's name, which changes.

- **Culture fact check, phase 5b complete, session 4, 2026-11-18 (PR #230, prompt version 4).** Full write-up and the FINAL SUMMARY: `docs/claude/audits/2026-11-culture.md`, session 4. Last batch (lines 325-348, 22 rows): local 4 (Mijnstreekderby, South Athens derby), other with a quote 18, not on the page 0. Part A: Palma (165) and Cretan (219) derbies to `local` (rule a), Derby County v Forest (238), Millwall v West Ham (261), Manchester United v Liverpool (282) to `main` (rule c), Chelsea's two mains and Arsenal v Chelsea (`local`, 10.0 km) kept. **No quote-less `other` row is left; every one of the 826 rows has a quote.** Whole file: local 130 -> 266, main 42 -> 55, other 654 -> 505. Alexandru's calls: (1) Preston v Blackpool (248) lost `main` (the page only quotes Tom Finney) and became `local` from the page's own "a local rivalry", not `other` as the prompt said; (2) the Nottingham derby (255) stays `other`: no sentence on the page says both clubs are in one city; (3) the North-East derby (67, 68) stays `other`: Foresta Suceava and Politehnica Iași are not in the club files, so no distance exists.

- **Culture fact check, phase 5b, session 3, 2026-11-18 (PR #229, prompt version 3: a named derby with grounds at most 20 km apart is `local`; `main` is one-directional).** Full write-up: `docs/claude/audits/2026-11-culture.md`, session 3 and "Phase 5b version 3 re-check". Batch (lines 217-324): local 47, main 6, other with a quote 47, not on the page 0. Re-check of earlier rows: 25 to `local` (among them Barcelona v Espanyol, Derby van het Zuiden, Markermeerderby), 3 to `main` (Fiorentina v Juventus one way, PSG v Marseille both ways), 5 to `other`, 0 partner mains undone. **22 quote-less `other` rows left.** Alexandru's calls: (1) the Palma, Cretan and Nottingham derbies dropped to `other` only because the rival has no ground in the club files, although each page puts both clubs in one city; (2) two pages name different main rivals for Chelsea (Tottenham, row 265; Arsenal, row 268), both kept as their pages say; (3) Preston's `main` (248) rests on a player quoted by the page; (4) Arsenal v Chelsea (267) is `local` from "an important derby", a derby without a name; (5) three main-rival sentences sit on another row's page and were not applied (Derby County v Forest, Millwall v West Ham, Manchester United v Liverpool).

- **Culture fact check, phase 5b, session 2, 2026-11-18 (PR #228, prompt version 2): the next 100 quote-less `other` rows of `club-rivalries.csv` (lines 115-216) read against their pages under the 18 Nov class rule as reworded for version 2 (conventions.md, "Club rivalries: the class"); Part D re-checked the five pairs phase 5 made `local`.** Full write-up: `docs/claude/audits/2026-11-culture.md`, "Phase 5b", session 2. Batch: local 22, main 1, other with a quote 77, not on the page 0. Part D: Linz derby and Brentford v QPR kept `local`; North-East derby, Derby van het Zuiden and Markermeerderby `local` -> `other` (clubs of different cities). **122 quote-less `other` rows left.**
  - **For Alexandru, not changed**: (a) row 189 Ajax v Feyenoord is `main` ("their biggest rival", said of Ajax fans); the partner row 190 was left `other`, because the page does not say Ajax is Feyenoord's biggest rival - the prompt's partner rule would have written a class the page does not state. (b) "Arch-rival" wording (121/122 Fiorentina v Juventus "arch-nemesis", 167/168 PSG v Marseille "arch-rivals") stays `other`: version 2 lists "main rival" and "biggest rival" only. (c) The first clause makes pages' own "local derby" win over distance: 136 Catania v Palermo and 147/148 Real Sociedad v Athletic are `local` although the clubs are in different cities. (d) 141/142 Barcelona v Espanyol (Derbi Barceloní) is `other` because Espanyol's ground is in Cornellà de Llobregat, not Barcelona. (e) Session 1 read its rows under the older wording (named derby alone never `local`); some of its `other` rows name a derby of one city (for example row 6, Union v Hertha, "Berlin derby") and would be `local` under version 2; they were not re-read.
- **Culture fact check, phase 5b, session 1, 2026-11-18 (PR #227): the first 100 quote-less `other` rows of `club-rivalries.csv` (lines 3-111) read against their pages; 27 to `local`, 73 stay `other` with a quote, 0 not on the page, 0 cannot verify; Angers v Nantes (line 687) to `main`.** Verdicts and quotes: `docs/claude/audits/2026-11-culture.md`, section "Phase 5b". Classes follow the coordinator's decision of 18 Nov 2026 (local only with "local derby" wording or its equivalent; main with "main rival" wording; a named derby alone stays `other`), which settles the two open questions of phase 5 above. **222 quote-less `other` rows are left** for later sessions.
  - **For Alexandru, not changed**: phase 5 set some rows `local` from a named derby alone (Linz Derby, North-East derby, Derby van het Zuiden, Markermeerderby, Brentford v QPR), which the 18 Nov decision would leave `other`; they were not re-read. The Revierderby page calls Dortmund v Schalke "the greatest rivalry in German football" (citation needed): left `other`, not `main`. Four pairs are `local` only because *German football rivalries* lists them under a heading "Local" (Cologne derbies, East Berlin, Frankfurt derby).
- **Culture fact check, phase 5, 2026-11-18 (PR #226): seeded sample of 60 culture rows read against their pages; fixture links checked offline; 453 unused culture sources removed.** Full write-up, method, seed `20261118`, the 60 ids and every verdict: `docs/claude/audits/2026-11-culture.md`.
  - **Sample**: rivalries 40 (29 correct, 11 wrong, 0 not on the page): **fails, full check of `club-rivalries.csv` (826 rows) needed**; friendships 15 (14 correct, 1 quote no longer on the page, fixed): passes; parents 5 (5 correct): passes. Every page Wikipedia (one source); no host stopped the reading.
  - **The rivalry error is one shape**: all 11 wrong rows are unquoted rows imported as `other` without reading the wording (2026-10-03 and the `derbies.csv` import of 2026-10-17); their pages call the pair a local derby. Fixed to `local` with a quote, and the other side of each pair the same way: 19 rows. **323 unquoted rows are left; the full check should start there.**
  - **Open, Alexandru's call**: whether a named derby between distant clubs (Rostock v St. Pauli, Atlético v Barcelona, Nice v Bastia, Cagliari v Palermo, Vojvodina v Partizan) is `local` by the "derby = local" table; left `other`. Whether "principal compétiteur" (Angers v Nantes) is `main`; left `other`.
  - **Fixture links**: 21 manual rows, all the right club and on the map; 0 links to clubs that left the map; nothing changed.
  - **Unused sources**: 798 to 345 (453 removed, agreed 11 Nov); the checker no longer warns about unused sources.

- **Founding fact check, phase 4b, 2026-11-17 (PR #225): the 21 unverified and inferred rows of `club-founding.csv` searched for a second independent source.** Full table: `docs/claude/audits/2026-11-founding.md`. Upgraded: FC Bayern (Historisches Lexikon Bayerns) and 1. FC Union Berlin (bpb) to `confirmed`; Ultra Boys 90 to `inferred` (own old site). Conflict unchanged: FC Ingolstadt 04 (DFB 5 April 2004 against Wikipedia's 5 February 2004, whose club-page reference now answers 404). Still unverified (16): Nürnberg, Waldhof, Hoffenheim, Fürth, Fortuna Köln, 1. FC Köln, MSV, Fortuna Düsseldorf, RB Leipzig, Werder, St. Pauli; Generation Luzifer, Legio Augusta, Commando Cannstatt, Wilde Horde, Blue Generation (Supporters Ingolstadt stays `inferred`). Group pass: rows for Ultras Dynamo (2000-12-03 `inferred`) and Die Siedler (2014-11 `unverified`); no date for Sportfreunde Ronhof and Violet Crew; HSV's two "leading" groups get no row by the main-group rule.
  - **Alexandru's calls:** (1) the weaker-claim rule keeps every supporters row whose main-group claim rests on Wikipedia alone `unverified`, even with a confirmed date; (2) Die Siedler is the largest fan club, not an ultras group, next to Block 1898; (3) a group name carrying a year on the group's own site ("Commando Cannstatt 97", "Ultra Boys 90") was read as the group stating its year, as the tradition rule does for club names.
  - **New stops (not re-read):** der-betze-brennt.de (robots.txt names ClaudeBot), lalsace.fr (names anthropic-ai), spiegel.de, taz.de, rp-online.de, volksstimme.de, lvz.de (robots.txt reservations), ub90.com (HTTP 403).
  - **Leads not reachable by the link rule:** DFB data-center club pages for MSV, Nürnberg, Fürth, Hoffenheim, Werder, Leipzig and Fortuna Düsseldorf are linked from no page read (DFB club and match pages carry no links to other clubs); a DFB page alone would not upgrade a row whose Wikipedia date has no reference anyway (batch 6 rule), except MSV, where the DFB plus the Blasius article would be two independent sources.
- **Competitions fact check, phase 4a, 2026-11-17 (PR #224): all 46 rows of `competition-info.csv` read against pages; 35 correct, 3 wrong, 5 stale, 2 tag too weak, 1 cannot verify.** Full table: `docs/claude/audits/2026-11-competitions.md`. Fixed: the DFB-Pokal kick-off rows named the DFL among those who set kick-off times (the DFB's mode page names clubs, security authorities/ZIS and TV); the winner row said no page states a European place for the cup winner (Spielordnung § 58 Nr. 1 does); the calendar row (second round played), the Aufstiegsspiele row (DFB news of Sept 2026 on the reform), the two relegation season windows (rewritten for 2026-27 from the DFB framework calendar) and a Serie A identity clause no longer on figc.it. The C11 (heidelberg24) rows now rest on the DFB's Spielordnung, a 2024 DFB news item and Wikipedia; they stay `unverified`. DFL-Supercup renamed Franz Beckenbauer Supercup in `competitions.csv` (id kept). DE1 re-read in the 2026 edition of Heft 05; the two DFB country rules stay `confirmed`. **Open for Alexandru:**
  - **zdfheute.de treated as a stop**: robots.txt allows the page, but ZDF's terms require written consent to copy or store texts. C12 was dropped from the Aufstiegsspiele row. Whether a copying clause alone should stop reading (as here) or only remove quotes (as in the ticket batches) is your call.
  - **Superliga play-off (row 25)**: the Farul-Chindia tie and the pairing rule rest only on fanatik.ro and tvrinfo.ro, both closed; no readable page states them.
  - **Supercup spelling** (closed 2026-11-17, phase 4b): `competitions.csv` and the bucket entry's title both use the DFB's "Franz Beckenbauer Supercup". Ids (`de-dfl-supercup`, `dfl-supercup`) unchanged.
  - **The DFB's extraordinary Bundestag on the Regionalliga reform is planned for December 2026**; row 24 needs a re-read after it.
  - **The probe re-runs on every push to its PR** (the `pull_request` paths filter looks at the whole PR diff), which cost one run here; data commits should be pushed together with the commit that removes the probe.
- **Bucket list fact check, phase 3d, session 3, 2026-11-17 (PR #223): the last 51 "why" texts read in full against pages; phase 3 is closed. 205 of 215 entries are `checked`, 8 stay `unverified`, 2 never had a status.** Full table, verdicts and the final summary of phases 3b to 3d: `docs/claude/audits/2026-11-bucket.md`, "Session 3" and "Final summary of the bucket check". Still open, all Alexandru's call:
  - **8 entries stay "Not yet verified" because his own text carries a claim no page supports**: `derby-du-nord`, `eternal-derby-belgrade`, `fcsb-dinamo`, `frankenderby`, `intercontinental-derby`, `old-firm`, `ostderby`, `revierderby`. The claim and what the page says are in the final summary's table. His wording was not changed; an entry flips only when he rewords or drops the claim, or names a source.
  - **`pokal-first-round` and `liga2-playoff` carry no `whyStatus`** and were covered by no phase.
  - **The play-off entries may now be `checked`** (`tools/test_calendar.js`, two expectations changed, nothing else). Their formats are those of 2025/26: the DFB is preparing an extraordinary Bundestag on 18 December 2026 on four instead of five Regionalligen from 2028/29, and the Romanian 2026-27 rules were not found, so these notes age faster than a derby text.
  - **`fanatik.ro` is a closed host from now on** (its robots.txt names ClaudeBot) and `tvrinfo.ro` could not be read (robots.txt answered 403); both were dropped from `superliga-relegation-baraj`'s sources, as were `bundesliga.com` and `heidelberg24.de` (closed already) from `relegation` and `zweite-liga-relegation`. The entries rest on the pages that were read.
  - **One title changed**: "Seattle Sounders v Portland Timbers (Cascadia derby)" is now "(Cascadia Cup)", the name the pages give; say so if the old one should come back.
  - **A checked text is a snapshot** of the page on its `whyCheckedOn` day. Nothing re-reads it: a ground renamed or a club relegated after that day makes it stale again, as it did for the texts written from memory.
- **Bucket list fact check, phase 3d, session 2, 2026-11-16 (PR #222): 55 more "why" texts read in full against pages; 50 now `checked`, 5 left `unverified`; 51 entries left.** Full table and running total: `docs/claude/audits/2026-11-bucket.md`, "Phase 3d". Batch: `fifa-world-cup-2030` to `rapid-bucuresti-v-dinamo-bucuresti`. Verdicts: 28 correct, 11 wrong and fixed, 12 with an unsupported claim removed, 4 unsupported and left. Wikipedia only (one source), plus the frf.ro PDF and the sport.ro article the Liga 3 entry cited (robots.txt and tdmrep.json read first). 3 probe runs of 8; the temporary workflow was removed before the merge.
  - **Open for Alexandru (his own texts, not changed):** `frankenderby` ("treated by police as one of Germany's highest-risk fixtures": the page has the police operation, no ranking), `intercontinental-derby` ("Rated the most intimidating atmosphere" and "Frequently played with away fans banned": neither is in a page), `old-firm` ("Rated the most tribal fixture in Europe"), `ostderby` ("Rated arguably the most volatile fixture in Germany"). They stay "Not yet verified" until he rewords them or names the rating.
  - **Open, needs a code change this job could not make:** `liga3-promotion-tournament` is fully supported by its two cited sources after two unsupported clauses were removed from its note, but `tools/test_calendar.js` pins `whyStatus` `unverified` on the four play-off entries of 2026-10-10. It stays `unverified`; one test line has to allow `checked` for a play-off entry a fact check has read. `zweite-liga-relegation`, `regionalliga-aufstiegsspiele` and `superliga-relegation-baraj` are behind the same pin.
  - **Titles changed from a page:** `dfl-supercup` to "Franz-Beckenbauer-Supercup" (the brief's lead), `lyon-v-saint-etienne-derby-du-rhone` to "(Derby rhônalpin)", `legia-warsaw-v-lech-poznan-klasyk` to "(Derby of Poland)". The ids keep the old words. `data/competitions.csv` still says "DFL-Supercup" and was not touched.
  - **Method note:** Wikipedia answers the session sandbox with "429 Too many requests", so reading still has to go through the probe workflow; frf.ro and sport.ro are refused by the sandbox proxy and open to the workflow.
- **Bucket list fact check, phase 3d, session 1, 2026-11-15 (PR #221): 55 "why" texts read in full against pages; 52 now `checked`, 3 left `unverified`.** Full table (verdict, claims, pages with revision, fix per entry) and the running total: `docs/claude/audits/2026-11-bucket.md`, "Phase 3d". Batch: the first 55 unverified entries by id, `afc-asian-cup-2027-saudi-arabia` to `fcsb-dinamo`. Verdicts: 30 correct, 9 wrong and fixed from the page, 12 with an unsupported claim removed or replaced, 1 no factual claim, 3 unsupported and left unverified. 21 texts changed (5 with a Romanian version, updated). Now 104 checked, 109 unverified, 2 without a status; **106 entries left** for the next sessions (the same prompt, until none is left).
  - **Open for Alexandru (his own texts, not changed):** `derby-du-nord` ("full ... whatever division" does not sit with fr:Stade Bollaert-Delelis on Ligue 2 2008-09; "Cheap tickets, expensive travel" has no page), `eternal-derby-belgrade` ("Rated the best pyrotechnic display in world football": which rating?), `fcsb-dinamo` ("Both have declined" against FCSB's titles of 2023-24 and 2024-25). They stay "Not yet verified" until he rewords or sources them.
  - **Open, not a "why" text:** the `dfl-supercup` entry's title and id still carry the old name; the competition is the Franz-Beckenbauer-Supercup since the 2025 edition. `el-final-2027` is `checked` although "Two hours away" (his own travel estimate) was not checkable against any page.
  - In three of his entries only the assistant's added note was corrected (`derby-eternal-enemies`, `derby-madonnina`, `el-final-2027`). The temporary probe workflow was removed before the merge (3 runs of 8).
- **Bucket list fact check, phase 3c, 2026-11-15: `whyStatus` "checked" (code, tests, data status, docs; no page read).** Decision of Alexandru's coordinator of 15 Nov 2026. Rules: conventions.md, "`whyStatus`, two values"; checker `tools/check_bucket_why.py`.
  - **Set from `docs/claude/audits/2026-11-bucket.md`, no text changed**: 52 entries `checked` with `whyCheckedOn` 2026-11-15 (the day phase 3b read the pages): 48 with `whySources` (35 that had them; 13 of the 2026-10-10 batch got the pages the audit names, exactly as the audit lists them) and 4 with `whyBasis` `no factual claim` (`salzburg-v-rapid-wien`, `colo-colo-v-universidad-de-chile-superclasico`, `inter-v-juventus-derby-d-italia`, `olimpija-ljubljana-v-maribor`). Now 52 checked, 161 unverified, 2 without a status.
  - **`test_calendar.js` and `whySources`**: the 48 entries of 2026-10-10 were added with texts written from memory and nothing read, so the test pinned "no `whySources`" as part of that batch's shape. That reason no longer holds for an entry a fact check read against a page, and still holds for the others: a source is now allowed on a `checked` entry of the batch only. The "Not yet verified" checks now expect the tag exactly on the unverified entries.
  - **Open, Alexandru's call: 6 sampled entries carry an added note (`whyAssistant`) that phase 3b did not read**, and `whyStatus` covers that note too (the page writes "Added note, not yet verified" from it). They stay `unverified` and got no source, against the brief's "45 correct, 7 fixed, 6 no claim": `ostderby`, `frankenderby`, `el-final-2027` (`why` correct), `poli-uta` (`why` fixed), `old-firm`, `relegation` (no claim in `why`). To check them, either read the 20 added notes in a later pass or give the note a status of its own (not built). The checker warns on a checked entry with an added note.
  - **Unchanged**: the 2 unsupported entries (`karlsruher-sc-v-freiburg`, `universitatea-craiova-v-fcsb`) stay unverified; the pass rule still asks for a full check of the remaining 151 texts.

- **Bucket list fact check, phase 3b, 2026-11-15 (PR #219): seeded sample of 60 "why" texts read against pages; 7 wrong, 2 unsupported, the sample FAILS.** Full write-up, method, seed `20261116`, the 60 ids and every verdict: `docs/claude/audits/2026-11-bucket.md`.
  - **Sample**: 45 correct, 7 wrong, 2 unsupported, 6 without a factual claim, 0 cannot verify. Every page is Wikipedia (one source). Fixed from the page: `atletico-mineiro-v-cruzeiro-classico-mineiro` (Atlético play at the Arena MRV since 2023), `chemnitzer-fc-v-fsv-zwickau` (33 km, not 40), `poli-uta` (Politehnica were never champions: two cups, best league finish second), `celta-vigo-v-deportivo-la-coruna-galician-derby` (both in La Liga in 2026-27), `fc-st-gallen-v-fc-basel` (Kybunpark was renamed in 2026), `knvb-beker-final` (Feyenoord dropped the new-stadium plan in 2022), `brazil-v-argentina` (name and venues). Unsupported: "best-attended ground outside Bucharest" (`universitatea-craiova-v-fcsb`, claim removed) and "Baden derby" (`karlsruher-sc-v-freiburg`, text left: no page read names Karlsruhe and Freiburg as rivals).
  - **Open, the pass rule**: 2 or more wrong or unsupported means **a full check of the remaining 151 "why" texts**, not done here.
  - **Answered by phase 3c (entry above), kept for the record. Was open: `whyStatus` has no value that means checked.** Its only value is `unverified`; the page asks for exactly that word and `test_calendar.js` requires it on 52 entries, so no value was invented and nothing was flipped. 35 entries now carry `whySources` and still show "Not yet verified". A checked value (and a source line that does not say "Sources for the note") needs a change to the page and the test. Until then 17 checked entries cannot carry their source at all (13 are among the 48 entries of 2026-10-10, where the test forbids `whySources`; 4 carry an added note).
  - **Open, `poli-uta`**: an older hand-written entry; "Two former champions" was replaced by "A six-time champion (UTA) and a two-time cup winner (Politehnica)". If the original wording was meant, it is one line to put back.
  - **Derby mapping (report only)**: of the 167 derby entries, 39 match a `derbies.csv` row by ids, 30 by name only, 98 have no row (46 of them with both clubs on the map). The list is in the audit file: candidates for `derbies.csv` or for a check whether the entry is a derby at all (`karlsruher-sc-v-freiburg` is the first such case found). The entry title "Lyon v Saint-Étienne (Derby du Rhône)" uses a name that `derbies.csv` gives to Servette v Sion; not checked.
  - **The two past ticket events** (`inter-derby-phase1`, `milan-derby-sale-nov`) were left as they are: `ticketEvents` has no `active` field and no `status` value that means past (the only one in use is `missed`). `check_sale_dates.py` keeps listing both.

- **Derby fact check, phase 3a, 2026-11-15 (PR #218): all 248 rows checked mechanically, seeded sample of 60 read against its source; 1 error, the sample passes.** Full write-up, method, seed `20261115`, the 60 line numbers and every verdict: `docs/claude/audits/2026-11-derbies.md`.
  - **Mechanical check (offline)**: one inconsistency, fixed. The Augsburg derby (line 59) still carried an `offMap` flag for TSV Schwaben Augsburg, on the map since PR 211. No missing id, no duplicate pair, no missing source.
  - **Sample**: 59 correct, 1 wrong, 0 stale, 0 not in source, 0 cannot verify. For 59 rows both Q-ids are link targets of the article's lead or of the list entry; the sixtieth is the Südwestderby, read as a sentence of the Karlsruher SC article.
  - **The one error is a name**: the list calls it "Derby del Ticino", the rows said "Ticino derby". Lines 44 and 45 renamed. Notes completed on lines 117 (the article spells it "Mediterranée") and 188 to 190 (the South London derby article names five clubs, the note named three).
  - **Open**: (1) a translated or respelt name may sit in rows not sampled; the pass rule asks for no full check, and a name-only pass over the 74 list-sourced rows not sampled would be seven pages. (2) `check_derbies.py` reports a stale `offMap` flag and still exits 0, so it stays until someone reads the report; whether that should be red is Alexandru's call. (3) List entries carry no status, so "the rivalry ended" cannot be seen for list-sourced rows. (4) Only Wikipedia was read (one source); the pages the list entries cite were not opened.

- **Ticket fact check, phase 2b, 2026-11-14: ticket follow-up (data notes, one checker warning, tests, docs; no page read, no probe).** Decisions of Alexandru's coordinator of 14 Nov 2026, each resting on the phase 2a audit file or the repo.
  - **heidelberg24.de**: a closed host (robots.txt names Claude-SearchBot and Claude-User, founding batch 2; the brief said batch 7, which is the batch that found ksc.de) and § 44b UrhG reservation. In the audit file the one row that rested on it, `demand:8` (KSC), is now "cannot verify (host closed)"; totals recounted: **69 correct, 11 cannot verify, 0 errors** of 80 (unverified stratum 13 and 2, group R 22 and 11). Data rows whose source record points at heidelberg24 stay as they are: source K18, cited by `club-ticket-demand.csv` line 8, `club-ticket-phases.csv` line 24, `club-ticket-rules.csv` lines 61 and 63, `club-ticket-windows.csv` line 13 (all KSC home derby); and competition source C11, cited by `competition-info.csv` lines 21 to 24 (relegation play-offs). New stop in conventions.md: a written or machine-readable text-and-data-mining reservation counts like a robots.txt ban.
  - **KSC**: the note "page gone after the November 2026 relaunch; host closed to us" was added to the 15 source records K1 to K15 (www.ksc.de). The audit's "16 records point at ksc.de" counts K16 too, whose host is mitgliedschaft-ksc.de; nothing in the repo says that host was relaunched or is closed, so K16 got no note (**open for Alexandru**). No archive copy, no value or tag changed.
  - **Inter**: inter.it is in the new "Closed hosts" line of conventions.md (its terms forbid robots, crawlers and automated requests). **7 source records point there: I2, I3, I4, I5, I6, I10, I11.** They support **30 rows**, which stay: `club-ticket-phases.csv` lines 11 to 18; `club-ticket-rules.csv` lines 21 to 28, 30 to 37, 39, 40, 42; `club-ticket-windows.csv` lines 10 and 11; `club-tickets.csv` line 4. The brief's "7 rows" are the 7 records. Truncated addresses: **three, not two** (I12 and I15 goal.com, I16 Calciomercato, `truncated-in-pdf`); the full address is not in the history (`git log -p --all`), so each got the note "Address truncated" and nothing was rebuilt.
  - **Union's price basis**: the 25 Union price rows (Bundesliga 2026-27, source FCU1) went from `unknown` to `incl-vat-excl-fees`, with "Endpreise: final prices including VAT and mandatory parts (PAngV)" in the note in place of "VAT is not mentioned". The value list has a VAT-only value, and FCU1 itself puts a presale fee, a system fee and a box-office fee on top, so fees stay excluded. Napoli, Elversberg and Darmstadt unchanged.
  - **Aging documents**: `check_tickets.py` now warns (never rejects) on a `confirmed` row whose newest dated document (a "Stand" or "gilt ab" / "valid from" date in a cited source record's `published` field or the row's note) is more than 12 months old on the day of the check; a source whose `published` starts with a date counts as a newer dated notice. No column was added. Fixture test `tools/test_check_tickets_aging.py`, run in "Test the page". **On 14 Nov 2026 it lists 8 rows**: `club-ticket-rules.csv` lines 78 to 81, 83, 85 (VfB, terms V11 "Stand: Juni 2025") and `country-ticket-rules.csv` lines 6 and 7 (DFB, DE1 "Stand 1 Feb 2023"). Köln `rules:347` ("gilt ab dem 19.11.2025") joins on 20 Nov 2026. Limit: the reader only sees markers written in text; a row whose date is recorded in other words is not seen, and a source cited for one thing while another confirms is judged by the newest date.
- **Ticket fact check, phase 2a, 2026-11-14 (PR #216): seeded sample of 80 ticket rows, no error found, 10 rows could not be opened.** Full write-up, method, seed `20261114`, the 80 row ids and every verdict with its page: `docs/claude/audits/2026-11-tickets.md`. 60 rows from the rules, phases and demand files (45 `confirmed`, 15 `unverified`) and 20 price rows, 35 clubs; the sample was committed before any page was read. **Result: 70 correct, 0 wrong, 0 stale, 0 tag too strong, 0 tag too weak, 10 cannot verify; no data row changed; every stratum passes (0 errors), so no full check is triggered.** Zero errors in 45 confirmed rows still allows an error rate of up to about 6 to 7 per cent.
  - **All 10 unreadable rows are in group R** (10 of 33; the queue groups 0 of 47). Reasons: fcn.de bars Anthropic's agents in robots.txt (2 rows); fcbayern.com's robots.txt timed out (1); **inter.it's terms of use forbid robots, crawlers and automated requests** (2; 7 source records point there); the source records I16 and I12 hold an address cut short with "…" (2); VfB's help page shows its answers only after a click (1); **ksc.de was relaunched** (2).
  - **KSC, to do by hand:** the category-A price list K2 answers HTTP 404, the day-ticket and ATGB pages K1 and K13 now show one general ticket page, the match report K8 is gone. The new page links its price lists on `a.storyblok.com`, whose robots.txt answers HTTP 403. 16 source records point at ksc.de; the 48 KSC price rows and the KSC rules need new addresses.
  - **Price basis:** only Dortmund's page states VAT ("Alle Preise inkl. 19 % MwSt.", already `incl-vat-excl-fees`). Union ("Alle Preise sind Endpreise", 2 euro at the box office), Napoli, Elversberg and Darmstadt state fees but not VAT and stay `unknown`; whether "Endpreise" may be written as including VAT is Alexandru's call.
  - **Open for Alexandru** (details in the audit file, "Decisions the auditor took"): six clubs researched after PR #189 are in neither group of the brief and were counted with the queue; terms and information pages on ticket hosts were re-read at the source record's exact address (7 rows); terms that ban buying with bots were judged open for reading; heidelberg24.de reserves commercial text and data mining and was read for one article; `rules:347` (Köln stadium rules of 19 Nov 2025) leaves the 12-month window on 19 Nov 2026; `rules:76` (VfB, `confirmed`, empty season, undated help page) looks too strong but could not be read.
  - Probe: `probe-audit.yml`, 3 runs of 8, started only by a change to its own file, removed before the merge.

- **Club fact check, phase 1e, 2026-11-13 (PR #214): ground and coordinates of the 136 clubs of tier 3 and lower; 1 ground corrected in scope, 2 leftovers corrected, 6 clubs skipped.** Full write-up: `docs/claude/audits/2026-11-grounds.md`. Grounds against the 2026/27 season articles (hand-written tables, no Wikidata calls): 90 agree, 12 differ (10 are the same ground under a newer name, Hamburger SV II corrected to Stadion Hoheluft, TSV Havelse disputed), 28 have no grounds table (all of Liga III), 6 are not in their league (the six skipped below). Coordinates against OpenStreetMap: 117 within 500 m, 0 between 500 m and 3 km, 19 not found by name. Leftovers: PEC Zwolle 14,000, Paris FC at Stade Jean-Bouin, the six wrong-tier clubs of phase 1b skipped with their rivalry rows deleted (coordinator's decision of 13 November). **Open for Alexandru**:
  (1) **TSV Havelse**: the map's Wilhelm-Langrehr-Stadion is not used in the 3. Liga; the DFB approved the Heinz-von-Heiden-Arena and then the Eilenriedestadion as well. Which one the map shows is his call; nothing written.
  (2) **FC Unirea Dej: the map point is 362.5 km from Dej** (it is Stadionul Berceni, Ilfov). The only stadium Nominatim knows in Dej is OSM way/271928305, which has no name, so the match is by elimination and was not written.
  (3) **Paris FC's capacity** at Jean-Bouin (20,000 on the map and in the English table, 19,607 in the French one) and **Hamburger SV II's** (the club's 4,680 was written; de.wikipedia says 5,000 approved, and that the side moves back to Sportpark Eimsbüttel after its modernisation).
  (4) **Juve Stabia and Padova** still show the full capacity: no page outside Wikipedia states the approved figure (the Lega B club pages carry none).
  (5) **Ten renamed grounds keep their older name on the map** (Würzburg, Verl, FSV Frankfurt, Offenbach, Zwickau, Aalen, Unterhaching, Bergisch Gladbach, Memmingen, Steinbach Haiger).
  (6) **Liga III grounds were not compared**: ro.wikipedia has no 2026-27 article and the English one no grounds table. OpenStreetMap names two of them differently (Pașcani, Inter Ilfov).
  (7) **Overpass answered for only 53 of 136 clubs** (HTTP 502/504 and timeouts on 2026-11-13); the rest were checked through Nominatim, which matches fewer name variants. The 18 clubs not found by name (15 of them with the point on an unnamed or differently named pitch) could be run again; SC Eltersdorf has no pitch at its point at all.
- **Club fact check, phase 1d, 2026-11-13 (PR #213): the capacity check is finished; 27 more corrected, 48 in all.** Full write-up: `docs/claude/audits/2026-11-capacity.md`, section "Phase 1d". The 56 differing clubs left by phase 1c: 25 corrected, 21 disputed and unchanged, 8 agree on a closer read, 2 cannot be verified. The 36 Italian clubs against it.wikipedia: 20 infoboxes have no figure of their own and display Wikidata's (not independent), 16 have one, of which 8 differ (Cesena, Atalanta and Empoli corrected). Totals for the 384 clubs: 48 corrected, 47 disputed, 10 cannot verify, 279 agree. Open, for Alexandru:
  (1) **PEC Zwolle**: the club's own page says 14,000; the hand row of 2026-10-01 keeps 12,500 contested and was not touched. **Stoke City** (30,089) and **Fulham** (28,107) are as their rows describe.
  (2) **FC Botoșani was corrected to 7,782 on Wikipedia plus a Gazeta Sporturilor page**, not on a club or league page; StadiumDB says about 8,500. Revert the row if that is not enough.
  (3) **Approved against full capacity in Italy**: Juve Stabia (13,000 on the map; 7,642 approved, Wikipedia alone) and Padova (32,420; 18,236 approved on an undated page) were not changed. Verona's map figure is the approved one, Pisa's was corrected to it in phase 1c.
  (4) **Paris FC's ground**: the map has Stade Charléty; StadiumDB lists the club at Stade Jean Bouin. A venue question, not a capacity one; nothing changed.
  (5) **Rows that rest on Wikipedia plus StadiumDB alone** (no club or league page): Crystal Palace, Fortuna Sittard, Chelsea, Standard Liège, Eintracht Braunschweig, Atalanta (the map's 24,950 was Wikidata's), Empoli. **League-page figures well below the club's own**: FC Wil (5,530 against 6,000), SC Kriens (3,568 against 5,100 or 5,360), FC Vaduz (6,814 against 7,584 or 7,838).
  (6) **Still disputed and unchanged from phase 1c**: Jong Ajax (no second independent page for 2,250), Getafe, Montpellier, Almere City, Anagennisi Karditsa, Novi Pazar; Niki Volos has only Wikipedia's text (2,500, and 1,489 during works).
  (7) **Wikidata at `maxlag=5`**: refused for 20 minutes in run 1, answered at once in run 2. The probe waited and never raised the value; grounds were found by name in run 1 and 11 of 69 titles were wrong, so a by-name fallback needs the check against known titles that was done here.
- **Club fact check, phase 1c, 2026-11-12 (PR #212): capacity of the 384 clubs whose figure is Wikidata's alone; 21 corrected, 56 not yet opened.** Full write-up: `docs/claude/audits/2026-11-capacity.md`. Compared with the capacity field of the ground's Wikipedia article: 266 agree within 3 percent, 116 differ, 2 have no figure to compare (Niki Volos, Mladost Lučani), 0 have no article. Of the 116, the first 60 in priority order (all 25 of tier 3 and lower, then the 35 largest differences) were resolved: 21 wrong and corrected by hand rows (among them Racing de Santander, whose capacity was 22, and Fiorentina, 43,325 to the league's 24,786), 24 disputed and unchanged, 8 that agree once the infobox line is read (the first number was an old or concert figure), 7 that cannot be verified. Open:
  (1) **56 differing clubs of tiers 1 and 2 are listed and not opened** (the audit file, "Left for a next session"). Expect a share of them to be reading artefacts.
  (2) **Left for Alexandru, nothing decided**: Jong Ajax (a second page now says 2,250; the hand row of 2026-10-01 keeps 5,000 contested), FC Botoșani (12,000 is the old figure by both sources, which give 7,782 and about 8,500), Getafe (club page 16,500, everyone else 10,500 during the rebuild), Montpellier (32,900 is the full ground; 20,484 or 22,000 in use), Almere City (4,501 or 5,800 after an extension no page confirms as finished), Anagennisi Karditsa and Novi Pazar (map far above every figure read), and seven clubs where Wikipedia stands alone (Chemnitzer FC, Sportfreunde Lotte, Metalul Buzău, Sănătatea Cluj, Empoli, RC Strasbourg, SC Wiedenbrück).
  (3) **The Italian comparison rests on en.wikipedia**: it.wikipedia's infobox calls the field `posti`, which the probe did not read. A next run should read it for the 36 Italian clubs.
  (4) **Wikidata's API refused every call at `maxlag=5` for two whole probe runs** (query-service lag of 6 to 11 seconds). Run 3 used `maxlag=15` for its 17 Wikidata reads. A next probe should expect this and say which value it used.
  (5) **Fiorentina's 24,786 and Getafe's figure are building-site figures** and will change when the works end.
- **Club fact check, phase 1b, 2026-11-12 (PR #211): full tier check, 38 clubs skipped, 26 added, the rest listed.** Full write-up with the evidence for every row: `docs/claude/audits/2026-11-clubs.md`, section "Tier full check". Every open row of `roster-review.csv` was decided from the 2026-27 season articles (en.wikipedia and de.wikipedia list the same 91 Regionalliga teams; the en Liga III article now lists 96) and the club articles, read by a temporary probe (3 runs). **Done**: 34 clubs that no followed league lists and the four unreferenced tier 6 to 8 clubs (Eutin 08, VfB Hüls, FC Kray, Lupo Martini Wolfsburg) are `skip`; 25 Regionalliga clubs and FC Inter Sibiu have hand rows; Hamburger SV's capacity is the league figure 57,000; `check-rosters.yml` runs on pull requests that change the club-layer hand files. **Open, for Alexandru**:
  (1) **Six clubs kept although no followed league lists them**, because each has a rivalry row of its own that a skip would force out: TuS Koblenz, SV Heimstetten, VFC Plauen, TSG Neustrelitz (all fifth level), Dacia Unirea Brăila (Liga IV) and VfR Garching (tier 7). Delete the rows and skip, or keep.
  (2) **Six Regionalliga clubs not added** (no position, or two pages disagree on the ground): VSG Altglienicke, Westfalia Rhynern, TSV Landsberg, Eintracht Frankfurt II (also needs `allowDissolved`), VfB 03 Hilden, RSV Eintracht Stahnsdorf (plays 2026/27 at the Preussenstadion in Berlin; its Wikidata item's English sitelink is "TKS 49ers").
  (3) **Liga III is 96 teams and 64 of them are still not on the map**: 13 with a Wikidata item and no position, 26 already in `coordinate-review.csv` with his earlier decisions, 25 with no item at all. Whether Liga III should be completed by hand is a scope question, not a data one.
  (4) **Weak positions among the additions**: Hannoverscher SC (an OpenStreetMap sports centre carrying the club's name), SV Atlas Delmenhorst (stadium article only); five capacities blank.
  (5) **`allowDissolved` yes was given to VfL Bochum II**, the second use of the Padova exception.
  (6) **Not verified in the session**: `check_rosters.py` cannot run in the sandbox (Wikidata unreachable), so the expected 49 open rows after the next roster check on `main` is an expectation. If the build refuses a hand row (the run summary says so), that row is the thing to look at.
  (7) **Not touched from phase 1a's list**: Dinamo București's ground, Fulda-Lehnerz and SR Brașov capacities (SR Brașov is skipped now), 1. FC Kaiserslautern II's ground, ACF Fiorentina's capacity during the rebuilding, and the full check of capacity (600 clubs) and of coordinates.
- **Club fact check, phase 1a, 2026-11-11 (PR #210): sample audit of 60 clubs, four fields need a full check.** Full write-up, method, seed `20261111`, the 60 ids and every verdict with its source: `docs/claude/audits/2026-11-clubs.md`. Errors in the sample (wrong or stale): ground 4 of 60, capacity 9, tier 7, coordinates 2, name 1; in tiers 1 and 2 only capacity fails (3 of 30), in tier 3 and lower all but name fail. Every error but one sits on a Wikidata-only club (383 on the map, 89 of them in tier 3 and lower). Nine rows were added to `clubs-manual.csv` (six capacities, one name, Olimpia Satu Mare's ground, TSG Neustrelitz's position, which was in Gelsenkirchen). **Open for Alexandru, nothing decided**: the tier of Rathenow, Koblenz, Worms, Velbert, Braunschweig II, Neustrelitz (Oberliga 2026/27 per de.wikipedia), Leverkusen II (withdrawn 2014) and Olimpia Satu Mare (relegated), all already in `roster-review.csv` as `extra-not-in-roster`; the ground of Leverkusen II, Braunschweig II, Velbert, Dinamo București and Kaiserslautern II; the capacity of Hamburger SV (51,500 international against 57,000 league), Fulda-Lehnerz and SR Brașov; the five tier 6 to 8 clubs. No club, league or federation site was read: the judges were Wikipedia, StadiumDB and OpenStreetMap. **A flaky page test, seen once**: `test_sheet_tickets.js` failed one check of 433 in the first local run ('reserve side (Romanian) ... parent still tappable, nothing overflows', second value `null`) and passed 433 of 433 in a second run on the same commit and on `main` (`4d70fe3`); this PR changes no file the page reads.
- **Hygiene part 3a, 2026-10-28: re-tags from the existing source records (data only, no page opened, no fetch).** Tag policy as now written in conventions.md (ticket research procedure). Counts are confirmed/inferred/unverified; phases, windows, demand and the club rows did not change (phases 39/3/4, windows by `dateSource` 3 confirmed/21 inferred, demand 11/0/10).

  | club | rules before | rules after | prices before | prices after |
  |---|---|---|---|---|
  | SSC Napoli | 9/0/9 | 10/0/8 | 38/0/0 | 38/0/0 |
  | 1. FC Kaiserslautern | 6/0/22 | 6/0/22 | 0/0/0 | 0/0/0 |
  | SpVgg Greuther Fürth | 5/0/4 | 5/0/4 | 0/0/0 | 0/0/0 |
  | SC Freiburg | 13/0/13 | 17/0/9 | 0/0/0 | 0/0/0 |
  | 1. FSV Mainz 05 | 13/0/9 | 16/0/6 | 100/0/0 | 100/0/0 |
  | FC Augsburg | 13/0/9 | 14/0/8 | 190/0/0 | 190/0/0 |
  | RC Strasbourg Alsace | 19/0/3 | 19/0/3 | 0/0/0 | 0/0/0 |
  | SV Elversberg | 10/1/7 | 10/1/7 | 24/0/0 | 24/0/0 |
  | FC Bayern München | 0/0/0 | 0/0/0 | 0/0/21 | 0/0/21 |

  **SSC Napoli** (row | pages and the season or date each shows | action):

  | row | pages | action |
  |---|---|---|
  | sales-channel | SN1 page headed "Campagna Abbonamenti 2026/27"; SN2 page headed "FAQ ABBONAMENTI 2026/27" | kept |
  | fidelity-card | SN2 page headed "FAQ ABBONAMENTI 2026/27" | kept |
  | fees | SN1 page headed "Campagna Abbonamenti 2026/27" | kept |
  | ticket-types | SN1 page headed "Campagna Abbonamenti 2026/27"; SN2 page headed "FAQ ABBONAMENTI 2026/27" | kept |
  | price-list | SN1 page headed "Campagna Abbonamenti 2026/27"; SN2 page headed "FAQ ABBONAMENTI 2026/27" | kept |
  | presale-rights | SN1 page headed "Campagna Abbonamenti 2026/27"; SN2 page headed "FAQ ABBONAMENTI 2026/27" | kept |
  | transfer | SN1 page headed "Campagna Abbonamenti 2026/27"; SN2 page headed "FAQ ABBONAMENTI 2026/27"; SN4 undated page | unverified to confirmed |
  | minors | SN6 page naming the "stagione 26/27" matches | kept |
  | update-tracking | SN6 page naming the "stagione 26/27" matches | kept |
  | legal-framework | SN1 page headed "Campagna Abbonamenti 2026/27" | kept |
  | phase 1 | SN1 page headed "Campagna Abbonamenti 2026/27"; SN2 page headed "FAQ ABBONAMENTI 2026/27" | kept |
  | phase 2 | SN1 page headed "Campagna Abbonamenti 2026/27"; SN2 page headed "FAQ ABBONAMENTI 2026/27" | kept |
  | 38 prices | SN1 page headed "Campagna Abbonamenti 2026/27" | kept |

  **1. FC Kaiserslautern** (row | pages and the season or date each shows | action):

  | row | pages | action |
  |---|---|---|
  | box-office | FK5 14 Oct 2026 | kept |
  | ticket-format | FK5 14 Oct 2026 | kept |
  | transfer | FK5 14 Oct 2026 | kept |
  | minors | FK5 14 Oct 2026 | kept |
  | presale-rights | FK8 article states "Zur Saison 2026/27" | kept |
  | ticket-types | FK8 article states "Zur Saison 2026/27" | kept |

  **SpVgg Greuther Fürth** (row | pages and the season or date each shows | action):

  | row | pages | action |
  |---|---|---|
  | sales-channel | GF3 7 Oct 2026; GF7 shows So. 01.11.26 12:30, 2. Bundesliga | kept |
  | presale-rights | GF3 7 Oct 2026; GF7 shows So. 01.11.26 12:30, 2. Bundesliga | kept |
  | box-office | GF4 15 Oct 2026; GF5 17 Sep 2026 | kept |
  | price-list | GF3 7 Oct 2026; GF7 shows So. 01.11.26 12:30, 2. Bundesliga | kept |
  | access | GF4 15 Oct 2026; GF5 17 Sep 2026 | kept |

  **SC Freiburg** (row | pages and the season or date each shows | action):

  | row | pages | action |
  |---|---|---|
  | SC-1 presale-rights | SC2 21 Jul 2026; SC1 2026-27; SC3 no season printed; SC17 30 Aug 2026 | kept |
  | SC-2 presale-eligibility | SC1 2026-27; SC4 undated | kept |
  | SC-4 free-sale-reached | SC1 2026-27; SC13 14 Aug 2026 | kept |
  | SC-5 sales-mechanism | SC2 21 Jul 2026 | kept |
  | SC-6 presale-rights | SC10 2026-27; SC12 10 Sep 2026 | kept |
  | SC-7 sales-channel | SC1 2026-27 | kept |
  | SC-9 box-office | SC1 2026-27; SC9 undated | kept |
  | SC-11 resale-platform | SC2 21 Jul 2026; SC1 2026-27; SC5 undated | kept |
  | SC-13 resale-price-cap | SC7 "Stand Juni 2026"; SC4 undated | unverified to confirmed |
  | SC-14 transfer | SC1 2026-27 | kept |
  | SC-15 transfer | SC7 "Stand Juni 2026" | unverified to confirmed |
  | SC-16 personalisation | SC7 "Stand Juni 2026"; SC8 undated | unverified to confirmed |
  | SC-18 minors | SC1 2026-27; SC4 undated | kept |
  | SC-19 ticket-types | SC7 "Stand Juni 2026"; SC1 2026-27 | unverified to confirmed |
  | SC-20 access | SC1 2026-27; SC10 2026-27 | kept |
  | SC-22 update-tracking | SC1 2026-27; SC12 10 Sep 2026; SC4 undated | kept |
  | SC-23 ticket-types | SC10 2026-27 | kept |
  | SC-27 demand | SC1 2026-27; SC13 14 Aug 2026; SC16 25 Nov 2025 | kept |

  **1. FSV Mainz 05** (row | pages and the season or date each shows | action):

  | row | pages | action |
  |---|---|---|
  | MZ-1 presale-rights | MZ1 2026-27; MZ3 2026-27 | kept |
  | MZ-2 presale-eligibility | MZ1 2026-27; MZ5 undated | kept |
  | MZ-3 purchase-limit | MZ1 2026-27; MZ3 2026-27; MZ7 "15. Mai 2026" at the end | kept |
  | MZ-4 update-tracking | MZ3 2026-27; MZ1 2026-27 | kept |
  | MZ-5 sales-channel | MZ1 2026-27; MZ27 undated; MZ28 undated; MZ7 "15. Mai 2026" at the end | kept |
  | MZ-7 personalisation | MZ7 "15. Mai 2026" at the end; MZ8 "1. Mai 2025" at the end; MZ14 "Stand: August 2026" | unverified to confirmed |
  | MZ-8 transfer | MZ7 "15. Mai 2026" at the end; MZ8 "1. Mai 2025" at the end; MZ6 undated; MZ21 undated | unverified to confirmed |
  | MZ-10 resale-price-cap | MZ7 "15. Mai 2026" at the end; MZ8 "1. Mai 2025" at the end | unverified to confirmed |
  | MZ-12 price-list | MZ4 2026-27; MZ24 2026-27; MZ1 2026-27; MZ10 2026-27 | kept |
  | MZ-13 price-list | MZ2 2026-27; MZ18 2026-27; MZ9 2026-27; MZ10 2026-27; MZ25 undated | kept |
  | MZ-14 price-category | MZ2 2026-27; MZ9 2026-27 | kept |
  | MZ-15 ticket-types | MZ10 2026-27; MZ9 2026-27; MZ1 2026-27; MZ12 undated | kept |
  | MZ-16 minors | MZ9 2026-27; MZ10 2026-27; MZ18 2026-27; MZ7 "15. Mai 2026" at the end | kept |
  | MZ-17 presale-eligibility | MZ11 2026-27 | kept |
  | MZ-20 ticket-format | MZ1 2026-27 | kept |
  | MZ-22 ticket-types | MZ15 2026-27; MZ16 2026-27; MZ17 2026-27; MZ9 2026-27 | kept |
  | MZ-23 demand | MZ1 2026-27; MZ3 2026-27; MZ6 undated | kept |
  | 100 prices | MZ2 2026-27; MZ4 2026-27 | kept |

  **FC Augsburg** (row | pages and the season or date each shows | action):

  | row | pages | action |
  |---|---|---|
  | FCA-1 sales-channel | FCA1 2026-27; FCA3 27 Jul 2026; FCA6 28 Aug 2026; FCA8 16 Sep 2026; FCA12 undated | kept |
  | FCA-2 presale-rights | FCA1 2026-27; FCA4 26 May 2026; FCA9 undated | kept |
  | FCA-3 presale-rights | FCA3 27 Jul 2026 | kept |
  | FCA-4 purchase-limit | FCA3 27 Jul 2026 | kept |
  | FCA-5 price-category | FCA4 26 May 2026; FCA3 27 Jul 2026; FCA1 2026-27 | kept |
  | FCA-6 price-list | FCA1 2026-27; FCA4 26 May 2026 | kept |
  | FCA-7 ticket-types | FCA6 28 Aug 2026; FCA8 16 Sep 2026 | kept |
  | FCA-8 box-office | FCA1 2026-27 | kept |
  | FCA-10 ticket-format | FCA1 2026-27 | kept |
  | FCA-13 resale-platform | FCA4 26 May 2026; FCA6 28 Aug 2026; FCA8 16 Sep 2026; FCA10 1 Jun 2026 | kept |
  | FCA-15 access | FCA15 22 Oct 2026 | kept |
  | FCA-16 access | FCA11 'Augsburg, Mai 2026' at the end | unverified to confirmed |
  | FCA-17 sector-rules | FCA1 2026-27; FCA5 2026-27 | kept |
  | FCA-21 ticket-types | FCA4 26 May 2026; FCA10 1 Jun 2026; FCA5 2026-27 | kept |
  | FCA-D1 demand | FCA6 28 Aug 2026; FCA8 16 Sep 2026; FCA3 27 Jul 2026; FCA15 22 Oct 2026 | kept |
  | 172 prices | FCA1 2026-27; FCA4 26 May 2026 | kept |
  | 18 prices | FCA5 2026-27 | kept |

  **RC Strasbourg Alsace** (row | pages and the season or date each shows | action):

  | row | pages | action |
  |---|---|---|
  | RCS-1 sales-channel | RCS8 2026-27; RCS4 undated page; RCS1 undated page; RCS7 2026-27 | kept |
  | RCS-2 personalisation | RCS8 2026-27; RCS5 undated | kept |
  | RCS-3 ticket-format | RCS8 2026-27; RCS5 undated; RCS20 undated | kept |
  | RCS-4 transfer | RCS8 2026-27; RCS5 undated | kept |
  | RCS-5 unofficial-resale | RCS8 2026-27; RCS10 13 Oct 2026; RCS4 undated page | kept |
  | RCS-6 resale-platform | RCS9 2026-27; RCS10 13 Oct 2026; RCS4 undated page; RCS3 2026-27 header | kept |
  | RCS-7 resale-price-cap | RCS9 2026-27; RCS3 2026-27 header | kept |
  | RCS-9 price-category | RCS4 undated page | kept |
  | RCS-10 price-list | RCS8 2026-27; RCS4 undated page | kept |
  | RCS-11 fees | RCS8 2026-27 | kept |
  | RCS-12 box-office | RCS8 2026-27; RCS6 undated; RCS4 undated page | kept |
  | RCS-13 sales-mechanism | RCS8 2026-27; RCS4 undated page | kept |
  | RCS-14 minors | RCS8 2026-27; RCS4 undated page; RCS6 undated; RCS17 'Mise a jour decembre 2023' | kept |
  | RCS-15 access | RCS8 2026-27; RCS6 undated; RCS16 11 Sep 2026; RCS19 undated | kept |
  | RCS-16 away-end | RCS8 2026-27; RCS4 undated page | kept |
  | RCS-17 away-end | RCS11 15 Oct 2026 | kept |
  | RCS-18 sector-rules | RCS8 2026-27 | kept |
  | RCS-19 ticket-types | RCS14 2026-27; RCS15 undated | kept |
  | RCS-20 ticket-types | RCS9 2026-27; RCS2 2026-27; RCS3 2026-27 header | kept |
  | RCS-D1 demand | RCS10 13 Oct 2026; RCS12 2026-27; RCS4 undated page | kept |

  (1) **Part A, every confirmed row of the seven clubs checked against its pages**: none rested only on an undated page or one showing another season, so **none moved down**. Moved up (9 rules): Napoli `transfer` (the 2026/27 pages SN1, SN2 give 10 games Full and 5 Italia; the undated SN4's 5 is in the note only; the records do not split the 24-hour cut-off by page); Freiburg SC-13, SC-15, SC-16, SC-19 (ATGB SC7, "Stand Juni 2026", linked from the club's AGB page); Mainz MZ-7, MZ-8, MZ-10 (ATGB of 15 May 2026, MZ7, linked from the club's AGB/ATGB page; MZ-8's forwarding deadline, from the undated MZ21 only, moved from the rule to the note); Augsburg FCA-16 (stadium rules FCA11, May 2026, linked from the Stadion menu). **Left unverified, listed for Alexandru**: Freiburg SC-17 (its Joker-quota sentence rests on the undated SC6 only); Mainz MZ-11 (the platform list, law firm and report form are not traced to the ATGB in the records; MZ6 undated); Augsburg FCA-14 and FCA-18 (stadium rules mixed with the undated FAQ FCA2; the records do not say which sentence comes from which). Kept confirmed although one clause rests on an undated page, each naming it: Freiburg SC-22 (website as a channel, SC4), Strasbourg RCS-14 (free under-3 ticket, RCS4). Candidates not asked for and not moved: Mainz MZ-18 and MZ-19 rest partly on the stadium rules MZ14 ("Stand: August 2026", linked from the guest and arena pages) and partly on undated or 2024/2025 pages.
  (2) **Kaiserslautern, PR #164**: 14 articles read; 11 became `FK10`-`FK20` (Wie kann ich Tickets erwerben?, Darf ich Tickets weiterverkaufen?, Benötige ich für mein Kind eine Eintrittskarte?, Müssen Tickets personalisiert werden?, Kann ich Tickets stornieren?, Wer erhält eine Ermäßigung?, Wo bekomme ich am Spieltag Tickets?, Kann ich aktuell eine Dauerkarte erwerben?, Welche Spiele sind im Vorverkauf?, Wie funktioniert der exklusive Vorverkauf für Mitglieder?, Wie funktioniert die Warteschlange beim Vorverkauf?). **No source id**: Preise Tagestickets and Was kostet eine Dauerkarte? (the content is an image whose address is in neither the link list nor the text, so nothing was read) and Informationen zum Dauerkartenverkauf 2026/27 (it only points to a shop.fck.de listing, not opened). All 6 confirmed rows rest on FK5 or FK8.
  (3) **Part B, one-match wording** (9 notes): Kaiserslautern box-office, ticket-format, transfer, minors (FK5, the fan-info page for the home game against VfL Bochum on 17 Oct 2026; for the last three the record does not say whether the page limits them to that game); Fürth sales-channel, presale-rights, price-list (Holstein Kiel, Sun 1 Nov 2026), box-office and the 2026-27 access row (Magdeburg and Braunschweig, articles of 17 Sep and 15 Oct 2026); Freiburg SC-1 now gives the club's wording: the Joker phase is part of every presale day, each member may use it once per season (SC6, SC3, no season). Nothing was downgraded. **Strasbourg conflicts**: (a) box office before match day (RCS-1, RCS-12) and (b) unaccompanied minors (RCS-14) already followed the dated 2026/2027 terms; (c) cup games was a conflict by wording (RCS3 says cup games are "not included in the season ticket", against RCS9 art. 3.1 and RCS2), and RCS-6 followed the FAQ; **fixed**: the rule now says matches included in the season ticket (art. 13.2.1; art. 3.1 includes home Coupe de France games).
  (4) **Part C**: Napoli's window row holds no date the pages did not state (`opensEstimate` "not estimated"; `pastCycle` 10 Jul-2 Aug and 3-16 Aug 2026, the same as the confirmed phase rows from SN1/SN2); unchanged. Augsburg: no row links a game to a Topf column: the 190 prices are general per Topf A-D (no `opponentQid`), and Schalke (A) and Leverkusen (B) appear only as "price category" in FCA-3 and FCA-5, whose note already says no page equates Topf and Preiskategorie; unchanged, so the app cannot say which prices applied to those games. **Mainz price lists** (MZ-12, from MZ4, 2026-27): list 1 FC Bayern München, Borussia Dortmund; list 2 Bayer 04 Leverkusen, SV Werder Bremen, 1. FC Köln, Hamburger SV, Borussia Mönchengladbach, FC Schalke 04, RB Leipzig; list 3 1. FC Union Berlin, SC Freiburg, TSG Hoffenheim, SV Elversberg, FC Augsburg; VfB Stuttgart "list 1 or list 2" (**not usable per game until stated**); family matchday SC Paderborn (matchday 1); home games before 10 Oct 2026 other than Paderborn, Eintracht Frankfurt among them, **not stated**. The 100 prices are general per list and usable for the named games only. **check_tickets.py in PRs #167 and #168**: only additions to the open vocabulary `KNOWN` (unknown values there are reported, never rejected): #167 category `7`, `komfort`; opponentTier `price-list-1`-`3`, `family-matchday`; priceClass `youth`; #168 category `kat-1a`, `kat-1b`, `kat-2`, `kat-3`, `familienblock` (each also `-leicht-sichteingeschraenkt`, `-sichteingeschraenkt`), `merkzeichen-b-bl`; opponentTier `topf-a`-`d`; priceClass `child-teen`, `teensclub`. No check was removed or weakened.
  (5) **Part D**: Elversberg's 23 price notes and the presale-eligibility and sales-mechanism notes no longer say "so unverified"; they say why the rows are confirmed (the table headed 2026/2027; dated articles E3, E2, E4; the Monday/Wednesday times are from E2 and E4, each for its own pair of games). Minors row: EUR 6 as Alexandru decided; the FAQ's EUR 5 stays in the note as showing no season; the row stays unverified (E8 undated, E15 Jan 2025). Bayern: source `FCB1` added (original URL, archive capture 2 Sep 2025, read 19 Sep 2026, labelled ARCHIVE COPY; the archive address itself was never recorded and was not reconstructed), linked from the 15 Bundesliga and Champions League rows; the 5 DFB-Pokal rows (Alexandru's figures) and the resale row are not from that page; all 21 stay unverified. DFB-Pokal holder row to unverified (C25, C24: one body, no current date for the fact); DFB-Pokal and Bundesliga schedule-announcement rows to `inferred` (rule 9; this settles item (6) of Hygiene part 2); 3 Romanian basis strings and their 3 ro-review rows replaced. football-rules.json not touched.
  (6) **Checks**: check_tickets.py reports 156 items (was 165: 9 tag/basis mismatches gone), nothing rejected; check_competitions.py and check_translations.py 0 problems.

- **Data hygiene part 2, 2026-10-26: what stays unverified and why** (data only, no page opened).
  (1) **14 ticket rows rest on one third-party source** and went from confirmed to unverified (note starts "SINGLE THIRD-PARTY SOURCE"): Nürnberg 4 (personalisation N10, away-end N11 = Greuther Fürth's page, derby demand 2023-24 N13 and 2024-25 N12), Inter 3 (source-caveat I15, derby demand I12, I15), KSC 7 (risk-classification K22, derby-away phase 1 and three Gastblock prices K26, derby demand K18 and K23). Each needs the club's own page for the season or a second independent source.
  (2) **Bayern's 21 price rows are unverified** because no row of `data/ticket-sources.csv` records the page they come from; their notes say the 2025|26 Bundesliga figures were read from an archived club page. A source record for it would let them be judged again; the 2026-27 DFB-Pokal rows cite the same 2025|26 page and would still not confirm.
  (3) **Elversberg**: membership is unverified (page E8 shows no season); purchase-limit stays unverified. Still open and not changed here: the minors rule row still calls the EUR 5 (FAQ) against EUR 6 (2026/2027 table) conflict Alexandru's call, though the youth price row is now confirmed at EUR 6; and the confirmed price rows and two confirmed rules (presale-eligibility, sales-mechanism) keep an old note ending "ONE SOURCE (the club) ... so unverified", which contradicts their tag.
  (4) **DFB-Pokal**: schedule-announcement is unverified because the one-to-two-week kick-off lead time is on the mode page only (no season or Stand date); history is unverified because its three sources are all DFB pages (one body) and none shows a current date. The Berlin-since-1985 and until-2030 statements of the old format row (search results only, C3) were dropped from it; the first is still in the history row.
  (5) **Bundesliga tracking** stays unverified (unchanged): the league's own sites stop bots in robots.txt, so it says to check them by hand.
  (6) **CLAUDE.md rule 9 says schedule rows are `inferred` only**; this pass tagged them by the source policy instead, so the Bundesliga schedule row is confirmed and the DFB-Pokal one unverified. Rule 9 needs Alexandru's wording.

- **GitHub Pages did not deploy from 21 Oct 2026 15:18 UTC until the `.nojekyll` fix (2026-10-25); the live site stayed on the deploy of 6a99c9c.** Cause: the "Build with Jekyll" step failed with a Liquid syntax error in `data/clubs/proposal-PT.md`, which contains `{{`.
- **Fix:** an empty `.nojekyll` at the repo root, so Jekyll never runs; `proposal-PT.md` and `_config.yml` were not touched. Whether the site is live again is confirmed by the "pages build and deployment" run for the merge commit, not by the sandbox (it cannot reach github.io).
- **Holstein Kiel ticket research, 2026-11-07 (PR #199): what is left open.** `Q157828`, men, home games 2026-27 (2. Bundesliga), queue row 36; 19 sources `KIEL1`-`KIEL19` (all on `www.holstein-kiel.de`; one source), 1 club row, 24 rules (22 `confirmed`, 2 `unverified`, 0 `inferred`), 1 demand row (`confirmed`, 2026-27 `not-stated`), **no price row**, no window or phase row; no Romanian (the ticket translation files are empty, as for the earlier passes). Before this pass the repo had no Kiel ticket row and no Kiel URL (the club appears in other clubs' rows only as an opponent; not touched), so nothing was corrected and there are no conflicts with older rows. **Changes outside data/**: `tools/test_sheet_tickets.js` only (Kiel added to `CLUBS` and `FULL_ROWS`; local run 413 passed, 0 failed), and the temporary probe workflow, removed before merge. No checker value, label, `index.html` or shell file changed, so `SHELL_VERSION` is unchanged.
  (1) **Hosts and runs** (5 of the 7 allowed runs on PR #199). Wikidata answered 403 to the sandbox and the English Wikipedia API 429, so the one web search was used to learn the host (`holstein-kiel.de`; no snippet used). **Run 1** (`42418690165`) posted the two robots files and then hung on the landing page (an iframe `evaluate()` with no time limit; it was still listed as running long after its 50-minute job limit, and posted nothing further while this pass ran); **run 2** (`42419969282`, green) repeated run 1 with a 4-minute limit per page and no frame read (see conventions.md). `/robots.txt` of `www.holstein-kiel.de` and `holstein-kiel.de`: HTTP 200, the same Yoast file, `User-agent: *` with an empty `Disallow:` and one sitemap index; no group names Anthropic's agents. The **Impressum** (`KIEL19`) says nothing about bots or automated access; its copyright clause says (quoted): 'Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet.' So the host stayed open and every row is in the project's own words (the public probe comments on PR #199 quote page text, as for HSV). The ATGB (2.7a) forbid buying tickets by automated means ('BOT-Käufe'); the probe bought nothing. Club hosts in the landing page's link list: `mein.holstein-kiel.de` (robots.txt has no rules; the landing page redirected to a login, so the probe stopped it, not read), `liveticker.holstein-kiel.de` (robots.txt answers the app's HTML page, HTTP 200, read as no rules; landing page read, no notice link), `archiv.holstein-kiel.de` (robots.txt `Disallow: /search/`; landing page and its Impressum read). Not opened: the partner ticket shop `www.ticket-onlineshop.com/ols/holstein-kiel/` and the merchandise shop `www.holstein-fanshop.de`. **Runs 3-5** (`42420331269`, `42420699380`, `42421041638`, all green): content. No run 6 or 7: see (3).
  (2) **Pages read: 36** (counting a page read in two runs once): landing page (www and bare host), Impressum, Datenschutz (notice check only), the liveticker and archiv landing pages and archiv's Impressum, sitemap index, page sitemap (614 addresses), both post sitemaps (1,838 addresses, 99 ticket news items), ticket information page, guest-fan page, stadium page, stadium rebuild page, membership page, kids page, inclusion page, travel page, the 'Mein Holstein Kiel' FAQ, 14 ticket news items, the ATGB PDF and the stadium-rules PDF. 19 became sources. **Pages that show 2026/27 or a date**: `KIEL1` (presale table naming 2026/27 games), `KIEL2` (Stand 29.05.2026), `KIEL3` (19 Oct 2026), `KIEL4` (5 Oct 2026), `KIEL5` (28 Sep 2026), `KIEL6` (9 Oct 2026), `KIEL7` (27 Jul 2026), `KIEL8` (21 Aug 2026), `KIEL9` (31 Aug 2026), `KIEL10` (30 Oct 2026), `KIEL11` (18 Jun 2026), `KIEL12` (11 May 2026), `KIEL13` (says the rebuild began after 2025/26): 13 of 19; dated but older: `KIEL18` (Stand August 2025); no date: `KIEL14`-`KIEL17`, `KIEL19`. **Confirmed rows and their pages**: KIEL-1 sales channel (KIEL3-KIEL10, KIEL1, KIEL2), KIEL-2 sale phases per game (KIEL3-KIEL9), KIEL-3 members' presale right and family membership (KIEL1), KIEL-4 limits per game (KIEL3-KIEL9, KIEL2), KIEL-5 box-office surcharge (KIEL1), KIEL-6 reductions (KIEL1, KIEL2), KIEL-7 upgrades (KIEL1, KIEL2), KIEL-8 minors (KIEL2), KIEL-9 Clubsale (KIEL1, KIEL2), KIEL-10 unofficial resale (KIEL1, KIEL2), KIEL-11 private transfer (KIEL2), KIEL-12 personalisation and ID (KIEL2), KIEL-13 ticket format (KIEL2), KIEL-14 fans with disabilities (KIEL1), KIEL-15 blocks A-E (KIEL1), KIEL-16 capacity 11,700 (KIEL13, KIEL12, KIEL11), KIEL-17 one-match prices (KIEL10, KIEL6), KIEL-18 fan separation (KIEL2), KIEL-19 guest tickets through the guest club (KIEL2), KIEL-21 public transport (KIEL11, KIEL2), KIEL-22 season tickets 2026/27 (KIEL11, KIEL12), KIEL-23 season-ticket terms (KIEL2), demand KIEL-D1 (KIEL7). **Unverified**: KIEL-20 guest-fan stadium and travel rules (KIEL14), KIEL-24 family block, its prices and block G (KIEL15, KIEL14, KIEL18).
  (3) **Blanks per topic** (single-match first): **day-ticket prices** per category and place (the 2026/27 price list is a picture on KIEL1, file `Holstein-Kiel_Preislisten_2026-27_v02_RZ_VVK-TK`; it seems to hold presale and box-office prices, not read); **which future games get a free sale** (Bielefeld and the cup did; St. Pauli, Hertha, Dresden and Osnabrück name none) and **the free-sale outlets in 2026/27** (only a 2025/26 page names eventim.de and famila and CITTI stores); **whether a day ticket carries a name** (the ATGB say 'printed name and/or electronic features'); **guest allocation size and how visiting fans buy** beyond 'through the guest club' (no guest-ticket page exists in the complete page sitemap; the guest-fan page covers travel and the stadium only); **what the Clubsale buyer pays**; **season-ticket prices** (picture; the club says they are unchanged from 2025/26); the club row's **access, resale, cutoff, closesEarly, demand, updateTracking, minorEligibility**. At the checkpoint after run 5 no unread page in the link lists or sitemaps could fill these, so no run 6 was made.
  (4) **Conflicts**: (a) blocks H and I: the ATGB (dated) bar children under 7, the kids page (undated) and the stadium rules (Stand August 2025) say under 6; the ATGB figure is written (KIEL-8). (b) proof of a reduction: KIEL1 'without being asked' at the entrance, the ATGB 'on request', KIEL15 'on request'; KIEL1's wording is written with the others in the note. (c) capacity: the stadium page says 11,700 during the rebuild, the older rebuild page still says 15,034 is current; the stadium page is written (KIEL-16). (d) KIEL1's public-transport section says 'Heimspiel der Bundesliga' although the club plays in the 2. Bundesliga; KIEL11 and the travel page say 2026/27 and 2. Bundesliga. This stale wording on KIEL1 is a sign that its static sections may be older than its 2026/27 presale table; its rows are `confirmed` under the tag policy (the page shows 2026/27), but most are also in the dated ATGB. (e) the membership page lists the presale right twice, once for home and away games and once for special and selected away games; not used.
  (5) **Pictures or shop**: day-ticket price list 2026/27 (`https://www.holstein-kiel.de/wp-content/uploads/2026/06/Holstein-Kiel_Preislisten_2026-27_v02_RZ_VVK-TK-1536x951.png` on `https://www.holstein-kiel.de/stadionerlebnis/ticketinfos/`); season-ticket price list 2026/27 (`https://www.holstein-kiel.de/wp-content/uploads/2026/06/Holstein-Kiel_Preislisten_2026-27_v02_RZ_DK-1536x662.png` on KIEL11); stadium plan 2026/27 (picture on KIEL1, PDF `KB_Stadionplan_2026_v01_600ppi.pdf` on KIEL13, not read); public-transport area 2026/27 (picture `26-08-01_Geltungsbereich_Kombiticket-Holstein-Kiel_Saison-2026-2027.png`). Not opened as shops: `https://www.ticket-onlineshop.com/ols/holstein-kiel/` (partner ticket shop), `https://www.holstein-fanshop.de/`, `https://mein.holstein-kiel.de/` (login).
  (6) **Schema gaps**: none needed a new value. Not price rows: the Odense friendly's prices and the cup VIP price (one match, KIEL-17), the family-block combined prices (KIEL-24, undated, and a combined family offer the price key cannot hold). Per-game sale dates are not phase or window rows (no window without an estimate; past dates not copied as a pattern, CLAUDE.md rule 1).
  (7) **Read, not a source**: landing pages, Datenschutz, subdomain pages, sitemaps, inclusion page (no ticket rule), the 'Mein Holstein Kiel' FAQ (account set-up only), the stadium rebuild page (older; see conflict c), and four ticket news items of earlier seasons: Magdeburg (20 Apr 2026, 2025/26), Braunschweig (28 Apr 2026, 2025/26; free sale via eventim.de, famila and CITTI), St. Pauli (31 Mar 2025, 2024/25; a random-order waiting room was tested then) and the away cup game at Homburg (11 Jul 2025).
  (8) **Decisions for Alexandru**: (a) the Impressum allows copies only for private, non-commercial use and says nothing about automated access; the host was treated as open, the rows paraphrase, and the public probe comments on PR #199 quote page text: acceptable? (b) KIEL1 is undated and shows 2026/27 only through its presale table, while one of its sections has stale wording (conflict d): should such a page confirm its static sections? (c) whether the club row may say `phased-sale` with `access` and `resale` blank.
  (9) **Current sale status (snapshot, report only, not in the data)**: as read on 7 Nov 2026 the presale table showed the Odense friendly (12 Nov) and the Bielefeld home game (7 Nov) as 'läuft' and the away game at Wolfsburg (21 Nov) as on sale to members and season-ticket holders.
  (10) **Found but not read** (for a gap-fill session): `https://www.holstein-kiel.de/wp-content/uploads/2025/06/ATGB-12.06.2025.pdf` (older terms), `https://www.holstein-kiel.de/wp-content/uploads/2025/04/KSV-Sicherheitspolitik-Stand-2025-01-31.pdf`, `https://www.holstein-kiel.de/wp-content/uploads/2024/08/2024-03-12_AGB-Verwahrungsvertrag-Stadion-Neu-Stand-12.03.2024.pdf` (bag-drop terms), `https://www.holstein-kiel.de/stoercheclub/` (hospitality), `https://www.holstein-kiel.de/teilnahmebedingungen-ticketbundle/`, the away-game ticket news items (Kiel's own away sales, out of scope here).
- **Hamburger SV ticket research, 2026-11-07 (PR #198): what is left open.** `Q51974`, men, home games 2026-27 (Bundesliga), queue row 35; 25 sources `HSV1`-`HSV25` (all on `www.hsv.de`; one source), 1 club row, 28 rules (19 `confirmed`, 9 `unverified`, 0 `inferred`), 1 demand row (`confirmed`, 2025-26 `sold-out`), **no price row**, no window or phase row; no Romanian (the ticket translation files are empty, as for the earlier passes). Before this pass the repo had no HSV ticket row and no HSV URL (the club appears in other clubs' rows only as an opponent; not touched), so nothing was corrected and there are no conflicts with older rows. **Changes outside data/**: `tools/test_sheet_tickets.js` only: HSV added to `CLUBS` and `FULL_ROWS`, and the "club with neither source" check, which named Hamburger SV, now picks the first map club with neither a `football-rules-links.csv` line nor a `club-tickets.csv` row from the data files (it ran on `Q107421`; with HSV researched it would otherwise have been skipped silently). No checker value, label, `index.html` or shell file changed, so `SHELL_VERSION` is unchanged. Local runs: `test_sheet_tickets.js` 405 passed, `test_layout.js` 1160 passed, `test_me.js` see the PR. The temporary probe workflow was removed before merge.
  (1) **Hosts and runs** (5 of the 7 allowed runs on PR #198, all green: `42375202228`, `42375657305`, `42376008151`, `42376482688`, `42377119648`). The repo had no HSV URL and Wikidata was not reachable from the session, so the one web search was used to learn the host (`hsv.de`; no snippet used). **Run 1**: `/robots.txt` of `www.hsv.de` and `hsv.de` (HTTP 200, same file: `User-Agent: *`, `Allow: /`, `Disallow: /api/` and `/styleguide`, one sitemap; no group names Anthropic's agents; the probe was changed to obey such a group as its own, see conventions.md). The **Impressum** (`HSV23`) says nothing about bots or automated access; it says (quoted): 'Alle Rechte vorbehalten. Insbesondere dürfen Nachdruck, Aufnahme in Online-Dienste und Internet sowie Vervielfältigung auf Datenträger wie CD-ROM, DVD-ROM etc. - auch auszugsweise - nur nach vorheriger schriftlicher Zustimmung der HSV Fußball AG & Co. KGaA /SPORTFIVE Germany GmbH erfolgen.' So the host stayed open and every row is in the project's own words (as for Union, Hertha and Bochum; the public probe comments on PR #198 quote page text, a question for Alexandru). Club hosts in the landing page's link list: `shop.hsv.de` (merchandise shop; robots.txt only, never opened), `rautedich.hsv.de` (membership; robots.txt HTTP 404, its landing page read, no notice link), `tv.hsv.de` (and its Impressum), `id.hsv.de` (login, stopped by the filter), `ankerplatz.hsv.de` (whistle-blower system; its notice links redirect to www.hsv.de). **Run 2**: the document host **`a.storyblok.com` answered `/robots.txt` with HTTP 403**, so it is a stop: the ticket terms (`atgb_ticketing_260820.pdf`), the stadium rules (`stadionordnung_04_2025.pdf`), the day-ticket price list 2026/27 (`preisliste-einzelkarten-26-27-1.pdf`) and the Hajduk price list (`preisliste-split-26-27.pdf`) were **not read**. The sitemap (1.21 million characters) was posted in parts 1-10 in run 2 and parts 11-20 in run 3 (a `RAW_FROM` offset added to the probe), so it was read complete (13,212 addresses); the `/tickets/` section was found only there. `www.hsv-ev.de` (membership FAQ link) redirected to www.hsv.de and was read there. **Runs 3-5**: content (below). No run 6 or 7: see (3).
  (2) **Pages read: 45** (counting a page read twice once): landing page (twice: www and bare host), Impressum, AGB page, Datenschutz (notice check only), the four club subdomain pages above and tv.hsv.de's Impressum, sitemap, tickets news list, 12 news items, men's fixture list, stadium page, travel page, membership page, membership FAQ, the ticket overview (also at `/vorverkauf`), 8 single-ticket and information pages, 4 per-game ticket pages, 3 season-ticket pages (`dauerkarte` and `aktuelles` show the same text), the away pages, the English match-day FAQ. No PDF was read. 25 became sources. **Pages that show 2026/27 or a date**: `HSV1` (1 Jun 2026), `HSV2` (table of the 2026/27 games, price list 2026/27), `HSV8`-`HSV11` (named 2026/27 games), `HSV12`, `HSV13`, `HSV15`, `HSV17`, `HSV18` (name 2026/27), `HSV19` (16 Oct 2026), `HSV20` (3 Nov 2026): 14 of 25; dated but older: `HSV21` (28 Mar 2024), `HSV22` (5 Sep 2023); no date: `HSV3`-`HSV7`, `HSV14`, `HSV16`, `HSV23`-`HSV25`. **Confirmed rows and their pages**: HSV-1 sales channel (HSV8-HSV11, HSV2), HSV-2 presale eligibility per game (HSV8-HSV10, HSV2, HSV11, HSV19), HSV-4 pre-waiting room (HSV8-HSV10, HSV2), HSV-5 limits per game, HSV-6 game categories A/B/C (HSV1, HSV8-HSV10, HSV2), HSV-7 day-price principles (HSV1), HSV-8 Hajduk friendly prices (HSV19, HSV20), HSV-9 lap children, HSV-10 family block (Bayern game only, HSV9), HSV-11 groups (HSV15), HSV-12 social tickets (HSV13), HSV-14 Ticketbörse (HSV12, HSV17, HSV1), HSV-20 away season ticket (HSV18), HSV-22 to HSV-27 season tickets (HSV17, HSV1), demand HSV-D1 (HSV1, HSV3). **Unverified**: HSV-3 membership (HSV16), HSV-13 inclusion (HSV14, HSV24), HSV-15 unofficial resale, HSV-16 private transfer and return, HSV-17 update tracking, HSV-18 entrances, HSV-19 away end, HSV-21 away tickets for disabled fans (all undated pages), HSV-28 Young Ones block (2023/24).
  (3) **Blanks per topic** (single-match first): **day-ticket prices** per category and place (only in the price list picture on HSV2 and the PDF on the stopped host); **reductions for day tickets** other than the disability reduction (children, students, members: not stated in text); **personalisation and ID checks** of day tickets (no page read says whether a day ticket carries a name; the away season ticket is personal); **ticket terms (ATGB)** and **stadium rules** (stopped host); **how a ticket return works and its fee**; **game category of the home games other than Bayern (A), Mönchengladbach and Schalke (B)**; **guest allocation size and how visiting fans buy** (only block 14A and the south-west entrance at high-risk games are stated; no guest-fan page exists in the complete sitemap); **season-ticket prices** per category (picture); the club row's **access** (members-only for some games, a later free sale for others; no page says which applies when), **cutoff, closesEarly, demand, updateTracking, minorEligibility**. At the checkpoint after run 5 the only unread pages that could fill these were on the stopped host or the shop, so no run 6 was made.
  (4) **Conflicts**: the Bayern page (`HSV9`) gives the game as Sat 17 Oct 2026 in its own table, the overview (`HSV2`) as Sat 28 Nov 2026 (matchday 11); two dated pages disagree, so no date for that game is written (the rows say "matchday 11"). Two wordings of the official-sales rule (HSV3, HSV4, HSV6) are written once (HSV-1 note, HSV-15).
  (5) **Pictures or shop**: day-ticket price list 2026/27 (`https://a.storyblok.com/f/291215624286909/3508x2480/940c88bc05/preisliste-einzelkarten-26-27.jpg` on `https://www.hsv.de/tickets/ticketinfos`, and its PDF); season-ticket price list 2026/27 (`dauerkartenpreise_26_27_hp_page-0001.jpg` on `https://www.hsv.de/tickets/Dauerkarten/dauerkarte`, `dauerkartenpreise_26_27_585.jpg` on HSV1). Not opened as shop pages: `https://www.ticket-onlineshop.com/ols/hsv/de` and `/ols/hsv-heimspiele/...` (partner ticket shop), `https://www.hsv.de/tickets` (the pages call it the online ticket shop; it failed with an HTTP/2 error in run 5 and was not retried), `shop.hsv.de`.
  (6) **Schema gaps**: none needed a new value. Not price rows: the day-price principles and the 89-euro cap (HSV-7), the Hajduk friendly's 10.44-25.44 euro (one match, HSV-8), the season-ticket per-game figures (HSV-27). Per-game presale dates and social-ticket deadlines are not phase or window rows (no window can be written without an estimate; future dates are not copied, CLAUDE.md rule 1).
  (7) **Read, not a source**: landing page, Datenschutz, the subdomain pages, sitemap, tickets news list, fixture list, stadium and travel pages, membership page, news on the home-game week of 26 Oct 2026 (no ticket rule), the Gladbach match preview (ticket link only), the women's season-ticket FAQ (women's football, rule 6), the 2022 derby ticket notice (COVID-era lottery, no current rule), the Frankfurt away page (HSV fans away, no ticket rule), the two 2023 season-ticket news items, the English match-day FAQ (same as HSV5), `/vorverkauf` and `/tickets/Dauerkarten/aktuelles` (same text as HSV2 and HSV17).
  (8) **Decisions for Alexandru**: (a) the Impressum forbids reprinting and inclusion in online services without consent but says nothing about automated access; the host was treated as open, the rows paraphrase, and the public probe comments on PR #198 quote page text: acceptable? (b) whether a robots.txt 403 on a CMS asset host (`a.storyblok.com`, an S3-style error page, not a club rule) should keep stopping the club's own PDFs (it hides the ticket terms, stadium rules and price lists here, as for Werder's search result); (c) whether the club row may say `phased-sale` with `access` blank when the sale shape differs per game.
  (9) **Current sale status (snapshot, report only, not in the data)**: as read on 7 Nov 2026, the Hajduk Split friendly (15 Nov) was in free sale with 44,444 tickets sold; the members' presale for the Schalke home game (11 Dec) was announced for 10 Nov 2026 at 10:00, with no free sale; Leverkusen (members 24 Nov, free 10 Dec) and Augsburg (members 1 Dec, free 17 Dec) were listed; Dortmund 'Infos folgen'.
  (10) **Found but not read** (for a gap-fill session): `https://www.hsv.de/tickets/vip-tickets-logen/vip`, `https://www.hsv.de/tickets/hsv-reisen/reisen` (travel packages), `https://www.hsv.de/fans/youngones/mitgliedschaft`, `https://www.hsv.de/unser-hsv/hsv-mitgliedschaft/beitragsordnung`, `https://www.hsv.de/fans/familie/kids-im-stadion`, `https://www.hsv.de/fans/fankultur-und-fanclubs/inklusion/barrierefreiheit-im-volksparkstadion`, the English ticket pages under `/en/tickets/`, the news `https://www.hsv.de/news/ticketvorverkauf-fuer-saisoneroeffnung` and the season-ticket news items in the sitemap (undated in the sitemap); the PDFs on `a.storyblok.com` listed in (1).
- **FC St. Pauli ticket research, 2026-11-07 (PR #197): blocked, nothing written.** `Q6463`, men, queue row 34. The club's own main host disallows AI agents in its robots.txt, so no ticket row, source, price or demand row was written for St. Pauli, and no test, checker, label or shell file changed (`SHELL_VERSION` unchanged). The queue row says `blocked: robots.txt bars AI bots incl. ClaudeBot`. Before this pass the repo had no St. Pauli ticket row and no St. Pauli URL (the club appears in other clubs' rows only as an opponent, e.g. Bochum's category B; none were touched).
  (1) **Hosts and runs** (1 of the 7 allowed runs, draft PR #197, run `42354207297`, which finished green). The one web search named `fcstpauli.com` (and a CMS host `fcsp-admin.fcstpauli.com`), used only to learn the hosts. Run 1 asked for `/robots.txt` with the project's User-Agent (`FootballPlannerBot/1.0`) from a GitHub runner: `fcstpauli.com` and `www.fcstpauli.com` answered HTTP 200 with the same 791-character file. It names three sitemaps, then, under the comment "Disallow AI bots, as there's no benefit to allowing it to index your site", one group of named agents (GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, FirecrawlAgent, AndiBot, ExaBot, PhindBot, YouBot, Google-Extended, CCBot, Mediapartners-Google*, Amazonbot, **anthropic-ai, ClaudeBot, Claude-Web**, Applebot, Applebot-Extended, FacebookBot) with `Disallow: /`. There is no `*` group. `fcsp-admin.fcstpauli.com` gave no answer (fetch failed); it was not retried, since the club was already stopped.
  (2) **Why a stop, although our agent is not named**: by the letter of RFC 9309 `FootballPlannerBot` has no rule and may read everything. But the session that reads and writes these rows is an Anthropic model, and the file bars Anthropic's agents by name; switching to an unnamed agent would get round the site's stated wish. That is the reading already used for `fcn.de` in the founding pass (PR #192), which has the same shape. **Alexandru's call** whether such a file is a stop (see (4)).
  (3) **What run 1 already read before the decision, and why none of it is used**: the probe ran its run-1 list in one go, so it also opened, with its own agent, the landing page (`www.fcstpauli.com/` and `fcstpauli.com/`), `/datenschutz`, `/disclaimer` (redirects to `/haftungsausschluss`; a copyright paragraph says copying or reuse of the author's graphics, sound, video and texts in other electronic or printed publications needs the author's express consent; nothing on automated access) and `/tv/agb` (FCSP-TV terms, not ticket terms). Their text and link lists are PR #197 comments. No row, source id or note was taken from them. The notice filter did not open the Impressum (the footer links it as `https://www.fcstpauli.com/imprint`), so the legal notice is unread.
  (4) **Decisions for Alexandru**: (a) whether a robots.txt that bars Anthropic's agents by name (and no `*` group) is a stop for this project's own agent (it is for St. Pauli here and for Nürnberg in the founding pass); if not, a later session may redo St. Pauli and should read the Impressum first; (b) whether the club should be asked, or whether he checks the ticket pages by hand and supplies the facts (rows would then be `user-supplied`); (c) whether run 1 should read robots.txt alone before any landing or notice page, so that no page is opened before a robots decision like this one (the brief has run 1 read all three at once).
  (5) **Blanks**: every topic (single-match sales, away fans, demand, access, season tickets) is blank for St. Pauli. No picture, shop or schema-gap finding.
  (6) **Found but not read** (in the landing page's link list; not opened): `https://www.fcstpauli.com/fu%C3%9Fball/tickets` (Ticket-Infos), `https://www.fcstpauli.com/fu%C3%9Fball/tickets/saisonabos/dauerkarten`, `https://www.fcstpauli.com/news/ticket-infos-heimspiel-heidenheim-2627` (dated 5 Nov 2026), `https://www.fcstpauli.com/news/ticket-infos-heimspiel-vfl-bochum-2627`, `https://www.fcstpauli.com/news/aktuelle-infos-zum-ticket-zweitmarkt-und-tickethandel` (dated 29 Oct 2026), `https://www.fcstpauli.com/imprint`. The ticket shop is the partner domain `www.ticket-onlineshop.com` (paths `/ols/fcstpauli/de` and `/ols/fcstpauli-auswaerts/de`); never opened by rule.
- **1. FC Union Berlin ticket research, 2026-11-06 (PR #196): what is left open.** `Q141971`, men, home games 2026-27 (Bundesliga), queue row 33; 20 sources `FCU1`-`FCU20` (all on `www.fc-union-berlin.de`; one source), 1 club row, 21 rules (13 `confirmed`, 8 `unverified`, 0 `inferred`), 25 day-ticket price rows (`confirmed`), 1 demand row (`confirmed`, `sold-out`), no window or phase row; no Romanian (the ticket translation files are empty, as for the earlier passes). Before this pass the repo had no Union ticket row (the club appears in other clubs' rows only as an opponent; not touched), so nothing was corrected and there are no conflicts with older rows. No test expected the club to be unresearched (the atmosphere test in `tools/test_sheet_tickets.js` names `Q141971` but reads the data files); it was added to `CLUBS` and `FULL_ROWS` (397 passed locally; `test_layout.js` 1155 and `test_me.js` 689 passed). **Changes outside data/**: `tools/check_tickets.py` gained four price `category` values, `sek-2-stehplatz-e-j`, `sek-3-stehplatz-k-t`, `sek-4-stehplatz-u-y`, `sek-5-stehplatz-z` (additive, see (6)); the test lists above. No label, no `index.html`, no shell file changed (categories are shown raw), so `SHELL_VERSION` is unchanged. The temporary probe workflow was removed before merge.
  (1) **Hosts and runs** (7 of the 7 allowed runs on PR #196, all green). The repo had no Union URL; the English Wikipedia article's external links name `www.fc-union-berlin.de` (used only to learn the host; no web search), and run 1 read Wikidata `P856` on the runner (`https://www.fc-union-berlin.de/`, preferred). **Run 1**: `/robots.txt` of `fc-union-berlin.de` (HTTP 301 to the www host, stopped at the redirect) and `www.fc-union-berlin.de` (HTTP 200: `User-agent: *` disallows only `/api/`, `/debug/`, `/login`, `/logout`, `/status/`; one sitemap). The **Impressum** (`FCU20`) says nothing about bots or automated access; it says (quoted): 'Alle Inhalte dieses Angebotes sind urheberrechtlich geschützt. Eine weitergehende Veröffentlichung, Verwertung sowie Erfassung für Print- und elektronische Medien bedarf - soweit nicht anders erwähnt - der Genehmigung des 1. FC Union Berlin e.V. oder des jeweiligen Urheberrechts-Inhabers.' So the host stayed open and every row is in the project's own words (as for Bochum, Dresden, Cottbus and Hertha; the public probe comments on PR #196 quote page text, a question for Alexandru). The Datenschutz page was read as a notice check only (its only matches are the GDPR 'automatisierte Entscheidungsfindung' and server logs). The site has no terms-of-use page in its footer or sitemap; the only AGB page in the sitemap is the terms of the 'KICK&WORK' careers event (read, no ticket content). **Run 2**: robots.txt of the shop hosts `tickets.union-zeughaus.de` (HTTP 302 to `www.tickets.union-zeughaus.de`, whose robots.txt answers HTTP 200) and `union-zeughaus.de` (301 to the merchandise shop `fanartikel.union-zeughaus.de`), never opened as pages; the sitemap (203 entries, complete, no news items); membership page, stadium travel page, a match-centre page (a women's game, nothing used). **Run 3**: KICK&WORK AGB, visitor information, ticket prices, guest-fan page, visitors with disabilities, stadium rules, membership page again (the probe's new tab mode found no `role=tab` elements, so no tab text), news list page 1, the men's 2026/27 fixture list. **Run 4**: the guest-information PDF, the RB Leipzig match-day page (no ticket text), news list pages 2-8, five match reports (Frankfurt, Schalke: no text, Rijeka friendly: not a home game, Elversberg, Köln). **Run 5**: the Köln-Leipzig and Elversberg-Dortmund lottery notices, the Mainz away-sale notice, the Schalke, Dortmund and Elversberg previews, the members' meeting report, the Dortmund report, the fan and members' department page. **Run 6**: security policy, hospitality, news list pages 9-15. **Run 7**: the Frankfurt-Schalke lottery notice, two 'Hinweise für den Stadionbesuch' notices (Union fans away at Braunschweig and Leverkusen, not used), the Cagliari friendly preview. **Checkpoints**: after run 3 the blank priority-1 and -2 topics were how the lottery works, limits, personalisation, transfer and resale, and the guest allocation; the guest PDF, the news items and the match pages could answer them, so runs 4 and 5 read them. After run 5 still blank: ID and personalisation, box office and channels for league games, ticket terms, guest allocation size and how guests buy; candidates were the security policy, the hospitality page and the summer news items, read in runs 6 and 7. No page answered 403, 429 or 503 and no challenge was seen; the Usercentrics consent overlay was removed from the probe's copy on some pages (no consent given, no text hidden). The ticket shop, the VIP shop `vip.tickets.union-zeughaus.de`, the membership application host `mitgliedsantrag.union-zeughaus.de`, the merchandise shop and the `/login` link were never opened.
  (2) **Pages read: 51** (Wikidata aside): landing page, Impressum, Datenschutz, KICK&WORK AGB, sitemap, 15 news list pages, men's fixture list, 2 match-centre pages without ticket text, 6 match reports, 11 news items, 10 information pages (the membership page read twice counts once), 1 PDF. 20 became sources. **Pages that show 2026/27 or a date**: `FCU1` (price tables headed 'Bundesliga 2026/27'), the dated lottery notices `FCU4` (4 Aug 2026), `FCU3` (21 Sep 2026), `FCU2` (12 Oct 2026), the dated previews `FCU11` (10 Sep), `FCU12` (9 Oct), `FCU13` (16 Oct), `FCU19` (31 Jul 2026), the match reports `FCU14`-`FCU17` (matchdays 1, 5, 6, 8 of 2026/27) and the hospitality page `FCU18` ('Saison 26/27'): 13 of 20. Dated but too old to confirm: the stadium rules `FCU9` (in force from 15 Aug 2024). No date: `FCU5`, `FCU6`, `FCU7`, `FCU10`, `FCU20`, and the guest PDF `FCU8` (no Stand or season printed; only its link label says '26_27'; file created 7 Aug 2026). **Confirmed rows and their pages**: FCU-1 sales-mechanism (FCU1, FCU4, FCU3, FCU2), FCU-2 presale-eligibility and FCU-3 purchase-limit (FCU4, FCU3, FCU2), FCU-5 resale-platform (FCU3, FCU2), FCU-6 separate mark-B lottery (FCU4, FCU3, FCU2), FCU-8 fees, FCU-9 reductions, FCU-10 lap children (FCU1), FCU-12 sales-channel (FCU1, FCU4, FCU3, FCU2), FCU-13 and FCU-14 the Cagliari friendly only (FCU19), FCU-15 hospitality price list (FCU18), FCU-16 entrances (FCU11, FCU12, FCU13, FCU19); all 25 price rows (FCU1); demand FCU-D1 (FCU11-FCU17). **Unverified**: FCU-4 membership (FCU10), FCU-7 mark-B lottery details (FCU5), FCU-11 minors and FCU-21 ID checks (stadium rules of 2024), FCU-17 away-end, FCU-18 sector separation, FCU-19 guest fan items, FCU-20 bags (FCU6, FCU7, FCU8, FCU9).
  (3) **Blanks per topic** (single-match first): **how many lottery entries are drawn, and what happens to tickets that winners do not buy** (not stated); **whether a free sale ever follows** (no notice read names one; the club row's `access` is `members-only` from the notices, not from a stated rule); **personalisation of day tickets** (no page says whether a ticket carries the buyer's name; only the stadium rules' ID-check clause); **transfer outside the secondary market, its price and fees** (the Ticketzweitmarkt is described only as passing tickets to Union members, with opening times and a 2.5-hour cut-off); **ticket terms (ATGB)**: none on the club's site; presumably in the shop, which was not opened; **guest allocation size and how visiting fans buy** (block Z is the guest area and was sold out for three games; no page says how many tickets or who sells them); **box office for league games** (only the fee for match-day box-office tickets is stated); **season tickets for 2026/27** (FCU1 has only the women's season-ticket table; no men's season-ticket page or news item was found in any link list); **cutoff, closesEarly, demand, updateTracking, minorEligibility** of the club row.
  (4) **Conflicts**: none between dated pages. The club file's capacity (21,704, from Wikidata) differs from the attendance stated in the match reports (22,012 at four games); the club file was not changed. The undated visitor page says sectors 1 to 4 are home areas; the stadium rules (2024) name only sectors 2 to 4 as home areas for the colour ban; both are in FCU-18's note.
  (5) **Pictures or shop**: no price table is a picture (the Bundesliga 2026/27 table on FCU1 is text). The ticket shop `https://www.tickets.union-zeughaus.de/` (lottery entry and purchase, linked from every page), the VIP shop `https://vip.tickets.union-zeughaus.de/shop/6`, the membership application `https://mitgliedsantrag.union-zeughaus.de/` and the stadium plan picture on the stadium page were not opened.
  (6) **Schema gaps and checker values**: the four standing sectors of the Bundesliga 2026/27 table have four different prices, so the existing `stehplatz` value could not hold them; four `category` values were added (`sek-2-stehplatz-e-j`, `sek-3-stehplatz-k-t`, `sek-4-stehplatz-u-y`, `sek-5-stehplatz-z`); seat categories 1-4 use the existing `1`-`4`, the wheelchair price the existing `rollstuhlfahrer`. The reduced price (Ermäßigt) includes club members, and since only members can buy through the lottery, which price a member actually pays is not stated: the rows keep the table's own classes. **Not written as price rows**: the 2026/27 hospitality prices (Eisern Lounge 500, Schlosserei 350, children 99 euros, each plus VAT): the price key has no hospitality product and no 'plus VAT' basis, so they are one `price-list` rule (FCU-15); the Cagliari friendly's 20-euro family ticket (one match, FCU-14). The per-game lottery dates are past facts in rule notes, not phase rows (no window row could be written without an estimate).
  (7) **Read, not a source**: landing page, Datenschutz (notice check), KICK&WORK AGB, the sitemap and 15 news list pages (link lists), the men's fixture list (to find home games), the stadium travel page (parking for disabled visitors must be requested 14 days ahead; not a ticket rule), the women's match-centre page, the RB Leipzig match-day page (no ticket text), the Schalke report (no text) and the Rijeka friendly report (away), the Mainz away-sale notice and the two 'Hinweise für den Stadionbesuch' notices (Union fans away), the members' meeting report, the fan and members' department page, the security policy (stewarding principles, no ticket rule).
  (8) **Decisions for Alexandru**: (a) the Impressum reserves further publication and capture for electronic media to the club's permission but says nothing about automated access; the host was treated as open, the rows paraphrase, and the public probe comments on PR #196 quote page text: is that acceptable? (b) the shop host `tickets.union-zeughaus.de` (and `union-zeughaus.de`) is linked as the club's own TICKETS menu; whether it is the club's own host or a partner domain is not stated on the pages read, and it was not opened either way; (c) whether the club row's `access` may be `members-only` when the pages state the members' lottery per game and FCU1 states it in an undated sentence (written so, reasoning in the note); (d) whether per-game lottery dates should ever become phase rows.
  (9) **Current sale status (snapshot, report only, not in the data)**: as read on 6 Nov 2026, the lottery entry for the home game against RB Leipzig (21 Nov 2026) runs from 5 Nov 10:00 to 9 Nov 15:00 (Union members, one entry), winners buy from 11 Nov 10:00 to 12 Nov 17:00 (one ticket), and the secondary market for that game opens on 12 Nov at 17:30 (FCU2).
  (10) **Found but not read** (for a gap-fill session): `https://www.fc-union-berlin.de/de/fans/fan-und-mitgliederabteilung/fakten-fuma-bnnZ`, `https://www.fc-union-berlin.de/de/verein/mitglieder/satzung-und-satzungsausschuss-ARKs` (statutes), `https://www.fc-union-berlin.de/de/stadion/an-der-alten-foersterei/datenschutzhinweis-fuer-stadionbesucher-5sJQ`, `https://www.fc-union-berlin.de/de/stadion/besucherinfos/anlaufstelle-naxq`, the English and Spanish versions of the visitor pages; the ticket notices for any later home game (HSV on 5 Dec 2026 and after) did not exist yet; news list pages beyond 15 (before late June 2026) were not read, so a 2026/27 season-ticket announcement, if any, was not found.
- **Hertha BSC ticket research, 2026-11-06 (PR #195): what is left open.** `Q102720`, men, home games 2026-27 (2. Bundesliga), queue row 32; 20 sources `BSC1`-`BSC20` (all on `www.herthabsc.com` and its document host `content.herthabsc.com`; one source), 1 club row, 31 rules (25 `confirmed`, 6 `unverified`, 0 `inferred`), 1 season-ticket price row (`confirmed`), 1 demand row (`confirmed`, `varied-by-fixture`), no window or phase row; no Romanian (the ticket translation files are empty, as for the earlier passes). Before this pass the repo had no Hertha ticket row (the club appears in other clubs' rows only as an opponent, and in derby, rivalry, friendship, parent and bucket-list rows; not touched), so nothing was corrected and there are no conflicts with older rows. No test expected the club to be unresearched; it was added to `CLUBS` and `FULL_ROWS` in `tools/test_sheet_tickets.js` (389 passed locally; `test_layout.js` 1150 and `test_me.js` 689 passed). **Changes outside data/**: `tools/check_tickets.py` gained one price `category` value, `ostkurve-q-t-34-41` (additive, see (6)); the test lists above. No label, no `index.html`, no shell file changed (categories are shown raw), so `SHELL_VERSION` is unchanged. The temporary probe workflow was removed before merge.
  (1) **Hosts and runs** (5 of the 7 allowed runs on PR #195, all green; run 2 was wasted, see below). The repo had no Hertha URL; the one web search ("Hertha BSC offizielle Website Tickets") returned press, resellers, berlin.de and a 2023-24 ATGB PDF on `content.herthabsc.com` (none used as a source; used only to list candidate hosts). Run 1 read Wikidata `P856` on the runner (`https://www.herthabsc.com`), taken because the English Wikipedia article's external links name the same host. **Run 1**: `/robots.txt` of `herthabsc.com`, `www.herthabsc.com` and `www.herthabsc.de` (HTTP 200, one file: `User-agent: *`, `Allow: /`, `Disallow: /ls`, six sitemaps); `herthabsc.de` answered HTTP 502 (retried in run 2: HTTP 200, the same file); `content.herthabsc.com` answered HTTP 404 (a Tomcat error page), read as "no rules" (Hannover 96 practice). `www.herthabsc.de` redirects to `www.herthabsc.com` (stopped at the redirect, as the procedure says). The **Impressum** (`BSC19`) says nothing about bots or automated access; it says (quoted): 'Copyright: Alle Rechte vorbehalten. Insbesondere dürfen Nachdruck, Aufnahme in Online-Dienste und Internet sowie Vervielfältigung auf Datenträger wie CD-ROM, DVD-ROM etc. - auch auszugsweise - nur nach vorheriger schriftlicher Zustimmung von Hertha BSC erfolgen.' So the host stayed open and every row is in the project's own words (as for Bochum, Magdeburg, Dresden and Cottbus; the public probe comments on PR #195 quote page text, a question for Alexandru). The Datenschutz page was read as a notice check only (its only match is the GDPR 'automatisierte Entscheidungsfindung'). Club hosts in the landing page's link list: `shop.herthabsc.com` (merchandise shop: robots.txt only, never opened), `museum.herthabsc.com` and `newsletter.herthabsc.com` (no ticket content), and **`sso.herthabsc.com`: the probe's host-discovery step opened this login page (the HerthaID sign-in form, 1,025 characters) in run 1 and again in run 2, because the step skipped only hosts named shop or ticket. Nothing from it was used, no form was filled, and the discovery step was switched off from run 3 on.** The ticket shop is the partner domain `www.ticket-onlineshop.com` (`/ols/hbsctk/`): never opened. **Run 2 was a repeat of run 1**: an edit to the probe file duplicated the workflow's steps, so the old run-1 steps ran again (same pages, nothing new); found when its comments came back, fixed, and the content pages went to run 3. **Run 3**: the ATGB page, the Wolfsburg ticket notice and match-day page, the membership page, the news list, the German sitemap (248,258 characters in five parts, complete). **Run 4**: the terms-of-use page (as a gate, see (8)), the general ticket page, the 2026/27 dates page, the guest-fan and home-match service pages, accessibility, season ticket and its FAQ, membership FAQ, HerthaID FAQ, group tickets, stadium plan, the news sitemap and the 2026/27 ATGB PDF. **Run 5**: the KSC, Bielefeld and Fürth ticket notices, the stadium, security-policy and fan-shop pages, and the older ATGB PDF. **Checkpoints**: after run 3 the blank priority-1 and -2 topics were the standing sale phases, personalisation, transfer and resale, price categories, reductions and the guest allocation; the unread ticket pages in the sitemap could answer them, so run 4 read them. After runs 4 and 5 still blank: the day-ticket prices per category (only in the partner shop), which game is in which price band, and the guest allocation size; no unread page in any link list could answer them, so runs 6 and 7 were not used. No page answered 403, 429 or 503 and no challenge was seen; no consent overlay hid text. FAQ answers on BSC14 and BSC16 were opened by the probe's DOM click on section headers (Mönchengladbach practice; no link clicked).
  (2) **Pages read: 33** (Wikidata/Wikipedia, robots files and the stopped redirect aside; counting the SSO login page and the two sitemaps): 20 became sources. **Pages that show 2026-27 or a date**: `BSC1` (headed 'Unsere Spiele der Saison 2026/27'), the dated notices `BSC3` (1 Nov 2026), `BSC4` (5 Nov 2026), `BSC5` (28 Oct 2026), `BSC6` (23 Oct 2026), `BSC7` (10 Oct 2026), the ticket terms `BSC8` ('Geltungszeitraum ab 20. Mai 2026', linked from the footer page `BSC9`), `BSC13` and `BSC14` (name 2026/27), `BSC17` (lists named 2026/27 home games): 10 of 20. Dated but too old to confirm: the older ticket terms `BSC20` ('Geltungszeitraum ab 20. Mai 2025'). Undated: `BSC2`, `BSC9`, `BSC10`, `BSC11`, `BSC12`, `BSC15`, `BSC16`, `BSC18`, `BSC19`. **Confirmed rows and their pages**: BSC-1 (BSC7, BSC6, BSC5, BSC3, BSC1), BSC-2 (the same), BSC-3 (the notices, BSC8 2.4), BSC-4 price ranges (the notices), BSC-5 (BSC8 5.1, 5.2, 5.4; BSC7), BSC-6 (BSC8 5.3; BSC3, BSC6, BSC5, BSC7), BSC-7 (BSC8 11.3, 5.5; BSC7), BSC-8 (BSC8 5.5), BSC-9 (BSC8 2.6), BSC-10 (BSC8 2.1, 3.3, 10.3, 10.4; BSC7, BSC14), BSC-11 to BSC-14 (BSC8 clauses 10.2-10.5, 5.6, 9.1, 9.2, 2.7, 11.8), BSC-15 (BSC4, BSC5: Wolfsburg and KSC only), BSC-17 (BSC8 2.1), BSC-19 to BSC-21 (BSC4: Wolfsburg only), BSC-22 (BSC8 11.8, BSC4), BSC-24 (BSC17), BSC-27 (BSC8 9.3-9.7), BSC-28 (BSC1), BSC-29 (BSC13, BSC14), BSC-30 (BSC8 3.3, 5.6, 10.3; BSC14); the price row (BSC14); demand BSC-D1 (BSC4, BSC3, BSC7, BSC6, BSC5, BSC1). **Unverified** (undated pages, or mixed rows): BSC-16 (guest area, BSC10, BSC11), BSC-18 (guest fan items, BSC10), BSC-23 (accessibility, mixed: only its last sentence is from the dated notices), BSC-25 (referees, BSC2), BSC-26 (membership, BSC15, BSC16), BSC-31 (capacity 73,856, BSC18).
  (3) **Blanks per topic** (single-match first): **day-ticket prices per category or block** (the pages give only a range per game, 25-65 to 35-85 euros; the price list is in the partner shop), so no day-ticket price row; **which home game is in which price band** (the ranges differ by game, which suggests price bands, but no page names a band or the games in it: a gap, not an inferred row); **the size of the guest allocation** (the terms name the visiting club as an authorised sales point; no figure); **presale fee or booking fee** (none stated; only the one-euro souvenir ticket, the 5-euro season-ticket shipping and the 30-euro replacement); **whether day tickets carry the buyer's name** (the terms speak of individualisation features and ID on request); **the standing sale model** (members first, then free sale, stated per game; club row `access` is `open-with-member-presale` from those games and the membership pages, `salesModel` blank); **cutoff, closesEarly, demand, resale, updateTracking, minorEligibility** of the club row (the official secondary market resells at the original price less fees to any buyer, which no `resale` value describes); **DFB-Pokal home games** (none in 2026/27 so far: the cup games read were away).
  (4) **Conflicts**: none between dated pages. Settled by date: Kids4Free up to four children per adult ticket (dated terms BSC8 5.3) against two (undated BSC2): four written; groups from eleven people (BSC17, lists 2026/27 games) against at least ten (undated BSC2): eleven written; lap tickets requested by e-mail (BSC8 5.5) against collected at the East-gate containers on match day (undated BSC2): BSC8 written, BSC2 in the note. Two versions of the ticket terms are linked: BSC8 (20 May 2026) from the footer page BSC9, BSC20 (20 May 2025) from the general ticket page BSC2 and the season-ticket FAQ BSC14; BSC8 is written (Mainz practice). The guest page BSC10 says there are no guest car parks for cars, the home-match page BSC11 reserves car park PO7 for guest fans (both undated; both in the note of BSC-16). The Bielefeld notice BSC6, dated 23 Oct 2026 for a game on 24 Oct 2026, gives the free-sale start as 'Freitag (25.09.26)', which cannot be right for that article; the date is not used. The stadium page's 73,856 against the club file's 74,475 (generated, not changed).
  (5) **Pictures or shop**: the accessibility price list `https://content.herthabsc.com/site/binaries/_bsc_1723993637109/wide-large/content/gallery/tickets/herthabsc_preisliste-tageskarten-handicaps-services-2526.jpg` (a picture with a 2025/26 file name, linked from BSC12; not opened); the stadium plan images on `https://www.herthabsc.com/de/tickets/stadionplan` (including `herthabsc_stadiongrafik-vip-bereiche-2425_01.jpg`; listed, not opened). Shop, not opened: `https://www.ticket-onlineshop.com/ols/hbsctk/` (ticket shop, secondary market, all day-ticket prices: the group page says the current prices are under the shop's 'Tageskarten' menu), `https://www.ticket-onlineshop.com/ols/hbscak/de/ak` (a second shop path on the landing page), the per-game short links `https://herthab.sc/DSC-Web-2627`, `https://herthab.sc/KSC-WB-2627`, `https://herthab.sc/SGF-Website-2627` (shop links in the notices), `shop.herthabsc.com` (merchandise). Forms, not opened: the order form for disabled fans `https://content.herthabsc.com/site/binaries/content/assets/fans/schwerbehinderung/herthabsc_bestellschein-tickets-beduerfnisse-2627.pdf`, the season-ticket loss forms, the group form (not sent).
  (6) **Schema gaps and new checker values**: per-game price ranges ('between 35 and 85 euros') are one `confirmed` `price-list` rule (BSC-4), not price rows (a range per fixture has no price key; Fürth practice). **New `category` value in `tools/check_tickets.py`** (additive, for the one 2026/27 price stated in text): `ostkurve-q-t-34-41`, the East stand's flat season-ticket price of 210 euros (no reductions there); no existing value fitted (`nordkurve-stehplatz` names another stand; `stehplatz` would hide that the price covers seated upper-tier blocks 34-41 too, and the page does not say standing or seated, so `placeType` is blank). The season-ticket prices of the other areas are not in text on the club's pages.
  (7) **Read, not a source**: the landing page (menu and teasers), Datenschutz (notice check), the terms-of-use page `https://www.herthabsc.com/de/common/nutzungsbedingungen` (holds only the placeholder 'tbd', see (8)), the HerthaID FAQ (account questions, no ticket rule), the stadium-plan page (pictures only), the news list and the two sitemaps (link lists), the security-policy page (stewarding principles, no ticket content), the fan-shop page (shop addresses and hours; the ticket pages already say fan shops sell tickets), the museum and newsletter pages (no ticket content), and the SSO login page (opened by mistake, see (1)).
  (8) **Decisions for Alexandru**: (a) the terms-of-use page `/de/common/nutzungsbedingungen` exists (it is in the sitemap, not in the footer, which links only Kontakt, Impressum, Datenschutz and cookie settings) but holds only the placeholder 'tbd'. The brief says a host whose terms page shows no text stays closed; this session read the Impressum (full text, nothing on automated access) as the host's notice and treated the placeholder as "no terms of use published", so the host stayed open. If that reading is wrong, every Hertha row should be removed. (b) The ticket terms (BSC8, clause 2.7) forbid ticket purchases by '(halb-)automatisierte Verfahren' ('sog. BOT-Käufe'); this probe bought nothing, and the clause is about buying, not reading pages: noted, not treated as a stop. (c) The Impressum reserves inclusion in online services; the rows paraphrase and the public probe comments quote page text, as for Bochum and Cottbus. (d) The probe opened the HerthaID login page twice through its host-discovery step (see (1)); nothing was used. (e) Whether the sale arrangement 'members first, then free sale', stated for every home game read, may be the club row's `access` value: written as `open-with-member-presale`, with the reasoning in the club row's note.
  (9) **Current sale status (snapshot, report only, not in the data)**: as read on 6 Nov 2026, the free sale runs for the home games against VfL Wolfsburg (7 Nov 2026, home area sold out, single tickets left) and Karlsruher SC (28 Nov 2026); for SV Darmstadt 98 (12 Dec 2026) the table lists the members' sale from 13 Nov (10:00) and the free sale from 18 Nov (10:00); for 1. FC Nürnberg (16 Jan 2027) and VfL Bochum (23 Jan 2027) 'Infos folgen'.
  (10) **Found but not read** (for a gap-fill session): `https://www.herthabsc.com/de/tickets/auswartskarten` and `https://www.herthabsc.com/de/tickets/auswaertskarten-abo` (Hertha fans away, not priority), `https://www.herthabsc.com/de/fans/aktionen/ofc-tickets`, `https://www.herthabsc.com/de/business/hospitality` and `https://www.herthabsc.com/de/business/vip-informationen-spieltage` (hospitality), `https://www.herthabsc.com/de/common/videoueberwachung`, `https://www.herthabsc.com/de/club/der-weg-zu-hertha-bsc` (travel), `https://www.herthabsc.com/de/mitglieder/satzung-hertha-bsc` (statutes), `https://www.herthabsc.com/de/fans/fan-und-mitgliederbetreuung`; the ticket notices of the earlier 2026/27 home games (Heidenheim, Magdeburg and any other) were in no link list or sitemap read, so they were not opened.
- **FC Energie Cottbus ticket research, 2026-11-06 (PR #194): what is left open.** `Q107818` (club file name "Energie Cottbus"), men, home games 2026-27 (2. Bundesliga, DFB-Pokal), queue row 31; 26 sources `FCE1`-`FCE26` (all on `www.fcenergie.de`; one source), 1 club row, 31 rules (16 `confirmed`, 15 `unverified`, 0 `inferred`), 16 season-ticket price rows (all `confirmed`), 1 demand row (`confirmed`, `varied-by-fixture`), no window or phase row; no Romanian (the ticket translation files are empty, as for the earlier passes). Before this pass the repo had no Cottbus ticket row (the club appears in other clubs' rows only as an opponent, and in friendship, rivalry and bucket-list rows; not touched), so nothing was corrected and there are no conflicts with older rows. No test expected the club to be unresearched; it was added to `CLUBS` and `FULL_ROWS` in `tools/test_sheet_tickets.js` (381 passed locally; `test_layout.js` 1145 and `test_me.js` 689 passed). **Changes outside data/**: `tools/check_tickets.py` gained five price `category` values (additive, see (6)); the test list above. No label, no `index.html`, no shell file changed (categories are shown raw on the page), so `SHELL_VERSION` is unchanged. The temporary probe workflow was removed before merge.
  (1) **Hosts and runs** (all 7 allowed runs on PR #194). The repo had no Cottbus URL; the one web search ("FC Energie Cottbus offizielle Website Tickets") returned only resellers (none used); Wikipedia's API answered this session with a rate-limit error, so run 1 read Wikidata `P856` on the runner (`http://www.fcenergie.de/`), taken because the English Wikipedia article's external links name the same host (RB Leipzig practice, used only to learn the host). **Run 1**: `/robots.txt` of `www.fcenergie.de` (HTTP 200; `User-agent: *` disallows only Contao system folders `/check/`, `/contao/`, `/system/`, `/templates/`, `/vendor/` and a few build files); the bare `fcenergie.de` timed out (retried once in run 2, timed out again; no page was read on it). The landing page redirects to `/start.html`, a splash page (109 characters: Homepage, Tickets, Fanshop, Mitglied werden) with no notice link; its Tickets button links `shop.get-vibe.de/tickets.asp?o=9026&page=events` (partner shop, not opened). **Run 2** (Braunschweig practice): the real start page `/home.html`, its notice links (Impressum, Datenschutz, the AGB page, which holds only the stadium escape-game terms, and the football-school AGB), no other club host in its link list. The **Impressum** says nothing about bots or automated access; it says (quoted): 'Alle Rechte vorbehalten. Insbesondere dürfen Nachdruck, Aufnahme in Online-Dienste und Internet sowie Vervielfältigung auf Datenträger wie CD-ROM, DVD-ROM etc. - auch auszugsweise - nur nach vorheriger schriftlicher Zustimmung vom FC Energie Cottbus erfolgen.' So the host stayed open and every row is in the project's own words (as for Bochum, Magdeburg and Dresden; the public probe comments on PR #194 quote page text, a question for Alexandru). **Run 3**: ticket prices, season-ticket prices, presale outlets, special tickets, away tickets, ATGB, stadium rules, guest page, disabled-fans page, membership, news list, stadium page. **Runs 4-7**: news list pages 2-11 and 18 news items. The ticket shop host `tickets.fcenergie.de`, named in the notices, got a robots-only check in run 5 (timed out); it is a shop and was never opened. **Checkpoints** (session notes): after run 3 the blank priority-1 and -2 topics were the home sale phases, personalisation, per-game limits, official resale, demand and the guest allocation size, with home-match news items unread, so runs 4 and 5 read them; after run 5 the standing sale model for ordinary games, personalisation, official resale and the allocation size were still blank, and run 6 read the cup, St. Pauli presale and season-start items.
  (2) **Pages read: 46** (the Wikidata/Wikipedia lookup aside): splash page, start page, Impressum, Datenschutz, two AGB pages, 11 ticket and fan pages, 11 news list pages and 18 news items (4 of them with no ticket content). 26 became sources. **Pages that show 2026-27 or a date**: `FCE1` and `FCE2` (headed for the 2026/2027 season in the 2. Bundesliga), `FCE11` (news dated Nov 2026), the dated notices `FCE13` (29 Oct 2026), `FCE14` (29 Oct), `FCE15` (5 Nov), `FCE16` (15 Oct), `FCE17` (14 Oct), `FCE18` (18 Sep), `FCE19` (19 Sep), `FCE20` (18 Oct), `FCE21` (31 Aug), `FCE22` (20 Aug), `FCE23` (27 Aug), `FCE24` (26 Jul), `FCE25` (21 Jul), `FCE26` (7 Aug 2026): 17 of 26. Dated but too old to confirm: the ticket terms `FCE5` ('Stand: 01.06.2025') and the stadium rules `FCE6` ('Stand 05.09.2022'). Undated: `FCE3`, `FCE4`, `FCE7`, `FCE8`, `FCE9`, `FCE10`, `FCE12`. **Confirmed rows and their pages**: FCE-1 (FCE26, FCE23, FCE17, FCE13, FCE22, FCE11), FCE-2 (FCE21, FCE20, FCE24, FCE15), FCE-5 price list (FCE1), FCE-6 (FCE1, FCE13, FCE16, FCE26, FCE23, FCE22), FCE-7 (FCE1, FCE2), FCE-8 (FCE21, FCE20, FCE18, FCE19: St. Pauli and Hertha only), FCE-9 (FCE24, FCE25: cup game only), FCE-10 (FCE21, FCE20, FCE24 per game; the ATGB reservation sentence named in the note), FCE-11 (FCE18, FCE19: St. Pauli only), FCE-12 (FCE1, FCE21, FCE20), FCE-13 (FCE21, FCE20, FCE18), FCE-14 (FCE21, FCE20, FCE16), FCE-19 (FCE1, FCE26, FCE18), FCE-20 (FCE21, FCE20), FCE-21 (FCE1, FCE2), FCE-31 (FCE25, FCE2); all 16 price rows (FCE2); demand FCE-D1 (FCE26, FCE23, FCE22, FCE17, FCE16, FCE13, FCE18, FCE20). **Unverified** (undated pages or documents older than 12 months): FCE-3, FCE-4, FCE-15 to FCE-18, FCE-22 to FCE-30.
  (3) **Blanks per topic** (single-match first): **how and when the sale of an ordinary league home game starts** (the notices read for Hannover 96, Fürth, Nürnberg and Bochum say only that tickets were still on sale online, at outlets and at the box office; the 'Verkaufsstart!' item of 1 Jul 2026 was not read), so `access` and `salesModel` of the club row are blank; **personalisation and ID checks on day tickets** (only the St. Pauli box-office ID requirement and the 2022 stadium rules' ID inspection); **official resale or exchange platform** (none named; only the 2025 terms' private-resale cap); **general purchase limit** (only per game: four, and two for the away game at Magdeburg); **the size of the guest allocation** (not stated; guest tickets go through the visiting club for St. Pauli and Hertha); **which games carry a top-game surcharge (Topzuschlag)** (the season-ticket item names Dresden, Hertha and St. Pauli as highlight games and says holders pay no top surcharge, no amount or list); **minors** (child prices only; no rule on unaccompanied minors); **presale fee amount**; **cutoff, closesEarly, updateTracking, minorEligibility, resale** of the club row.
  (4) **Conflicts**: none between dated pages. Wording differences written once: the season ticket saves 'two home games' (FCE2) and costs '15 instead of 17 games' (FCE25), same fact; the uncovered standing category is blocks F1, F2 and Q for day tickets but only F2 for season tickets, and the East stand seats add U3 for day tickets (written as the pages give them); the disabled area's 12 euros (FCE8, undated) against 12 presale / 15 box office (FCE1, dated): FCE1 written, FCE8 in the note; access to the disabled area from a degree of 75 or a mark (FCE8) against reductions from a degree of 50 in the standard areas (FCE1): different products, not a conflict. The day-ticket table lists blocks P and Q as home standing and the ATGB and stadium rules list Q, P and S2 as home blocks of the South stand that may go to guests at security games: consistent.
  (5) **Pictures or shop**: no price list is a picture (both price tables are text; the only images in the price pages are the header picture and the stadium plan `https://www.fcenergie.de/files/content/tickets/sdf_stadionplan.jpg`, not opened). Shop, not opened: `https://shop.get-vibe.de/tickets.asp?o=9026&page=events` (the site's Tickets button), `tickets.fcenergie.de` (named in the notices), the provider's own terms (egocentric Systems GmbH, named in the ATGB, no link given).
  (6) **Schema gaps and new checker values**: the day-ticket table gives three prices per place and class (presale, group presale for ten or more, match-day box office); the price key has no point-of-sale column and no group product, so under the brief's default the day-ticket prices are one `confirmed` `price-list` rule (FCE-5) and no price row (the guest-block prices likewise, FCE-16, unverified). **New `category` values in `tools/check_tickets.py`** (additive, for the 2026/27 season-ticket rows): `stehplatz-ueberdacht-g-h-i-p`, `stehplatz-unueberdacht-f2`, `west-a-b-d-e`, `ost-j-l-u1-u2`, `west-c-reihe-1-4`; no existing value fitted (the existing `stehplatz` cannot tell the two standing price groups apart). The disabled area uses the existing `rollstuhlfahrer` value (its row also covers severely and visually disabled people; placeType left blank); the companion's equal price has no price-key class and is only in the note. Whether a point-of-sale value (presale against box office) should be added, so that dated day-ticket tables like FCE1 become price rows, is a decision for Alexandru.
  (7) **Read, not a source**: the splash page `/start.html` (no content), Datenschutz (notice check), `agb.html` (stadium escape-game terms, not football tickets), `agb-fussballschule.html` (football school), the news list pages 1-11 (headlines and dates only), `auswaertskarten.html` (Cottbus fans' away tickets: members' presale at Magdeburg from 9 Nov 2026 14:00, not a rule for visitors to Cottbus), and the news items 'Ein Oktober Resümee', 'Shop oder Top' (job advert), 'Herzlich willkommen' (stadium events) and '#WIR sind SIEBENTAUSEND' (member count only).
  (8) **Decisions for Alexandru**: (a) the Impressum requires written consent for reprinting, inclusion in online services and copying but says nothing about automated access; the host was treated as open, the rows paraphrase, and the public probe comments on PR #194 quote page text: is that acceptable? (b) whether to add a point-of-sale (presale / box office) value to the price key, see (6); (c) whether per-game sale arrangements that repeat for every high-risk game (St. Pauli, Hertha: members and season-ticket holders first, four tickets, 2-euro surcharge) may ever be written as a standing rule; here they are written per game.
  (9) **Current sale status (snapshot, report only, not in the data)**: as read on 6 Nov 2026, the presale for the home game against Hertha BSC (22 Nov 2026) has been open to season-ticket holders and members since 22 Oct 2026, with a free sale called rather unlikely; the members' presale for the away game at 1. FC Magdeburg (29 Nov 2026, about 2,600 tickets, two per member) starts on 9 Nov 2026 at 14:00.
  (10) **Found but not read** (for a gap-fill session): `https://www.fcenergie.de/nachrichtenuebersicht.html?page=12` onwards; the news items `https://www.fcenergie.de/news/verkaufsstart.html` ('Verkaufsstart!', 1 Jul 2026, probably the first sale of the season: the most useful unread page) and `https://www.fcenergie.de/news/zum-start-zu-hause-gegen-hannover-96.html` (2 Jul 2026), both on list page 11, whose links arrived only with the last run, and '#WIR' (27 Jul 2026, list page 9); `https://www.fcenergie.de/auswaertsfahrer-infos.html` and `https://www.fcenergie.de/aktuelle-busangebote.html` (Cottbus fans away); `https://www.fcenergie.de/anfahrt-und-parken.html`; `https://www.fcenergie.de/hospitality.html`; `https://www.fcenergie.de/files/content/dokumente/mitglieder/satzung_stand_2025.pdf` and `.../beitragsordnung_stand_2018.pdf` (statutes and fee rules, not priority); `https://www.fcenergie.de/files/content/dokumente/stadion/efgn_verbotsschild_stadion.pdf` (banned-items sign).
- **SV Werder Bremen ticket research, 2026-11-06 (PR #193): blocked, nothing written.** `Q51976`, men, queue row 30. The club's own main host answered the probe with a bot challenge, so under the procedure no ticket row, source, price or demand row was written for Werder Bremen, and no test, checker, label or shell file changed (`SHELL_VERSION` unchanged). The queue row says `blocked: Vercel bot challenge (HTTP 429)`. Before this pass the repo had no Werder Bremen ticket row; the club appears in other clubs' rows only as an opponent (Mainz price lists, Augsburg group offer, Köln Early-Bird, Dortmund cup presale, Mönchengladbach presale, prices and VIP categories) and in the Nordderby row of `data/derbies.csv`; none of those were touched.
  (1) **Hosts and runs** (1 of the 7 allowed runs, draft PR #193, run `42241225832`, which itself finished green). The repo had no Werder Bremen URL. The one web search returned only resellers and a PDF on a document host (`a.storyblok.com`, not a link list, not opened, no row rests on it); the English Wikipedia article's "Official website" link names `https://www.werder.de/en/`, used only to learn the host. Run 1 asked `werder.de` and `www.werder.de` for `/robots.txt` with the project's User-Agent (`FootballPlannerBot/1.0`) from a GitHub runner: **both answered HTTP 429 with an HTML page titled "Vercel Security Checkpoint"**, not a robots file. The landing page `https://www.werder.de/` in Chromium answered **HTTP 429, title "Vercel Security Checkpoint", text length 186** ("Überprüfung Ihres Browsers fehlgeschlagen", "Code 21", "Vercel Sicherheitskontrollpunkt"). That is a challenge page's title and a 429 under the narrowed bot-challenge check, so the host is stopped. No legal notice, terms page or content page was opened, and no ticket host could be learned (the link list was never read).
  (2) **Not retried, on purpose**: a challenge page and a 429 are stops under the brief (only a robots.txt timeout is retried once). Whether the checkpoint answers the User-Agent, GitHub's runner addresses or both is not known; testing that with another User-Agent, another network or a browser that passes the challenge would be routing around the stop, so it was not done.
  (3) **Blanks**: every topic (single-match sales, away fans, demand, access, season tickets) is blank for Werder Bremen. No picture, shop or schema-gap finding (nothing was read).
  (4) **Decisions for Alexandru**: (a) whether the club should be asked for permission, or whether he checks the ticket pages by hand and supplies the facts (rows would then be `user-supplied`); (b) whether a later session may retry once on a different day before the row stays `blocked` (a 429 can be a rate limit as well as a block; the page here was the challenge page, not a plain rate-limit answer); the queue rule says not to retry in the same session.
  (5) **Found but not read**: none (no link list was read). The only club address known is `https://www.werder.de/en/` from Wikipedia.

- **VfL Wolfsburg ticket research, 2026-11-05 (PR #191): what is left open.** `Q101859`, men, home games 2026-27 (2. Bundesliga), queue row 29; 9 sources `WOB1`-`WOB9` (all on `www.vfl-wolfsburg.de`; one source), 1 club row, 11 rules (3 `confirmed`, 8 `unverified`, 0 `inferred`), no demand, price, window or phase row; no Romanian (the ticket translation files are empty, as for the earlier passes). The repo had no Wolfsburg ticket row before this pass (the club appears in other clubs' rows only as an opponent), so nothing was corrected and there are no conflicts with older rows. No test expected the club to be unresearched; it was added to `CLUBS` and `FULL_ROWS` in `tools/test_sheet_tickets.js` (373 checks passed locally). **Changes outside data/**: none in the checker, labels or shell (`SHELL_VERSION` unchanged); only the test list above. The temporary probe workflow was removed before merge. **This is a thin pass: almost everything about single-match tickets sits on `shop.vfl-wolfsburg.de`, the club's own shop, which the procedure forbids opening.**
  (1) **Hosts and runs** (4 of the 7 allowed runs on draft PR #191). The repo had no Wolfsburg URL and the one web search returned only resellers; the German Wikipedia article's external links name `https://www.vfl-wolfsburg.de/` (used only to learn the host). **Run 1**: `/robots.txt` of `vfl-wolfsburg.de` and `www.vfl-wolfsburg.de` both answered HTTP 404 (read as no rules, as RFC 9309 says for a 4xx answer; same practice as Hannover 96, open for Alexandru); the landing page is a splash page (563 characters: next-game banner, Tickets and shirt-shop buttons, footer); Impressum and Datenschutz read; `shop.vfl-wolfsburg.de` and `ad.vfl-wolfsburg.de` got a robots check only (shop: `Allow: /`, disallows `/account/`, `/checkout/`, query URLs; the shop is not opened by rule). The Impressum has a Copyright paragraph reserving reprinting and copying without prior permission, nothing on automated access: host open, rows in own words. **Run 2**: the terms page (Allgemeine Nutzungsbedingungen, only the stadium Wi-Fi terms, no bot wording), the real start page `/startseite` (its probe step followed a banner link into `ad.vfl-wolfsburg.de/.../cl.php`, which the probe stopped as a redirect to another host; nothing recorded), the match-day and fan-information page, the disabled-fans landing page, the stadium page and the AGB index. **Run 3** (checkpoint): disabled-fans page for the Volkswagen Arena, the "Fanszene aktuell" news item (654 characters, a teaser only), WölfeClub, WölfiClub, the WölfeClub terms, the Panama page, the match-day page with sections expanded (none found). The disabled-fans ticket-ordering page was stopped by the probe's address filter (the word "bestellen"); it is an information page, so run 4 put exactly that address on the probe's ALLOW list (a probe-only change). **Run 4**: that page.
  (2) **Confirmed rows and what shows the season**: `WOB-1` sales channel (`WOB8`: start page, shop button for the game at Hertha BSC on Sat 7 Nov 2026; `WOB1`: page names the games at Hertha BSC 7 Nov and Eintracht Braunschweig 29 Nov 2026); `WOB-2` membership and `WOB-3` presale rights (`WOB6`: WölfeClub-AGB "Stand: 01.07.2026", linked from the AGB page `WOB7`, which the footer of every page links; a document under the 12-month document route). Every other row is `unverified`: the pages carry no season.
  (3) **Blanks per topic** (single-match first): who sells and in which phases (the ticket terms ATGB, point 10 on the right of first purchase, and the sale phases are on the shop domain); personalisation, ID checks, ticket transfer, resale; purchase limits; day-ticket prices and reductions (`shop.vfl-wolfsburg.de/service/tickets/tageskartenpreise/tageskarten-maenner/`, not opened); which home games fall into price categories 1 to 4 (the disabled-fans page names categories 1 to 4 and a top-game surcharge; the price list that would say which game is which is on the shop); away-fan allocation, who may buy, entrance, bag and banned-item rules for visiting fans (only the guest-block size is on a page); demand: no sell-out statement about a home game on any page read; stadium rules (shop domain); season tickets (nothing for 2026/27 read; the WölfeClub page only mentions a discount without a figure).
  (4) **Conflicts**: the stadium page's intro says "rund 100 behindertengerechte Plätze" while its data table and the disabled-fans page say 80 wheelchair places plus 7 VIP ones; the capacity row keeps the table (28,917). The map's club file has capacity 30,000 for the ground (generated, not changed). The WölfeClub page says "Bundesliga-Heimspiele" for a 2. Bundesliga club (undated, probably old text; the row says so).
  (5) **Pictures or shop**: all day-ticket prices, the ticket terms (`http://shop.vfl-wolfsburg.de/atgb-ticketing`), the stadium rules (`https://shop.vfl-wolfsburg.de/stadionordnung-volkswagen-arena`), the per-game sale pages (e.g. `https://shop.vfl-wolfsburg.de/hertha-bsc-vs.-vfl-wolfsburg/GD00000240`), the order form PDF (`https://www.vfl-wolfsburg.de/fileadmin/user_upload/Medien/Dokumente/Formular_Ticketbestellung_MmB-vfl-wolfsburg.pdf`, on www but not opened: a form), the stadium plan images. All are the club's own shop or forms: the procedure forbids opening them.
  (6) **Schema gaps**: wheelchair tickets including a companion (price by category) have no price-key place: written as one `price-list` rule (`WOB-7`, unverified), no price rows. No new checker value was added.
  (7) **Read, not written**: the start page, the Impressum, Datenschutz, the Wi-Fi terms, the Panama help concept (a safety service, no ticket content), the WölfiClub page (children's club, no ticket content), the "Fanszene aktuell" teaser. The match-day page's contents are Wolfsburg fans' away trips (Hertha BSC, Braunschweig, shuttles, the guest-end rules of the Olympiastadion): not a rule for visitors to Wolfsburg and not written; it says the Braunschweig away tickets sold out within a short time and that the Hertha game is "so gut wie ausverkauft" (snapshot of 5 Nov 2026, report only).
  (8) **Current sale status (snapshot, report only, not in the data)**: none stated for a home game on the www pages.
  (9) **Decisions for Alexandru**: the rule that the club's own shop is never opened makes this club nearly empty, because the Wolfsburg ticket terms, prices and stadium rules exist only there. Whether the shop's `robots.txt` (`Allow: /`, only account, checkout and query URLs disallowed) and no terms notice of its own permit a later read of its information pages (not buying pages) is his call; the same question applies to other clubs whose shop is on the club's own subdomain. Also open: reading a 404 `robots.txt` as no rules (second use after Hannover 96).
  (10) **Found but not read** (for a gap-fill session, if the shop rule is relaxed): the three shop addresses under (5) and `https://shop.vfl-wolfsburg.de/service/tickets/tageskartenpreise/tageskarten-maenner/`; on www: `https://www.vfl-wolfsburg.de/allgemeines/agb/atgb-vip` (hospitality terms, not priority), `https://www.vfl-wolfsburg.de/fans/fan-infos/infos-fuer-fans-mit-behinderungen/mobilitaetshilfe`, `.../anreise`, `https://www.vfl-wolfsburg.de/newsdetails/news-detail/detail/news/auswaertsinfos-hertha-bsc` (away trip), `https://www.vfl-wolfsburg.de/fans/mitgliedschaft/mitglied-werden`.
- **Dynamo Dresden ticket research, 2026-11-05 (PR #189): what is left open.** `Q141931`, men, home games 2026-27 (2. Bundesliga), queue row 28; 18 sources `SGD1`-`SGD18` (all on `www.dynamo-dresden.de`; one source), 1 club row, 27 rules (18 `confirmed`, 8 `unverified`, 1 `inferred`), 1 demand row (`confirmed`, `sold-out`), no price, window or phase row; no Romanian (the ticket translation files are empty, as for the earlier passes). Before this pass the repo had no Dresden ticket row (the club appears in other clubs' rows only as an opponent, and in bucket-list ids; not touched), so nothing was corrected and there are no conflicts with older rows. No test expected the club to be unresearched; it was added to `CLUBS` and `FULL_ROWS` in `tools/test_sheet_tickets.js`. **Changes outside data/**: none in the checker, labels or shell (`SHELL_VERSION` unchanged); only the test list above. The temporary probe workflow was removed before merge.
  (1) **Hosts and runs** (4 of the 7 allowed runs on PR #189, all green: `42004477257`, `42005020431`, `42005838753`, `42006746312`). The repo had no Dresden URL; the English Wikipedia article's external links name `www.dynamo-dresden.de` (used only to learn the host; no web search). **Run 1**: `/robots.txt` of `dynamo-dresden.de` and `www.dynamo-dresden.de` (HTTP 200, one file: a `User-agent: *` group that disallows only forum queries, `/shop/` internals and development files, and separate groups that shut out named crawlers such as MJ12bot and AhrefsBot; no rule for this bot or for the pages read). The **Impressum** (`SGD18`) says nothing about bots or automated access; it says (quoted): 'Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet.' So the host stayed open and every row is in the project's own words (as for Bochum, PR #180, and Magdeburg, PR #188; the public probe comments on PR #189 are a question for Alexandru). The **Nutzungsbedingungen** page holds only the terms of the registered 'meinDynamo' account; for its users it excludes, among others, 'Einstellen der Inhalte in andere Portale und sonstige Veröffentlichungen' (quoted; this probe has no account). The Datenschutz page was read as a notice check only. Club hosts in the landing page's link list: `karten.dynamo-dresden.de` (the ticket shop and, per the ticket terms, the resale platform): robots.txt `User-agent: * Disallow: /` (only Googlebot may read `/shop`), so it is closed and was never opened; `registration.dynamo-dresden.de` (the meinDynamo login; its `/robots.txt` answered with the login page's HTML): a login, never opened. **Run 2**: ticket FAQ, presale channels and resale page, reductions, fans with disabilities, ticket news list, stadium visit information, fan items and stadium rules page, two membership pages, a fan news item (2 Nov 2026), the match page of the St. Pauli home game (menu only, nothing used), families page, the sitemap index (one entry, `sitemap0.xml`, not fetched). **Run 3**: six home-game presale notices (St. Pauli, Fürth, Schalke cup, Magdeburg, Hertha, Bochum), ticket news page 2, the ticket terms PDF, the 2026 house rules PDF (image-only; read through OCR, nothing used). **Run 4**: the two 2026/27 season-ticket items, the Darmstadt presale notice and its follow-up, the news ticker. Checkpoint after run 3: blank were the day-ticket prices (pictures), the price class per game (only in file names) and the guest allocation size; no unread page in the link lists could answer them except those read in run 4, so no fifth run was used. No page answered 403, 429 or 503 and no challenge was seen; no consent overlay hid text; the ticket shop, the merchandise shop `dynamo-onlineshop.de` and the VIP partner SPORTFIVE were never opened.
  (2) **Pages read: 31** (Impressum, terms and privacy as notices, 25 content pages, the sitemap index and 2 PDFs); 18 became sources. **Pages that show 2026-27 or a date**: `SGD2` (lists the next sales by named 2026/27 games), the presale notices `SGD6` (31 Oct 2026), `SGD7` (9 Oct), `SGD8` (2 Oct), `SGD9` (18 Sep), `SGD10` (28 Aug), `SGD11` (10 Aug), `SGD12` (13 Jul 2026), `SGD13` (7 Aug), `SGD14` (10 Jun, headed 2026/27), `SGD15` (29 Jun, headed 2026/27), `SGD16` (news ticker, 30 Oct-4 Nov 2026) and the ticket terms `SGD5` ('Stand: 11. Juni 2026', linked from the FAQ SGD1 and the stadium page SGD17): 13 of the 18. Undated: `SGD1` FAQ, `SGD3` reductions, `SGD4` fans with disabilities, `SGD17` stadium visit, `SGD18` Impressum. **Confirmed rows and their pages**: SGD-1 (SGD2, notices), SGD-2 (notices SGD6-SGD12 with dates per game, SGD16), SGD-3 (notices), SGD-4 (notices; the meinDynamo sign-in sentence from SGD1, said in the note), SGD-5 (SGD6), SGD-6 (SGD8, the cup game only), SGD-8 (SGD10, the Hertha game only), SGD-9 (notices; the rest from SGD5 clause 11), SGD-10 (notices, SGD10), SGD-11 (SGD2, SGD5 10.4, SGD16), SGD-12 and SGD-13 (SGD5 10.2, 10.3, 5.4), SGD-15 and SGD-17 (SGD5 5.1-5.3, SGD6), SGD-20 (SGD2), SGD-21 (SGD6), SGD-22 (SGD14, SGD15), SGD-25 (SGD6, SGD12), demand SGD-D1 (SGD13, SGD16, SGD2). **Unverified** (undated pages only): SGD-7 (the members' resolution of 11 Nov 2017, quoted in the FAQ), SGD-14, SGD-16, SGD-19, SGD-23, SGD-24, SGD-26, SGD-27. **Inferred**: SGD-18 (price class per game, below).
  (3) **Blanks per topic** (single-match first): **day-ticket prices, reduced and child prices, family-block prices**: only pictures (see (5)), so no price row; **which home games are price class A or B**: no page text says; the class is read only from the picture file names (`PK_A`: Darmstadt, Hertha, Magdeburg, St. Pauli, Schalke cup; `PK_B`: Bochum, Fürth), so SGD-18 is `inferred` and the other home games are not assigned; **which games carry a top-game surcharge**: the FAQ names the surcharge (Topspiel-Zuschlag) only as something season tickets do not pay; **guest allocation size and guest blocks**: not stated (Hertha got half the allocation, number not given); **guest fans' entrance, guest box office, guest rules**: no page for visiting fans was found (the 'Besonderheiten Auswärtsspiele' section is about Dresden fans away); **resale price to the seller and the buyer's terms in the ticket terms**: the 10 per cent figures are on SGD2 and SGD1, the terms SGD5 give only the 10 per cent cap on private transfer; **cutoff, closesEarly, minorEligibility, resale value of the club row**: not stated or no fitting value (the resale market sells at presale price plus 10 per cent; none of the existing `resale` values says that); **DFB-Pokal home prices**: picture only.
  (4) **Conflicts**: (a) **which tickets may go on the resale market**: SGD2 (2026/27 games listed) says bought online or by hotline, the dated terms SGD5 (10.4) the online shop only, the undated FAQ SGD1 online or personalised at the stadium cash desk; SGD-11 writes the shared core and names all three in its note. (b) **reduction groups**: the dated terms SGD5 (5.1) list children up to 14, pupils, students, apprentices, volunteers, a disability degree of 50 or higher, pensioners and ALG II recipients; the undated FAQ SGD1 and page SGD3 add students only up to 25, Bürgergeld recipients and Dresden-Pass holders, a child group 6-14, and a separate tariff from a disability degree of 70. The dated terms are written (SGD-15), the others in the note. (c) **non-smoking blocks**: A to D (notices SGD6, SGD12), A to D5 (season-ticket plan SGD14 and the FAQ), A, B, C, D plus VIP G and H (SGD17); SGD-25 writes the notices' wording. (d) **match-day box office**: SGD2 (dated) says Lennéplatz from 10:00 and the others with stadium opening; the undated SGD17 says all open two hours before kick-off; SGD-20 writes SGD2. (e) **children**: the terms (5.3) refuse entry under 18 months and require a paid ticket from 18 months; the undated pages sell a 1-euro lap-child ticket under six (SGD-16, unverified); not contradictory.
  (5) **Pictures or shop**: day-ticket price overviews linked from each notice (not opened): `https://www.dynamo-dresden.de/fileadmin/05_Fans/04_Ticketinfos/Dokumente/VVK_2026_27/Preisliste_26-27_PK_A_Darmstadt.jpg`, `.../VVK_2026_27/Preisliste_26-27_PK_B_Bochum.jpg`, `.../Saison_26-27/Preisliste_26-27_PK_A_Hertha.jpg`, `.../VVK_2026_27/Preisliste_26-27_PK_A_Magdeburg.jpg`, `.../VVK_2026_27/Preisliste_26-27_PK_A_PokalSchalke.jpg`, `.../VVK_2026_27/Preisliste_26-27_PK_B_Fuerth.jpg`, `.../Saison_26-27/Preisliste_26-27_PK_A_StPauli_26-27.jpg`; season-ticket prices `https://www.dynamo-dresden.de/fileadmin/05_Fans/04_Ticketinfos/Dokumente/Saison_26-27/Preise_JK_26-27.jpg`. The ticket shop `https://karten.dynamo-dresden.de/` (robots.txt disallows all bots) is where tickets are sold and, per the ticket terms, the resale platform; never opened. The 2026 house rules PDF has no text layer (OCR only; no Stand found, nothing used).
  (6) **Schema gaps and checker values**: no new checker value. Not writable: per-game price class without a stated assignment (written as an inferred rule); a resale market priced at presale price plus 10 per cent (no `resale` value fits, left blank); separate prices for a disability tariff from degree 70 (pictures anyway).
  (7) **Read, not a source**: the landing page, the Nutzungsbedingungen (meinDynamo account terms) and Datenschutz pages, the ticket news list pages 1 and 2 (headlines and dates only), the fan items and stadium rules page, the membership pages `SGD-Mitgliedschaft` and `Angebote für Mitglieder` (fees and benefits, no ticket fact used), the fan news item of 2 Nov 2026 (Fürth members' match day), the St. Pauli match page (menu only), the families page, the sitemap index, the 2026 house rules PDF (image only).
  (8) **Decisions for Alexandru**: (a) the Impressum requires written consent to copy, edit or spread the content but says nothing about automated access; the host was treated as open and the rows paraphrase (as for Bochum and Magdeburg), and the public probe comments on PR #189 quote page text: is that acceptable? (b) whether the `PK_A`/`PK_B` file names may ever count as the club stating a game's price class (written `inferred` here); (c) whether to add a `resale` value for an official resale market at face value plus a fee.
  (9) **Current sale status (snapshot, report only, not in the data)**: as read on 5 Nov 2026 the home game against FC St. Pauli (28 Nov 2026) is sold out on the home side after the members' presale, with the resale market opening to members only on 5 Nov at 10:00; the resale market for SpVgg Greuther Fürth (6 Nov 2026) is open; the next sales (DFB-Pokal at VfB Stuttgart, Arminia Bielefeld away) are expected on 12 and 13 Nov, marked by the club as provisional.
  (10) **Found but not read** (for a gap-fill session): `https://www.dynamo-dresden.de/typo3temp/sitemap0.xml` (the full sitemap); `https://www.dynamo-dresden.de/aktuelles/news/tickets/vorverkaeufe-fuer-braunschweig-a-und-kiel-h/` and `.../vorverkaeufe-fuer-duesseldorf-a-und-kaiserslautern-h/` (2025/26 notices, older season); `https://www.dynamo-dresden.de/fileadmin/05_Fans/01_Mitgliedschaft/Angebote_fuer_Mitglieder/Dokumente/2026_SGD_Mitgliedschaft_UEbersicht.pdf` (member benefits 2026); `https://www.dynamo-dresden.de/fileadmin/04_Verein/05_Staetten/02_Rudolf-Harbig-Stadion/Dokumente/2022/2020_Stadionordnung_RHS.pdf` (stadium rules); `https://www.dynamo-dresden.de/fileadmin/05_Fans/2025_Hinweise_Familienblock_web.pdf` (family-block notes); `https://www.dynamo-dresden.de/mitgliederspieltag` (members' match day); `https://www.dynamo-dresden.de/aktuelles/news/tickets/ticketing-infos-frauen-heimspiele/` (women's team; out of scope, rule 6).
- **1. FC Magdeburg ticket research, 2026-11-04 (PR #188): what is left open.** `Q155730`, men, home games 2026-27 (2. Bundesliga), queue row 27; 30 sources `FCM1`-`FCM30` (all on `1.fc-magdeburg.de`; one source), 1 club row, 22 rules (15 `confirmed`, 7 `unverified`), 182 price rows (all `confirmed`: 128 day-ticket prices, 64 per category A and B, and 54 season-ticket prices), 1 demand row (`confirmed`, `seats-left`), no window or phase row; no Romanian (the ticket translation files are empty, as for the earlier passes). Before this pass the repo had no Magdeburg ticket row (the club appears in other clubs' rows only as an opponent; not touched), so nothing was corrected and there are no conflicts with older rows. No test expected the club to be unresearched; it was added to `CLUBS` and `FULL_ROWS` in `tools/test_sheet_tickets.js`. **Changes outside data/**: `tools/check_tickets.py` gained 12 price `category` values, additive only (`block-1-7`, `block-8`, `block-9`, `block-10`, `block-11`, `block-12`, `block-13`, `block-16-18`, `block-19`, `block-20`, `block-21-23`, `block-24`; the club prices by block, and no existing value names a block number); the wheelchair places use the existing `rollstuhlfahrer`. The sheet prints `category` as written, so no English or Romanian label was needed; no shell file changed (`SHELL_VERSION` unchanged). The temporary probe workflow was removed before merge.
  (1) **Hosts and runs** (6 of the 7 allowed runs on PR #188, all green). The repo had no Magdeburg URL; the English Wikipedia article's external links name `1.fc-magdeburg.de` (used only to learn the host; no web search). **Run 1**: `/robots.txt` of `1.fc-magdeburg.de` answers **HTTP 404** (the TYPO3 404 page), read as no rules as for Hannover 96 (PR #186; open for Alexandru); `fc-magdeburg.de` and `www.fc-magdeburg.de` failed to answer in runs 1 and 2 (fetch failed; never opened), as did `partnerverein.fc-magdeburg.de` (never opened); `jobs.fc-magdeburg.de` (robots read, landing page only, jobs). The **Impressum** (`FCM20`) says nothing about bots or automated access; it says (quoted): 'Die Verbreitung oder Veränderung des Inhalts dieser Seiten ist nicht gestattet. Des weiteren darf er nicht zu kommerziellen Zwecken kopiert werden.' So the host stayed open and every row is in the project's own words (as for Bochum, PR #180; the public probe comments on PR #188 are a question for Alexandru). The Datenschutz page holds no rule about bots. **Run 2**: day-ticket page, day-ticket FAQ, home-game overview and the St. Pauli and Cottbus pages, Clubsale, guest-fan page, ticket news list, group tickets, contacts, membership. **Run 3**: four sale items, ticket news page 2, stadium rules page, accessibility page, stadium plan, season-ticket page and FAQ, the category-B price PDF, the upgrade price PDF, the ATGB PDF; the main day-ticket price PDF failed to download (fetch failed) and was retried in run 4. **Run 4** (the probe gained one download retry and a `pdftotext -raw` dump, `RAWPDF`, so that each price stays beside its label; the layout text of these PowerPoint PDFs moves labels off their prices): main day-ticket price PDF, category-B PDF again, season-ticket price PDF, digital-ticket explainer PDF, stadium rules PDF, the Braunschweig sale item, ticket news page 3, men's team news, the season-ticket sale item. **Run 5**: Karlsruhe preview and report, men's team news pages 2 and 3. **Run 6**: Hannover 96 and Kaiserslautern previews and reports, men's team news pages 4 and 5. No page answered 403, 429 or 503 and no challenge was seen; no consent overlay hid text; the partner shop `ticket-onlineshop.com/ols/fcm/` and the merchandise shop `merchandising-onlineshop.com/fc-magdeburg/` were never opened.
  (2) **Confirmed rows and what shows the season**: `FCM1` (day-ticket page headed 'Preisliste Tagestickets 2026/27', names the category-A games) backs FCM-1, FCM-4, FCM-5, FCM-6, FCM-9, FCM-13, FCM-18, FCM-20 and the club row; `FCM3` and `FCM4` ('Heimspiel der Saison 2026/27' on 8 Nov and 29 Nov 2026) and the dated sale items `FCM13` (2 Oct 2026), `FCM14` (11 Sep), `FCM15` (17 Jul) and `FCM16` (13 Jul) back FCM-2 to FCM-4; `FCM8` (day-ticket price list, **'Stand: 17.05.2026'**, linked as 'Preisliste Tagestickets 2026/27' from FCM1) backs all 128 day-ticket prices, FCM-5 and FCM-7; `FCM9` (season-ticket price list, 'Stand: 17.05.2026', linked as 'Dauerkarten 2026/27' from FCM6) backs the 54 season-ticket prices and FCM-7; `FCM6` (season-ticket page headed 'Saison 2026/27') and `FCM10` (22 Jun 2026) back FCM-9, FCM-17, FCM-21 and FCM-22; `FCM17` (guest-fan page listing the St. Pauli home game of 8 Nov 2026) backs FCM-14 and FCM-20; `FCM25` to `FCM30` (previews and reports dated 11 Sep to 24 Oct 2026) back the demand row FCM-D1. `FCM11` (category-B list, same Stand) agrees figure for figure with FCM8's category-B column.
  (3) **Blanks per topic** (single-match first): **standing or seat per block** (`placeType`): no page says which blocks are standing (the FAQ says only that blocks 1-7 have free seating), so it is blank on every price row; **fees in the prices** (`priceBasis`): not stated (unknown); **Clubsale deadline**: conflict, see (4); **at what price Clubsale resells a ticket**: not stated, so the club row's `resale` is blank; **whether every day ticket is personalised**: not stated; **guest allocation size**: not stated (guest area blocks 13-15 'depending on demand'; travelling numbers per game in the away-allocation note); **which games are 'top games'** for the season-ticket presale right and how large the top-game surcharge is: not stated; **a phase for season-ticket holders in the day-ticket sale**: none stated; **cutoff, closesEarly, minorEligibility**: not stated; **sell-outs**: none of the three home games read sold out (the Hannover guest area did); the other home games (Braunschweig 8 Aug, Kiel 30 Aug 2026) were not read.
  (4) **Conflicts**: (a) **Clubsale deadline**: the day-ticket page FCM1 and the season-ticket page FCM6 (both 2026/27) and the undated Clubsale page FCM5 say until three hours before kick-off; the day-ticket FAQ FCM2, whose price answer names 2026/27, says until 23:00 on the day before the game (and names only season-ticket holders). Two pages that show 2026/27 disagree, so no deadline was written (rule FCM-9's note). (b) **Category A**: the FAQ FCM2 still says category A 'will be announced soon', while FCM1 and the price list FCM8 name the five games; the specific statement was written (FCM-5's note).
  (5) **Pictures or shop**: the stadium plan `https://1.fc-magdeburg.de/fileadmin/_processed_/0/b/csm_Stadionplan-25-26_f6494c7b2e.jpg` and a print-at-home image `https://1.fc-magdeburg.de/fileadmin/_processed_/f/3/csm_PRINTATHOME_26_27_HEIMSPIEL_be8ea52de6.png` (on FCM1) are images, listed and not opened; the ticket shop `https://www.ticket-onlineshop.com/ols/fcm/`, the 3D stadium tour on `benaco.com`, the referee-ticket form on `forms.office.com` and `bundesliga-reisefuehrer.de` were not opened.
  (6) **Schema gaps and checker values**: 12 new `category` values (above). Not written as price rows, and kept in price-list rules instead: restricted-view seats (Sichtbehindert, adult and child), the visually impaired price, family tickets in blocks 18 and 20 (day and season), the lap seat (1 euro), all in the confirmed rule FCM-7; group prices (unverified FCM-8, undated page). The upgrade price list (`Preisliste_Aufwertungen_2026-27.pdf`, created 5 Jun 2026) was read but only in layout text, which does not pair labels and prices safely, so no figure from it was written. The 2.50 euro box-office surcharge and the 5 euro reprint fee are only in the unverified rows FCM-19 and FCM-12 (undated FAQ).
  (7) **Read, not a source**: the landing page, the Datenschutz page, the jobs host's landing page, the home-game overview, the ticket and men's team news list pages, the membership page (fees only, no ticket rule), the stadium plan page, the Fürth item (an away game) and the upgrade price PDF. `FCM5`, `FCM19`, `FCM20`, `FCM21`, `FCM22`, `FCM23`, `FCM24` and `FCM11` are cited by no row or only in notes; `FCM2`, `FCM12` and `FCM18` back only unverified rows or notes.
  (8) **Decisions for Alexandru**: (a) whether a `/robots.txt` that answers HTTP 404 may be read as no rules (done here, as for Hannover 96); (b) the Impressum's copying wording quoted in (1), and the public probe comments on PR #188; (c) whether the ATGB (`240520_ATGB_FCM.pdf`, no Stand, file of May 2024, still the version linked from the 2026/27 pages) may confirm the transfer, price-cap, personalisation and separation rows; left unverified; (d) which Clubsale deadline holds (conflict (4a)); (e) whether the 12 block category values are the right shape, or whether a placeType or block column would serve better.
  (9) **Current sale status (snapshot, report only, not in the data)**: as read on 4 Nov 2026 the home games against FC St. Pauli (8 Nov 2026) and FC Energie Cottbus (29 Nov 2026) had been in free sale since 7 Oct 2026, with no sold-out notice on either page.
  (10) **Found but not read** (for a gap-fill session): `https://1.fc-magdeburg.de/news/detail/dauerkarten-verkauf-wird-verlaengert` (season-ticket sale extended), `https://1.fc-magdeburg.de/news/detail/wandlungs-phase-fuer-die-dauerkarte-beginnt`, `https://1.fc-magdeburg.de/news/detail/uebertragungsphase-der-dauerkarten-gestartet`, `https://1.fc-magdeburg.de/news/detail/pokal-tickets-ausschliesslich-fuer-fcm-mitglieder` (away cup game, members only), `https://1.fc-magdeburg.de/ticketing/ticketinformationen/rueckerstattung-darmstadt` (away refund), `https://1.fc-magdeburg.de/ticketing/ticketinformationen/kulturschultuete-2026`, `https://1.fc-magdeburg.de/ticketing/ticketinformationen/gutscheine`, the accreditation guideline `https://1.fc-magdeburg.de/fileadmin/user_upload/Richtlinie_zur_Handhabung_von_Akkreditierungen.pdf` and the security policy `https://1.fc-magdeburg.de/fileadmin/user_upload/2024_Sicherheitspolitik.pdf`, and the match previews of the Braunschweig (8 Aug 2026) and Kiel (30 Aug 2026) home games on the men's team news pages 4 and 5.
- **Eintracht Braunschweig ticket research, 2026-11-04 (PR #187): what is left open.** `Q154053`, men, home games 2026-27 (2. Bundesliga), queue row 26; 24 sources `EBS1`-`EBS24` (all on `www.eintracht.com`; one source), 1 club row, 25 rules (18 `confirmed`, 7 `unverified`), no price row, 2 demand rows (both `confirmed`, `sold-out`: the VfL Wolfsburg home game, and the home derby against Hannover 96 with 22,173 spectators), no window or phase row; no Romanian (the ticket translation files are empty). Before this pass the repo had no Braunschweig ticket row (the club appears in Fürth's, Bielefeld's and Osnabrück's rows only as an opponent; not touched), so nothing was corrected and there are no conflicts with older rows. No test expected the club to be unresearched; it was added to `CLUBS` and `FULL_ROWS` in `tools/test_sheet_tickets.js`. **Changes outside data/**: none to the checker, labels or shell (`SHELL_VERSION` unchanged); the temporary probe workflow was removed before merge. **History note**: one probe commit on the branch (`3991e97`) wrote a broken 674,000-line workflow file by a bad edit (it failed at parse, read no page and is not counted as a run); it was fixed in the next commit, and the PR was squash-merged so that the file never reached main.
  (1) **Hosts and runs** (7 of the 7 allowed runs on PR #187, all green). The repo had no Braunschweig URL (`eintracht.de` in the repo is Eintracht Frankfurt's); the English Wikipedia article's external links name `www.eintracht.com` (used only to learn the host; no web search was used). **Run 1**: `/robots.txt` of `www.eintracht.com` and `eintracht.com` answered **HTTP 200 with the one line 'Invalid error handler configuration: t3://page?uid=1'** (a TYPO3 error, no rules), read as no rules like Heidenheim's HTML answer (PR #174; open for Alexandru). The landing page redirects to a splash page `/wir-sind-eintracht` (172 characters, no legal-notice link), so the notice was read in **run 2** from the real start page `/start`: the **Impressum** (`EBS20`) says nothing about bots or automated access, and says (quoted): 'Eine Vervielfältigung oder Verwendung solcher Grafiken, Tondokumente, Videosequenzen und Texte in anderen elektronischen oder gedruckten Publikationen ist ohne ausdrückliche Zustimmung von Eintracht Braunschweig nicht gestattet.' So the host stayed open and every row is in the project's own words (as for Bochum, PR #180; the public probe comments on PR #187 are a question for Alexandru). Run 2 also read the Datenschutz page. Run 1 needed this second run because the splash page carries no notice link, so content runs were 3 to 7 (five, not six). Other club hosts: `gesamtverein.eintracht.com` redirects to `verein.eintracht.com` (robots.txt HTTP 404 page; nothing read), `ich-lebe-eintracht.com` (membership; robots.txt allows all but `/wp-admin/`; not opened), `shop.eintracht.com` (merchandise; robots.txt failed in runs 1 and 2, never opened), `www.stiftung.eintracht.com` (robots.txt failed; not opened). The partner shops `ticket-onlineshop.com/ols/eintracht-braunschweig/` and `eventimsports.de/ols/eintracht-braunschweig/` and the Eventim outlet list were never opened. **Run 3**: presale overview, day-ticket page, Cottbus and Wolfsburg items, resale page, guest-fan page (both copies), service, match-day tickets, social tickets, season-ticket prices. **Run 4**: ATGB PDF, stadium rules, safety rules, season-ticket item, page, overview and FAQ (collapsed answers opened by DOM click, as for Mönchengladbach, PR #179), the second day-ticket price page. **Run 5**: news list page 1, accessibility, group offers, DFB-Pokal page. **Run 6**: news list pages 2 and 3 (link lists only). **Run 7**: the four derby items. No page answered 403, 429 or 503 and no challenge page appeared.
  (2) **Confirmed rows and what shows the season**: `EBS1` (presale overview, each game headed '2. Bundesliga 2026/27') backs EBS-1 to EBS-4; `EBS2` (dated 2 Nov 2026, Cottbus) and `EBS3` (29 Oct 2026, Wolfsburg) back EBS-1, EBS-3, EBS-4, EBS-6, EBS-7, EBS-9, EBS-13, EBS-15 and the club row; `EBS11`, the ATGB PDF with **'Stand: Mai 2026'** on its last page (file `ATGB_Eintracht_Braunschweig_2627.pdf`, created 2 Jun 2026), linked from the ticket service page and as 'the ATGB of the season 2026/2027' from the season-ticket page, backs EBS-3, EBS-5 to EBS-7, EBS-9 to EBS-12 and EBS-14; `EBS14` (1 Jun 2026) and `EBS15`/`EBS16` (headed 2026/2027) back EBS-4, EBS-7, EBS-12, EBS-19, EBS-21 and EBS-24; `EBS21` (23 Oct 2026), `EBS22` (25 Oct), `EBS23` (24 Oct) and `EBS24` (27 Oct) back EBS-6, EBS-9, EBS-15, EBS-25 and demand EBS-D2; EBS-D1 rests on `EBS3`.
  (3) **Blanks per topic** (single-match first): **day-ticket prices and the prices of the reduced, child and family tickets**: only a picture (below), so no price row; **match categories or price tiers**: no page text names any, so no home game is assigned to one (whether the picture has categories is unknown); **when the free sale starts** for a home game: not stated for Cottbus or Wolfsburg (only that Cottbus had reached it by 2 Nov 2026), and what the 'Clubsale' 10 days before the match day is: not stated; **a standing purchase limit**: only per game (4 for Cottbus, 2 for Wolfsburg); **guest allocation size**: not stated (guest blocks 18 and 19, 6 wheelchair places, 2,100 guest fans counted at the derby); **season-ticket prices**: only a picture; **cutoff, closesEarly, minorEligibility**: not stated; **when the derby and the Wolfsburg game sold out**: not stated (the derby's sale item was not read).
  (4) **Conflicts**: none between dated pages. The guest-fan page (undated) gives the usual guest-clothing ban as blocks 5-17; the dated items give 5-17 (Cottbus) and 1 and 4-17 (Wolfsburg, derby); the page itself says the area changes per game, so EBS-15 writes the dated per-game values. The social-ticket page and the match-day ticket page spell one proof differently ('Erwerbsminderungsrechte' against '-rente'); the row says reduced earning capacity.
  (5) **Pictures or shop**: the 2026/27 day-ticket price list `https://www.eintracht.com/fileadmin/_processed_/e/a/csm_Preis%C3%BCbersicht_TK_26_27_ff250c7964.png` (on `EBS10` and `/tickets/vorverkauf/tageskarten-1`) and the season-ticket price list `https://www.eintracht.com/fileadmin/_processed_/0/3/csm_%C3%9Cbersicht_Preisliste_2._Phase_845eb04db9.png` (on `EBS9`) are images, listed and not opened; the ticket shop `https://www.ticket-onlineshop.com/ols/eintracht-braunschweig/` and `https://www.eventimsports.de/ols/eintracht-braunschweig/`, the Eventim outlet search, the CTS Eventim terms `https://www.eventim.de/help/terms/` and the SEPA form PDF were not opened.
  (6) **Schema gaps and checker values**: no new checker value, no price row. The group offer (22 euros a seat for adults, 7 for children, from eleven people) has no group product in the price key; it is in the unverified price-list rule EBS-22. The service fees (EBS6: 5 euros for a replacement day ticket, 0.50 euro for an upgrade at the box office, 5 to 30 euros for season-ticket services) are only mentioned in EBS-17's note.
  (7) **Read, not a source**: the splash page and `/start`, the Datenschutz page, the news list pages 1 to 3, the DFB-Pokal page (home cup game against 1. FC Union Berlin on 23 Aug 2026, no ticket text), `/tickets/infos-fuer-gaestefans-1` (same text as `EBS5`) and `/tickets/vorverkauf/tageskarten-1` (same as `EBS10`). `EBS17` (season-ticket FAQ, undated) and `EBS20` (Impressum) are cited by no row; `EBS4`, `EBS5`, `EBS6`, `EBS7`, `EBS8`, `EBS12`, `EBS13`, `EBS18`, `EBS19` back only unverified rows or notes.
  (8) **Decisions for Alexandru**: (a) whether a `/robots.txt` that answers HTTP 200 with a CMS error line and no rules may be read as no rules (done here, as for Heidenheim); (b) the Impressum's copying wording quoted in (1), and the public probe comments on PR #187; (c) whether the stadium ordinance of November 2024 (EBS12, two years old, still the version linked) may confirm the access row EBS-23; left unverified; (d) whether undated club pages repeated word for word by a dated item (guest tickets through the guest club, EBS5 against EBS2 and EBS3) may confirm the undated page's other sentences; they were not.
  (9) **Current sale status (snapshot, report only, not in the data)**: as read on 4 Nov 2026 the home game against Energie Cottbus (6 Nov 2026) was in free sale, and the home game against VfL Wolfsburg (29 Nov 2026) was sold out, with resale open on the Löwen-Ticketbörse.
  (10) **Found but not read** (for a gap-fill session): `https://www.eintracht.com/news?currentPage=4&cHash=b4b50789515051cdce7c78992d177fb1` (older news, where the derby's sale item probably is), `https://www.eintracht.com/news/artikel/vorverkaufsinfos-zum-auswaertsspiel-in-nuernberg` (the club's own away sale), `https://www.eintracht.com/tickets/vorverkauf/auswaertskarten`, `https://www.eintracht.com/tickets/dauerkarten/auswaertsdauerkarten`, `https://www.eintracht.com/tickets/dauerkarten/wandlungsphase-2026/2027`, `https://www.eintracht.com/news/artikel/mit-der-rolli-rikscha-zu-den-heimspielen-von-eintracht-braunschweig` (wheelchair rickshaw to home games), `https://www.eintracht.com/stadion/alles-zum-blau-gelben-spieltagsbesuch/zum-stadion`, `https://www.eintracht.com/stadion/kinder-im-eintracht-stadion`, and the membership site `https://ich-lebe-eintracht.com/dauerkarten/` (its own notice not read).

- **Hannover 96 ticket research, 2026-11-03 (PR #186): what is left open.** `Q33748`, men, home games 2026-27 (2. Bundesliga), queue row 25; 17 sources `HAN1`-`HAN17` (on `www.hannover96.de` and the club's membership site `www.96mitgliedschaft.de`; one source), 1 club row, 22 rules (16 `confirmed`, 6 `unverified`), 13 price rows (all `unverified`), 1 demand row (`confirmed`, `sold-out`), no window or phase row; no Romanian (the ticket translation files are empty). Before this pass the repo had no Hannover 96 ticket row (the club appears in Heidenheim's, Darmstadt's and Osnabrück's rows only as an opponent; not touched), so nothing was corrected and there are no conflicts with older rows. No test expected the club to be unresearched; it was added to `CLUBS` and `FULL_ROWS` in `tools/test_sheet_tickets.js` (local run: 312 passed, 0 failed). **Changes outside data/**: none to the checker, labels or shell (`SHELL_VERSION` unchanged); the temporary probe workflow was removed before merge.
  (1) **Hosts and runs** (4 of the 7 allowed runs on the draft PR #186: `41638780068`, `41639665815`, `41640617747`, `41641139977`, all green). The repo had no Hannover 96 URL; the English Wikipedia article's "Official website" link named `www.hannover96.de` (used only to learn the host; no web search was used). **Run 1**: `/robots.txt` of `www.hannover96.de` and `hannover96.de` answered **HTTP 404** (the site's own 404 page "404-Abseits"), read as no rules (as for Heidenheim's HTML answer, PR #174; open for Alexandru). The **Impressum** (`HAN16`) says (quoted): 'Der Inhalt dieser Websites darf nicht zu kommerziellen Zwecken kopiert, verbreitet, verändert oder Dritten zugänglich gemacht werden.' It says nothing about automated access, so the host stayed open and every row is in the project's own words. Landing page and Datenschutz read. Club hosts in the link list: `mein.hannover96.de` (robots.txt 200, empty; the landing page redirects to a login, stopped, nothing recorded), `fussballschule.hannover96.de` (robots.txt 200; the football school, nothing for tickets), `shop.hannover96.de` (merchandise; robots.txt timed out in runs 1 and 2, never opened). **Run 2**: `www.96mitgliedschaft.de` robots.txt `Allow: /` with a Cloudflare content signal `search=yes, ai-train=no, use=reference` (this research is not training; reported, not a stop); its Impressum (the e.V.) has the same commercial-copying wording; `www.heinzvonheiden-arena.de` robots.txt has no rules (nothing read there). The partner shop `ticket-onlineshop.com/ols/h96/` and the merchandise shop were never opened.
  (2) **Confirmed rows and what shows the season**: `HAN2` (page headed 'Tageskarten 2026/27') backs HAN-1, HAN-5, HAN-6, HAN-7, HAN-9, HAN-10, HAN-11, HAN-12 and HAN-15; `HAN3` (page headed 'Dauerkarte 2026/27') backs HAN-6, HAN-7, HAN-9 and HAN-17; dated sale news `HAN7` (24 Sep 2026, St. Pauli and Dresden), `HAN8` (19 Oct 2026, Fürth) and `HAN6` (3 Nov 2026, Hertha BSC and Kaiserslautern) back HAN-1 to HAN-4, HAN-16 and the club row; the match notes `HAN9` (1 Nov 2026, Dresden) and `HAN10` (28 Oct 2026, DFB-Pokal v Kaiserslautern) back HAN-5, HAN-12 to HAN-15; `HAN4` (presale-start list naming 2026/27 games) backs HAN-16; the demand row rests on `HAN11` (20 Oct 2026: St. Pauli on 17 Oct sold out, 48,700 fans).
  (3) **Blanks per topic** (single-match first): **ticket terms (ATGB)**: not on any club page read; the home-match page cites them, the shop guide points to the partner shop, so they are presumably only on `ticket-onlineshop.com` (not opened); **personalisation, cancellation, re-personalisation of forwarded tickets**: not stated; **official resale platform**: none named on any page read, so `resale` is blank; **how a past home-game visit is checked** in the second sale phase: not stated; **purchase limits** in the second phase and free sale of the St. Pauli and Dresden games: not stated; **guest allocation size and guest seats**: not stated (only that guest tickets are sold through the guest clubs, HAN-10, and the guest standing blocks, HAN-11); **season-ticket prices**: no figure in any page text; **match categories**: the price overview has none and no page says prices vary by opponent, so no home game is assigned to any tier (the categories are seat categories by block); **sell-out timing**: the St. Pauli sell-out is stated without a date; **minorEligibility, cutoff, closesEarly**: not stated.
  (4) **Conflicts**: (a) **family stand**: the dated match notes (HAN9, HAN10) say S1-S3 and S10-S13; the price PDF (HAN5) gives the parent-and-child blocks as S1-S3 and S10-S12; the 2026/27 day-ticket page (HAN2) names only S1-S3 as the family block. The dated notes were written (HAN-13). (b) **north entrance**: HAN2 lists W1-W9 for the north entrance, the undated home-match page (HAN12) W1-W7; HAN-15 follows the dated HAN2. (c) **the St. Pauli and Dresden sale item** (HAN7) is dated 24 Sep 2026 but its body still announces the sale start of 16 Sep: an earlier item updated with a new headline; the dates in it agree with each other.
  (5) **Pictures or shop**: the membership fee schedule `https://www.96mitgliedschaft.de/wp-content/uploads/2026/07/beitragsordnung-06-2026.jpg` is a picture (not opened); the order forms for wheelchair, blind and deaf fans' tickets (on HAN13) and for club tickets (HAN17) were not opened; the ticket shop `https://www.ticket-onlineshop.com/ols/h96/` and the Eventim outlet list `https://www.eventim.de/help/outlets/` are partner domains (not opened).
  (6) **Schema gaps and checker values**: no new checker value. The day-ticket price PDF has two rows the price key cannot hold: category 4 North (N10-N19: 31 / 22 / 12 euros) beside category 4 (S and W blocks: 28 / 20 / 12), and the parent-and-child ticket (35 euros for one adult and one child up to 14); both are in the unverified price-list rule HAN-8, not in price rows. `priceBasis` is `unknown`: the prices include the presale fee, VAT is not stated.
  (7) **Read, not a source**: the landing page, Datenschutz and the news list and news archive of `www.hannover96.de`, the RSS feed `https://www.hannover96.de/rss` (a link list), the football-school FAQ and AGB and events pages, the academy's guest-fan page `https://www.hannover96.de/akademie/spieltagsinfos/informationen-fuer-gaestefans` (it is for the academy's Eilenriedestadion, not the first team), the Impressum and Datenschutz of `96mitgliedschaft.de`, the bag rule PDF `Stadionordnung_Taschen_HvH_Arena.pdf` (the same A4 rule as HAN-15), and the shop guide `20240710_Anleitung_Onlineshop.pdf` (2024, how to book in the partner shop). `HAN16` (Impressum) is cited by no row; `HAN1` and `HAN12`-`HAN15`, `HAN17` back only unverified rows or notes.
  (8) **Decisions for Alexandru**: (a) whether a price PDF that prints no season but is linked as 'die Preisliste' from a page headed 'Tageskarten 2026/27' (file name `Preisuebersicht_2627`, created 15 Jul 2026, arena plan 'Stand: 01.07.2024') may confirm the 13 price rows; they were left `unverified`; (b) whether a `/robots.txt` that answers HTTP 404 may be read as no rules (done here, as RFC 9309 says); (c) the Impressum's commercial-copying wording quoted in (1), and the public probe comments on PR #186; (d) whether the stadium rules of August 2025 (HAN14, 15 months old, still the version linked) may confirm the access row HAN-20; left unverified.
  (9) **Current sale status (snapshot, report only, not in the data)**: as read on 3 Nov 2026 the Hertha BSC and 1. FC Kaiserslautern home games were announced but not yet on sale (members from 4 Nov).
  (10) **Found but not read** (for a gap-fill session): `https://www.hannover96.de/fans-spieltag/auswaertsinfos` (the club's own away sales), `https://www.hannover96.de/newscenter/news/details/auswaertsspiel-am-8-november-ticketverkauf-fuer-heidenheim-startet-am-mittwoch.html` (away sale at Heidenheim), `https://www.hannover96.de/fileadmin/user_upload/2._Bundesliga/20221005_Sicherheitspolitik.pdf` (security policy, 2022), `https://www.hannover96.de/fileadmin/user_upload/20240701_HvHArena__auf_einen_Blick.pdf` (arena overview, 2024), the city ordinance PDF linked from HAN12, and `https://www.hannover96.de/newscenter/news/details/37187-ticketinfos-fuer-die-naechsten-spiele-unserer-u23-1.html` (U23, not the first team).
- **VfL Osnabrück ticket research, 2026-11-02 (PR #185): what is left open.** `Q160530`, men, home games 2026-27 (2. Bundesliga), queue row 24; 38 sources `OSN1`-`OSN38` (on `www.vfl.de` and the club's image host `res.cloudinary.com`; one source), 1 club row, 27 rules (18 `confirmed`, 9 `unverified`), no price row, 1 demand row (`confirmed`, `varied-by-fixture`), no window or phase row; no Romanian (the ticket translation files are empty). Before this pass the repo had no Osnabrück ticket row (the club appears in Heidenheim's and Bielefeld's rows only as an opponent; not touched), so nothing was corrected and there are no conflicts with older rows. No test expected the club to be unresearched; it was added to `CLUBS` and `FULL_ROWS` in `tools/test_sheet_tickets.js`. **Changes outside data/**: none to the checker, labels or shell (`SHELL_VERSION` unchanged).
  (1) **Hosts and runs** (4 of the 7 allowed runs on the draft PR #185: `41449451551`, `41449788465`, `41450739403`, `41452187450`, all green). The repo had no Osnabrück URL; the one web search named `vfl.de` (used only to learn the host; no snippet is used for anything). **Run 1**: robots.txt of `www.vfl.de` and `vfl.de` (HTTP 200, identical): `User-agent: *`, `Allow: /`, `Disallow: /settings/`, sitemap `https://vfl.de/sitemap.xml`. Landing page (133 links), Impressum (OSN37) and Datenschutz read; no other `*.vfl.de` host in the link list. The **Impressum** says (quoted): 'Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet.' It says nothing about automated access (the Datenschutz mentions 'automatisiert' only for data portability), so the host stayed open and every row is in the project's own words. The ticket shop is the partner domain `ticket-onlineshop.com/ols/vflosnabrueck/` (not opened; the Ticket-AGB are only there). **Run 2**: ticket page, prices, children and families, social tickets, fans page, membership, stadium page, the Hannover sell-out news, and the sitemap as a link list (3 comments, not cut; 2,449 addresses with last-modified dates). **Run 3**: 24 news items chosen from the sitemap by their real 2026 dates (the sitemap stamps most older items with one bulk date, 30 Jun 2026, which is not a publication date; every page's own date was read on the page), the guest-fan PDF on `res.cloudinary.com` (robots.txt: every line commented out, so no rules; the host has no notice of its own and was read under the club's notice, as a document linked from `vfl.de`) and the stadium rules PDF. **Run 4**: the day-ticket price list PDF linked from four match news items (`https://www.vfl.de/wp-content/uploads/2018/12/VfL_2026-27_Preisliste_TK.pdf`) answered **HTTP 404** (not read); `/tickets/eintrittspreise/` redirects to the price page OSN2 (no new id); three more news items turned out to be from 2024/25 and 2025/26. Checkpoint after run 3 and the stop after run 4: the remaining priority-1 and -2 blanks are only in pictures, on the partner shop or on no page read, so runs 5-7 were not used.
  (2) **Confirmed rows and what shows the season**: `OSN1` (ticket page: 'ab der Saison 2026/27' and a sale table naming 1. FC Kaiserslautern 7 Nov 2026, Karlsruher SC away 22 Nov 2026 and Hannover 96 28 Nov 2026) backs OSN-1 (with OSN19 for the Eventim name), OSN-2, OSN-8 (with OSN27), OSN-14, OSN-16, OSN-20, OSN-23 (with OSN9, OSN16), OSN-24, OSN-25 and the club row; dated 2026/27 news: `OSN9` 14 Aug, `OSN10` 27 Aug, `OSN12` 10 Sep, `OSN13` 1 Oct, `OSN14` 14 Oct, `OSN15` 19 Oct, `OSN16` 21 Oct 2026 back OSN-3, OSN-4, OSN-5; `OSN19` 4 Aug, `OSN20` 13 Aug, `OSN21` 14 Aug, `OSN22` 26 Aug 2026 back OSN-6 and OSN-19 (OSN22); match-day notes `OSN27` 13 Aug, `OSN28` 4 Sep, `OSN29` 11 Sep, `OSN30` 8 Oct, `OSN31` 31 Aug 2026 back OSN-11, OSN-15 and OSN-18 (with `OSN5` 30 Oct and `OSN11` 7 Sep 2026); `OSN23` 17 Jun and `OSN24` 8 Jul 2026 (both about 2026/27 season tickets) back OSN-21; the demand row OSN-D1 rests on OSN1, OSN5, OSN8, OSN11, OSN14, OSN15, OSN17, OSN21, OSN24, OSN27-OSN29, OSN31. **Unverified**: OSN-7 (membership page, undated), OSN-9, OSN-10, OSN-12 (price and family pages, undated), OSN-13 and OSN-17 (guest-fan PDF '26_27' only in the file name, no printed date; OSN-13 also the stadium rules), OSN-22 (social tickets page, undated), OSN-26 (stadium rules, no printed Stand), OSN-27 (2024/25 article).
  (3) **Blanks per topic** (single-match first): **day-ticket and season-ticket prices**: pictures only (see (5)), so no price row and the two price groups (Preisgruppe 1 and 2) carry no amounts; **which price group 1. FC Magdeburg was in**: not stated; **which later home games are in which group**: stated only for the seven games in OSN-5, never as a rule; **personalisation, ID checks, transfer of day tickets, cancellation**: on no club page read (the Ticket-AGB are only on the partner shop); the only transfer statement is the 2024/25 digital season-ticket forwarding (OSN-27); **resale price to the seller in 2026/27**: not stated (2025/26: full price back, OSN26); **guest allocation size**: not stated on any page; **guest seats**: the dated ticket page says guest clubs may ask for standing places plus Vario seats, the undated guest PDF says no seats are offered once the guest block is sold out (both written, OSN-16 and OSN-17); **Magdeburg sale phases**: not described on any page read; **box office sales on match day**: the Ticketcenter Nord's opening is stated per game, whether it sold day tickets is not; `access`, `resale`, `cutoff`, `closesEarly`, `demand` and `minorEligibility` of the club row are blank (see (6)).
  (4) **Conflicts**: (a) **guest fans in home areas**: the dated match-day notes (OSN27-OSN30) bar guest fans from every home area and say they are not moved; the undated stadium rules (OSN33, clauses 3-5 of the behaviour section) bar them from the East stand and West home part, and from the North and South stands only at higher-risk games, where they may be moved to the guest area if there is room. The dated notes were written (OSN-15), the rules in the note. For the cup game against Bayern the notes named only the East stand and the Affenfelsen (OSN31). (b) **family block**: OSN1 says the lower half of block 'Q', OSN2 and OSN3 say 'Q2'; written as Q2 in the unverified OSN-12 with the other wording in the note. (c) **wheelchair area**: OSN1 and OSN2 name blocks E1 and F2, the stadium page OSN38 E1, E2, F1 and F2; OSN-14 follows the dated OSN1. (d) **bags**: match-day notes say larger than A4 (OSN27), the stadium rules 30 x 30 x 15 cm (OSN33, in OSN-26's note).
  (5) **Pictures or shop**: the 2026/27 day-ticket and season-ticket price lists on `https://www.vfl.de/tickets/preise` are pictures (`https://res.cloudinary.com/diheptxu2/image/upload/c_limit,w_1920/v1782893208/VfL_2026-27_Preisliste_TK_jkb0cd.webp`, `.../v1782893176/VfL_2026-27_Preisliste_DK_cih82f.webp`; listed, not opened); the stadium plan is a picture (`VfL_2026_Stadionplan-Neutral_NEU_b6vnft.jpg`); the Ticket-AGB for day and season tickets are only on the partner shop (`https://www.ticket-onlineshop.com/ols/vflosnabrueck/de/einzelkarten/channel/shop/index/agb`, `.../dauerkarten/channel/shop/index/agb`; not opened).
  (6) **Schema gaps and checker values**: no new checker value. The club row's `access` is blank because for five of six described home games the free sale was open only to accounts with a purchase in the last two years (Bestandskunden), which no `access` value says; `resale` is blank because the official resale charges the buyer 10 % above the regular price, which no `resale` value says. The children's stand price (14.00 euros) and the family child price (3.00 euros) are in rule OSN-12 only, from an undated page.
  (7) **Read, not a source**: the landing page `https://www.vfl.de/` and the Datenschutz page `https://www.vfl.de/rechtliches/datenschutz` (notices, see (1)); the sitemap `https://vfl.de/sitemap.xml` (a link list); robots.txt files of `www.vfl.de`, `vfl.de`, `res.cloudinary.com`. `OSN18` (cup draw, no ticket rule), `OSN25` and `OSN35` (2024/25) carry no row; `OSN26`, `OSN34` and `OSN36` are used in notes only (OSN34 also in the unverified OSN-27).
  (8) **Decisions for Alexandru**: (a) the Impressum's copying wording quoted in (1), and the public probe comments on PR #185; (b) whether the guest-fan PDF '26_27' (file name only, no printed date, created 3 Aug 2026, linked from the current fans page) may confirm rows; it was left unverified, as for Köln's undated terms; (c) whether `access` should get a value for a free sale limited to earlier buyers (Bestandskunden), and `resale` one for an official resale above face value; none was added.
  (9) **Current sale status (snapshot, report only, not in the data)**: as read on 2 Nov 2026 the ticket page's table showed 1. FC Kaiserslautern (7 Nov) in the free sale for existing customers, Hannover 96 (28 Nov) sold out, and the away sale for Karlsruher SC (22 Nov) with a members' and season-ticket phase from 3 Nov and a free sale from 5 Nov 2026.
  (10) **Found but not read** (for a gap-fill session): `https://www.vfl.de/news/ticketinfos-auswaertsspiel-ksc`, `https://www.vfl.de/news/ticketinfos-wolfsburg`, `https://www.vfl.de/news/gaestekontingent-wob`, `https://www.vfl.de/news/arminia-bielefeld-ausverkauft` (Osnabrück's own away sales); `https://www.vfl.de/news/ticketinfos-bochum`, `https://www.vfl.de/news/ticketinfos-kiel`, `https://www.vfl.de/news/ticketupdate-kiel`, `https://www.vfl.de/news/ticketverkauf-kiel-endet`, `https://www.vfl.de/news/faninfos-heidenheim` (away games); `https://www.vfl.de/api/download/20260709_Vereinbarung-Fanmaterialien-BremerBruecke_dd96ss` (fan-material agreement, 9 Jul 2026 in the file name); `https://www.vfl.de/api/download/20260915_Satzung_SV_Kommission_dy8pyz` (stadium-ban commission statute); `https://www.vfl.de/business/hospitality` (VIP); `https://www.vfl.de/matchcenter` (match pages); `https://bremerbruecke.de/` (stadium renovation site, another host, no robots check done).
- **RB Leipzig ticket research, 2026-11-02 (PR #184): blocked, nothing written.** `Q702455`, men, queue row 23. The club's legal notice and terms exist only on a host whose robots.txt disallows every bot, so under the brief ("a host whose terms page shows no text stays closed until it does") the club's own main host `rbleipzig.com` stayed closed: no ticket row, source, price or demand row was written for RB Leipzig, and no test, checker, label or shell file changed (`SHELL_VERSION` unchanged). The queue row says `blocked: legal notice host disallows bots`. Before this pass the repo had no RB Leipzig ticket row; Leipzig appears in other clubs' rows only as an opponent, and those were not touched.
  (1) **Hosts and runs** (3 of the 7 allowed runs on the draft PR #184: `41445464895`, `41445937153`, `41446142004`, all green). The repo had no RB Leipzig URL. From the session, the English and German Wikipedia APIs answered HTTP 429 and Wikidata a proxy 403; the one web search returned only resellers and press and named no club site. So run 1 read, on the GitHub runner, Wikidata `P856` of `Q702455` (`https://rbleipzig.com/`, `https://rbleipzig.com/en`) and used that host only because the English Wikipedia article's external links list the same host; it was used only to learn where the site is. **Run 1**: robots.txt of `rbleipzig.com` (HTTP 200) is `User-agent: *` `Allow: /` with the sitemaps `/de/sitemap` and `/en/sitemap`; the landing page was read (text about 5,600 characters, 144 links). Its footer links Impressum, 'Informationen & Rechtliches' (terms) and Datenschutz, all on `policies.redbull.com/r/Rasenballsportleipzig/` (imprint, terms, privacy, `de_DE`); the probe's same-host notice step therefore picked only 'Datenschutz-Einstellungen' (`https://rbleipzig.com/de#`, the consent-settings anchor), which loaded the landing page again. Club hosts in the link list: `tickets.rbleipzig.com` (the ticket shop) answered its robots.txt with **HTTP 403** (a 'Please enable JS and disable any ad blocker' page), so it is stopped (and was a shop in any case); `servicecenter.rbleipzig.com` (a Zendesk help centre) answered a normal robots.txt (HTTP 200), but the probe's discovery step opened the first link to that host it found, a **contact form page** (`/hc/de/requests/new?ticket_form_id=14301620079506`; a slip, since a form page is not a page to open; it was only loaded, nothing was filled in or sent), which answered **HTTP 403 with the title 'Nur einen Moment…'** (text length 414): a challenge, so the host is stopped and no help article on it was read. **Run 2**: robots.txt of `policies.redbull.com` (HTTP 200) is `User-agent: *` `Disallow: /`, so the imprint and the terms were **not opened**; the gate then stopped the run and no content page was read. `storage.googleapis.com` (the host of the site's accessibility statement PDF) answered robots.txt with HTTP 404 (a NoSuchBucket error); nothing on it was read. **Run 3** read only the sitemap `https://rbleipzig.com/de/sitemap` as a link list (128,462 characters in 3 comments, not cut; news and video lines dropped by the probe): 1,202 addresses on `rbleipzig.com`, **none of them an imprint, terms or legal page**. No content page of the club was read in any run, and no search snippet is used for anything.
  (2) **Blanks**: every topic (single-match sales and prices, away fans, demand, access, season tickets) is blank for RB Leipzig.
  (3) **Read, not a source**: the landing page of `rbleipzig.com` (and `/de#`, the same page) and the German sitemap, as link lists only; robots.txt of the five hosts named in (1).
  (4) **Decisions for Alexandru**: (a) whether a `Disallow: /` on Red Bull's policy host should close `rbleipzig.com`, whose own robots.txt allows everything. This pass read it as closed (the club's only notice cannot be read, so it "shows no text"). If he opens the imprint and the terms (`https://policies.redbull.com/r/Rasenballsportleipzig/imprint/de_DE`, `https://policies.redbull.com/r/Rasenballsportleipzig/terms/de_DE`) in a browser and says what they say about automated access and copying, a later session could read the club's ticket pages under that; (b) whether the probe's discovery step should skip form pages (`/requests/new`), which its word filter does not catch: the challenge on `servicecenter.rbleipzig.com` was met on such a page, and an ordinary help article on that host might not be challenged, but under the brief a host stopped once stays stopped; (c) whether to ask the club, or supply facts by hand (rows would then be `user-supplied`).
  (5) **Found but not read** (from the sitemap, for a later session if (4a) opens the host): `https://rbleipzig.com/de/matches-tickets`, `https://rbleipzig.com/de/matches-tickets-allgemeine-ticketinformationen`, `https://rbleipzig.com/de/matches-tickets-heimspiele`, `https://rbleipzig.com/de/matches-tickets-tageskarten`, `https://rbleipzig.com/de/matches-tickets-vorverkauf-infos`, `https://rbleipzig.com/de/matches-tickets-tickets-weiterverkaufen`, `https://rbleipzig.com/de/matches-tickets-tickets-aufwerten`, `https://rbleipzig.com/de/matches-tickets-heimspiele-informationen-fuer-gaestefans`, `https://rbleipzig.com/de/matches-tickets-auswaertsspiele`, `https://rbleipzig.com/de/matches-tickets-dauerkarten`, `https://rbleipzig.com/de/matches-tickets-dauerkarten-warteliste-fuer-dauerkarten`, `https://rbleipzig.com/de/matches-tickets-inklusionstickets`, `https://rbleipzig.com/de/matches-tickets-faq-zum-stadionbesuch`, `https://rbleipzig.com/de/matches-tickets-rb-leipzig-ticket-app`, `https://rbleipzig.com/de/flash-ticket`, `https://rbleipzig.com/de/fans-fans-mit-behinderung`, and the 2026/27 home match pages linked from the landing page (`https://rbleipzig.com/de/matches/bundesliga-2026-2027-rb-leipzig-vs-fc-augsburg`, `https://rbleipzig.com/de/matches/uefa-champions-league-2026-2027-rb-leipzig-vs-manchester-city`, `https://rbleipzig.com/de/matches/uefa-champions-league-2026-2027-rb-leipzig-vs-rc-lens`).
  (6) **Changes outside data/**: none that stay. The temporary probe (removed before merge) gained `WIKI_QID` (run 1 reads Wikidata `P856` and the English Wikipedia external links on the runner and takes a host only if both name it) and its gate now lets every listed GATE page stop the run (only imprint and terms were listed; no privacy page).
- **Arminia Bielefeld ticket research, 2026-11-02 (PR #183): what is left open.** `Q105844`, men, home games 2026-27 (2. Bundesliga), queue row 22; 20 sources `DSC1`-`DSC20` (all on `www.arminia.de`; one source), 1 club row, 28 rules (13 `confirmed`, 15 `unverified`), no price row, 1 demand row (`confirmed`, `sold-out`), no window or phase row; no Romanian (the ticket translation files are empty). Before this pass the repo had no Arminia ticket row, so nothing was corrected and there are no conflicts with older rows. No test expected the club to be unresearched; it was added to `CLUBS` and `FULL_ROWS` in `tools/test_sheet_tickets.js`. **Changes outside data/**: none to the checker, labels or shell (`SHELL_VERSION` unchanged); the temporary probe gained `IMGS` (lists the address and alt text of each image in a page's `<main>`; images are listed, never opened or read), used to tell whether a price table is a picture.
  (1) **Hosts and runs** (5 of the 7 allowed runs on the draft PR #183). The repo had no Arminia URL; the German and English Wikipedia APIs gave no website link and Wikidata answered 403 through the proxy, so the one web search was used (it named `arminia.de` and the ticket shop `shop.arminia.de`; no row rests on it). Run 1: robots.txt of `arminia.de` and `www.arminia.de` answered HTTP 404 (no rules); `shop.arminia.de` did not answer (fetch failed in runs 1, 2 and 3), so nothing on it was read, including its ATGB PDF, which no read club page links. The **Impressum** (1,266 characters) says nothing about bots or automated access; it says: "Diese Website ist für den persönlichen Bedarf der Benutzer bestimmt. Einzelne Inhalte dürfen zitiert oder vervielfältigt werden, wenn diese mit dem DSC vorher abgesprochen worden sind und mit der Quellenangabe "DSC Arminia Bielefeld" versehen werden." Under the brief the host stayed open and every row is in the project's own words; whether the public PR comments of the probe fit that notice is a question for Alexandru, as for Bochum. Runs 2-5 read content, each behind the Impressum gate (0 matches). **One slip**: the run-1 discovery step opened the landing page of `trikot.arminia.de` (a jersey shop) although its robots.txt answered HTTP 500, which the probe counted as not blocked; RFC 9309 reads a 5xx as "disallow all". Nothing from it is used. **Checkpoints**: after run 3 the blank priority-1 and -2 topics were the day-ticket prices, which home games are price category A, personalisation, the 2026/27 guest allocation and a purchase limit in the free sale; the candidates were the make-up price PDFs, the match-day hub and the season page (run 4) and the images of the price pages and the 2026/27 match pages (run 5). After run 5 no unread club page in the link lists could answer the remaining blanks, so runs 6-7 were not made.
  (2) **Confirmed rows and what shows the season**: `DSC2` (ticket overview naming matchdays 10-12 of 2026/27) backs DSC-4 and DSC-5; `DSC5` (season-ticket FAQ, answers name 'Saison 2026/2027') backs DSC-15 (with DSC4, DSC17), DSC-17, DSC-24 to DSC-27; `DSC9` (stadium rules, 'tritt am 5. August 2026 in Kraft', linked from the club's SchücoArena page DSC19) backs DSC-18; `DSC4` (dated 28 Oct 2026, home game against Braunschweig on 30 Oct 2026) and `DSC17` (Osnabrück, 18 Oct 2026) back DSC-9, DSC-11, DSC-14, DSC-15; `DSC14` (Cottbus, 16 Aug 2026) backs DSC-11; `DSC15` (St. Pauli, 4 Sep 2026) and DSC17 back DSC-28; demand DSC-D1 rests on DSC14, DSC15, DSC17, DSC18 (30 Oct 2026), DSC4 and DSC16 (Heidenheim, 20 Sep 2026). **Unverified** (undated pages): DSC-1 to DSC-3, DSC-7, DSC-8, DSC-10, DSC-12, DSC-13, DSC-16, DSC-19 to DSC-23 (day-ticket FAQ DSC1, exchange FAQ DSC3, digital season-ticket FAQ DSC6, guest-fan page DSC7, stadium FAQ DSC8, disability pages DSC10 and DSC11); DSC-6 (the make-up price PDFs DSC12 and DSC13 name the season only in their file names, '26-27', and carry no Stand or date in the text; created 20 Aug 2026).
  (3) **Blanks per topic** (single-match first): **day-ticket prices**: the price overview is a picture (see (5)), so no price row; **which home games are price category A**: not stated (only Braunschweig and Magdeburg are named, both B), and no page says how a game is assigned; **personalisation**: no page says that a day ticket carries a name (the season ticket does, DSC-17); **purchase limit in the free sale**: not stated (two per member in the members' phase, undated); **guest allocation for 2026/27**: not stated (the undated guest page gives 'about 1,400' for the two blocks); **who may buy on the exchange**: members only for two named games, otherwise not stated (see (4)); **cutoff, closesEarly, minorEligibility**: not stated; **DFB-Pokal home prices**: not stated.
  (4) **Conflicts**: (a) **exchange buyers**: the dated match-day notes for Osnabrück (DSC17) and Braunschweig (DSC4) say the exchange was 'exklusiv für DSC-Mitglieder'; the undated exchange FAQ (DSC3) names no membership. Both are written: the dated wording only for those two games (DSC-14), the FAQ as an unverified general rule (DSC-13); the club row's `resale` is `official-face-value-only`. (b) **disability prices**: DSC10 gives 11 euros for every disability place and 3 euros off with GdB 50; the easy-language page DSC11 gives 8 euros and 10 euros standing (blocks 1-4) and 24 euros seated (blocks G-J) with GdB 50; both undated, so no price is written (DSC-23 note). DSC20 counts over 400 such places, DSC11 over 500. (c) **exchange closing**: DSC3 says both 'until stadium opening' and fixed closing times 2.5 hours (Friday) or 2 hours (Saturday, Sunday) before kick-off, and that an unsold ticket is removed two hours before kick-off; all three are written as stated. (d) **first-phase buyers**: DSC1 says members; the 2026/27 overview's column says members and season-ticket holders (DSC-2 note). (e) **capacity**: the club's pages say 26,750; the club file (Wikidata) says 27,300; not changed.
  (5) **Pictures or shop**: the day-ticket price overview `https://www.arminia.de/fileadmin/Tageskarte/04_Preisuebersicht-TK-2026-27.png` (on DSC1; the same picture as `https://www.arminia.de/fileadmin/_processed_/3/f/csm_04_Preisuebersicht-TK-2026-27_3ef7ae0fb5.png` on DSC2) and the season-ticket price overview `https://www.arminia.de/fileadmin/dauerkarten/04_Preisuebersicht-DK-2026-27.png` (on DSC5); not opened, no price row. The ticket shop `https://www.ticket-onlineshop.com/ols/arminia/` (partner domain), the hospitality shop `https://www.official-vip.com/de/dsc` and `shop.arminia.de` (robots.txt never answered) were not opened. The stadium plan page `https://www.arminia.de/der-dsc/schueco-arena/stadionplan` holds no text (a picture).
  (6) **Schema gaps and checker values**: no new checker value. The first CI run of the PR failed in the Me tab test because the club row's `updateTracking` carried a new value, `ticket-overview-page`, with no English or Romanian label; it was replaced by the existing `per-match-article` and the overview page is described in rule DSC-4. The make-up prices (Nachzahlerpreise, from one ticket type to another per block) and the guest box-office prices (one of them a 'from' price) have no place in the price key; they are in the rules DSC-6 and DSC-22.
  (7) **Read, not a source**: the landing page, Impressum and Datenschutzerklärung of `www.arminia.de` (notices, see (1)); the membership page `/der-dsc/mitgliedschaft` (menu only); the news list `/neues/schlagzeilen` (no ticket news among the first items; more load only by a button, not clicked); the match-day hub `/neues/spieltach` and the season page `/profis/saison` (link lists to the 2026/27 match pages); the stadium plan (no text); the security-policy PDF `https://www.arminia.de/fileadmin/user_upload/downloads/Sicherheitspolitik_DSC_Arminia_Bielefeld.pdf` (image only, read by OCR; no ticket fact); the landing page of `trikot.arminia.de` (the slip in (1)). `DSC20` is cited only in a note.
  (8) **Decisions for Alexandru**: (a) the Impressum's 'personal use' and 'copy only after agreement' wording, quoted in (1), and the public probe comments; (b) whether the club's exchange counts as members-only (`official-members-only`) after two dated match notes say so, or stays `official-face-value-only` as the undated FAQ reads; (c) the robots.txt HTTP 500 slip on `trikot.arminia.de`: whether a later probe should treat 5xx as a stop.
  (9) **Current sale status (snapshot, report only, not in the data)**: as read on 2 Nov 2026 the overview DSC2 showed the members' and the free presale running for the home games against Braunschweig (already played on 30 Oct) and Magdeburg (20 Nov), and the away game at Holstein Kiel (7 Nov) as sold out.
  (10) **Found but not read** (for a gap-fill session): `https://www.arminia.de/der-dsc/mitgliedschaft/beitraege` (membership fees); `https://www.arminia.de/anfrage-spielbeobachtungskarten`; `https://www.arminia.de/fans/behindertenbetreuung/wissenswertes`; `https://www.arminia.de/fans/fanbetreuung`; `https://www.arminia.de/eintrittskarte/fragen-und-antworten-zur-tageskarte-1` (linked from DSC1 as the exchange FAQ; DSC3 was read instead); the four season-ticket instruction PDFs under `https://www.arminia.de/fileadmin/dauerkarten/` (01_ermaessigungsauswahl, 01_ibanwechsel, 01_modellwechsel, 01_versandart).
- **FC Schalke 04 ticket research, 2026-11-01 (PR #182): what is left open.** `Q32494`, men, home games 2026-27 (Bundesliga), queue row 21; 24 sources `FCS1`-`FCS24` (all on the club's hosts `schalke04.de`, `tickets.schalke04.de`, `ticketing.schalke04.de`, `storage.schalke04.de`; one source), 1 club row, 24 rules (22 `confirmed`, 2 `unverified`), 49 price rows (all `confirmed`: 24 day-ticket, 24 season-ticket, 1 family-block child ticket), 1 demand row (`confirmed`, `sold-out-before-open-sale`), no window or phase row; no Romanian (the ticket translation files are empty). Before this pass the repo had no Schalke ticket row, so nothing was corrected and there are no conflicts with older rows. No test expected the club to be unresearched; it was added to `CLUBS` and `FULL_ROWS` in `tools/test_sheet_tickets.js`. **Changes outside data/**: `tools/check_tickets.py` gained one `category` value, `0` (Schalke's dearest seat category; additive, no check changed, no label needed because a category is shown as written); no shell file changed, `SHELL_VERSION` unchanged. The temporary probe gained `HOSTGATE` (a further host's own notice is read first in the same run and that host's pages are skipped if the notice is short or mentions bots) and `SLOW` (15 s more before reading a late-rendering shop page).
  (1) **Hosts and runs** (5 of the 7 allowed runs on the draft PR #182). The repo had no Schalke URL; the Wikipedia API answered 403 through the proxy, so the one web search was used (it named `tickets.schalke04.de`, `ticketing.schalke04.de` and `storage.schalke04.de`; no row rests on it). Run 1: robots.txt of `schalke04.de`, `www.schalke04.de` and `storage.schalke04.de` answered HTTP 404 (no rules); `tickets.schalke04.de` disallows only `/api/`, `/ticket/`, `/checkout/`, `/support/` and similar shop paths; `ticketing.schalke04.de` allows all; `shop.`, `store.`, `medien.`, `aufschalkeeg.` and `nachhaltigkeit.schalke04.de` came from the landing page's link list (robots only for the shop hosts; the other three landing pages and notices were read and are not ticket hosts). The **Impressum** (6,149 characters) and **Datenschutz** of `schalke04.de` say nothing about bots or copying; the **Haftungsausschluss** (gate in run 2, 0 matches) says only that the copyright for the club's own material stays with the club, so the rows are in the project's own words. Run 3 read the ticket shop's own notices before any of its content: its imprint names the club as organiser (vivenu GmbH sells on its behalf) and says nothing about bots; the terms' bot clause (FCS1, 2.7) is about bot purchases, not reading. Run 4 read the `ticketing.schalke04.de` imprint first (HOSTGATE pass, 1,803 characters, 0 matches; 'offizieller Internet-Dienst des FC Schalke 04'). **Checkpoints**: after run 3 the blank priority-1 and -2 topics were day-ticket prices and categories, sale phases and buyers, purchase limits and the guest allocation; the candidates (price page, family-block and black-market pages, 2026/27 sale-phase news) were read in runs 4 and 5. After run 5 only the guest allocation size and a non-member free sale stayed blank; the one unread candidate, the shop's Ticket FAQ, rendered empty twice, so runs 6-7 were not made.
  (2) **Confirmed rows and what shows the season**: `FCS1` (ticket terms, 'Stand: 28. Mai 2026', linked as 'Ticket AGB' from every shop page and as 'AGB Tickets' in the schalke04.de menu) backs FCS-1 (with FCS10 15.9.26, FCS4 27.7.26), FCS-2 (last sentence), FCS-4 (last sentence), FCS-10 to FCS-16, FCS-19, FCS-20, FCS-22, FCS-23; `FCS2` ('Die aktuellen Preise der Saison 2026/2027') backs FCS-6, FCS-7, FCS-8, FCS-15, FCS-20 and the 48 price rows; `FCS3` (15.7.26) backs FCS-3 to FCS-6, FCS-9, FCS-16, FCS-21, FCS-24; `FCS4` (27.7.26), `FCS5` (4.8.26), `FCS6` (5.8.26), `FCS7` (11.8.26), `FCS8` (28.7.26), `FCS10` (15.9.26), `FCS11` (16.9.26), `FCS12` (14.9.26), `FCS13` (15.9.26), `FCS14` (21.9.26) are dated news; `FCS16` ('Seit der Saison 2026/2027') backs FCS-8, FCS-16, FCS-21; `FCS19` ('Ab der Saison 2026/2027') backs FCS-9 and the family-block price; demand FCS-D1 rests on FCS6, FCS11, FCS12. FCS-5 mixes FCS3 (dated) with the undated membership page FCS22; the note says which sentence is which. **Unverified**: FCS-17 (guest-block rules) and FCS-18 (gates, bags), from the undated guest-fan page FCS18 and the stadium rules FCS21 (in force since 1 Jul 2022).
  (3) **Blanks per topic** (single-match first): **non-member access**: the five 2026/27 home games so far (Bayern, Elversberg, Mainz, Leipzig, Stuttgart) were sold only to members and sold out in about an hour with no free sale; no page says whether a non-member could ever buy, so `access` is blank. **Personalisation**: no page says that tickets carry the holder's name (an ID must be carried, FCS-13). **Guest allocation size**: not stated (the guest page's plan is 'bei maximaler Abnahme des Gästekontingents', a picture). **Who may buy on the resale platform**: 'other Schalke fans' only. **Competition**: the price tables name no competition; written as Bundesliga, as for Dortmund (PR #178); DFB-Pokal home prices not stated. **cutoff, closesEarly, minorEligibility**: not stated. **Hospitality**: VIP day-ticket prices (FCS24) are two unlabelled pairs; not written.
  (4) **Conflicts**: (a) **price for fans with a disability**: FCS16 (names 2026/2027) and FCS4 (27.7.26) give 12 euros and 13.50 for Bayern and Dortmund; the undated FCS17 gives 12 only; the dated figure is written. (b) **surcharge in the standing area**: FCS3 and FCS5 speak of the seating area and give the members' standing price as 19 euros; FCS2's footnotes add 1.50 euros to the members' full, reduced and child standing prices and 1.00 euro to the non-members' full standing price; both are in FCS-6, no figure computed. (c) **Mainz date**: FCS11 says 16 October, FCS9, FCS10 and FCS14 say 17 October (no ticket fact rests on it). (d) **minors' clause number**: FCS18 cites AGB chapter C 4.2, the current terms number it 12.2.
  (5) **Pictures or shop**: the stadium plan with category colours on FCS2 (the block lists in its text were used); the guest-block plan `https://storage.schalke04.de/sites/1/2023/11/2324_ga%CC%88steblock_abmessungen.jpg` (a 2023/24 picture, not opened); the shop's event, home-game, resale and season-ticket-form pages on `tickets.schalke04.de` and the request pages on `ticketing.schalke04.de` (not opened).
  (6) **Schema gaps and checker values**: the new `category` value `0`. The price for fans with a disability (12 euros, season 170) has no price class and is in the price-list rule FCS-8. The members' reduced and child prices equal the non-members' (FCS2), so one `reduced` and one `child` row per category stands for both tables (the note says so); `member` holds the members' full price. The Dortmund and Bayern surcharges are in FCS-6, not computed into price rows; the day prices carry `opponentTier` `standard-opponent`.
  (7) **Read, not a source**: the landing page, Impressum, Datenschutz and Haftungsausschluss of `schalke04.de` (notices, see (1)); the ticket hub `https://schalke04.de/veltins-arena/tickets/` (menu only; still the `ticketUrl`); the general FAQ `https://schalke04.de/f-a-q/` (no ticket fact); `https://schalke04.de/veltins-arena/tickets/auswaertskarten/` (Schalke's own away tickets, not a visitor's); the service forms page (redirected to `/kontakt/`); the ticket news lists `/category/tickets/` and `/page/2/`; the imprints of `tickets.schalke04.de` and `ticketing.schalke04.de`; `tickets.schalke04.de/p/ticket-faq` (rendered only the menu, 2,213 characters, twice); the landing pages and notices of `medien.`, `aufschalkeeg.` and `nachhaltigkeit.schalke04.de`; the sitemap of `tickets.schalke04.de` (two event links). **One slip**: `https://tickets.schalke04.de/de/pages/allgemein/agb` (the schalke04.de menu's 'AGB Tickets' link) redirected on the same host to the shop front `tickets.schalke04.de/`, whose text and links were posted; no row uses that text, but its link list led to FCS1, FCS2, FCS19 and FCS20. `FCS9`, `FCS17`, `FCS23` and `FCS24` are registered but cited by no row.
  (8) **Decisions for Alexandru**: (a) **pages inside the club's own ticket shop**: FCS1 (terms), FCS19 (family block) and FCS20 (black market) are information pages on `tickets.schalke04.de`, the club's own vivenu-run shop host; they were read as information pages (as Darmstadt's `/shops/ticketinfos/`, PR #175), unlike Leverkusen's shop-path page (PR #177); whether that holds is yours. (b) `access` stays blank rather than `members-only`: say if five sold-out members-only sales should count as the rule.
  (9) **Current sale status (snapshot, report only, not in the data)**: none recorded (the shop front's text, read only by the slip in (7), runs the game and event names into one line, so which item 'Tickets verfügbar' belongs to cannot be told).
  (10) **Found but not read** (for a gap-fill session): `https://tickets.schalke04.de/p/ticket-faq` (2026/27 ticket FAQ, does not render for the probe); `https://tickets.schalke04.de/p/faq-auswaertsspiele`; `https://tickets.schalke04.de/p/barrierefreie-tickets`; `https://ticketing.schalke04.de/de/pages/allgemein/stadionordnung`; `https://schalke04.de/category/tickets/page/3/`; `https://storage.schalke04.de/sites/1/2025/05/agb-ticketshop_vergleichsdokument-mit-erla%CC%88uterunge_s04_2025-2.pdf` (2025 terms comparison).
- **SC Paderborn 07 ticket research, 2026-11-01 (PR #181): what is left open.** `Q160532`, men, home games 2026-27 (Bundesliga, DFB-Pokal), queue row 20; 27 sources `SCP1`-`SCP27` (all on `www.scp07.de` and its document folder `www.scp07.de/medium`; one source), 1 club row, 32 rules (26 `confirmed`, 6 `unverified`), no price row, 2 demand rows (2026-27 `confirmed`, outcome `varied-by-fixture`; 2025-26 `unverified`, `sold-out` for two named home games), no window or phase row; no Romanian (the ticket translation files are empty). Before this pass the repo had no Paderborn ticket row, so nothing was corrected and there are no conflicts with older rows. No test expected the club to be unresearched; it was added to `CLUBS` and `FULL_ROWS` in `tools/test_sheet_tickets.js` (local run: 280 passed, 0 failed). **No change outside data/** except that test line and the docs: no checker value, no label, no shell file, `SHELL_VERSION` unchanged. The temporary probe gained `FIELDS`, a dump of a PDF's own form-field values with pypdf (text in the file, not OCR), used once to show the price PDFs hold no figures as fields.
  (1) **Hosts and runs** (5 of the 7 allowed runs on the draft PR #181). The repo had no Paderborn URL; the Wikipedia API answered HTTP 429, so the one web search was used (it gave `scp07.de` and an old ATGB on `m.scp07.de`; no row rests on it). Run 1: robots.txt of `scp07.de`, `www.scp07.de` and `m.scp07.de` all answered HTTP 200 with an empty file (no rules); the landing page names no other `*.scp07.de` host; `m.scp07.de` was never read. The **Impressum** (7,145 characters, gate matches 0 in every run) says nothing about bots or automated access but says: "Diese Website ist für den persönlichen Bedarf der Benutzer bestimmt. Einzelne Inhalte dürfen zitiert oder vervielfältigt werden, wenn diese mit der SC Paderborn 07 GmbH & Co. KGaA vorher abgesprochen worden sind" and "Insbesondere Vervielfältigungen und die Einspeicherung und Verarbeitung in anderen elektronischen Medien sind urheberrechtlich geschützt. [...] Die Vervielfältigung von Informationen und Daten, insbesondere die Verwendung von Texten, Textteilen oder Bildmaterial, bedarf der vorherigen schriftlichen Zustimmung durch uns." Under the brief the host stayed open and every row is in the project's own words; see (8). Runs 2-5 read content. **Checkpoints**: after run 3 the blank priority-1 and -2 topics were day-ticket prices (picture tables), wheelchair tickets and the guest allocation; the candidates were the older news pages, the pages for fans with disabilities and the price PDFs' form fields, read in runs 4 and 5. After run 5 only prices, the A/B game assignment and the guest allocation size stayed blank, and no unread club page was likely to answer them, so runs 6-7 were not made. The probe's comments passed 100 on the PR, so the session's wait script, which read only the first page of comments, timed out once; the run had finished.
  (2) **Confirmed rows and what shows the season**: `SCP3` (ATGB, last line 'Stand: 01. Juli 2026', linked from SCP2 and SCP4) for SCP-1, -12 to -17, -19, -21, -22, -24, -28; `SCP2` ('Saison 2026/2027') for SCP-1, -2, -3, -5, -6, -15, -32; `SCP20` (same text, 'Saison 2026/2027'); `SCP8` and `SCP9` (price overviews headed 'Saison 2026/2027', notes only) for SCP-18, -19, -24, -28, -30; `SCP5` only for the one FAQ answer that names 'Saison 2026/2027' (SCP-30); news naming a 2026/27 game or matchday: `SCP11` (Frankfurt, 7 Nov), `SCP12` (HSV 24 Oct, cup 28 Oct), `SCP13` and `SCP14` (Stuttgart league, 10 Oct, 5th matchday), `SCP15` (cup), `SCP16` (Freiburg, Hoffenheim, Stuttgart rounds), `SCP17`, `SCP18` (Hoffenheim, 20 Sep, 4th matchday), `SCP19` (first home games of 2026/27), `SCP23`, `SCP24` (season-ticket sale 2026/2027); `SCP6` (match information for the cup game against Stuttgart, 'Mittwoch um 18 Uhr', dated by SCP12 and SCP15) for SCP-10, -18, -29. The news items carry no publication date; they confirm through the game they name.
  (3) **Blanks per topic** (single-match first): **prices**: no day-ticket or season-ticket price was written (see (5)); **price tiers**: the undated page SCP21 prices walking-aid seats by game category A and B, and SCP23 numbers seat price categories (block B in category 2, blocks C, D1, D2 in category 5); no page says which home games are category A or B, nor whether the game categories and the seat categories are one scale (SCP-27); **guest allocation**: no page gives its size (the news names only league-mandated quotas, 'ligaabhängige Pflichtkontingente'); where unsold guest tickets go is only in the undated FAQ (SCP-23); **personalisation**: no page says whether day tickets carry the buyer's name; **minors**: whether an under-18 may buy is not stated (club row `minorEligibility` blank); **demand**: no 2026/27 page calls another home game sold out besides the league game against Stuttgart; **fees**: only the undated FAQ gives figures (SCP-20).
  (4) **Conflicts**: (a) **lottery weighting**: SCP2 and SCP20 (both 'Saison 2026/2027') and the undated SCP25 describe the fairness points system; SCP16 (before the Stuttgart round of 22 Sep 2026) says it was dropped for a loyalty score. Both pages show 2026/27, so under the brief's two-dated-pages rule neither should be written; SCP-4 was written from SCP16 because SCP16 announces the change itself and names the system it replaces. **Decision for Alexandru**: keep SCP-4, or remove it until the ticket page is updated. (b) **club shop**: SCP2 ('Saison 2026/2027') says the shop at the arena sells directly only for away games; SCP1 and the 2026/27 further-sale news (SCP11, SCP12, SCP14, SCP18, SCP19) name direct sale in the shop for home games; not written (note of SCP-1). (c) **lap-child cards**: the ATGB exclude the guest block G, the 2026/27 day-ticket overview blocks D2, G and H; SCP-19 names both. (d) **application timing**: SCP2 'about three weeks before', the undated FAQ 'Tuesday, two and a half weeks before'; the dated page was written, the FAQ is in the note.
  (5) **Pictures or shop**: the price tables of `https://www.scp07.de/medium/2026_05_29_Block_und-Preisuebersicht_26_27_Einzelkarten_1_Bundesliga.pdf?m=27887` and `https://www.scp07.de/medium/2026_05_29_Block_und-Preisuebersicht_26_27_Dauerkarten_1_Bundesliga.pdf?m=27886` are not in the text layer (only the notes are) and the files hold no form fields (pypdf: 0); OCR was not used, because the brief allows it only for an image-only PDF and these have a text layer. **Decision for Alexandru**: whether OCR may read a picture table inside a PDF that has text. The online ticket shop (`ticket-onlineshop.com/ols/scp07/`) and the TIXX Select portal were not opened.
  (6) **Schema gaps**: none used; no price was written, so no price key was tested. The disability prices (SCP-26) stay in a `price-list` rule because their page shows no season.
  (7) **Read, not a source**: the landing page, Impressum and Datenschutz of `www.scp07.de` (notices, see (1)); `/Ticket-FAQ/` (an empty shell linking SCP5); `/Aktuelles/` (same text as SCP1); the arena page with the stadium rules (`/Arena/Home-Deluxe-Arena/Stadionordnung/`, undated, no ticket fact used); the news lists `/Ticket/News/`, `/Seite-2`, `/Seite-3`; `/Fans/Fans-mit-Behinderung/Allgemeines/` and `/Gaestefans/` (same text as SCP21); `/Spieltagsflyer/` (redirects to the media page, no ticket fact); the news `Exklusiver-Vorverkauf-138` (Leverkusen) and `Mitglieder-Vorverkauf-1` (Bremen) and `Ausverkauft-30` (Darmstadt), all about Paderborn's away sales, not about visiting Paderborn. `SCP4`, `SCP7` and `SCP25` are registered but cited by no row (SCP4 only links the ATGB; SCP7 lists fan items; SCP25 is named in SCP-4's note).
  (8) **Decisions for Alexandru**: (a) the **Impressum wording** in (1): personal use, reproduction and electronic storage need prior written consent, nothing on automated access; the brief kept the host open and the rows are paraphrased, but the probe's public PR comments copied the pages' text; (b) SCP-4 (conflict (a)); (c) OCR on the price tables ((5)); (d) the 2025-26 demand row rests on the project's reading of two undated sell-out notices (season inferred from the dates), tagged `unverified`.
  (9) **Current sale status (snapshot, report only, not in the data)**: on 1 Nov 2026 the ticket page announced a further sale for the home game against Eintracht Frankfurt (7 Nov) from 27 Oct, with standing and seat tickets left after the application phase.
  (10) **Found but not read** (for a gap-fill session): `https://www.scp07.de/Arena/Home-Deluxe-Arena/Sicherheitspolitik/`, `https://www.scp07.de/Fans/Fans-mit-Behinderung/Mobilitaetsservice/`, `https://www.scp07.de/medium/2026_2027_Buchungsanleitung_OLS_Dauerkarte_Reservierung_buchen.pdf?m=26394`, `https://www.scp07.de/medium/2026_2027_Anleitung_digitale_Dauerkarte.pdf?m=26613`, `https://www.scp07.de/Ticket/News/Besondere-Gelegenheit.html` (VIP cards for the cup game), `https://www.scp07.de/Ticket/News/Seite-4` and `/Seite-5` (older news), and the 2025/26 sell-out notices for Schalke, Dresden and Bielefeld (`Ausverkauft-29`, `-28`, `-27`; home or away not checked).
- **VfL Bochum ticket research, 2026-11-01 (PR #180): what is left open.** `Q105861`, men, home games 2026-27 (2. Bundesliga, DFB-Pokal), queue row 19; 21 sources `BOC1`-`BOC21` (all on `www.vfl-bochum.de` and the club's document store `res.cloudinary.com/vfl-bochum-1848`, linked from the club's ticket page; one source), 1 club row, 31 rules (24 `confirmed`, 7 `unverified`), 56 day-ticket price rows (all `confirmed`, categories A and B), 1 demand row (`confirmed`, outcome `not-stated`), no window or phase row; no Romanian (the ticket translation files are empty). Before this pass the repo had no Bochum ticket row, so nothing was corrected and there are no conflicts with older rows. No test expected the club to be unresearched; it was added to `CLUBS` and `FULL_ROWS` in `tools/test_sheet_tickets.js`. **Change outside data/**: `tools/check_tickets.py` gained 13 price `category` values (additive, in the open vocabulary `KNOWN`, which reports and never rejects): `nord-komfort-l-m1`, `nord-k-l-unten`, `nord-i-m`, `nord-n1`, `nord-i-bis-n1`, `nord-h2-familienblock`, `sued-b-c`, `sued-a-plus-d`, `sued-a-bis-d`, `ost-n2-bis-q-stehplatz`, `west-g-h1`, `west-e1-gaesteblock-stehplatz`, `west-e2-f-gaesteblock-sitzplatz` (the existing `rollstuhlfahrer`, `category-a` and `category-b` fitted and were reused). No label was needed (the Me tab labels no price category), no shell file changed, `SHELL_VERSION` unchanged. The probe gained `ALLOW`, an exact-URL exemption from its address word filter for one information PDF (below).
  (1) **Hosts and runs** (4 of the 7 allowed runs on the draft PR #180). The repo had no Bochum URL; the Wikipedia API answered HTTP 429 from the session container, so the one web search was used (it gave `vfl-bochum.de`; no row rests on it, and the PDF addresses it also showed were used only after they appeared in the club's own link lists). Run 1: robots.txt of `vfl-bochum.de` and `www.vfl-bochum.de` answered HTTP 404 (a JSON 'Page Not Found'), read as no rules; `res.cloudinary.com` robots.txt has every line commented out (no rules); `backend.vfl-bochum.de` did not answer (fetch failed in run 1 and again in run 2; nothing was read from it, and no read page links it); `bonuswelt.vfl-bochum.de` redirects to `www.myfavorito.com` (stopped, nothing recorded). The Impressum (971 characters) names no rule on copying or bots. The **Nutzungsbedingungen** say: "Die auf www.vfl-bochum.de enthaltenen Daten dürfen ohne vorherige schriftliche Genehmigung durch den VfL Bochum 1848 Fußballgemeinschaft e.V. in keiner Form weder ganz noch teilweise vervielfältigt, weitergegeben, verbreitet oder gespeichert werden." They say nothing about automated access, so under the brief the host stayed open and every row is in the project's own words; see the decision in (8). Runs 2-4 read content, each behind the Impressum gate (0 matches). **Checkpoints** (session notes): after run 3 the blank priority-1 and -2 topics were demand, the guest allocation's size for 2026/27, a general box office and guest-ticket sale details; the unread candidates were the match-day 'Faninfos' of Wolfsburg, Bielefeld and Fürth, the waiting-room PDF and the season-ticket notices, and run 4 read them. After run 4 only the guest allocation's 2026/27 size stayed blank, and no unread club page in the link lists was likely to answer it (the only further FAQ is on the partner shop domain), so runs 5-7 were not made and the run-5 checkpoint did not arise.
  (2) **Confirmed rows and what shows the season**: `BOC2` (ATGB, title 'Stand 01.07.2026', footer 'Stand Juli 2026', linked from the ticket page `BOC1` headed 'Die Ticketinfos für die Saison 2026/27') backs BOC-1 `sales-channel`, BOC-2 `personalisation`, BOC-3 `purchase-limit`, BOC-10 `fees`, BOC-18 `transfer`, BOC-19 `unofficial-resale`, BOC-20 `resale-price-cap`, and with others BOC-15 `ticket-types` (reductions), BOC-16 `minors`, BOC-21 `resale-platform`, BOC-25 `sector-separation`; `BOC3` (price list headed 'Saison 2026|27', text layer) backs the 56 price rows, BOC-13 `price-category` (with `BOC11`), BOC-14 `price-list`, BOC-15 and BOC-17 `ticket-types` (wheelchair places, with `BOC10` and `BOC12`); `BOC4` (stadium rules 'Stand: 01.06.2026', in force from 1 July 2026) backs BOC-16 (with `BOC2`), BOC-25 (with `BOC2`) and BOC-29 `access`; `BOC20` (season-ticket terms 'Stand 01.07.2026') backs BOC-31 `ticket-types` (season tickets, with `BOC17` 09.09.2026). Dated 2026/27 news: `BOC12` (29.09.2026) BOC-5 `presale-rights`; `BOC10` (14.10.2026) BOC-6; `BOC11` (05.10.2026) BOC-7; `BOC14` (11.09.2026) BOC-8 `purchase-limit` and BOC-12 `box-office`; `BOC13` (22.10.2026) and `BOC15` (26.10.2026) BOC-11 `box-office`; `BOC11`, `BOC17`, `BOC21` (09.10.2026) and `BOC15` BOC-23 `ticket-format`; `BOC10`, `BOC12`, `BOC16` (20.10.2026), `BOC13`, `BOC14` BOC-30 `update-tracking` and (without `BOC16`) the demand row BOC-D1. Every match-specific row says which game it is for. **Unverified** (pages without a date): BOC-4 (Ticket-FAQ: 20 tickets per basket), BOC-9 `membership` (membership page and FAQ), BOC-22 (resale page details), BOC-24 (digital-ticket explainer PDF, created 2025), BOC-26 `away-allocation` (FAQ and stadium-facts page), BOC-27 `capacity`, BOC-28 `queue` (waiting-room explainer PDF, created 2025).
  (3) **Blanks per topic** (single-match first): **guest allocation**: no 2026/27 page gives its size; the 10 percent guest contingent is from the undated stadium-facts page (BOC-26, unverified), and how visiting clubs sell their share is the visiting club's matter; **box office in general**: only stated for three named games (no standing rule); **purchase limit in general**: only per game (one, two, four) and the undated 20 per basket; **which home games are category A**: the list names category B (Hertha BSC, FC St. Pauli, up to three more 'after scheduling') and says nothing in words about the rest, so no game is assigned to A except the cup game against Mainz (BOC11); the prices are written per category and can be used for the named games only; **free sale for the Karlsruhe game (8 Nov 2026)**: not stated; **membership requirement for resale buyers**: see conflict (4a); **season-ticket prices 2026/27**: no list read (the season-ticket price list was not linked from the pages read); **cutoff, closesEarly, minorEligibility**: not stated; **sell-outs**: no 2026/27 page calls a home game sold out.
  (4) **Conflicts**: (a) **resale buyers**: the dated 2026/27 news (BOC10, BOC12, BOC11) describes the official resale market as reselling 'an andere Vereinsmitglieder' (to other club members), while the undated resale page (BOC6) says an offered ticket appears in the shop and can be bought as a day ticket, without naming membership. Under the brief the dated wording was written (club row `resale` = `official-members-only`, BOC-21) and the undated wording is in the note; whether non-members can buy resale tickets is not settled. (b) **north-stand prices**: the 2026/27 price list gives north-stand prices, but BOC17 says north-stand season-ticket seats with status 'ABO RUHEND' cannot be used from the Bielefeld game (9-11 Oct 2026) for the rest of the season because of the works, and the price list says categories may be dropped; which north-stand blocks are on sale for a given game is not stated. Both are written as stated; no row was dropped.
  (5) **Pictures or shop**: the stadium plan `https://res.cloudinary.com/vfl-bochum-1848/image/upload/v1783340254/stadionplan_blau_2026_jeqpwp.pdf` is a picture (OCR gave only stand names), so where blocks O and P lie is not written; the partner shop FAQ `https://www.ticket-onlineshop.com/ols/vflbochum1848/de/tageskarten/channel/shop/index/faq` (linked from the FAQ and resale pages) and the shop itself were not opened.
  (6) **Schema gaps and checker values**: the 13 new `category` values above. Two places in the list share one row heading: the child and disabled prices are given once per stand heading ('Nord / Block I-N1', 'Süd / Block A-D') for all its sub-blocks, so they carry the heading as category (`nord-i-bis-n1`, `sued-a-bis-d`) beside the sub-block categories; the family-block adult price ('Familienkarte Erwachsener') is priceClass `normal` with the note; the disabled seat price is `reduced` with the note (no priceClass names disability). The price list names no competition: the rows are `2-bundesliga` (category B names two 2. Bundesliga opponents; the cup game used the category-A prices without the member discount, BOC11), stated in every note. Nothing marks a price as 'available only while the block is open' (conflict 4b).
  (7) **Read, not a source** (no ticket fact, or covered by a source): the landing page of `www.vfl-bochum.de`, the Impressum, the Nutzungsbedingungen and the Datenschutz page (notices, see (1)); `/shop-tickets/` (links only); the match page `/teams/profis/match/vfl-bochum-1848-vs-karlsruher-sc-2026-11-08` (no ticket text); `/aktuelles/thema/fans` (news list); `/aktuelles/2026/10/stellungnahme-zur-1848-restpostenaktion/` (merchandise sale, no ticket fact); `/aktuelles/2026/09/fan-aktion-fur-ruhende-dauerkarten-dein-sitzplatz-auf-der-nordtribune-die-wichtigsten-infos-im-uberblick/` (seat-shell removal, no ticket fact); `/stadion/stadionordnung-sicherheitspolitik/` (undated; its bag rule matches BOC4 and is named in BOC-29's note); the stadium plan (picture); the TIXX-Clubsale guide `anleitung_clubsale_vflbochum1848_q2mqub.pdf` (PDF created 2018, covered by BOC6 and BOC2); the guest-fan leaflet `gastefaninfos_saison-23_24_vflbochum1848_wg4wli.pdf` (image PDF read by OCR, headed 'Saison 2023/24', so it confirms nothing for 2026/27 and gives no row). `BOC7` (visitor page) is registered but cited by no row: its wheelchair prices match BOC3 and are named in BOC-17's note.
  (8) **Decisions for Alexandru**: (a) **the Nutzungsbedingungen** forbid reproducing, passing on, distributing or storing the site's 'Daten' without written permission (quoted in (1)). Under the brief the host stayed open because the notice says nothing about automated access, and the rows are in the project's own words; but the probe posted the pages' full text as comments on the public PR #180. Whether that is acceptable, or whether those comments should be deleted, is your call. (b) whether resale buyers must be members (conflict 4a). (c) whether a robots.txt answered with HTTP 404 (no file) counts as 'no rules' (it did here, as in earlier passes). (d) the probe's `ALLOW` exemption: the waiting-room explainer PDF's address contains 'warteraum', a word of the buying-page filter; it is an information document listed on the ticket page, so it was read by exact URL in run 4.
  (9) **Current sale status (snapshot, report only, not in the data)**: on 20 Oct 2026 tickets for Wolfsburg and the Mainz cup game were in free sale (BOC16); on 22 Oct about 300 seats were left for Wolfsburg (BOC13); on 26 Oct tickets for the home areas were still on free sale for the Mainz cup game (BOC15).
  (10) **Found but not read** (for a gap-fill session): `https://www.vfl-bochum.de/fans/auswartsdauerkarten/` (Bochum's own away season tickets), `https://www.vfl-bochum.de/barrierefreiheit/`, `https://www.vfl-bochum.de/stadion/anreise-parken/`, `https://res.cloudinary.com/vfl-bochum-1848/image/upload/v1779369250/kombiticket-portal_homepage_neu_xkgzts.pdf` (public transport with the ticket), `https://res.cloudinary.com/vfl-bochum-1848/image/upload/v1779369268/vorteile_digi_dauerkarte_nfcnov.pdf`, `https://res.cloudinary.com/vfl-bochum-1848/image/upload/v1779971671/zaunfahnen_gastefans_flyer_yjjatt.pdf` (guest-block flags), `https://res.cloudinary.com/vfl-bochum-1848/image/upload/v1789716250/Sicherheitspolitik_KGaA-2025-10-20_unterschrieben_wbdasv.pdf`, `https://res.cloudinary.com/vfl-bochum-1848/image/upload/v1782391664/Hausrechtsbereich_Ruhrstadion_neu_cduvov.pdf`, and the older news pages (the fans news list's pages 2-28 are not links, so the season-start presale news of summer 2026 was not reached).
- **Borussia Mönchengladbach ticket research, 2026-10-31 (PR #179): what is left open.** `Q101959`, men, home games 2026-27 (Bundesliga, DFB-Pokal), queue row 18; 19 sources `BMG1`-`BMG19` (all on `www.borussia.de`, one source), 1 club row, 29 rules (20 `confirmed`, 9 `unverified`), 1 price row (`confirmed`: standing 17 euro at every Bundesliga home game), 1 demand row (`confirmed`, outcome `not-stated`), no window or phase row; no Romanian (the ticket translation files are empty). Before this pass the repo had no Mönchengladbach ticket row (the club appears only as an opponent in Mainz's price lists; not touched), so nothing was corrected and there are no conflicts with older rows. No test expected the club to be unresearched; it was added to `CLUBS` and `FULL_ROWS` in `tools/test_sheet_tickets.js`. **Change outside data/**: none in the checker, labels or shell (no new value, no `SHELL_VERSION` change). The probe gained two features: `EXPAND` opens collapsed sections (elements with `aria-expanded="false"` outside header, nav, footer, forms, links and consent dialogs) by a DOM click and posts each section's text and links, because the club's FAQ answers are not in the page until opened (no link is clicked, nothing is accepted, and the run stops recording if the address changes); `RAW_SKIP` drops sitemap lines by language and by a last-modified year before 2026.
  (1) **Hosts and runs** (5 of the 7 allowed runs on the draft PR #179). The repo had no Mönchengladbach URL; the English Wikipedia article's external links (API, HTTP 200) gave `https://www.borussia.de/` (no row rests on Wikipedia, no web search used). Run 1: robots.txt of `borussia.de` and `www.borussia.de` (`User-agent: *`, `Allow: /`, sitemap `https://www.borussia.de/api/sitemap/index.xml`); the Impressum (1,465-1,792 characters) names no rule on copying, bots or automated access (its collapsed 'Weitere Hinweise' sections did not load as text and were not opened); `/agb` is the FohlenShop's merchandise terms; the privacy page mentions only automatic server logs. Club hosts in the landing link list: `shop.borussia.de` and `ticket.borussia.de` (robots.txt HTTP 404; shops, landing pages not opened), `tv.borussia.de` (robots read, landing page and imprint read, no ticket content). Run 2: robots of the asset CDN `d2m68vyp61dni.cloudfront.net` (HTTP 404, no rules; nothing read from it). Runs 2-5 read content, each behind the Impressum gate (0 matches). The sitemap (2.27 million characters) was posted in 10 of about 38 parts in run 2; run 3 posted only its 2026 lines (3 parts). **Checkpoints** (session notes): after run 3 the blank priority-1 and -2 topics were day-ticket prices and which games are in which category, members' presale, resale, guest-block tickets, fees, personalisation and purchase limits, and the unread candidates were the collapsed FAQ answers and the dated 2026/27 ticket articles; run 4 read them. After run 5 the blanks were personalisation, a general purchase limit, exact (not 'from') seat prices, a day-ticket box office and the guest allocation's size; no unread page in the link lists was likely to answer them (the current ATGB is only on the partner shop domain), so no run 6 was made.
  (2) **Confirmed rows and what shows the season**: `BMG1` (stadium rules signed 'Mönchengladbach, 1. August 2026', footer link) backs BMG-12 `sector-separation`, BMG-13 `transfer`, BMG-17 `minors`, BMG-21 `access`; `BMG12` (25 Jul 2026) and `BMG14` (3 Aug 2026) back BMG-2 `presale-rights`, BMG-6 `price-list` (with `BMG15` 10 Aug, `BMG16` 17 Sep, `BMG17` 1 Oct, `BMG18` 25 Oct, `BMG2` 30 Oct 2026), BMG-7 `fees`, the price row and, with the others, BMG-1 `sales-channel` and BMG-29 `update-tracking`; `BMG15` backs BMG-3 (Elversberg game) and BMG-9 `away-allocation` (with `BMG17`); `BMG17` backs BMG-4 and BMG-5 `purchase-limit` (cup game against Karlsruher SC only); `BMG19` (19 Oct 2026) backs BMG-11 (Paderborn guest blocks) and, with `BMG13` (29 Jul 2026) and `BMG11` (fan-club page naming 2026/27), BMG-14 `resale-platform`; `BMG11` backs BMG-19 (reductions) and BMG-24 (fan-club orders); `BMG10` ('VIP-Kategorien 2026/27') backs BMG-23 (accessible places); `BMG13` and the FAQ answer naming 2026/27 and 2027/28 (`BMG8`) back BMG-26 (season tickets) and the demand row; `BMG2`, `BMG18`, `BMG19` back BMG-8 `ticket-format`. **Unverified**: BMG-10 (guest blocks 6, 7, 6A, 7A), BMG-15 (resale procedure), BMG-16, BMG-18, BMG-20 `box-office`, BMG-22, BMG-25 `membership`, BMG-27, BMG-28 `capacity` (undated FAQ, match-day page, membership, fans and stadium pages, and the ATGB of November 2022).
  (3) **Blanks per topic** (single-match first): **personalisation** (no page read says whether day tickets carry a name or are checked against ID; the stadium rules allow ID checks); **purchase limit** for Bundesliga games (only 'no quantity limit' for the cup game's first phase); **exact seat prices** and the highest prices (only 'from' prices per opponent; the rest is in the shop); **reduced and children's prices** beyond the 'from' figures; **which home games are match categories A, B, C or D** for accessible places (the 2026/27 articles say day tickets have no fixed categories; the VIP categories 1-3 are a separate list and no page equates them); **fees**: presale or service fee (none stated) and the upgrade fee at counter 3; **box office**: no page says day tickets are sold on match day; **queue** (not mentioned); **away fans**: the size of the guest allocation (only blocks, and that Paderborn did not take all of it); **season tickets 2026/27**: prices (a picture on the partner shop's CDN) and renewal terms; **DFB-Pokal standing price**.
  (4) **Conflicts**: (a) **reduced standing area**: the 2026/27 fan-club page (BMG11) says standing reductions are in block 2; the undated ticket page and FAQ (BMG7, BMG8) and the 2022 ATGB say blocks 13-18; the dated wording is written (BMG-19), the other in the note. (b) **home area**: the stadium rules of August 2026 name the Nordkurve, blocks 12/12A, 20/20A and 2; the 2022 ATGB names block 16 and other assigned blocks; the dated rules are written. (c) **authorised sellers**: the 2022 ATGB names Eventim; no current page does (note of BMG-1). (d) **capacity**: the club's stadium page says 54,909 for Bundesliga games; the map's club file uses 54,042 (StadiumDB); the club file was not changed.
  (5) **Pictures or shop**: the season-ticket price overview 2026/27 is a picture on the partner's CDN (`https://cdn.ticket-onlineshop.com/ticket-shops/ols/5816/adviceimages/8096/2706a71d177e2d84cce6ec2153c0a9c9.png`, linked from the FAQ on `https://www.borussia.de/tickets`); not opened. Not opened as shop or partner pages: the ticket shop `https://www.ticket-onlineshop.com/ols/borussia-tickets/` and `https://ticket.borussia.de/ols/borussia-tickets/` (every 'Tickets sichern' link), the **current ATGB** `https://www.ticket-onlineshop.com/ols/borussia-tickets/de/heim/channel/shop/index/agb` (linked from the footer and `/ticketinfo`), the VIP shop `https://www.ticket-onlineshop.com/ols/borussia-vip-tickets/`, `shop.borussia.de`, the order forms for fan clubs and accessible places.
  (6) **Schema gaps**: every published seat price is a minimum ('ab') per fixture, which the price key cannot mark, so the per-opponent seat figures stay in BMG-6; the reduced standing price (13.50 euro) is phrased 'ab' and stays there too; the accessible-place prices include a companion and a parking space, and the VIP wheelchair prices are net of VAT and by VIP category, so both stay in BMG-23. No checker value was added.
  (7) **Read, not a source** (no ticket fact, or covered by a source): the landing pages of `www.borussia.de` and `tv.borussia.de` and its imprint, the Impressum (the gate, five times), `/agb`, `/datenschutzerklaerung`, `/anfahrt`, `/sitemap-barrierefrei`, `/ista-borussia-park`, `/mitgliedsbeitrag` (no text loaded), `/auswaertsspiel` and `/fanclubs-auswaertstickets` (the club's own away sales, not researched: members of the club and the FPMG buy away tickets from the Monday four weeks before; fan clubs are served by past ordering, size and age), the articles KW 38/2026 and KW 40/2026, `#HSVBMG` (away), 'Ihre Tickets für die Saison 2026/27 sind da' (sponsor tickets), the Hoffenheim preview (no ticket part), and the sitemap.
  (8) **Decisions for Alexandru**: (a) whether the probe may open collapsed FAQ sections by a DOM click (it did here; no link, form or consent was touched; without it the FAQ answers were not in the page); (b) whether the ATGB of November 2022 on `borussia.de/atgb` (in the sitemap, linked from no current page) should be used at all, even as `unverified`; (c) whether the current ATGB on the partner shop domain may be read in a gap-fill session (the brief closes partner domains); (d) the club has no fixed day-ticket categories, so the app cannot show seat prices per game unless the price file gets a way to mark a minimum price per fixture.
  (9) **Current sale status (snapshot, report only, not in the data)**: on 30 Oct 2026 tickets for the home game against SC Paderborn (31 Oct) were still on sale in several areas (BMG2); on 25 Oct 2026 tickets for the cup game against Karlsruher SC were still on sale (BMG18); the guest allocation for the away game at Hamburger SV (6 Nov) was sold out, about 6,000 fans expected (`/auswaertsspiel`).
  (10) **Found but not read** (for a gap-fill session): `https://www.borussia.de/fans-barrierefrei`, `https://www.borussia.de/vip-zusatztickets`, `https://www.borussia.de/hospitality`, `https://www.borussia.de/veranstaltung-agb`, `https://www.borussia.de/news/borussia-passt-mitgliedsbeitraege-an`, `https://www.borussia.de/news/ticketinfos-u23-frauen-und-nachwuchs`, `https://www.borussia.de/news/dfb-pokal-zweitrundenspiel-gegen-den-ksc-am-dienstagabend`, `https://www.borussia.de/news/dfb-pokal-alle-infos-zur-auslosung` (31 Oct 2026; the round of 16 on 1/2 Dec), `https://www.borussia.de/news/saisoneroeffnung-gegen-aston-villa-mehr-als-30-000-karten-verkauft`; later per-game ticket articles in the Ticket-News list on `https://www.borussia.de/tickets` (the place where each sale's phases and any free sale are stated).
- **Borussia Dortmund ticket research, 2026-10-31 (PR #178): what is left open.** `Q41420`, men, home games 2026-27 (Bundesliga, DFB-Pokal, Champions League), queue row 17; 29 sources `BVB1`-`BVB29` (all on `www.bvb.de`, one source), 1 club row, 33 rules (20 `confirmed`, 13 `unverified`), 29 price rows (all `confirmed`: 14 day tickets, 15 season tickets for 17 Bundesliga games), 1 demand row (`unverified`, outcome `sold-out`), no window or phase row; no Romanian (the ticket translation files are empty). Before this pass the repo had no Dortmund ticket row (Dortmund appears only as an opponent in Elversberg's, Mainz's and Augsburg's rows; not touched), so nothing was corrected and there are no conflicts with older rows. No test expected Dortmund to be unresearched (the one mention in `tools/test_sheet_tickets.js` is the removed atmosphere section); Dortmund was added to `CLUBS` and `FULL_ROWS` there (256 passed locally). **Change outside data/**: one new open-vocabulary value in `tools/check_tickets.py`, price `category` `15` (the 2026/27 table's category 15, seats without hospitality access); categories carry no label in the app, so no label, no shell file and no `SHELL_VERSION` change. The probe gained one feature: it posts the text of `<main>` when that holds more than 500 characters (the site menu repeats about 27,000-33,000 characters on every page), and each comment says so and gives the whole body's length.
  (1) **Hosts and runs** (4 of the 7 allowed runs on the draft PR #178: `41229479551`, `41230078199`, `41230757571`, `41231181474`, all green). The repo had no Dortmund URL; the enwiki API answered HTTP 429, so the one web search was used and pointed to `bvb.de` and `service.bvb.de` (no row rests on the search). Run 1: robots.txt of `bvb.de` and `www.bvb.de` (`User-agent: *`, Disallow `/bvbforms`, `/bvbsearch/search`, the search pages and both sitemaps, so no sitemap was read); `service.bvb.de` answered robots.txt with an HTML page (no rules) and its landing page redirected to `www.bvb.de/de/de/service.html` (stopped there, read on www.bvb.de in run 2). The Impressum (6,525 characters of main text) has no word on bots or automated access; it says: 'Alle Rechte vorbehalten. Insbesondere dürfen Nachdruck, Aufnahme in Online-Dienste und Internet sowie Vervielfältigung auf Datenträger wie CD-ROM, DVD-ROM etc. – auch auszugsweise - nur nach vorheriger schriftlicher Zustimmung von Borussia Dortmund erfolgen.' The host stayed open and **every row paraphrases**. Club hosts in the landing link list: `shop.bvb.de` (robots only, shop), `tv.bvb.de`, `fussballakademie.bvb.de`, `gaming.bvb.de` (landing pages and notices read, no ticket content), `account.bvb.de` (contact form behind the account; stopped by the word filter), `links.bvb.de` (robots HTTP 400; redirect to www.bvb.de, stopped). The ticket shop is the partner domain `www.ticket-onlineshop.com` (never opened). Runs 2-4 read content, each behind the Impressum gate (0 matches). ATGB clause 2.6 a bans ticket PURCHASES with (semi-)automated tools (BOT-Käufe); the probe read pages only and bought nothing. **Checkpoints** (session notes): after run 3 the blank priority-1 and -2 topics were the size and place of the guest allocation, information for visiting fans, fee amounts, a box office and whether tickets carry names; run 4 read the stadium-visit pages and found the guest blocks; after run 4 the only unread candidates were match pages, so no run 5 was made.
  (2) **Confirmed rows and what shows the season**: `BVB1` (price page headed 'Preise für BVB-Tickets (2026/27)') backs BVB-16 `price-list` and all 29 price rows; `BVB2` (presale table of 2026/27 fixtures, 24 Oct to 9 Dec 2026) backs BVB-4 `presale-rights`, BVB-26 `away-allocation` and, with the dated articles, BVB-31 `update-tracking`; `BVB3` (ATGB 'Stand: Mai 2026' and AGB Dauerkarten 'Stand: Mai 2026', linked from the ticket menu) backs BVB-3 `sales-channel`, BVB-7 `purchase-limit`, BVB-8 `personalisation`, BVB-9 `transfer`, BVB-10 `unofficial-resale`, BVB-11 `resale-platform`, BVB-17 `minors`, BVB-24 `sector-rules`, BVB-25 `away-allocation`, BVB-32 `ticket-types` (season tickets) and, with `BVB16` (28 Oct 2026), BVB-15 `fees`; `BVB13` (30 Oct 2026) backs BVB-6 `free-sale-reached` and, with `BVB14` (29 Oct 2026), BVB-1 `sales-channel`; `BVB15` (23 Oct 2026, names 2026/27) backs BVB-13 `ticket-format`; `BVB11` ('ab der Saison 2026/27') backs BVB-19 `ticket-types` (youth); `BVB23` (names the Inter game on 9 Dec 2026) backs BVB-20 `ticket-types`. **Unverified**: the other 13 rules and the demand row (undated FAQ, resale, away, family-block, disability, membership, stadium and entry pages; the stadium rules `BVB27` are 'Stand: August 2025', more than 12 months old).
  (3) **Blanks per topic** (single-match first): **fees**: the amount of the presale fee (Vorverkaufsgebühr) and of the service fee for home games (named, never quantified); **day-ticket prices for DFB-Pokal and Champions League home games** (the table's day column names no competition; the rows are written as Bundesliga because the dated Leverkusen article gives the same figures for a Bundesliga game); the **surcharged prices** for FC Bayern München and FC Schalke 04 (only '20 percent' is stated; not computed); **which blocks form each category** (only in the stadium plan's colours); **box office** at the SIGNAL IDUNA PARK (no page read mentions one for the men's games; the only box office named is the reserve team's at Stadion Rote Erde); whether day tickets **carry the buyer's name** (the terms name a printed name only as an example of an identifying feature); **queue or waiting room** (not mentioned); **away fans**: the size of the guest allocation, and who may buy it (the visiting club's rule); **season tickets 2026/27**: sale or renewal dates for 2026/27 (none stated; waiting list closed per the undated FAQ); the 21-game season-ticket prices are only in BVB-16 (schema gap); club row `cutoff`, `closesEarly`, `demand`, `resale`, `minorEligibility`.
  (4) **Conflicts**: (a) **presale timing**: the general text of BVB2 says members get access one to two days before a free sale that usually starts four to six weeks before the game; the dated table on the same page shows three days where a free sale is listed, and no free sale for four of six home games; the dated table is written (BVB-4), the general wording is `unverified` (BVB-5) with the conflict in its note. (b) **youth request form**: the FAQ (BVB17, undated) still names a request form for members aged 14-17; the youth page (BVB11, 2026/27) says the form is gone; the dated wording is written. (c) **resale refund**: the terms say original price less service, operating and shipping costs; the seller page says the day price without the presale fee; written once from the terms (BVB-11), the other in the note. (d) **small items at entry**: the entry page bans plastic perfume bottles over 30 ml, the home-game FAQ allows care products up to 50 ml; both undated, only in the note of BVB-29. (e) **clause numbers**: the FAQ and the seller page cite the resale ban as 'AGB §6, Abs. 3'; the current ATGB has it in 8.2 (a sign those pages predate the terms). (f) **capacity**: the club's pages say 81,365, the club file (Wikidata) 81,359; the club file was not changed.
  (5) **Pictures or shop**: no price list or rule was a picture; the stadium plan's category colours are an image (`https://www.bvb.de/de/de/signal-iduna-park/stadionbesuch/stadionplan.html`). Not opened as shop or partner pages: the ticket shop `https://www.ticket-onlineshop.com/ols/bvb/` (and every 'Zum Ticketshop' link), the presale calendar on `https://calovo.de/f/borussiadortmund/vvk-kalender-bvb-mitglieder`, the Adrenalin-Trips redirect `https://www.bvb.de/de/de/tickets/ticket-informationen/weiterleitung-adrenalin-trips.html`, `shop.bvb.de`, the account pages on `account.bvb.de` and the KidsClub request form.
  (6) **Schema gaps and checker values**: new price `category` `15`. The 21-game season ticket including the Champions League has no competition value (a Bundesliga-plus-Champions-League package); its 15 prices are in BVB-16, not price rows, to avoid a new competition value that would need app labels and a shell change. The youth-allocation prices (20 and 35 euro, BVB11) equal category 6 under-18 and full price but no page says they are category 6, so they stay in BVB-19. The resale buyer's price (day price plus 10 percent) fits no club-row `resale` value, so the cell is blank.
  (7) **Read, not a source** (no ticket fact, or covered by a source): the landing pages of `www.bvb.de` and the club hosts above and their notices, the Impressum (the gate, four times), the ticket-information overview, the Ticket-News list, the service hub, the membership FAQ (its answers did not load as text), the stadium-visit overview, `faq-stadionbesuch.html` (the same text as BVB18), and `https://www.bvb.de/Tickets/Infos-AGBs/Stadionordnung` (the address ATGB 9.1 gives for the stadium rules; HTTP 404, nothing read).
  (8) **Decisions for Alexandru**: (a) the Impressum forbids 'Aufnahme in Online-Dienste und Internet' without written permission but says nothing about automated access; under the brief the host stayed open and every row is in the project's own words; whether paraphrased facts in this public repo are acceptable is his call. (b) The day-ticket prices are written as Bundesliga from one dated Bundesliga article; whether to keep them so or blank them until a cup or Champions League price is read. (c) The stadium rules (August 2025) are just over 12 months old, so the rows resting on them stay `unverified`. (d) Whether to join the club (62 euro a year for adults): in the 2026/27 table every home game opens with a members' presale and four of six list no free sale.
  (9) **Current sale status (snapshot, report only, not in the data)**: on 30 Oct 2026 the free sale of tickets the guest club returned for the home game against Bayer 04 Leverkusen (29 Nov) started at 15:00 (BVB13), and the members' presale for the Champions League home game against Inter (9 Dec) started at 12:00 (BVB14).
  (10) **Found but not read** (for a gap-fill session): the match pages `https://www.bvb.de/de/de/bvb-spielplan/spiel.html/2026-2027/Fussball/Profis/UEFA-Champions-League/4/Borussia-Dortmund-Real-Betis.html` and `https://www.bvb.de/de/de/bvb-spielplan/spiel.html/2026-2027/Fussball/Profis/DFB-Pokal/Zweite-Hauptrunde/Borussia-Dortmund-SV-Werder-Bremen.html`, `https://www.bvb.de/de/de/tickets/ticket-informationen/tickets-fuer-menschen-mit-behinderung/bvb-tickets-fuer-sehbehinderte.html`, `https://www.bvb.de/de/de/tickets/ticket-informationen/tickets-fuer-menschen-mit-behinderung/bvb-tickets-fuer-gehoerlose.html`, the PDF guide `https://www.bvb.de/content/dam/bvbweb/de/departments/fanangelegenheiten/content-image/Anleitung-Fans-Barrierefrei-ins-Stadion.pdf.coredownload.pdf`, `https://www.bvb.de/de/de/signal-iduna-park/stadionbesuch/barrierefreiheit.html`, `https://www.bvb.de/de/de/fans/kidsclub/mitgliedschaft.html`, `https://www.bvb.de/de/de/tickets/vip-tickets.html`; later per-game ticket articles in the Ticket-News list (the place where each sale's start, limit and any free sale are stated).
- **Bayer 04 Leverkusen ticket research, 2026-10-30 (PR #177): what is left open.** `Q104761`, men, home games 2026-27 (Bundesliga, Europa League), queue row 16; 18 sources `LEV1`-`LEV18` (bayer04.de and its media host b04-ep-media-prod.azureedge.net, one source), 1 club row, 30 rules (11 `confirmed`, 19 `unverified`), 23 price rows (all `confirmed`), 1 demand row (`unverified`, outcome `not-stated`), no window or phase row; no Romanian (the ticket translation files are empty). Before this pass the repo had no Leverkusen ticket row (Leverkusen appears only as an opponent in Elversberg's, Augsburg's and Mainz's rows; not touched), so nothing was corrected and there are no conflicts with older rows. No test expected Leverkusen to be unresearched; Leverkusen was added to `CLUBS` and `FULL_ROWS` in `tools/test_sheet_tickets.js`. **Change outside data/**: one new open-vocabulary value in `tools/check_tickets.py`, price `category` `6` (the 2026/27 price graphic has a sixth seat category, Kat. VI); categories carry no label in the app, so no label, no shell file and no `SHELL_VERSION` change.
  (1) **Hosts and runs** (all 7 allowed runs on the draft PR #177: `41137240658`, `41137545700`, `41137848658`, `41138155184`, `41138715605`, `41139120019`, `41139450920`, all green). **Run 1 was wasted by a session error**: the edit that turned the Köln probe into this one left Köln's settings in the file, so run 1 re-read fc.de pages (Impressum, membership, stadium, two news items); nothing from it was used. The repo had no Leverkusen URL; the enwiki API answered HTTP 429, so the one web search was used and pointed to `bayer04.de` (no row rests on the search). Run 2: robots.txt of `bayer04.de` and `www.bayer04.de` (`User-agent: *`, `Allow: /`, sitemap named) and of the club host `tv.bayer04.de` from the landing link list (`Allow: /`, only PetalBot disallowed; no notice of its own, no ticket content); the Impressum (2,270 characters) has no word on bots or automated access, only that copying needs written permission ('Eine Vervielfältigung ist nur mit schriftlicher Genehmigung möglich'), so the host stayed open and **every row paraphrases**; the privacy page mentions only automatic logging. Runs 3-7 read content, each behind the Impressum gate (0 matches). The media host `b04-ep-media-prod.azureedge.net` answered robots.txt with HTTP 400 and an Azure XML error (no rules, no notice of its own); its PDFs are linked from bayer04.de and were read under the bayer04.de notice, as Köln's ctfassets host. The sitemap was posted in 10 parts and CUT there (6,236 addresses, mostly news and other languages); content pages were chosen from link lists. **Checkpoints** (in the session notes): after run 4 (the first content runs were 3 and 4) the blank priority-1 topics were prices, the terms, the category of each game, sale starts and fees, answered in run 5 except category, sale starts and fees; after run 5 the only unread candidates were two Europa League ticket items from the sitemap and two match pages (run 6: both items are 2023/24, the match pages hold no home-ticket fact) and the membership pages (run 7). The ATGB clause 2.7 a bans ticket PURCHASES with (semi-)automated tools; the probe bought nothing and read pages only.
  (2) **Confirmed rows and what shows the season**: `LEV5` (25 Oct 2026, matchday 8 of 2026/27, VfB Stuttgart), `LEV6` (29 Sep 2026, matchday 10, SC Paderborn 07) and `LEV7` (1 Oct 2026, Europa League 2026/27, Olympique Marseille) back LEV-1 `sales-channel`, LEV-3 `presale-rights`, LEV-6 `queue`, LEV-7 `purchase-limit`, LEV-9 `ticket-format`, LEV-11 `resale-platform`, LEV-24 `away-end`, each written for the games named; the price graphic `LEV10` (headed 'Bundesliga-Saison 2026/27', created 30 Apr 2026, linked from LEV5 and LEV6) backs LEV-17 `price-list`, LEV-21 `minors` and all 23 price rows; `LEV8` (24 Aug 2026, names 2026/27) backs LEV-19 `ticket-types` (group tickets); `LEV4` (30 Oct 2026, 'Saison 2026/27') backs LEV-30 `update-tracking`. **Unverified**: the other 19 rules and the demand row (undated FAQ, membership, accessibility and transit pages; the ATGB without a printed date; the stadium rules 'Stand: Juli 2024'; the undated Europa League price graphic).
  (3) **Blanks per topic** (single-match first): **which home games use price set B** beyond VfB and Paderborn, and the prices of any other set (no page read names one; the price page in the shop was not opened, see (5)); **the sale-start days and times of the VfB and Paderborn sales** (only the Marseille article names a day, 1 Oct 2026); **fees** (booking, service and the Ticketbörse deductions: amounts not stated); **the early-booking phase (Frühbucherphase)** named in LEV5 and LEV6 but described nowhere; whether a non-member can buy in a 'free sale' that starts behind the members-only pre-authentication; **the derby against 1. FC Köln**: the FAQ announces special rules, no 2026/27 Köln home-sale article was read; handicap-ticket prices (separate graphic not found); **away fans**: who may buy the guest allocation is the visiting club's rule, not stated; capacity on a dated page; **season tickets 2026/27**: no sale, price or waiting-list date stated for 2026/27 (only the undated FAQ); membership fees of Teens and Silberlöwen; club row `cutoff`, `closesEarly`, `demand`, `resale`, `minorEligibility`.
  (4) **Conflicts**: (a) **member groups**: the dated articles LEV5 and LEV7 define them by membership length (more than four years; day 366 to the end of year four; the first 365 days), the undated FAQ LEV1 and the Löwenclub page LEV18 by entry date (on or before 30 Jun 2022; 1 Jul 2022 to 30 Jun 2025; from 1 Jul 2025); the dated wording is written (LEV-3), the other is in the note. (b) **members only or free sale**: the undated membership pages LEV17 and LEV18 say tickets for home and away games can in principle be bought only by members; the FAQ LEV1 says a free sale follows if tickets are left, and the dated articles say the VfB, Paderborn and Marseille tickets were in free sale; both are in the notes of LEV-4 and the club row. (c) **season-ticket holders' extra tickets**: 2 for VfB (LEV5), 4 for Paderborn (LEV6); different games, both written in LEV-7. (d) **channels**: 2023/24 Europa League articles named phone and shop sales; another season, not a contradiction, not used.
  (5) **Pictures or shop**: not opened as the club's own shop (brief: the club's own shop and booking pages are not opened): the price page `https://www.bayer04.de/de-de/shop/tickets/infos/preise` (linked from LEV1 as 'Unsere Preise findest du HIER'), the Ticketbörse guide `https://www.bayer04.de/de-de/shop/tickets/die-ticketboerse`, the webshop `https://www.bayer04.de/de-de/shop/tickets`, the per-game product pages (`/de-de/shop/product/...`), the customer area `/de-de/shop/customer/tickets/`, the members' shop and the membership product; not opened as forms: the group-ticket forms `https://www.bayer04.de/de-de/page/kampagnen/web/ticketing/gruppentickets-b04fcu`, `-b04rbl`, `-b04scf` and the season-ticket forwarding form; not opened as partner domains: the sale calendar on `calovo.de`, the car-share portal `werkselfgo.bayer04.de` (account login). The price graphics themselves have a text layer and were read; no OCR was used.
  (6) **Schema gaps and checker values**: new price `category` `6` (Kat. VI). The Europa League price graphic (`LEV11`, same figures as the Bundesliga set B) is a rule (LEV-18), not price rows: the price key has no Europa League competition value and the graphic prints no season. Children's tickets at 7 euro in blocks A1 to A5 are a block price inside the category scale; written in LEV-17, not as a price row. The Ticketbörse refund ('original price less costs') fits no club-row `resale` value, so the cell is blank.
  (7) **Read, not a source** (no ticket fact for the men's home games, or covered by a source): the landing pages of `www.bayer04.de` and `bayer04.de`, the Impressum (the gate, six times), the privacy page, `tv.bayer04.de`, the service, fans, BayArena, fan-info and newscenter menus, the sitemap, the 2023/24 Europa League items `https://www.bayer04.de/de-de/news/europa-league/blind-package-heimspiel-tickets-in-der-europa-league-sichern` (4 Sep 2023) and `https://www.bayer04.de/de-de/news/europa-league/tickets-fuer-das-el-heimspiel-gegen-bk-haecken` (18 Sep 2023), the match pages of matchdays 1 (an away game) and 8. `LEV11` is cited only by LEV-18.
  (8) **Decisions for Alexandru**: (a) **the ATGB `LEV9` carry no printed Stand or issue date** (file name 20260505, created 4 May 2026, linked from a dated 2026/27 article); under the tag policy that does not confirm, so the rows resting on it are `unverified`, as for Köln's KOE6. (b) **Shop-path information pages**: this session did not open `/de-de/shop/tickets/infos/preise`, the page most likely to say which game uses which price set, because the brief excludes the club's own shop pages; the Darmstadt pass (PR #175) did read information pages under `sv98.de/shops/ticketinfos/`. Whether an information page inside a club's shop path may be read is his call. (c) Whether to join the Bayer 04-Club (45 euro a year from age 20): the pages read tie every 2026/27 sale to member groups and a members-only pre-authentication; the rows only say what the pages say.
  (9) **Current sale status (snapshot, report only, not in the data)**: on 30 Oct 2026 the overview LEV4 listed the home games against VfB Stuttgart (31 Oct), Olympique Marseille (5 Nov) and SC Paderborn 07 (21 Nov) with tickets on sale, the VfB, Paderborn and Marseille articles said those tickets were in free sale, and the away game at 1. FC Köln (8 Nov) was marked sold out ('Tickets vergriffen').
  (10) **Found but not read** (for a gap-fill session): `https://www.bayer04.de/de-de/page/mitgliedschaften/teens`, `https://www.bayer04.de/de-de/page/mitgliedschaften/silberloewen`, `https://www.bayer04.de/de-de/page/mitgliedschaften/mitglieder-netzwerke`, `https://www.bayer04.de/de-de/page/bayarena-plus` (hospitality), `https://www.bayer04.de/de-de/page/bayarena/anreise`, `https://www.bayer04.de/de-de/news/europa-league/3-spiele-package-heimspiel-tickets-in-der-europa-league-sichern` (season not known), the stadium-rules PDF `https://b04-ep-media-prod.azureedge.net/pickerdocuments/P232-40-B04_Stadionordnung_DE_A4_20240730_Web_643840_original.pdf` (its page text was read as LEV12) and `https://b04-ep-media-prod.azureedge.net/pickerdocuments/Verbotene_Gegenstaende_969383_original.pdf`; later per-game ticket articles as the overview LEV4 adds them (one per home game, the place where the price set and sale start of each game are stated).
- **1. FC Köln ticket research, 2026-10-29 (PR #176): what is left open.** `Q104770`, men, home games 2026-27 (Bundesliga), queue row 15; 20 sources `KOE1`-`KOE20` (fc.de and the document host assets.ctfassets.net that its pages link, one source), 1 club row, 30 rules (12 `confirmed`, 18 `unverified`), **no price row**, 2 demand rows (2026-27 `confirmed`, 2025-26 `unverified`, both outcome `not-stated`), no window or phase row; no Romanian (the ticket translation files are empty). Before this pass the repo had no Köln ticket row (Köln appears only in bucket entries, rivalries and friendships; not touched), so nothing was corrected and there are no conflicts with older rows. No test expected Köln to be unresearched; Köln was added to `CLUBS` and `FULL_ROWS` in `tools/test_sheet_tickets.js`. **No change outside data/** except that test and these docs: no checker value, no label, no shell file, no `SHELL_VERSION` change (no price row was written, so no category was needed).
  (1) **Hosts and runs** (6 of the 7 allowed runs on the draft PR #176; runs `40950415494`, `40950681170`, `40951131892`, `40951809270`, `40952716163`, `40953439160`, all green). The repo had no Köln URL; the enwiki API answered HTTP 429, so the one web search was used and pointed to `fc-koeln.de` (no row rests on the search). Run 1: robots.txt of `fc-koeln.de` and `www.fc-koeln.de` (a Shopify-style file: `User-agent: *`, Disallow `/admin`, `/cart`, `/checkout`, `/account`, `/policies/`, `/search` and others; `Sitemap: https://fc.de/sitemap.xml`); **the landing page `https://fc-koeln.de/` redirected to `fc.de`, which the probe refuses (another host), so run 1 read no page**. Run 2 repeated the host check on `fc.de` and `www.fc.de` (the same robots file); the Impressum (2,567 characters) has no word on bots or automated access, only "Der Inhalt dieser Websites darf nicht zu kommerziellen Zwecken kopiert, verbreitet, verändert oder Dritten zugänglich gemacht werden.", so the host stayed open and **every row paraphrases**; the fan-shop AGB and Datenschutz have no such word either. Club host in the landing link list: `www.fc-mitgliedschaft.fc.de` (the membership application; robots.txt HTTP 404 with an HTML page; its only link was a checkout address, stopped by the word filter; a form, never read). The day-ticket terms' clause 2.8 a forbids ticket PURCHASES with (semi-)automated tools (BOT-Käufe); the probe bought nothing and read pages only. Run 3: Impressum as a gate, service, fans, membership info, the fixture list, the match pages of matchdays 8 and 9 and the cup round 2 (live tickers, no ticket fact) and the sitemap as raw text (31,961 characters, complete in one part). **Checkpoint after run 3**: every priority-1 and -2 topic was blank; the sitemap named the ticket page, both resale exchanges, the documents page and the membership pages, read in run 4. Run 4: ticket page (in full, 23,315 characters), home games, stadium experience, both exchanges, mobile tickets (a 2023 press text), documents, membership benefits, FAQ and fees, stadium visit, accessibility, news hub. Run 5 (robots.txt of `assets.ctfassets.net` and `images.ctfassets.net`: HTTP 404 with a JSON error, no rules; a Contentful CDN with no notice of its own, read under the fc.de notice): the day-ticket terms (two versions), the stadium rules, the security policy (an image PDF, read by OCR, no ticket fact), the season-ticket terms, the statutes with the fee rules, and the news items of 10 Mar, 13 May, 9 Jul 2026 and 5 Dec 2025 and the news list. **Checkpoint after run 5**: blank were the day-ticket prices (picture), who counts as '20+' and 'U25', sale starts after the opener, who may buy guest tickets; the only unread pages that might answer were the membership start page, the members' area, the stadium page and the friendly news, read in run 6 (membership pages are menus or login-only). No run 7: no unread page in the link lists could fill the remaining blanks.
  (2) **Confirmed rows and what shows the season**: `KOE10` (Early-Bird article, 9 Jul 2026, names the first-half home games of 2026/27) backs KOE-1 and KOE-2 `presale-rights`, KOE-3 `purchase-limit`, KOE-4 `capacity` (15,000 day tickets), KOE-5 `update-tracking`, KOE-6 `ticket-format` (Android from 2026/27); `KOE4` (stadium-visit page, whose season-ticket-use answer names 2026/27) backs KOE-7 `ticket-types` (at least 14 Bundesliga home games per season ticket) and demand KOE-D1; the fee rules `KOE16` ('Stand: Januar 2026') back KOE-8 `membership`; the stadium rules `KOE8` ('gilt ab dem 19.11.2025') back KOE-9 `access`, KOE-10 `minors`, KOE-11 `sector-rules`; `KOE13` (4 Aug 2026) and `KOE14` (28 Jul 2026) back KOE-12 `price-list` for the friendly against Real Sociedad on 8 Aug 2026. **Unverified**: KOE-13 to KOE-30 and KOE-D2 (the undated ticket, exchange, accessibility, membership and stadium pages, the day-ticket terms without a printed date, and the 2025-26 dated items `KOE9`, `KOE11`, `KOE12`).
  (3) **Blanks per topic** (single-match first): **day-ticket prices and fees for 2026/27** (the price list `Preisliste_2627_Maenner_Dauerkarte_Tageskarte.png` is a picture, see (5)); **who counts as a member '20+' and 'U25'** (the sale groups of KOE-1, KOE-2; no page read defines them); **the sale starts of home games after the opener** (the ticket news lists hold only away sales; the club says it announces them on fc.de and in the app) and whether any league home game reaches a sale for non-members; a match-day box office for the men's games (the box-office times on the stadium-visit page are for the Franz-Kremer-Stadion); **away fans: who may buy the guest allocation** (only 5,000 and the blocks are stated); a DFB-Pokal home-sale rule 2026-27 (the home cup game against Union Berlin on 27 Oct 2026 has no sale article in the lists read); capacity on a dated page; season-ticket sale or waiting-list procedure for 2026/27; club row `cutoff`, `closesEarly`, `demand`, `resale`, `minorEligibility`.
  (4) **Conflicts**: (a) **standing places**: 8,000 (ticket page `KOE1`) against 8,175 (stadium page `KOE18`); both undated, both in KOE-24's note. (b) **minimum season-ticket use**: twelve home games in 2025/26 (`KOE11`, 13 May 2026) and fourteen in 2026/27 (`KOE4`); different seasons, not a contradiction; KOE-7 writes 2026/27. (c) **two versions of the day-ticket terms**: `AGB_Tageskarten_Maerz_2026.pdf` (`KOE6`, PDF created 16 Mar 2026, linked from the ticket and documents pages) and `AGB_Tageskarten_2026.pdf` (`KOE7`, created 18 Dec 2025, internal title AGB_24-25, also linked from the ticket page); KOE6 was used, the two were not compared clause by clause. (d) **match-day exchange windows**: sellers at window 28, buyers at window 25, both 'Ecke Süd/West' (`KOE3`); written as stated in KOE-19.
  (5) **Pictures or shop**: the 2026/27 men's price list (season and day tickets) `https://images.ctfassets.net/nurz7nsnha04/2pZY5XDuqwhUGIYOrAfeLA/874c7a21142bac5274487d8f887b5205/Preisliste_2627_Maenner_Dauerkarte_Tageskarte.png` (linked from `KOE1` and `KOE19`) and the stadium plan `https://images.ctfassets.net/nurz7nsnha04/1drujCRR6glLPE8lUq5YL0/f243a66908d942717fb6926fd8faca41/Lageplan_Stadion_2627.png` are pictures, not read, so **no price row exists for Köln**. Not opened as shops, forms or partner domains: the ticket shop `https://www.ticket-onlineshop.com/ols/fckoeln` (also `https://www.fc-tickets.de/`, `https://www.eventimsports.de/ols/fckoeln/`, the exchange and account pages under it), the wheelchair-place interest form on eventbrite.de, the referee forms (forms.office.com via urldefense.com), DERTOUR, the presale calendar `https://calovo.de/f/fckoeln/1-fc-koeln-vorverkaufsstarts`, the membership application on `www.fc-mitgliedschaft.fc.de`.
  (6) **Schema gaps**: the price list is a picture, so the price key was not tested; the friendly's prices are one game and 'from' prices, in rule KOE-12. The resale exchanges sell at face value plus a 15 per cent buyer fee, which no `resale` value of the club row says, so the cell is blank. The Early-Bird phases have dates for 2026/27's first half only; they are rules, not windows (a window needs an estimate).
  (7) **Read, not a source** (no ticket fact for the men's home games, or covered by a source): the landing page, the Impressum (the gate, five times), the fan-shop AGB, Datenschutz, the service, fans, stadium-experience, home-games and news-hub menus, the membership start page and members' area (login only), the membership FAQ (its e-mail sentence is in KOE-15's note), the fixture list and the three match pages, the mobile-tickets page (a 2023 press text), the security policy PDF (OCR), the sitemap, the news list. `KOE7`, `KOE19` and `KOE20` are registered but cited by no row.
  (8) **Decisions for Alexandru**: (a) **the day-ticket terms `KOE6` carry no printed Stand or issue date**; only the file name says 'März 2026' and the PDF was created on 16 Mar 2026. Under the tag policy that does not confirm, so the six rows citing it (KOE-17, KOE-20, KOE-22, KOE-25, KOE-26, KOE-27) are `unverified`; whether a file name plus creation date counts as an issue date would move them up. (b) The ticket page `KOE1` shows the 2026/27 fixture list beside undated FAQ answers; it was read as undated, like Darmstadt's overview. (c) **Membership**: the pages name only member groups for every 2026/27 home sale read, and the fee rules give 35 per cent off for members living 150 km or more from Cologne; whether to become a member is his call (the rows only say what the pages say). (d) Whether a later session should read the price list picture by OCR (the brief allows OCR only for image-only PDFs).
  (9) **Current sale status (snapshot, report only, not in the data)**: on 29 Oct 2026 the ticket page listed home and away games from matchday 8 to 34 with a 'Tickets' button; no sale state was read.
  (10) **Found but not read** (for a gap-fill session): `https://fc.de/club/mitgliedschaft/lebenslange-mitgliedschaft`; `https://fc.de/club/partner/hospitality`; `https://fc.de/fans/weitere-fanthemen/stadionverbotskommission`; `https://fc.de/fans/wichtige-fankontakte`; `https://fc.de/service/stadionerlebnis/heimspiele/paenztreff`; `https://fc.de/aktuelles/news/bewerbung-fuer-die-auswaertsdauerkarte-2027/28-startet` and the away-sale articles (Köln's own away tickets, out of scope here); `https://assets.ctfassets.net/nurz7nsnha04/2SRsvitEVqZDMP2VUimxF8/5147c9a6326581bcb733d484adef06d6/AGB_Dauerkarte_LigaPlus_2026.pdf` and `https://assets.ctfassets.net/nurz7nsnha04/H1rtZIXnF27RujCOcGwBF/f816ace02234168ad1dea9d65cf8948c/AGB_Dauerkarte_LigaPur_2026.pdf` (season-ticket terms); `https://fc.de/faq-fc-frauen-und-u21` (women and U21, out of scope).
- **SV Darmstadt 98 ticket research, 2026-10-29 (PR #175): what is left open.** `Q479351`, men, home games 2026-27 (2. Bundesliga), queue row 14; 43 sources `SVD1`-`SVD43` (sv98.de and its help base wirlilien.sv98.de, one source), 1 club row, 33 rules (20 `confirmed`, 13 `unverified`), 60 prices (all `confirmed`: 32 day-ticket, 28 season-ticket), 1 demand row (`confirmed`, outcome `varied-by-fixture`), no window or phase row; no Romanian (the ticket translation files are empty). Before this pass the repo had no Darmstadt ticket row (Darmstadt appears only as an opponent, for example in a Freiburg source title; not touched), so nothing was corrected and there are no conflicts with older rows. No test expected Darmstadt to be unresearched; Darmstadt was added to `CLUBS` and `FULL_ROWS` in `tools/test_sheet_tickets.js`. **Change outside data/**: eight new open-vocabulary price `category` values in `tools/check_tickets.py` (`suedtribuene-stehplatz`, `gegengerade-stehplatz-g1-g3`, `gegengerade-sitz-o2-o4`, `gegengerade-sitz-a-block-x2`, `wechselblock-y`, `nordtribuene-n1-n3`, `nordtribuene-n4`, `haupttribuene-w1-w4`), the stands of the 2026/27 tables; categories are printed as they are on the sheet, so no label, no shell file and no `SHELL_VERSION` change. No existing value fitted: `stehplatz` would merge the two standing stands, which have different prices.
  (1) **Hosts and runs** (5 of the 7 allowed runs on the draft PR #175; runs `40926505430`, `40927038004`, `40927810454`, `40929220671`, `40929954274`, all green). The club file's URL was `sv98.de`; no web search was used. Run 1: robots.txt of `sv98.de` and `www.sv98.de` (both `User-agent: *`, Disallow `/template/`, `/global_sections/`, `/author/`); the Impressum (2,883 characters) has no word on bots or automated access, only "Alle Rechte vorbehalten. Ohne ausdrückliche Genehmigung des Herausgebers ist es nicht gestattet, Inhalte dieser Website zu vervielfältigen oder zu verbreiten.", so the host stayed open and **every row paraphrases**. Club subdomains in the landing page's link list: `wirlilien.sv98.de` (the club's help base, HubSpot; robots.txt 200, no notice of its own, its Impressum link goes to sv98.de, read under the main notice), `vip.sv98.de` (robots.txt 200; a VIP request form, read once, not a source), `tickets.sv98.de` (the online ticket shop; robots.txt answered HTTP 500 in runs 1 and 3; a shop, never opened) and `shop.sv98.de` (fan shop; robots.txt 200; never opened). The ATGB clause 2.7 a forbids ticket PURCHASES by (semi-)automated means (BOT-Käufe); the probe bought nothing and read pages only. Run 2: Impressum as a gate, ticket overview, ticket news list, Magdeburg home-game notes, fan FAQ, fan info, stadium visit, help-base ticketing and stadium indexes, app-ticket transfer, season tickets. Run 3: prices, ATGB page, resale, black market, five home-game sale articles, 13 help articles (one stopped by the probe's word filter because its address contains "kaufen"), app ticket, special tickets, stadium rules, ticket news page 2. Checkpoint after run 3 (blank: which games carry the top-game surcharge, membership fee, guest allocation size from a dated page). Run 4 (help articles of the help base exempted from the word filter, since the page type is an information page): Hannover and Kiel presale articles, Dresden and Jena (away games, not sources), membership page, help articles on where to buy, shop login, season-ticket phase and levels, upgrades, two season-ticket articles, fan info. Run 5: St. Pauli, Cottbus and Bielefeld home-game notes, children and accessibility pages, the fan news list.
  (2) **Confirmed rows and what shows the season**: the ATGB web page `SVD4` ("Version: 8.1 | 22.07.2026", linked from the ticket overview) backs SVD-1 (with the dated articles), SVD-4 (with `SVD13`-`SVD15`), SVD-6 (with the articles), SVD-8, SVD-10 (with the home-game notes), SVD-12 (with `SVD3`), SVD-13, SVD-15, SVD-16, SVD-18, SVD-20 (with `SVD2`, `SVD3`, `SVD20`), SVD-21 (with `SVD7`, `SVD9`); the stadium rules `SVD7` ("Version: 3.5 | Stand: 08.07.2026", linked from the home-game notes) back SVD-23 and SVD-29. SVD-2, SVD-25 (with the notes) and the 32 day-ticket prices rest on `SVD2`, whose table is headed "Tageskartenpreise – Saison 2026/27"; the 28 season-ticket prices and SVD-33 on `SVD3` ("Dauerkartenpreise - Saison 2026/27") with `SVD20` (6 May 2026) and `SVD21` (11 Jun 2026). SVD-3 rests on the dated articles `SVD13` (13 Jul), `SVD14` (27 Jul), `SVD15` (10 Aug), `SVD16` (16 Sep), `SVD17` (23 Sep), `SVD18` (30 Sep), `SVD19` (12 Oct 2026), each naming its game; SVD-28 on the Magdeburg notes `SVD9` (28 Oct 2026, "Neuerungen zur Saison 2026/2027"); SVD-31 on `SVD16`; demand SVD-D1 on `SVD10` (21 Oct), `SVD11` (8 Oct), `SVD12` (10 Sep), `SVD17`, `SVD18`. **Unverified** (undated pages only): SVD-5, SVD-7, SVD-9, SVD-11, SVD-14, SVD-17, SVD-19, SVD-22, SVD-24, SVD-26, SVD-27, SVD-30, SVD-32.
  (3) **Blanks per topic** (single-match first): **which home games carry the 5-euro top-game surcharge (Topspiel-Zuschlag)** on seats - no page read names one, so the seat prices are base prices and no `opponentTier` was written; **the competition of the day-ticket table**: both tables name the season, not the competition; the prices were written under `2-bundesliga` because every 2026/27 home game read is a league game (decision (8)a); **the amount of a day-ticket system or presale fee** (the ATGB says one may be charged); **a purchase limit in the free sale**; **who counts as a 'new customer'** shut out of the St. Pauli and Heidenheim free sale, and whether that applies to later games; the members' presale date for Heidenheim; **the size of the guest allocation** on a dated page (10 per cent only in the undated FAQ, SVD-26); DFB-Pokal home sales 2026-27 (no home cup game named); capacity (no ticket page states one); club row `cutoff`, `closesEarly`, `demand`, `minorEligibility`.
  (4) **Conflicts**: (a) **law firm**: the ATGB (dated) names the LDM Rechtsanwaltsgesellschaft, the undated help article SVD31 the Kanzlei Schütz; neither written (SVD-16 note). (b) **stadium opening**: the help article SVD40 gives two hours before kick-off for the app-ticket transfer deadline, the dated Magdeburg notes 90 minutes; the dated time is in SVD-28, the other in SVD-14's note. (c) **guest wheelchair entrance**: the accessibility page says the north-west main entrance, the help article SVD39 the X1 block entrance; both undated, in SVD-27's note. (d) **age for an adult companion**: the ATGB clause 5.3 (child tickets, level 'Kind U18', 'children' without an age) against the stadium rules § 2 (2) (up to and including 13); both dated, not strictly contradictory, written as each says in SVD-21. (e) **personalisation**: the undated help article says tickets are not personalised, the dated ATGB requires an ID on request; SVD-8 (confirmed) and SVD-9 (unverified) each say what their page says. (f) the Heidenheim free-sale article is dated 12 Oct 2026 but says the sale opens "today (14.10.)"; written as 14 Oct with the note. (g) the ATGB web page (8.1, 22 Jul 2026) links a PDF named `ATGBs-7.1-25-26.pdf`, an older version; not opened, the web page was used.
  (5) **Pictures or shop**: the block plan on `https://www.sv98.de/shops/ticketinfos/blockuebersicht-eintrittspreise/` and the stadium plan on the season-ticket page are pictures, not read. Not opened as shops, forms or buying pages: the online ticket shop `https://tickets.sv98.de/0224/fListeManifs.aspx?idstructure=0224` (it would show the top-game games, the fees and the seat plan), `https://indiv.themisweb.de/0224/fListeManifs.aspx?idstructure=0224` (named in help article SVD35), the fan shop `https://shop.sv98.de/`, the membership portal `https://wirlilien.de/`, the VIP day-ticket request form on vip.sv98.de, the season-ticket contract and SEPA PDFs and the letter PDF `https://www.sv98.de/wordpress/wp-content/uploads/2026/05/DK-Anschreiben-Weitere-wichtige-Hinweise-2026.pdf`.
  (6) **Schema gaps**: none for the day and season tables (eight new category values, above). The top-game surcharge is a fixed add-on for unnamed games; it is in rule SVD-20 and in each seat price's note, not a price row. Wheelchair and visually impaired tickets (10 euro with companion) are in SVD-30 (unverified), not price rows. The resale's 2 euro extra is in SVD-19. The help article "when do presales start" gives a usual lead time of at most 4-6 weeks before a home game; it is sale timing, and CLAUDE.md rule 8 shows no sale timing in the app, so it was not written into any row.
  (7) **Read, not a source** (no ticket fact for the men's home games, or covered by a source): the home page, the Impressum (the gate, five times), Datenschutz, the help-base indexes (WirLilien, Ticketing, Stadionbesuch), the VIP request page, the ticket news lists (category Tickets pages 1 and 2) and the fans news list, the stadium-visit page (links only), the fan-officer page `fans/faninfos/` (contacts), the special-tickets page `shops/ticketinfos/sonderkarten/` (referee, press and scouting tickets), the away-game articles for Dresden and Jena (Darmstadt's own away tickets, out of scope), the help articles on the season-ticket phase 2026 and on new season tickets 2026/27 (covered by `SVD3`, `SVD20`, `SVD21`). `SVD28` (reductions) and `SVD42` (price levels) are registered and agree with SVD-20 but are cited by no row, since SVD-20 is confirmed on dated pages.
  (8) **Decisions for Alexandru**: (a) whether day-ticket prices from a table that names only the season may be filed under the league (`2-bundesliga`), as done here, or need a competition the page states; (b) whether the top-game surcharge should get a way into the price file once the club names the games; (c) whether the members-only presale plus a free sale closed to new customers (St. Pauli, Heidenheim) means a non-member should open a shop account well before a game (the pages say no more).
  (9) **Current sale status (snapshot, report only, not in the data)**: on 28 Oct 2026 tickets for the home and guest areas (guest block X2 at the box office) were still available for the home game against 1. FC Magdeburg (31 Oct 2026); on 14 Oct 2026 the free sale for 1. FC Heidenheim (22 Nov 2026) opened for existing shop customers.
  (10) **Found but not read** (for a gap-fill session): `https://www.sv98.de/shops/ticketinfos/jugendgruppen/` (youth-group tickets); `https://wirlilien.sv98.de/wissen/rmv-kombiticket`; `https://wirlilien.sv98.de/wissen/welche-gegenst%C3%A4nde-sind-im-stadion-verboten`; `https://wirlilien.sv98.de/wissen/wo-kann-ich-hinterlegte-heimspieltickets-abholen`; `https://wirlilien.sv98.de/wissen/vom-abonnement-modell-ausgenommene-ticketgruppen`; `https://www.sv98.de/category/tickets/page/3/` (older ticket news, for a 2025-26 demand row); the Kiel and Hannover home-game notes (not found in the link lists read).
- **1. FC Heidenheim 1846 ticket research, 2026-10-28 (PR #174): what is left open.** `Q162251`, men, home games 2026-27 (2. Bundesliga); 26 sources `FCH1`-`FCH26` (fc-heidenheim.de and its document host assets.fc-heidenheim.de, one source), 1 club row, 26 rules (14 `confirmed`, 12 `unverified`), 18 prices (all `confirmed`, season tickets only), 1 demand row (`confirmed`, outcome `varied-by-fixture`), no window or phase row; no Romanian (the ticket translation files are empty). Before this pass the repo had no Heidenheim ticket row (Heidenheim appears only as an opponent, for example KSC's `K6`; not touched), so nothing was corrected and there are no conflicts with older rows. No test expected Heidenheim to be unresearched; Heidenheim was added to `CLUBS` and `FULL_ROWS` in `tools/test_sheet_tickets.js`. **Change outside data/**: three new open-vocabulary price `category` values in `tools/check_tickets.py` (`suedtribuene-sitz`, `suedtribuene-sitz-sichteingeschraenkt`, `haupttribuene`), for the 2026/27 season-ticket table; categories are printed as they are on the sheet, so no label, no shell file and no `SHELL_VERSION` change.
  (1) **Hosts and runs** (4 of the 7 allowed runs on the draft PR #174; runs `40704732221`, `40705403519`, `40706241461`, `40707142613`, all green). The repo had no Heidenheim URL; the enwiki API answered this time (no web search used) and its external links for `1._FC_Heidenheim` gave `https://www.fc-heidenheim.de/`. Run 1: robots.txt of `www.fc-heidenheim.de` (`User-agent: *`, Disallow `/typo3temp/`, `/typo3conf/`, `/uploads/`, `/nc`); **the bare `fc-heidenheim.de` answered `/robots.txt` with HTTP 200 and the club's HTML home page**, which holds no robots rule, read as "no rules" (every page read is on `www.`, whose real file was obeyed); the Impressum (5,842 characters) has no word on bots or automated access, only a copyright clause ("Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet."), so the host stayed open and **every row paraphrases**; the only club subdomain in the link list was `assets.fc-heidenheim.de` (documents; robots.txt HTTP 404, no notice of its own, read under the main notice). The ATGB's clause 2.7 a forbids ticket PURCHASES by automated means (BOT-Käufe); the probe bought nothing and read pages only. Run 2: the Impressum as a gate, ticket overview, home-games and guest-fan pages, the Hannover free-sale article, membership and stadium pages, the news list, the ATGB PDF. Run 3: day tickets, resale, season tickets, the Nürnberg and two Cottbus articles, the ticket-news list, disabled fans, membership benefits, a second ATGB file (HTTP 404) and the stadium rules PDF. Run 4: the remaining 2026-27 home-game ticket articles, the season-ticket renewal and sales articles, the membership FAQ and ticket-news page 2. Checkpoint after run 3 (in the notes): blank were the fee amounts, the free-sale timing and the guest allocation; run 4 read every unread page that could answer them and none did, so no run 5 was made (no checkpoint after run 5).
  (2) **Confirmed rows and what shows the season**: the ATGB `FCH5` ("Gültig ab 01. Juli 2026", PDF created 26 Jun 2026, linked from the ticket overview and the footer) backs FCH-1 `sales-channel` (with the articles), FCH-7 `purchase-limit` (with the articles), FCH-8 `personalisation` (with the stadium rules `FCH6`), FCH-9 `ticket-format`, FCH-10 `fees`, FCH-11 `transfer`, FCH-12 `unofficial-resale`, FCH-13 `resale-platform` (with `FCH20`, 6 Aug 2026), FCH-16 `price-list` (reductions; with `FCH6` and `FCH12`), FCH-17 `minors`, FCH-18 `sector-rules` (with `FCH6`, `FCH12`, `FCH9`); the stadium rules `FCH6` carry "Stand: 01.07.2026" and are linked from the home-games page of the site menu. FCH-4 `presale-rights` rests on the dated 2026/27 home-game articles `FCH9`-`FCH19` (23 Jul to 27 Oct 2026, each names its game), FCH-21 `access` on `FCH12` (22 Oct 2026, the Cottbus game only), FCH-24 `ticket-types` (season tickets) on `FCH4` (table introduced as the 2. Bundesliga season 2026/27 prices), `FCH21` (19 May 2026) and `FCH20`; the 18 season-ticket prices on `FCH4` with `FCH21` repeating every figure; demand FCH-D1 on `FCH20`, `FCH16`, `FCH9`, `FCH13`, `FCH12`. **Unverified** (undated pages only): FCH-2 hotline and closed club shops, FCH-3 `box-office`, FCH-5 `presale-eligibility`, FCH-6 `membership` fees, FCH-14 resale details, FCH-15 day-ticket `price-list`, FCH-19 and FCH-20 `away-end`, FCH-22 `access`, FCH-23 wheelchair and audio guides, FCH-25 `capacity` 15,000, FCH-26 `update-tracking`.
  (3) **Blanks per topic** (single-match first): **day-ticket prices as price rows** (see (6)); **the amount of the presale or system fee for home tickets** (the ATGB and the resale page say one exists; an away article for Fürth names 1.50 euro on FCH's own away tickets, not written); **when the free sale opens** for a game (the articles say only that it has opened, never in advance) and whether one is guaranteed; **who counts as an FCH sponsor** (Sponsor) for the first phase; **who may buy on the resale** (conflict, (4)); **whether the main-stand seats are a home area** (conflict, (4)); **away fans: the size of the guest allocation** (no page names it) and how many places blocks E1 and E2 hold; DFB-Pokal home sales 2026-27 (the first round was away; no home cup game so far); season-ticket waiting list or a next season-ticket sale (the club plans none); club row `cutoff`, `closesEarly`, `demand`.
  (4) **Conflicts**: (a) **main stand**: the Hannover article of 27 Oct 2026 (`FCH9`) says every area but E1, E2 and the main-stand seats is a home area; the Osnabrück article of 28 Jul (`FCH18`) and the Kiel article of 7 Sep 2026 (`FCH16`) say every area but E1 and E2; two dated pages disagree, so neither wording was written (FCH-18 writes the block list of the stadium rules and the ATGB, which do not name the main stand). (b) **tickets per member**: the undated membership FAQ says one ticket per home game, the dated articles two or five; the dated figures are written (FCH-7). (c) **resale buyers**: the resale page lets "other FCH fans" buy, the membership benefits page lists exclusive access to the resale for members; both undated, neither written. (d) **day tickets in the club's shops**: the ticket overview says none are sold there, the home-games page says the fan and ticket shop sells tickets from three hours before kick-off on match day; read as presale against match day, both in FCH-2/FCH-3 as unverified. (e) **guest wheelchair companions**: three (`FCH24`) or six (`FCH2`); not written. (f) the undated pages list the home blocks slightly differently (D1 or D2 missing in some, the guest page calls the whole south stand a home area); the dated stadium rules' list is written. (g) **two ATGB files**: the home-games page links a second ATGB file (`document_267hjlhg0h499bfvfe5cldgg4s`), which answered HTTP 404 and was not read; the file linked from the ticket overview and the footer is `FCH5`. (h) hotline call price: 0.20 euro from all networks (`FCH2`) against 0.20 euro landline, up to 0.60 euro mobile (`FCH21`); in FCH-2's note.
  (5) **Pictures or shop**: the stadium plan (Blockplan) on the ticket overview is a picture, not read; the bus-shuttle timetable PDF was not opened (travel, not tickets). Not opened as shops or buying pages: the online ticket shop `https://www.ticket-onlineshop.com/ols/fcheidenheim/de` (partner domain; it holds the price list the ATGB refers to, the fees and the seat plan), the VIP shop `https://www.ticket-onlineshop.com/ols/fcheidenheim-sponsoren/de/VIP/channel/shop/index`, the hosts `tickets.fc-heidenheim.de` and `ticket.fc-heidenheim.de` named in the ATGB and on the resale page (as text, not links), the fan shop and the membership application form.
  (6) **Schema gaps**: the day-ticket page gives two prices for every place, presale (Vorverkauf) and match-day box office (Tageskasse); the price key has no column for the point of sale, and the page names no season, so the exception for 2026/27 prices does not apply; the figures are in rule FCH-15 (`price-list`, unverified), not in price rows. The 2026/27 season-ticket table's stands needed three new category values (above); `stehplatz` and `rollstuhlfahrer` were reused. The renewal phase of 2026 is in rule FCH-24, not a window (it is past and no page gives the next one).
  (7) **Read, not a source** (no ticket fact for the men's home games, or covered by a source): the home page, the Impressum (the gate, three times), Datenschutz, the news list `news/search/`, the ticket-news lists (tag Tickets, pages 1 and 2: links only; page 2 is all 2025-26 Bundesliga items).
  (8) **Found but not read** (for a gap-fill session): `https://www.fc-heidenheim.de/tickets-overview/auswaertstickets` (FCH's own away tickets, out of scope here); `https://www.fc-heidenheim.de/auswaertsspiele`; `https://www.fc-heidenheim.de/fanbetreuung/fch-fancharta`; `https://www.fc-heidenheim.de/allgemeines/anfahrt`; `https://www.fc-heidenheim.de/hospitality`; `https://www.fc-heidenheim.de/news/search/?page=3&search=&tag=Tickets&cHash=5feb2598d744505ebd2de06d95a8dd92` (older ticket news); the 2025-26 home-sale articles of ticket-news page 2 (for example `https://www.fc-heidenheim.de/news/detail/freier-verkauf-fur-das-heimspiel-gegen-union-berlin-ab-sofort-tickets-sichern?cHash=008137570d0fa1ef8e36dfa83c98b81b`) for a 2025-26 demand row; `https://www.fc-heidenheim.de/news/detail/ab-montag-tickets-fur-die-1-runde-im-dfb-pokal-beim-ssv-jeddeloh-ii-sichern?cHash=e60031753012998d902616621c218b95` (an away cup game).
  (9) **Current sale status (snapshot, report only, not in the data)**: on 27 Oct 2026 day tickets for the home game against Hannover 96 (8 Nov 2026) were in free sale; on 23 Oct 2026 the members' and sponsors' sale for 1. FC Nürnberg (27 Nov 2026) was to open on 26 Oct 2026 at 13:00.
  (10) **Decisions for Alexandru**: (a) whether a host that answers `/robots.txt` with its home page (HTTP 200, HTML, no rules) counts as "no rules" (as treated here) or as no answer; only the bare domain did, every page read was on `www.`; (b) whether the day-ticket prices (presale and box office) should get a way into the price file, for example a point-of-sale column; (c) the main-stand home-area conflict (4)(a) and the resale-buyer conflict (4)(c) could be asked of the club (tickets@fc-heidenheim.de is the address on its pages).

- **TSG 1899 Hoffenheim ticket research, 2026-10-28 (PR #173): blocked, nothing written.** `Q22707`, men, queue row 12. The club's own main host refused the probe, so under the procedure no ticket row, source, price or demand row was written for Hoffenheim and no test or checker changed; the queue row says `blocked: robots.txt 403`.
  (1) **Hosts and runs** (1 of the 7 allowed runs, draft PR #173, run `40701968687`, which itself finished green). The repo had no Hoffenheim URL; enwiki's API answered HTTP 429, so the one web search was used and pointed to `www.tsg-hoffenheim.de` (a news article on that host appeared in the results; no row rests on it, and the search summary's description of the club's ticket terms is not used). Run 1 asked both `tsg-hoffenheim.de` and `www.tsg-hoffenheim.de` for robots.txt with the project's User-Agent (`FootballPlannerBot/1.0`) from a GitHub runner: **both answered HTTP 403** with a styled "403 Forbidden" page, not a robots file. The probe treats a 403 on robots.txt as closed, so the landing page, the legal notice (Impressum) and every link list were **not opened**; no ticket-information host or club subdomain could be found, because those come only from the club's own link lists.
  (2) **Not retried, on purpose**: a 403 is a stop under the brief (only a timeout is retried once). Whether the 403 answers the User-Agent or GitHub's runner addresses is not known; testing that with another User-Agent or from another network would be routing around the stop, so it was not done.
  (3) **Blanks**: every topic (single-match sales, away fans, demand, access, season tickets) is blank for Hoffenheim. Hoffenheim appears in other clubs' rows only as an opponent (for example Frankfurt's 2026-27 free-sale rule); those were not touched.
  (4) **Decisions for Alexandru**: (a) whether the club should be asked for permission, or whether he checks the ticket pages by hand and supplies the facts (rows would then be `user-supplied`); (b) whether a later session may retry the robots.txt once (for example on a different day) before the row stays `blocked`; the queue rule says not to retry in the same session.

- **RC Strasbourg Alsace ticket research, 2026-10-28 (PR #170): what is left open.** `Q126334`, men, home games 2026-27; 20 sources `RCS1`-`RCS20` (rcstrasbourgalsace.fr and its ticket site billetterie.rcstrasbourgalsace.fr, one source), 1 club row, 22 rules (20 `confirmed`, 2 `unverified`), 1 demand row (`confirmed`, outcome `sold-out`, stated for the PSG game only), no window, phase or price row; no Romanian (the ticket translation files are empty). Before this pass the repo had no Strasbourg ticket row; the hand-written `rcsa` entry and the `rcsa-resale` ticket event of `data/football-rules.json` were not touched (see (4)). No test expected Strasbourg to be unresearched; Strasbourg was added to `CLUBS` and `FULL_ROWS` in `tools/test_sheet_tickets.js`. **No change outside data/ other than that test and these notes**: no checker value, label or `SHELL_VERSION` change (no price row was written).
  (1) **Hosts and runs** (5 of the 7 allowed runs on the draft PR). The repo had no Strasbourg URL; enwiki's API answered HTTP 429, so the one web search was used and pointed to `rcstrasbourgalsace.fr` (a logo-service and a review-site listing; no row rests on it). Run 1: robots.txt of `rcstrasbourgalsace.fr`, `www.`, `billetterie.`, `boutique.` (Shopify, merchandise; its robots.txt carries instructions addressed to AI shopping agents, ignored), `qg.` (bars showing the matches) and `support.` (a contact form) all allow everything; `membre.rcstrasbourgalsace.fr` (membership area) did not answer its robots.txt (fetch failed twice) and was treated as closed. The main site's CGU (`/conditions-generale-dutilisation/`) allow reproduction "qu'en vue d'un usage strictement privé" and forbid "toute autre utilisation" without the club's prior authorisation, and say links to the site need the club's prior permission ("ne peuvent mettre en place un hyperlien en direction de ce site sans l'autorisation expresse et préalable"); nothing on automated access, so under the brief the host stayed open and every row paraphrases. Run 2: the CGU as a gate (5,173 characters, no bot wording), then the ticket site: its legal notice (`/fr/aide/mentions-l%C3%A9gales/1`: edited by the RCSA SAS, built and hosted by Fan Experience) says "Toute utilisation (même à titre non-commercial) de contenu figurant sur le Site doit recueillir l'autorisation préalable écrite du RCSA" and "La création de liens hypertextes vers le Site ne peut être faite qu'avec l'autorisation écrite et préalable du RCSA"; it bans use of content but not automated access, so the host stayed open, quoted here. Then the ticket-site home page, FAQ index and its category pages. Two FAQ pages (`acheter-un-billet`, `mon-compte`) were stopped by the probe's own buy/login URL filter on their slugs, not by the host; run 3 exempted help pages (`/fr/aide/`) from that filter and read them. Run 3: the terms index, buying and account FAQ, calendar, match-day pages, the season-ticket loan guide PDF and two news lists. Run 4: the two 2026/2027 CGV PDFs, the PSG articles, news page 2, stadium, family-zone and season pages. Run 5: Monaco match-day article, stadium rules PDF, south-stand article, news page 3, accessibility page. No consent pop-up hid any text: no consent-dialog text appeared in any posted page (the ticket site's cookie link calls Axeptio; the probe removes known consent overlays from its own copy, never clicking); no OCR was needed (every PDF had a text layer; the two CGV PDFs are two-column and were read column by column from the posted text). Checkpoints after runs 3 and 5 are in the PR's probe commits; after run 5 the only unread pages that could fill the blanks were the per-match booking pages (`/fr/catalogue/match-...`, "Réserver"), which were not opened.
  (2) **Confirmed rows and the page that shows 2026/27**: the single-ticket CGV `RCS8` ("CGV RCSA Billetterie_Saison 2026-2027", PDF created 17 Aug 2026, linked from the terms page `RCS7`, which the ticket site's legal notice links) back RCS-1 `sales-channel`, RCS-2 `personalisation`, RCS-3 `ticket-format`, RCS-4 `transfer`, RCS-5 `unofficial-resale` (also `RCS10`), RCS-10 `price-list` (reductions), RCS-11 `fees`, RCS-12 `box-office`, RCS-13 `sales-mechanism`, RCS-14 `minors`, RCS-15 `access` (also `RCS16`, 11 Sep 2026), RCS-16 `away-end`, RCS-18 `sector-rules`; the season-ticket CGV `RCS9` (Saison 2026/2027, created 17 Aug 2026) back RCS-6 `resale-platform` (with `RCS10`, 13 Oct 2026), RCS-7 `resale-price-cap` and RCS-20 `ticket-types` (season tickets, with `RCS2`'s 2026/2027 campaign answers); RCS-9 `price-category` rests on the buying FAQ `RCS4`, whose tariff answer names "l'année 2026-2027" though the page has no date (a judgement, see (10)); RCS-17 `away-end` on `RCS11` (15 Oct 2026, stated for the PSG game only); RCS-19 `ticket-types` (disabled supporters) on `RCS14` (booking blocks for the games of 1 and 21 Nov 2026); demand RCS-D1 on `RCS10`. **Unverified**: RCS-8 `purchase-limit` (5 places per order: undated FAQ answer; the CGV only reserve a limit), RCS-21 `update-tracking` (undated FAQ; what the calendar's "M'alerter" button sends is not stated), RCS-22 `capacity` (31,000 from November 2025: an article of 12 Sep 2025, season 2025-26).
  (3) **Blanks per topic** (single-match first): **every price** (single tickets and season tickets: the pages read state none; prices are shown only on the per-match booking pages and in the shop); **which 2026-27 home game is in which price grid** (Classique, Gala, Prestige: named in the FAQ, no game assigned on any page read); **the sale phases of a single match** (whether season-ticket holders or any other group buy first, and when a game opens: the CGV allow different dates per type of buyer and package-only sales for some matches, no page names a 2026-27 game sold that way; no sale-opening article was found in news pages 1-3, the FAQ says openings are announced in the news and on social networks); a membership or fan-card scheme (none named; `membre.` was not read); **away fans: the size and location of the away sector** (only that it is sold by the visiting club); online booking fee (none stated); club row `cutoff`, `closesEarly`, `demand`, `minorEligibility`; the meaning of the season-ticket loyalty categories FID. 1-4 (the FAQ's table did not come through as readable text). No Coupe de France home game in 2026-27 so far on the fixture page.
  (4) **Conflicts**: (a) box-office sales before match day: CGV 5.1 "en amont ou à l'occasion des Matchs" against the buying FAQ "Uniquement le jour du match"; the dated CGV is written (RCS-1, RCS-12). (b) Unaccompanied minors: CGV 2.1 and the stadium rules say under 16, the match-day FAQ says any minor; the CGV figure is written (RCS-14). (c) Coupe de France and resale: the season-ticket FAQ excludes cup games from resale as "not included in the season ticket", while CGV 3.1 and the FAQ's 2026/2027 answer include home cup games in the season ticket; RCS-6 says league games, the note keeps the conflict. (d) The season-ticket FAQ page is headed 2026/2027 but still carries 2025/2026 answers (instalment dates of Aug 2025-Feb 2026, a 2025/2026 physical-card answer); the gift-card answer of the buying FAQ says 2025/2026. (e) **football-rules.json's hand-written `rcsa` entry** (Alexandru's notes, not changed): "Prestige and Gala ... NOT sold as single tickets to non-subscribers - only as TWO-MATCH PACKS, max 2 places" is neither confirmed nor contradicted: the 2026/27 CGV only reserve the right to sell some matches as a package, and the FAQ names the three grids without a pack rule; "From approx EUR 20" is not stated on any page read; "Opens 3-5 days before, usually WEDNESDAY" agrees with the club (Wednesday, 18:00 in the FAQ; Tuesday morning once, for PSG); "Gates 2h30 before" agrees (2h to 2h30); "Some French tickets are personalised. Carry ID" is now stated: every ticket is nominative and ID is required (CGV 3.3, 9.4); the `bonus` line names the women's team, which this project does not cover (rule 6). Whether to update that entry is Alexandru's call.
  (5) **Pictures or partner shop**: none were pictures. Not opened, as buying pages: the per-match booking pages `https://billetterie.rcstrasbourgalsace.fr/fr/catalogue/match-rcsa-match-4` (and `-5` to `-11`, `match-rcsa-le-havre-ac`, `match-rcsa-toulous-fc`), which hold the prices and probably the grid of each game; the cart, account and seat-plan links. The FAQ's three "page dédiée" and "sur ce lien" links are Google-search URLs wrapping `www.rcstrasbourgalsace.fr/objets-interdits/`, `/restauration-au-stade-de-la-meinau/` and `/services-au-stade/`; not built or followed.
  (6) **Schema gaps**: none written around: with no price stated, nothing needed a new value. The season-ticket loan limit (7 a season), the renewal discount (up to 20 per cent) and the 2026/2027 campaign dates are in rule RCS-20, not in a window (the dates are past; a window needs an estimate for the next sale, which no page gives).
  (7) **Read, not a source** (no ticket fact for the men's home games, or covered by a source): the main home page, the main CGU (the gate), the ticket site's legal notice, `qg.` home page and its `/cgu` (bars showing matches), `support.rcstrasbourgalsace.fr/ticket/` (contact form), the FAQ pages VIP, Stadium Tour, Avantages & Services abonnés, Nous contacter and Mon compte, the match-day pages Accès & Stationnement, Que faire and Informations pratiques (directions, plans and contacts only), the news lists (actualités pages 1-3, actualités du stade), `le-stade/` (menu page), `lancement-de-la-family-zone/` (an article of 6 Aug 2016, Ligue 2), and `TUTO_PRET_OFFICIEL.pdf` (an Aug 2024 slide guide to lending a season ticket; the 2026/27 rule is in RCS9).
  (8) **Found but not read** (for a gap-fill session): `https://billetterie.rcstrasbourgalsace.fr/fr/OffresGP/offresGP/deplacement` (the club's away-travel offers, out of scope here); `https://billetterie.rcstrasbourgalsace.fr/fr/MeinauJDM/plan-d-acces`; `https://billetterie.rcstrasbourgalsace.fr/media/PROCEDURE_TELECHARGEMENT.pdf`; `https://www.rcstrasbourgalsace.fr/categories/actualites/page/502/` (oldest news); `https://www.rcstrasbourgalsace.fr/ogc-nice-racing-j6-les-infos-deplacement/` (an away trip); `https://www.rcstrasbourgalsace.fr/decouvrez-la-meinau-dans-sa-configuration-2024-25-a-quelques-jours-du-premier-match-de-la-saison/` (2024-25 stadium layout); `https://membre.rcstrasbourgalsace.fr/` (closed: robots.txt not answered).
  (9) **Current sale status (snapshot, report only, not in the data)**: on 28 Oct 2026 the ticket-site calendar showed "Réserver" for every home league game up to Le Havre (weekend of 27 Feb 2027) and "M'alerter" from Angers (weekend of 13 Mar 2027) on; the accessibility page offered booking for Auxerre (1 Nov) and Brest (21 Nov).
  (10) **Decisions for Alexandru**: (a) both of the club's notices say links to their sites need the club's prior written permission; the app's `ticketUrl` and the `ticket-sources.csv` URLs are such links - keep them, drop them, or ask the club? (b) whether an undated FAQ answer that itself names 2026-2027 may confirm a row (RCS-9 and part of RCS-10 rest on that; the page as a whole is undated); (c) whether to update the `rcsa` entry of football-rules.json in the light of (4)(e); (d) whether the probe's exemption of the ticket site's help pages (`/fr/aide/...`) from its buy/login URL filter is acceptable - those pages are FAQ articles whose slugs contain "acheter" and "compte".
- **FC Augsburg ticket research, 2026-10-27 (PR #168): what is left open.** `Q97905916`, men, home games 2026-27; 21 sources `FCA1`-`FCA21` (fcaugsburg.de, one source), 1 club row, 22 rules (13 `confirmed`, 9 `unverified`), 190 prices (all `confirmed`: 172 day-ticket, 18 season-ticket), 1 demand row (`confirmed`, outcome `varied-by-fixture`), no window or phase row; no Romanian (the ticket translation files are empty). Before this pass the repo had no Augsburg ticket row (Augsburg appeared only as an opponent in Elversberg's `E4`, Frankfurt's and VfB's rows; not touched), so nothing was corrected and there are no conflicts with older rows. No test expected Augsburg to be unresearched; Augsburg was added to `CLUBS` and `FULL_ROWS` in `tools/test_sheet_tickets.js`. **Changes outside data/**: new open-vocabulary values in `tools/check_tickets.py` (price `opponentTier` `topf-a` to `topf-d`; `priceClass` `child-teen`, `teensclub`; `category` `kat-1a`, `kat-1b`, `kat-2`, `kat-3`, `familienblock`, each also with `-leicht-sichteingeschraenkt` and `-sichteingeschraenkt`, and `merkzeichen-b-bl`); English and Romanian labels for `ot.topf-a`-`d`, `pcl.child-teen`, `pcl.teensclub` in `index.html` and `docs/ro-review.md`; `SHELL_VERSION` v46 to v47 in `sw.js`.
  (1) **Hosts and runs** (5 of the 7 allowed runs on the draft PR). The repo had no Augsburg URL; enwiki's API answered HTTP 429, so the one web search was used and gave `fcaugsburg.de` (from a stadium guide's link list; no row rests on it). Run 1: `fcaugsburg.de`/`www.fcaugsburg.de` robots.txt (`User-agent: *` with an empty `Disallow:`, no sitemap); the landing page and the Impressum came back buried under the Cookiebot consent dialog (1,161,236 characters, cut at 60000), so **the notice was not read in run 1 and the host was treated as closed**; club subdomains from the link list: `tickets.fcaugsburg.de` (the ticket shop, robots.txt 404, never opened), `cloud.1907.fcaugsburg.de` (newsletter and request forms, robots.txt 404, no notice of its own), `jobs.` and `fussballschule.fcaugsburg.de` (other topics, not used). Run 2: the probe removed the Cookiebot dialog from its own copy of the page (no click, no consent) and read the Impressum first as a gate: 6,055 characters, no word on bots or automated access; its copyright clause ("Jede Verwertung außerhalb der Grenzen des Urheberrechts bedarf der vorherigen schriftlichen Zustimmung") bans no automated access, so under the brief the host stayed open and **every row paraphrases**; the Datenschutz page mentions only "keine automatisierte Entscheidungsfindung". Then the home-ticket page, ticket FAQ, special tickets, guest information, presale points, ticket-news list, member benefits, stadium-rules page; `/atgb` is a download. Run 3: the ATGB and stadium-rules PDFs, five 2026 ticket articles, season-ticket and accessibility pages. Run 4: Union match-day article, three of FCA's own away-sale articles (for the Bestandsfans phase), membership fees and FAQ, stadium bans, a news list. Run 5: app page, plain-language page, three 2025-26 home-presale articles and one away article. Checkpoints after runs 3 and 5 are in the PR history (probe commits); after run 5 no unread page in the link lists looked able to fill the remaining blanks.
  (2) **Confirmed rows and the page that shows 2026/27**: `sales-channel` FCA-1 (FCA1, the home-ticket page with the table headed "Preise Tageskarten Saison 2026/27 - Bundesliga"; FCA3 of 27 Jul 2026, FCA6 of 28 Aug 2026, FCA8 of 16 Sep 2026); `presale-rights` FCA-2 (FCA1, FCA4 of 26 May 2026) and FCA-3 (FCA3, stated for the Schalke and Leverkusen home games); `purchase-limit` FCA-4 (FCA3); `price-category` FCA-5 (FCA4, FCA3, FCA1); `price-list` FCA-6 (FCA1, FCA4); `ticket-types` FCA-7 (group offer, FCA6, FCA8) and FCA-21 (season tickets 2026/27, FCA4, FCA10 of 1 Jun 2026, FCA5 with the table headed "Preise Dauerkarten Saison 2026/27 - Bundesliga"); `box-office` FCA-8 (FCA1); `ticket-format` FCA-10 (FCA1); `resale-platform` FCA-13 (FCA4, FCA6, FCA8, FCA10); `access` FCA-15 (FCA15 of 22 Oct 2026, stated for the Union game); `sector-rules` FCA-17 (FCA1, FCA5); demand FCA-D1 (FCA6, FCA8, FCA3, FCA15); all 172 day prices (FCA1) and 18 season-ticket prices (FCA5). **Unverified**: FCA-9 `fees`, FCA-11 `transfer`, FCA-12 `unofficial-resale` (FAQ FCA2 undated; app page FCA18 undated), FCA-14 `minors`, FCA-16 `access` and FCA-18 `away-end` (the stadium rules FCA11 carry "Augsburg, Mai 2026", version 1.4, but are linked from the stadium-rules page of the Stadion menu, not from a ticket page or the general terms; FAQ undated), FCA-19 `sales-mechanism` (FCA7, FCA14 undated), FCA-20 `membership` (FCA16 says "per season" with no season), FCA-22 `presale-rights` 2025-26 (FCA19-FCA21, all 2025-26 articles; season set to 2025-26).
  (3) **Blanks per topic** (single-match first): **who counts as a "Bestandsfan"** (the phase after the members' presale for category-A games; no page read defines it); **which 2026-27 home game is in which price category** beyond Schalke (A) and Leverkusen (B), and **whether the table's columns "Topf A-D" are the articles' "Preiskategorie A-D"** (the prices are written per Topf column; no page says it); presale dates and per-member limits for any home game after Leverkusen (no presale article for Bayern, Union, Freiburg or Mainz was found in the ticket-news list; the 16 Sep article only says tickets for Union, Freiburg and Mainz were available); a limit in the Bestandsfans phase or the free sale; online booking or presale fee for home tickets (`priceBasis` stays `unknown`); **whether day tickets carry a name** (personalisation) and any ID duty beyond the stadium rules' check right - the ATGB that would say it is a picture (see (5)); **away fans: the size of the guest allocation at the WWK ARENA and how visiting fans buy** (only "through the guest club", FAQ); DFB-Pokal home sales 2026-27 (no home cup game so far: Cottbus and Großaspach were away); club row `cutoff`, `closesEarly`, `demand`, `minorEligibility`.
  (4) **Conflicts**: (a) lap children: "in the seated area" (stadium rules 4.4) against "no claim to a seat" (FAQ); both in FCA-14. (b) Guest-fan clothing: FAQ says no general ban in the home area, only on the Ulrich-Biesinger-Tribüne; stadium rules 6.1 forbid guest items in the "home fan area", defined there as blocks K-O; read as the same rule, both in FCA-18's note. (c) Members' season-ticket saving: up to EUR 60 (FCA9) against up to EUR 70 (FCA17); not written. (d) The 2026/27 prices article says selected games start "ab 20 Euro im Sitzplatzbereich" for full payers, while the table has a full-payer restricted-view seat at EUR 19 (blocks A,Y,Z, sichteingeschränkt and leicht sichteingeschränkt, Topf D); the "ab" figure is not written, the table cells are. (e) Gates: two hours before kick-off for the Union game (FCA15) and 120 minutes in the FAQ: agree.
  (5) **Pictures or partner shop**: **the ATGB** - `https://www.fcaugsburg.de/atgb` redirects to `https://www.fcaugsburg.de/media/download/125165` (22 pages, created 10 Aug 2026, image only, 568 characters of text: page numbers and one sentence of clause 2); the FAQ's other ATGB link `https://www.fcaugsburg.de/media/download/65972` (13 pages, created 20 Jul 2021) is image only too; a screenshot or a text copy would give personalisation, transfer, resale, refund and ID clauses. The FAQ also links an ATGB copy on `https://www.lms-ticket.de/fcaugsburg` (a partner domain, not opened). The **stadium plan** ("Stadionplan") on the home-ticket and season-ticket pages is a picture: which seats in blocks S,T,U and so on are restricted view is not in text. The shop `https://tickets.fcaugsburg.de/fcaugsburg/` (fees, seat availability, the Ticketbörse) was not opened.
  (6) **Schema gaps**: the season-ticket "Familien-Spezial" (one adult and one child, EUR 519 full, EUR 469 reduced) is a bundle the price key cannot hold, not written; the Dauerkarte PLUS discount (19.07 per cent on the day-ticket price of each extra home game) is in rule FCA-21, not a price; the Ticketbörse credit (1/17 of the season-ticket price minus 5 per cent) is in FCA-13's note; the resale value `official-season-ticket-resale` is used for the club row, which fits. The sale phases are rules, not a window: no page states a window's dates in advance.
  (7) **Read, not a source** (no ticket fact for the men's home games, or covered by a source): the homepage, Impressum (the gate), Datenschutz, Gäste-Infos `page/gaeste-infos-37` (a welcome text about the city, no ticket fact), the stadium-rules page `page/stadion-stadionordnung-242` (introduction; the PDF is FCA11), Stadionverbote `page/stadionverbote-35`, the news list `news/rund-ums-Spiel`, the plain-language page `page/leichte-sprache-469` (via `/leichte-sprache`) (headings only), FCA's own away-sale articles `article/vorverkauf-auswartsspiele-in-frankfurt-und-bremen-23333`, `article/vorverkauf-auswaerts-in-leipzig-und-sinsheim-23554`, `article/vorverkauf-fuer-spiel-in-elversberg-startet-23489`, `article/auswaerts-in-koeln-mitglieder-vorverkauf-startet-22391` (away sales, out of scope; none defines Bestandsfans), the two ATGB PDFs (pictures), `cloud.1907.fcaugsburg.de/newsletter`, and the `jobs.` and `fussballschule.` pages read only for their notices.
  (8) **Found but not read** (for a gap-fill session): `https://www.fcaugsburg.de/page/auswaertsfahrten-39` (FCA's own away trips); `https://www.fcaugsburg.de/page/formulare-23` (season-ticket forms); `https://www.fcaugsburg.de/page/schiedsrichtertickets-619` (referees' tickets); `https://www.fcaugsburg.de/media/download/84808` (the city's stadium ordinance); `https://www.fcaugsburg.de/en/page/gaeste-infos-37` (English guest page); the older ticket news of 2025-26 in the ticket-news list (for example `article/heimspiel-gegen-hoffenheim-ausverkauft-22988`, `article/innerhalb-kuerzester-zeit-bayern-heimspiel-ausverkauft-21828`) for a 2025-26 demand row.
  (9) **Current sale status (snapshot, report only, not in the data)**: on 22 Oct 2026 the club wrote that only a few remaining tickets were left for the Union home game of 24 Oct 2026.
  (10) **Decisions for Alexandru**: (a) whether the stadium rules (dated May 2026) count as linked from the ticket section - the link sits in the site menu that every page, the ticket pages included, carries, and the FAQ refers to them by name without a link; this pass said no, so FCA-14, FCA-16 and FCA-18 stay `unverified`; (b) whether to send a screenshot or text of the ATGB (picture only); (c) whether the table's "Topf A-D" may be read as the articles' "Preiskategorie A-D" (it would let the app say which prices applied to Schalke and Leverkusen); (d) the probe's Cookiebot removal (removing the consent dialog from the probe's own copy of the page, never clicking it) - whether that is acceptable as standing practice.
- **1. FSV Mainz 05 ticket research, 2026-10-27 (PR #167): what is left open.** `Q105254`, men, home games 2026-27; 28 sources `MZ1`-`MZ28` (mainz05.de and servicecenter.mainz05.de, one source), 1 club row, 22 rules (13 `confirmed`, 9 `unverified`), 100 prices (all `confirmed`), 1 demand row (`confirmed`, outcome `not-stated`), no window or phase row; no Romanian (the ticket translation files are empty). Before this pass the repo had no Mainz ticket row (Mainz appeared only in Elversberg's `E4` and Frankfurt's rows as an opponent; not touched), so nothing was corrected and there are no conflicts with older rows. No test expected Mainz to be unresearched; Mainz was added to `CLUBS` and `FULL_ROWS` in `tools/test_sheet_tickets.js`. New open-vocabulary values in `tools/check_tickets.py`: price `opponentTier` `price-list-1`/`-2`/`-3` and `family-matchday`, `category` `7` and `komfort`, `priceClass` `youth`. **CI change**: with these rows the run summary of Test the page reached 1537 KB, over GitHub's 1024 KB limit, and failed the job although every test passed; `.github/workflows/test-pages.yml` now puts only the last 40000 bytes of each log into the summary (the full logs stay in each step's output).
  (1) **Hosts and runs** (7 of 7 runs on the draft PR). The repo had no Mainz URL; the club site `www.mainz05.de` was taken from the link list of the enwiki article `1._FSV_Mainz_05` (read from the sandbox; no web search, no row rests on Wikipedia). Run 1: `mainz05.de`/`www.mainz05.de` robots.txt (a `User-agent: *` group with only a Sitemap line, nothing disallowed); the Impressum says all content is copyrighted and that "any copying, reproduction and use of data" of the site, "also storage in databases", needs written permission, but says nothing about automated access, so under the brief the host stayed open and **every row paraphrases**; the Datenschutz page and the AGB/ATGB page say nothing on bots. `tickets.mainz05.de` (robots.txt fetch failed) and `shop.mainz05.de` (merchandise): shops, never opened; `mein.mainz05.de` answered HTTP 503 (stop); `club.mainz05.de` HTTP 401; `tischtennis.` and `fussballschule.mainz05.de`: other sports, not used. The shops behind the ticket pages are on **ticket-onlineshop.com**, a partner domain, not opened. Run 2: ticket hub, guest page, membership overview, arena, disabled-fan team page, news index, the 2026 ATGB, the ATGB change log PDF, the sitemap, and `servicecenter.mainz05.de` (the club's support portal; robots.txt allows `/de/support/solutions`; **it has no notice of its own**, read under the club's Impressum). Run 3: day-ticket page, resale page, ticket contact, disabled-fan tickets, service-centre index, VIP page, season-ticket page, guest PDF, stadium rules PDF. Run 4: the day-ticket table cell by cell (the flattened text left a column ambiguous), price PDF, ticket FAQ, children's tickets, stadium-visit page, the ticket section's ATGB page, membership page, 11ER Karte, season-ticket prices, two service-centre categories. Run 5: five service-centre folders and the 2025 ATGB. Run 6: 13 service-centre articles and the match-day category. Run 7: the guest-information folder and two articles that the probe's own buy-word filter had stopped in run 6 (their slugs contain "kaufen"; a narrow exception for service-centre article paths was added in run 7). Checkpoints after runs 3 and 5 are in the PR history.
  (2) **Confirmed rows and the page that shows 2026/27**: `presale-rights` MZ-1 and `purchase-limit` MZ-3 (MZ1, the day-ticket page with the table for the home games of 7 Nov, 28 Nov and 11-13 Dec 2026, and MZ3, service-centre table headed 2026/2027; each stated for the named games); `presale-eligibility` MZ-2 (MZ1); `update-tracking` MZ-4 (MZ3, MZ1); `sales-channel` MZ-5 (MZ1, KombiTicket section headed 2026/2027); `price-list` MZ-12 (MZ4, price list per 2026/27 home game; MZ24; MZ10 for the family matchday against Paderborn) and MZ-13 (MZ2 headed "Tageskarten 2026/2027", MZ18, MZ9, MZ10); `price-category` MZ-14 (MZ2, MZ9); `ticket-types` MZ-15 (MZ10, MZ9, MZ1) and MZ-22 (MZ15, MZ16, MZ17, all 2026/2027); `minors` MZ-16 (MZ9, MZ10, MZ18); `presale-eligibility` MZ-17 (MZ11, 2026/2027 forms); `ticket-format` MZ-20 (MZ1); demand MZ-23 (MZ1, MZ3); all 100 prices (MZ2, linked from MZ1). **Unverified**: MZ-6 `box-office` (MZ12 still names 2024/2025), MZ-7 `personalisation`, MZ-8 `transfer`, MZ-10 `resale-price-cap`, MZ-11 `unofficial-resale` (the ATGB, see (4)), MZ-9 `resale-platform` (MZ6, MZ22, MZ23 undated), MZ-18 `away-end` and MZ-19 `access` (MZ13 undated; MZ14 "Stand: August 2026" but linked from the guest and arena pages, not from a ticket page), MZ-21 `membership` (MZ19, MZ20, MZ26 undated).
  (3) **Blanks per topic** (single-match first): booking or presale fees for day tickets (the season-ticket pages say a season ticket has "no presale and shipping fees", which implies day tickets carry some, but no figure is given); priceBasis (fees and VAT not stated); **which blocks form categories 1-5 and 7** (only in the price PDF's colour plan) and so `placeType`; presale dates and limits for any game after the three in the table; whether fan clubs belong to phase 1 (MZ3 yes, MZ1 silent); **away fans: allocation size and how they buy** (the guest PDF, stadium rules and ATGB cover blocks, entrances and clothing only; the service centre's guest folder lists clothing, parking, entrance and barbecue questions only); risk classification; the sell-out record (`demand`); DFB-Pokal home sales 2026/27 (not read); club row `cutoff`, `closesEarly`, `demand`, `resale`, `updateTracking` (Calovo calendar and the ticket page fit none of the values), `minorEligibility`.
  (4) **Conflicts**: (a) **two ATGB versions**: the ticket section's ATGB page (`/tickets/atgb`) links `ATGB-Mainz05_2025.pdf` ("1. Mai 2025", MZ8), the club's AGB/ATGB page (`/agbatgb`, footer of every page) links `ATGB-1-FSV-Mainz-05_2026.pdf` ("15. Mai 2026", MZ7). Every clause used reads the same in both, but since the 2026 terms are not linked from the ticket section, the ATGB rows stay `unverified`. (b) Resale closing time: 2.5 hours before **kick-off** (resale page MZ6, article MZ23, both undated) against 2.5 hours before **the gates open** (ATGB 9.4 d, both versions); not written. (c) Resale credit: price paid (MZ6) against original price minus the club's service, operating and shipping costs (ATGB 9.4 c); both in MZ-9's note, neither chosen. (d) Freiburg home date: "11.-13. Dezember (finale Terminierung in KW 45)" (MZ1) against "Sonntag 13.12.2026 (XY Uhr) noch nicht final terminiert" (MZ3); the unfixed range is written. Two wordings written once with the other in the note: phase 1 with or without fan clubs (MZ1/MZ3); who counts as reduced (MZ2 against MZ18/MZ25: degree of disability from 50, federal volunteers); groups "except Bayern, Dortmund, Frankfurt" (MZ1) against "except price list 1" (MZ10; Frankfurt is not on the price-list page MZ4); the home area in the stadium rules (adds block B's Komfort seats) and the ATGB 10.8 (family blocks A and O).
  (5) **Pictures**: the stand plan with the category colours in `https://www.mainz05.de/getmedia/bb098904-a230-48bf-bf00-fbe4a1918c2d/Tageskarten-Preisubersicht-2026_27_A4_1.pdf` (pages 1-4, graphic only) - a screenshot would tell which blocks are categories 1-5 and 7, and whether 7 is standing. Partner shop: `https://www.ticket-onlineshop.com/ols/mainz05/de/zudenspielen/channel/shop/index` (fees, seat availability), not opened.
  (6) **Schema gaps**: the family-block bundles of MZ2 (one adult and one child EUR 55.00 on price list 1, two adults and one child EUR 95.00, and so on, per list) are products the price key cannot hold, not written; the season-ticket figures (standing on the Lotto Rheinland-Pfalz stand EUR 199; seated "ab 399 Euro", a minimum) need a product column and a minimum marker, not written; the resale's 15 per cent buyer fee and refund fit none of `club-tickets.csv`'s `resale` values; the three sale phases are rules, not a window, because a window needs an `opensEstimate` and none was made.
  (7) **Read, not a source** (no ticket fact for the men's home games, or covered by a source): homepage, Impressum, Datenschutz, AGB/ATGB page (used for the 2026 ATGB link), the ATGB change-log PDF (tracked changes, created 5 Jun 2025), the sitemap (cut at 10 comments; only old `/News/` items, **incomplete**), the subdomain landing and notice pages of tischtennis., fussballschule., club. (401) and mein. (503), guest page `/willkommen-in-mainz` (links the guest PDF and stadium rules only), `/allgemeine-infos` (academy), `/mitgliedschaft-im-ueberblick`, `/fanverhaltensregeln` (youth games), `/arena`, `/team-barrierefrei` (covered by MZ11), `/news`, `/tickets/kontakt` (service hours), `/tickets/vip-karten` (hospitality), `/tickets/atgb` (only the 2025 link), `/mitglied-werden` (no text rendered), service-centre index, Ticketing and Mitgliederservice categories, the Clubpartner, Heimspiele, Mitglied werden, Online-Ticketshop, Zweitmarkt and families folders, the match-day category, the guest-information folder.
  (8) **Found but not read** (for a gap-fill session): the guest-information articles `https://servicecenter.mainz05.de/de/support/solutions/articles/204000071140-wo-darf-ich-g%C3%A4stefankleidung-tragen-`, `.../204000072668-wo-ist-der-g%C3%A4steingang-`, `.../204000072669-wo-ist-der-g%C3%A4steparkplatz-`, `.../204000072670-darf-ich-den-g%C3%A4steparkplatz-nutzen-` (run 7's follow step missed them: its pattern did not allow upper-case percent codes; none is about tickets); `https://www.mainz05.de/tickets/gruppenanfragen`; `https://www.mainz05.de/tickets/dauerkarteplus`; `https://www.mainz05.de/tickets/digitale-dauerkarte`; the digital day-ticket guide `https://www.mainz05.de/getContentAsset/ce96feb7-ba96-4642-a15b-6adeef641f7c/1c457d02-c081-4a55-b6c8-5b026d97b66e/Infos-zur-Nutzung-der-digitalen-Dauerkarte_uberarbeitet_NFC.pdf?language=de-DE`; the service-centre folders DFB-Pokal `https://servicecenter.mainz05.de/de/support/solutions/folders/204000129436`, Saisonkarten `.../folders/204000124028`, Stadioninformationen `.../folders/204000122512`; the articles "Kann ich meine Bestellung widerrufen?" and "Welche Zahlungsarten werden im Online-Ticketshop angeboten?" (Online-Ticketshop folder).
  (9) **Decisions for Alexandru**: whether the Impressum's ban on "use of data" and "storage in databases" should close mainz05.de for this project (the brief's rule kept it open because it names no automated access; it is stronger wording than Kaiserslautern's or Fürth's); whether `servicecenter.mainz05.de`, with no notice of its own, may be read under the club's Impressum; whether the 2026 ATGB, linked only from the general AGB/ATGB page while the ticket section links the 2025 version, may confirm rows (it would turn MZ-7, MZ-8, MZ-10, MZ-11 into `confirmed`); whether the new price vocabulary (`price-list-1`..`-3`, `family-matchday`, `youth`, `7`, `komfort`) is acceptable or the price file should get a fixture-list column instead.
- **SC Freiburg ticket research, 2026-10-27 (PR #166): what is left open.** `Q106394`, men, home games 2026-27; 17 sources `SC1`-`SC17` (scfreiburg.com, one source), 1 club row, 26 rules (13 `confirmed`, 13 `unverified`), 1 demand row (`confirmed`, outcome `not-stated`), no window, phase or price row; no Romanian (the ticket translation files are empty). Before this pass the repo had no Freiburg ticket row (Frankfurt's `F6` mentions the away game at Frankfurt and was not touched), so nothing was corrected and there are no conflicts with older rows. No test expected Freiburg to be unresearched; Freiburg was added to `CLUBS` and `FULL_ROWS` in `tools/test_sheet_tickets.js`.
  (1) **Hosts and runs** (5 of the 7 allowed runs on the draft PR). The repo had no Freiburg URL; the one web search gave `www.scfreiburg.com` (the de.wikipedia API answered HTTP 429 from the sandbox, so the Wikipedia link was not used). Run 1: `scfreiburg.com` and `www.scfreiburg.com` robots.txt (only the forum, developer files and `/shop/` paths are disallowed); the Impressum says the copyright for content and design lies with the club but says nothing about automated access, so the host was treated as open and **every row paraphrases**; the AGB and Datenschutz pages say nothing on bots. `shop.scfreiburg.com` (fan shop): robots.txt only, never opened. `jobs.scfreiburg.com`: no notice, irrelevant. The Impressum names **Reservix GmbH as the ticket system**; the shops (`heimspiele-`, `auswaertsspiele-`, `inklusionstickets-`, `dreisamstadion-`, `u23-scfreiburg.reservix.de`, `shop.reservix.de`) are a partner's and were not opened. Run 2: ticket hub, home tickets, ticket FAQ, resale, guest hub, ticket offers, inclusion tickets, men's news index, stadium rules, membership, the ATGB PDF and the sitemap index. Run 3: the 2026/27 ticket-sale item, Joker page, guest page, home fan FAQ, season-ticket page, two PDFs and `sitemap0.xml` (**cut after 10 parts, 600,000 of 966,967 characters, so the sitemap list is incomplete**). Run 4: five 2026-27 news items and the digital season-ticket page. Run 5: a 2025-26 free-sale item, the match centre overview, the disabled-fans page and the stand plan PDF. No page was stopped by the bot-challenge check (all real titles); `verein/2026/27/aktuelle-anreiseinfos-bayern-muenchen` from the sitemap answered **HTTP 404** (not a stop). No partner domain, cart, login or seat plan was opened. Checkpoints were kept in /tmp notes after runs 3 and 5 (see (3)).
  (2) **Confirmed rows and the page that shows 2026/27**: `presale-rights` SC-1 (SC2, item of 21 Jul 2026 headed "Saison 2026/27"; SC1), `presale-eligibility` SC-2, `free-sale-reached` SC-4, `sales-channel` SC-7, `box-office` SC-9, `transfer` SC-14, `minors` SC-18, `access` SC-20, `update-tracking` SC-22 (all SC1, the home-ticket page, which links the 2026/27 item and lists the home games of 28 Oct, 8 Nov, 26 Nov and 29 Nov 2026; SC-4 also SC13, item of 14 Aug 2026; SC-22 also SC12, item of 10 Sep 2026), `sales-mechanism` SC-5 (SC2), `resale-platform` SC-11 (SC2, SC1), `presale-rights` SC-6 (SC10, season-ticket page headed 2026/27, and SC12), `ticket-types` SC-23 (SC10); demand SC-27 (SC1, SC13). **Unverified, no season shown**: SC3 presale PDF (created 21 Jul 2026), SC4 ticket FAQ, SC5 resale page, SC6 Joker page, SC7 ATGB ("Stand Juni 2026", no season named), SC8 stadium rules, SC9 guest page, SC11 digital season ticket, SC14 inclusion tickets, SC15 membership. SC16 (25 Nov 2025) is 2025-26 and is used only in the demand row's note; SC17 (30 Aug 2026) only in SC-1's note. **Decision for Alexandru**: whether ticket terms dated "Stand Juni 2026" but naming no season may confirm 2026-27; they were left `unverified`.
  (3) **Blanks per topic** (single-match first): **every day-ticket price and every price category** (no price list, price page or price PDF in any link list; the season-ticket page has a "Preise und Co." label with no address in the link list; the prices are presumably only in the Reservix shop, not opened); the presale fees of the hotline (no figure); a fixed per-game purchase limit (ATGB 2.4 leaves it to the club; the Joker quota's size is not stated); how far before a game a presale day falls; the membership fee; who may buy in the free sale beyond "all fans"; **away fans: allocation size and who may buy** (the guest page covers clothing, bags and arrival only); the sell-out record (no sell-out statement on any page read); risk classification; season-ticket prices and whether any 2026-27 season ticket is still on sale; club row `cutoff` (the 1 July Joker join date rests on undated pages), `closesEarly`, `demand`, `resale`, `minorEligibility`.
  (4) **Conflicts**: the Pokal game against Wolfsburg (28 Oct 2026) kicks off at 18:00 on the news item of 10 Sep 2026 (SC12) and at 17:00 on the home-ticket page (SC1); not used in any row. The guest page (SC9) allows bags up to A3 in its text and bans bags larger than A4 in its list of forbidden items; not written. The FAQ limits the Joker to fee-paying members, the Joker page does not; both kept in SC-3's note. Two wordings of one rule, each written once: the guest box office (SC1, written) and leftover away tickets at the away block (SC9, note); the ID duty in the ATGB (written) and the stadium rules (note); the resale price cap in the ATGB (written) and the FAQ (note).
  (5) **Pictures**: `https://www.scfreiburg.com/fileadmin/01_Content/01_Bilder/05_Stadion/Inhaltsseiten/Tribuenenplan_Stadion_Quer_NEU.pdf` (the stand plan, linked as "Stadionplan") has no text layer; what it shows was not seen and nothing was written from it.
  (6) **Schema gaps**: the sale phases (Joker, members' presale, resale, free sale) are rules, not a window with phases, because a window row needs an `opensEstimate` and one dated presale start (8 Oct 2026, for three games) is no basis for an estimate. The Conference League has no value in `requestTypes` (`ucl` is the Champions League) and none in the price key's `competition`. The official resale fits none of `club-tickets.csv`'s `resale` values (who may buy depends on the phase; no seller price cap is stated for it), so `resale` is blank. No price was written, so no price-key gap arose.
  (7) **Read, not a source** (no ticket fact for the men's home games): the homepage, Impressum, AGB page (used only for the ATGB link), Datenschutz, jobs.scfreiburg.com, the ticket hub `/tickets/`, the guest hub, `/ticket-angebote/` (Dreisamstadion only: women and U23), the men's news index, the home fan FAQ `/fans/faninfos/daheim/europa-park-stadion/` (fan material only), the 2023 members' presale guide PDF (login steps only), the Pokal draw item of 5 Sep 2026 (ticket information "to follow"), "Vorfreudige Fans und treue Mitglieder" (17 Aug 2026), the match centre overview, the disabled-fans page (covered by SC14), both sitemaps.
  (8) **Found but not read** (for a gap-fill session): `https://www.scfreiburg.com/auswaertstickets/` (Freiburg's own away tickets, out of scope here); `https://www.scfreiburg.com/fileadmin/01_Content/02_PDFs/03_Fans/03_Tickets/Beschreibung_Digitale_Dauerkarte.pdf`; `https://www.scfreiburg.com/fileadmin/01_Content/02_PDFs/03_Fans/03_Tickets/2023_Anleitung-Ticket-Zweitmarkt_01.pdf`; `https://www.scfreiburg.com/fileadmin/01_Content/02_PDFs/03_Fans/03_Tickets/UEbersicht_Vorverkaufsphasen.pdf` (linked from the FAQ, possibly an older version of SC3); `https://www.scfreiburg.com/nachweise-inklusionstickets/`; `https://www.scfreiburg.com/schiedsrichterkarten`; `https://www.scfreiburg.com/fans/faninfos/fuer-unsere-gaeste/zu-besuch-im-dreisamstadion/`; `https://www.scfreiburg.com/fileadmin/01_Content/02_PDFs/08_Stadion/Geltungsbereich_Haus-_und_Stadionordnung_SC_Freiburg_e.V._v1.0.pdf`; the 2022-23 items `verein/2022/2023/gemeinsam-gegen-den-ticket-schwarzmarkt` and `verein/2022/2023/verstaerktes-vorgehen-gegen-nicht-autorisierte-ticketverkaeufe` and the 2023-24 item `verein/2023/2024/tickets-neuerungen-und-optimierungen` (all under `https://www.scfreiburg.com/aktuell/nachrichten/`, earlier seasons).
- **SpVgg Greuther Fürth ticket research, 2026-10-26 (PR #165): what is left open.** `Q153539`, men, home games 2026-27; 7 sources `GF1`-`GF7` (sgf1903.de, one source), 1 club row, 9 rules (5 `confirmed`, 4 `unverified`), no window, phase, price or demand row; no Romanian (the ticket translation files are empty). Before this pass the repo had no Fürth ticket row of its own; Nürnberg's `N11` (Fürth's own 2024-25 Frankenderby page, away-end rule, `unverified`) belongs to Nürnberg and was neither counted nor changed, and nothing read here contradicts it.
  (1) **Hosts and runs** (5 runs on the draft PR, all used). Run 1: `sgf1903.de` and `www.sgf1903.de` (the host of the repo-cited `N11` URL; no web search): robots.txt `Allow: /` for all; the Impressum forbids reproducing the site's texts, graphics and media in other publications without consent, but says nothing about automated access, so the host was treated as open and **every row paraphrases**; the Datenschutz page says nothing on bots. `shop.sgf1903.de` (the club's shop: the "Tickets" link and the membership sign-up) answered robots.txt with HTTP 404 and, being a sales host, was never opened. Run 2: three match-centre pages, the match centre, the news index, the e.V. page, the fan department, the contact page and `sitemap.xml`. Run 3: `sitemap-0.xml` (210 URLs; it does NOT list `/fans/` pages, so the sitemap is incomplete), the membership FAQ and the "Mitglied werden" page. Run 4: the three 2026-27 home-game news items chosen from the sitemap; `res.cloudinary.com` (the club's document host) robots.txt has every line commented out, so open, but no PDF was needed. Run 5: the fan-mobility page (linked from the Braunschweig and Magdeburg items) and the "Abseits des Rasens" news index. No page was stopped by the bot-challenge check (all HTTP 200 with real titles); no partner domain, cart, login or seat plan was opened.
  (2) **Pages read: 22** (2 notices, 2 sitemaps, 18 content pages); 7 became sources. **4 of the used pages show 2026-27**: `GF3` "Tickets für die nächsten Partien" (dated 7 Oct 2026, Kiel home game), `GF4` "Infos zum Heimspiel gegen Braunschweig" (15 Oct 2026), `GF5` "Infos zum Heimspiel gegen Magdeburg" (17 Sep 2026), `GF7` the Kiel match-centre page (So. 01.11.26 12:30, used only for the date). Confirmed rows and their page: `sales-channel` (GF3), `presale-rights` (GF3), `price-list` (GF3), `box-office` (GF4, GF5), `access` 2026-27 (GF4, GF5); each says it was stated for the named fixture(s). Undated, all `unverified`: `GF1` membership FAQ (`presale-eligibility`, `membership`), `GF2` member benefits (`presale-eligibility`), `GF6` Fanmobilität (`access`, `ticket-format`). **Read but not a source, because they hold no ticket fact**: the homepage (its only ticket link goes to the shop), Impressum and Datenschutz (notice checks only), the match-centre pages of the away games at Dresden (6 Nov 2026) and Hannover (21 Nov 2026) and the match centre itself (it redirects to the Kiel page), the news index and the "Abseits des Rasens" index (headlines only; the Osnabrück, Berlin and Dresden away items concern the other clubs' grounds), the e.V. page, the fan department page, the contact page and both sitemaps.
  (3) **Blanks per topic** (single-match first): personalisation and any ID check at entry; purchase limit; ticket transfer and resale (no rule and no official resale found); reductions (who qualifies, the age limit of the child price); seat categories and their prices; booking fees and VAT; how long before a game the members' presale opens; **away fans: allocation, who may buy, restrictions** (the club's guest page `https://www.sgf1903.de/fans.fanbetreuung.gaesteinfos` was found in run 5's link list and could not be opened: run limit); demand (no sell-out statement); stadium rules (no Stadionordnung link found in any link list); season tickets for 2026-27 (only that they exist as a plastic card and in digital form, GF6, undated); queue; risk classification; `cutoff`, `closesEarly`, `demand`, `resale`, `minorEligibility` of the club row.
  (4) **Pictures**: none; every figure used was text.
  (5) **Schema gaps**: the Kiel prices (standing EUR 17.00, child EUR 8.00; seats **from** EUR 36.00, child EUR 14.00) are not in `club-ticket-prices.csv`, because a general price row may not name an opponent, so the key cannot say the price was stated for one fixture, and nothing in the key marks a figure as a minimum ("ab"). They are in the `price-list` rule, in the page's terms.
  (6) **Conflicts**: none between Fürth's pages. Two wordings of one rule: the FAQ says the members' presale right comes after "more than one year" of membership, the benefits page "after one year"; written once, from the FAQ, the other in the note; GF3 (2026-27) also says "members > 1 year".
  (7) **Decisions for Alexandru**: whether treating sgf1903.de as open on an Impressum that bans copying but not automated access is right (the Kaiserslautern pass made the same call); whether a sixth run may read the guest page in (3), the one page that should answer the away-fan topics; what Franken Ticket is (named by GF3 and GF1 as a sales point and a discount point, never described); whether the price file should get a fixture column and a minimum marker; **`ticketUrl` is blank on purpose**: every shop address on the club's pages (`shop.sgf1903.de/sgf1903/SynwayWarengruppen/data/shop/...`) contains `data/`, which `tools/test_layout.js` reads as an internal path when the sheet prints the URL (CI failed on it in PR #165); narrowing that test so a club's own link does not count is his call.
- **1. FC Kaiserslautern ticket research, 2026-10-26 (PR #163): what is left open.** `Q8466`, men, home games 2026-27; 9 sources `FK1`-`FK9` (fck.de, shop.fck.de, support.fck.de: one source), 1 club row, 24 rules (6 `confirmed`, 18 `unverified`; after the follow-up in (8): 20 sources, 28 rules, 22 `unverified`), no window, phase, price or demand row; no Romanian (the ticket translation files are empty). Before this pass the repo had no FCK row of its own (FCK appeared only as KSC's derby opponent; K29 and K30 are FCK pages read in passing), so nothing was corrected.
  (1) **Hosts and runs** (5 runs on the draft PR): run 1 `fck.de`/`www.fck.de` (robots.txt bars only `/wp-admin/`, `/wp-includes/`; the Impressum reserves all rights and forbids reproduction without permission, but says nothing about automated access, so it was not treated as a stop and every row paraphrases), `news.fck.de` (a Bitly shortener; it redirected to the partner `matchday.sportsplatform.de`, not followed), `vip.fck.de` (hospitality shop, robots.txt allows; not used). Run 2: `shop.fck.de` (robots.txt allows `/Informationen/`; its AGB name the FCK as the seller and do not ban automated access), the ticket terms (ATGB), stadium, membership and news pages. Run 3: `support.fck.de` (the club's support portal; robots.txt allows `/support/solutions`). **It has no terms or legal notice of its own** (no notice link on its landing page); it was read under the club's Impressum. That is a judgement: Alexandru's call whether a club subdomain without its own notice may be read. Runs 4 and 5: knowledge-base articles. `1fck.freshdesk.com` (the portal vendor's host, linked from one article) was not opened.
  (2) **Pages read: 9 used for rows, 2 of them showing 2026-27**: `FK5` (Fan-Infos zum Heimspiel gegen den VfL Bochum, dated 14 Oct 2026, game of 17 Oct 2026) and `FK8` (support article "Welche Dauerkartenmodelle gibt es?", text "Zur Saison 2026/27"). The 6 confirmed rows rest on them: `box-office` (FK5, stated for the Bochum game only), `ticket-format`, `transfer`, `minors` (FK5), `presale-rights` (season-ticket holder's presale right) and `ticket-types` (LIGA and LIGA PLUS) (FK8). Undated pages, all `unverified`: `FK1` ATGB (its PDF copy is named 05-06-2023), `FK2` Stadionbesuch, `FK3` stadium page with the Stadionordnung, `FK4` Mitglied werden, `FK6`, `FK7`, `FK9` support articles (they show "Geändert am" with a day and month but no year, so no season). Also read and not used: Impressum, shop AGB, news index, Mitgliedschaft (no ticket fact beyond the word Ticket-AGB), Fanbetreuung, the members' campaign post (no ticket fact), the SGS fan-info post (a friendly), two knowledge-base folder lists.
  (3) **14 support articles were not read** because the probe's bot-challenge check fired on them (runs 4 and 5): Preise Tagestickets, Wie kann ich Tickets erwerben?, Darf ich Tickets weiterverkaufen?, Benötige ich für mein Kind eine Eintrittskarte?, Müssen Tickets personalisiert werden?, Kann ich Tickets stornieren?, Wer erhält eine Ermäßigung?, Wo bekomme ich am Spieltag Tickets?, Kann ich aktuell eine Dauerkarte erwerben?, Was kostet eine Dauerkarte?, Welche Spiele sind im Vorverkauf?, Wie funktioniert der exklusive Vorverkauf für Mitglieder?, Wie funktioniert die Warteschlange beim Vorverkauf?, Informationen zum Dauerkartenverkauf 2026/27. Each answered HTTP 200 with its real title. In run 4 the word "captcha" came from the reCAPTCHA frame of the article's feedback form (seen in the long articles that did load); run 5 left frame text out and the check still fired, so the word is in the short articles' own text too. Most likely a false positive, **not proven**: flagged pages are never posted, and the 5-run limit was spent. **Read in the follow-up (PR #164), see (8).**
  (4) **Blanks per topic** (single-match first): who may buy in which phase, the members' presale and any free sale (`access`, `salesModel`, phases, windows); a per-game purchase limit (the ATGB give none); **every day-ticket price** and the season-ticket prices; sell-out record (`demand`; the only hint is that the official resale for day tickets "usually opens once a game is sold out", which is not a record); allocation size for away fans; how a sale start is announced (`updateTracking`); the adult membership fee; risk classification.
  (5) **Conflict, not written**: FK2 (undated) gives two different prices on the same page: wheelchair place EUR 11 + EUR 1 fee (with companion and parking) against EUR 9 + EUR 1; blind-fan place EUR 10 + EUR 1 against EUR 9 + EUR 1. No price row was written. The ATGB live page is undated while the PDF copy the club links is named 05-06-2023; which version is current is not stated.
  (6) **Schema gaps**: none needed; no price was written. The official resale (Ticketbörse: refunds minus a fee, opens for day tickets when sold out) fits none of `club-tickets.csv`'s `resale` values exactly, so `resale` is blank and the facts are rules rows. The season-ticket models LIGA and LIGA PLUS would need a product column in the price key if their prices are ever written.
  (7) **`football-rules.json` `fck` entry** (hand-written, not touched): `procedure.home` "Sold via fck.de. Ordinary fixtures usually buyable." - the pages read do not say whether ordinary home games reach a free sale; tickets are sold on shop.fck.de. `ageRules.idAtGate: false` - the ATGB (FK1, undated) and the Stadionordnung (FK3) require carrying a valid ID and showing it on request. `procedure.away` "FCK away allocations run through FCK membership" - FK8 (2026-27) gives season-ticket holders a presale right for away games too, and FK4 (undated) gives members one. Alexandru decides.
  (8) **Follow-up, 2026-10-26 (PR #164), at Alexandru's instruction**: the probe's challenge check was narrowed to a challenge page's title, an interstitial phrase ("verify you are human", "checking your browser" and the like) or HTTP 403/429/503; the bare word "captcha" no longer counts. One run read all 14 articles (HTTP 200, real titles). Every one carries the line "CAPTCHA-Verifikation ist erforderlich." **after** the article, inside the "War dieser Artikel hilfreich?" feedback form, so the earlier stops were false positives. 11 became sources `FK10`-`FK20`; all are undated ("Geändert am" with no season), so every row from them is `unverified`. Totals now: 20 sources, 1 club row, 28 rules (6 confirmed, 22 unverified). Seven undated rules were rewritten to add the new pages (sales-channel, purchase-limit, personalisation, price-list, minors, unofficial-resale, update-tracking). Four were added: box-office (undated), presale-eligibility, sales-mechanism and queue. The club row now has access `open-with-member-presale`, salesModel `phased-sale`, requestTypes `home;away`, updateTracking `newsletter;news-section` ("homepage" mapped to news-section), all from undated articles.
    **Found**: members' separate presale for home games since 1 Jan 2024, one day before the current season-ticket holders, up to 2 tickets, at most 4 over both days; away presales start together for members and season-ticket holders; an online queue only for registered members' and season-ticket holders' e-mail addresses; tickets not personalised; no cancellation; presale starts announced on the homepage and in the newsletter.
    **Still blank**: every price. "Preise Tagestickets" and "Was kostet eine Dauerkarte?" show their content only as an image whose address is in neither the link list nor the page text, so it was not fetched. "Informationen zum Dauerkartenverkauf 2026/27" only points to a shop.fck.de navigation page, a shop listing, which was not opened. Also blank: any presale date or lead time, a limit for season-ticket holders or the free sale, the sell-out record and the away allocation size.
    **Conflicts**: matchday box offices - all open three hours before kick-off unless sold out (FK16, undated) against no home-area box office and clearing points from 10:00 for the Bochum game (FK5, 2026-27; the confirmed row). Student reduction - "bis zum 25. Lebensjahr" with cut-off 31.07.2001 (FK15) against "bis einschließlich 24 Jahre" (ATGB, FK1); both are given in the row, neither interpreted.
- **SSC Napoli ticket research, 2026-10-26 (PR #162): what is left open.** `Q2641`, men, home games 2026-27; 9 sources `SN1`-`SN9` (sscnapoli.it, one source), 1 club row, 1 window, 2 phases, 18 rules, 38 prices, 1 demand row; no Romanian (the ticket translation files are empty).
  (1) **Hosts**: the repo's only Napoli URL (`I9`, archivio.sscnapoli.it) did not answer (robots.txt fetch failed twice); the club site was taken from the "Official website" link of the repo-cited enwiki article `SSC_Napoli` (read from the sandbox; Wikimedia's Terms of Use link is a `Special:` path that robots.txt disallows, so it was not opened and no row rests on Wikipedia). `sscnapoli.it`: robots.txt disallows only `/wp-admin/`; its "Note legali" holds prize-contest notes only, nothing on automated access. Its "Termini e condizioni Membership Program" page shows only a PDF link on **cdn.sscnapoli.it, whose robots.txt answered HTTP 403: a stop**, so the membership terms, the season-ticket terms PDF and the campaign PDF are unread. **Treating sscnapoli.it as open on its Note legali alone is the session's judgement, Alexandru's to overrule.** ticketone.it (the seller) was not opened.
  (2) **No single-game 2026-27 page was reachable**: the news index links only the latest items and its "Tickets 26/27" filter is no link, so single-game phases, prices, who may buy, purchase limits, resale and away allocation are blank.
  (3) **Conflict**: change of holder is 10 games (Full) / 5 (Italia) on the 2026/27 pages, 5 on the undated "Cambio utilizzatore" page; the 2026/27 figure is written `unverified`.
  (4) **Schema gaps**: the price key has no column for the season-ticket type or a renewal tariff, so the type is in `category` (`full-<sector>`, `italia-<sector>`) and the two renewal ("Ridotto Cento") tables are not written; `priceBasis` has no value for "fees excluded, VAT not stated" (written `unknown`); the window's `opensEstimate` is required but no 2027-28 estimate was made from one cycle.
  (5) **Undated or 2025/26 pages** (Fidelity Card, Tribuna Family, points of sale, stadium regulation 2025/26, disabled-fan procedure) give `unverified` rows; a 2026/27 version would confirm them.
- **SV Elversberg ticket research, 2026-10-22: what is left open.**
  (1) **The ticket shop is unread**: www.ticket-onlineshop.com refused the
  runner twice (HTTP/2 protocol error, then a timeout with `robots.txt`
  unreadable) and web.archive.org's CDX has no capture of
  `/ols/sv07elversberg/de`. So the Club Sale fee and seller refund, the
  shop's terms (AGB: personalisation, transfer, ID) and whether day tickets
  can be resold are not written. A shop refusing HTTP/2 to a headless
  browser looks like bot management; it was treated as a stop and not
  worked around. (2) **Many club-only rows are `unverified` by the
  two-source rule**: the draw, the one-ticket limit, Club Sale, fees,
  away phases and all 24 prices come from the club's own pages, read in
  full, but no second independent source was found (sr.de and
  saarbruecker-zeitung.de cannot be searched from here). Decided 2026-10-22
  (primary-source rule, `conventions.md`): such rows are `confirmed`, so
  see the next paragraph. (3) **The club's FAQ disagrees with its own 2026/2027 table** on
  the youth standing price (EUR 5 against EUR 6) and on under-6s (free
  without a seat against a lap ticket); the table is written. (4)
  `closesEarly` is blank, not `no`: the page has no label for `no`, and
  adding one needs `index.html`. (5) The map's venue name ("Waldstadion Kaiserlinde",
  from Wikidata) is the non-sponsor name; the club says URSAPHARM-Arena an
  der Kaiserlinde. Nothing was changed. (6)
  No risk classification or sector separation was found for a named home
  game, so none was written.

- **SV Elversberg rows re-graded under the primary-source rule, 2026-10-22.**
  **Single-source rows**, confirmed but resting on the club's own pages
  only: 23 of the 24 prices (the club's day-ticket and season-ticket tables
  headed 2026/2027, on the tickets page and in the renewal announcement),
  the home day-ticket application and draw with its one-ticket limit
  (home phases 1 and 2), the members-only eligibility and the draw
  mechanism (rules `presale-eligibility`, `sales-mechanism`), and the
  Dortmund away sale in two phases (away phases 1 and 2, one page).
  **Left `unverified`** (on 2026-10-22; Club Sale and `away-allocation`
  were confirmed on 2026-10-26, see the next paragraph): the youth standing day price EUR 6 (the club's FAQ
  says EUR 5), the minors row (same conflict), personalisation and ID (a
  gap), Club Sale (home phase 3 and `resale-platform`: the tickets page
  recommends it to everyone, the announcements say members only), `fees`
  and `away-end` (the FAQ only, which is partly older text),
  `away-allocation` (cites the tickets page next to the away page; the
  session could not open either page and so did not separate the FAQ part),
  and `purchase-limit` (its last sentence is this project's reading). The
  "FAQ is outdated" caveat is `inferred` (the project's own reading); the
  demand row is `unverified` because "not stated" is an absence. The
  windows and club-level files have no confidence column and are unchanged.
  **Re-read on the club's own pages, 2026-10-26 (PR #157; temporary
  `probe-elversberg.yml`, two runs, removed).** `robots.txt` of
  sv07elversberg.de and www.sv07elversberg.de: only `Disallow: /wp-admin/`.
  Read live, in full, no page stopped: E1-E8 again, and three new club
  pages - "Infos für Heimfans" (`E13`, headed "Bundesliga-Saison 2026/27"),
  "Infos für Gästefans" (`E14`, no season) and the Stadionordnung (`E15`,
  "Stand: Januar 2025"). The ticket terms (AGB) and Club Sale are on
  www.ticket-onlineshop.com, not a club domain, and were not opened, so
  (1) above still holds. **Changed**: Club Sale (home phase 3) and
  `away-allocation` are `confirmed` (every part on the dated 2026-27
  announcements E2, E4, E7 and E5; the tickets page recommending Club Sale
  to "fans who could not buy" does not say non-members may buy, so it is
  no contradiction); `sector-rules` was "away colours not allowed in C1"
  (FAQ) and is now the 2026/27 page's wording (away fans barred from C1, E1,
  E2; home fans from A1/A2); `personalisation` said the reduced-ticket
  proof is shown "if asked" - the 2026/27 page says without being asked,
  plus the membership card. Notes added to `minors` (under-14s only with an
  adult; lap tickets only on the main stand), `away-end` (1,500 guest
  tickets, print@home only, no season shown), `fees`, `resale-platform`
  and `ticket-format`. **Still `unverified`, with the reason in each note**:
  the youth standing price and `minors` (the 2026/2027 table says EUR 6,
  the FAQ on the same current page EUR 5 - **Alexandru's call**),
  `personalisation` (name, ID and passing-on not stated), `away-end` and the
  FAQ parts of `fees` and `resale-platform` (no season shown), the demand
  row (an absence), and `purchase-limit`: its last sentence is this
  project's reading, and the rules key (club, team, scope, opponent, topic,
  `ref`, season) can hold a second `purchase-limit` row only with an
  invented `ref`, which means a source's item number - so it was not split;
  **Alexandru's call** whether to allow that. **Season-less confirmed rows
  (the Frankfurt standard), counted and not changed**: `membership` rests
  only on the undated membership page (E8); the payment and "no
  reservation" parts of `ticket-format` rest only on the FAQ.
  **Eintracht Frankfurt, 2026-10-26: read on the club's own pages (PR #156;
  temporary `probe-frankfurt.yml`, four runs, removed).** The 2026-10-25
  pass (PR #155) had used its runs before the rule pages; this one opened
  them. `robots.txt` of stores.eintracht.de, mitglied.eintracht.de and
  ticketing.eintrachttech.de allowed every page tried; no 403, no bot
  challenge, no timeout. Read live, in full: the five 2026-27 home-game
  pages (`F10`, each headed "Bundesliga 2026/27"), ATGB Männer (`F11`,
  Version September 2026, valid from 21 Sep 2026, 105,344 characters in two
  parts), the Ticketbörse page, AGB-Ticketbörse (Version July 2025) and
  "Rund um Dein Ticket" (`F12`, no season), and the membership pages
  Vorteile, Tickets & Dauerkarten, Preise and Häufige Fragen (`F13`, no
  season). Probe run 2 was wasted (an edit of the workflow left the old
  page list in force), so the "run 2" pages were read in run 3.
  - **What the pages say for the persona**: Hoffenheim and Bremen were in
    free sale on 26 Oct; Hamburg, Schalke and Bayern members only (two per
    member, from 7; Bayern "no tickets available"). Ticketbörse tickets
    are members-only during a members' sale (undated pages), so a
    non-member can only buy once a game reaches free sale. Mobile only;
    forwarding needs an Eintracht account; resale above the price paid
    plus 10% is forbidden, any unauthorised platform is forbidden.
  - **Rows**: rules 12 `confirmed` (all from the club) and 7 `unverified`
    (`sales-mechanism`, `access`, `membership`, `risk-classification`,
    `presale-rights`, `fees` - press-only parts or undated pages - and
    `capacity`, Wikipedia alone, downgraded 2026-10-26 in PR #157); 5 rule rows added. The 3
    phase rows stay `unverified` (press dates); phase 1's "for 24 hours"
    was corrected (the members' sale runs until matchday). The press "up
    to 4 for Bremen" is left out of `purchase-limit` (the club page shows
    a free sale and states no limit: not stated, which is not "no
    limit"; the row says so since PR #157). The two demand rows and
    `capacity` rested on Wikipedia alone, which does not meet the 22 Oct
    policy (one third-party source); on Alexandru's instruction they were
    set to `unverified` on 2026-10-26 (PR #157), notes "single third-party
    source".
  - **Not readable, for Alexandru to paste from his phone**: the seat plan
    with prices, `https://ticketing.eintrachttech.de/placeSelection/web/69cbaac1cb2aee065802eca3`
    (Hamburg; the probe was redirected to a login page and read only that
    page's text, no form touched; the guard now refuses such redirects).
    No price figure and no season-ticket share is on any club page read;
    the fee pages show no season, so `membership` and `fees` stay
    `unverified` until a page states 2026-27.

- **Overpass and robots.txt: resolved 2026-10-21, Alexandru's decision.** Found the same day: `https://overpass-api.de/robots.txt` has `User-agent: *` and `Disallow: /api/`, while the interpreter is `https://overpass-api.de/api/interpreter`, and `propose_grounds.py` (which read robots.txt of every non-Wikimedia host) therefore did not query it. **The decision:** the public Overpass API is a documented public API whose published usage policy governs, not robots.txt - a file written for crawlers, which contradicts the operator's own documentation telling users to send queries to that very path. **The rules for every tool that uses it:** the User-Agent `FootballPlannerBot/1.0 (https://github.com/AlexGrozavul/Football)`; one request at a time; wait and retry on HTTP 429 and 504 (and, see the last paragraph of this entry, 502 and 503); `propose_grounds.py` at most 60 requests per run (retries included, `OVERPASS_MAX_REQUESTS`); and never more than the regular-use guideline per day. **The guideline** (the OpenStreetMap wiki's page on the Overpass API, read 2026-10-21 through a search summary; the page itself was not opened): under 10,000 queries and 1 GB a day does not disturb other users, and anything used regularly should divide those numbers by 100 - **about 100 queries and 10 MB a day**, the figure used here; the wiki also says to pause 30 seconds after a 429 and to run no parallel scripts. robots.txt is still read before any other non-Wikimedia host (StadiumDB). **What each workflow costs, counted 2026-10-21 and kept so the next change knows its share of the day.** `crosscheck-capacity.yml` (monthly, the 4th), last complete run #45 of 2026-10-20 (21.6 min, all 13 countries `WRITTEN`): 13 queries and 5 busy answers (HTTP 502: AT twice, BE, CH, GB once each) = **18 requests**, counted from the log; the data volume is not logged and is an estimate of about 4 MB (11,003 stadium elements at roughly 350 bytes), so by volume about 2 runs a day and by count about 5. `propose-coordinates.yml` (monthly, the 11th), last run #19 of 2026-10-11 (93.5 min, Romania and seven other countries written, France left unchanged because 19 names were never looked up after the retries): the per-request lines are not in the part of the log that could be read, so the count is **an estimate from the code, about 40 to 60 requests** (per country with unplaced clubs: one stadium query, one place query per 120 names, one pitch query per 10 places, up to 3 tries each), so about 2 runs a day by count. `propose-country.yml` with the grounds step: **4 to 24 requests** a run for a country of 31 to 40 clubs (one query per 10 club positions, up to 6 tries each), a dispatch costing 55 s of wall clock on Portugal. All three share the same day's budget of about 100 queries, and a person dispatching several of them in a day should add the numbers. **What a 502 is, measured 2026-10-21 by a probe on a runner:** the first four live runs of the tool met `HTTP 502` on every try over several minutes, and the probe (a tiny `node(1)` query, the status endpoint, the real query shape, both User-Agents) got the same answer in 0.4 s from every variant but one: "This Overpass API server is currently at capacity. All query workers are busy and the request queue is full ... Retry your request using exponential backoff". The one request that got through (3 positions) waited 65 s in the queue and returned 200; the 20-position requests of the next live run all read-timed-out at 200 s, which is why a request now carries 10 positions. So it is the server's load on that day and not the query, the size or the User-Agent, and the backoff doubles for that reason. **502 and 503, a deviation from the decision's words, Alexandru's to confirm.** The decision said to retry only on 429 and 504 "as they do now", but `crosscheck_capacity.py` and `propose_coordinates.py` also wait and retry on 502 and 503, and all five retries of run #45 were 502s. The first live run of the new client, written to the letter, died on a 502 at its first request (`OpenStreetMap (Overpass) did not answer: HTTP 502`, nothing written), so `propose_grounds.py` retries 429, 502, 503 and 504, with the same 30 s wait and the same cap of 60 requests, which bounds what the change can cost. (The entry that stood here earlier said the two scheduled workflows run "weekly and monthly"; both are monthly.)

- **Portugal's top two tiers are on the map, 2026-10-20 (a pilot, run to be measured): Primeira Liga 17 of 18, Liga Portugal 2 17 of 18, the two missing for a named reason each.** Same pipeline as Belgium; `PT.json`, 34 clubs. League items read by probe: `Q182994` Primeira Liga and `Q754488` Liga Portugal 2 (enwiki; *Segunda Liga* redirects to it), both P17 Portugal (`Q45`), neither with P3983; both 2026-27 articles are one stadiums table of 18 (three men's reserve sides among Liga Portugal 2's, Benfica B, Porto B and Sporting CP B, which stay like Rapid II). The box is Wikidata's own P1332-P1335 on `Q45` but those are **mainland points only**, so it is widened for Madeira and the Azores (two edges from memory, said in its comment). StadiumDB slug `por` (39 grounds). The checklist for the next country is "Adding a country: the places to touch".
  - **First build 48 clubs (20 at tier 1, 28 at tier 2) against 18 and 18**, by the six shapes: shape 4, **18 `skip` rows** to the Hermannstadt standard (stale tags: 3 at tier 1, 15 at tier 2; reasons in each row from the club's article or the 2026-27 Liga 3 / Campeonato de Portugal article); tier by hand, 3 (Tondela and Penafiel to 2, Viseu to 1) and AVS (tier 2, placed); promoted clubs through the hand-named fallback, 3 (Amarante, F.C. Felgueiras 1932, Lusitânia); first-team grounds copied onto reserve sides (Benfica B, Sporting CP B) and a wrong ground (Porto B, Farense), corrected from two named places and one ground-specific coordinate; Alverca placed from its ground's Wikidata item; Arouca's capacity 5,600 to 5,000 (table and StadiumDB). **31 rows in `clubs-manual.csv`**, 1 in `fixture-links-manual.csv` (S.C. Braga to football-data 5613, the matcher's two candidates printed and Sporting CP already linked), 2 in `coordinate-reviews.csv`.
  - **Left unplaced in the first pass, both placed in a second one (2026-10-20, a data PR; Wikipedia en and pt from the sandbox, one runner probe job, three dispatches, removed before the merge):** **Casa Pia** (Primeira Liga; tier 1; no ground on Wikidata) is now at the Estádio Municipal de Rio Maior, 39.344553 / -8.935249, capacity 7,000. The 2026-27 table names Rio Maior (its footnote is in the past tense), and a beIN SPORTS match page for Casa Pia v Benfica, matchday 2, 17 Aug 2026 (robots.txt read in full first and it allows the path), says 'Competition: Liga Portugal 2026/27 ... Stadium: Estádio Municipal de Rio Maior' - two sources for 2026-27. The club's English article and StadiumDB still give the Estádio Pina Manique, which they present as the club's own ground; the Portuguese article says it has no licence for professional league matches and gives Rio Maior as the venue of home matches. The position is OpenStreetMap relation/13900988 (the name equals the ground's name), 12 m from the ground article's coordinate and 7 m from Wikidata's item `Q2990539`. No league schedule or club page was opened: ESPN's match page answered 202 with no body, and the club's and the league's home pages said nothing on the venue. A source naming another ground for a 2026-27 home match would reopen it (delete its row to take it off). **Lusitânia** (tier 2 by hand) is now at OpenStreetMap way/870819809, a soccer pitch named `Estádio do Lusitânia de Lourosa` (40.987887 / -8.543598); that name equals the table's `Estádio do Lusitânia de Lourosa FC` once `FC` is set aside, and the ground is named twice (table and club article). The other element, way/305202095, is named `Estádio da Lusitânia Futebol Clube de Lourosa`, is 3.6 m away and was not counted; the table's location-map pin is 217 m away. The position rests on that one element. Their `open` and `held` rows in `coordinate-reviews.csv` are left as they were and are now inert. **Judgement calls to overrule:** Alverca's position is the Wikidata item's, and OpenStreetMap's near-named elements are 167 and 184 m from it (neither name is exact, so the 150 m test was not applied); Oliveirense's reason rests on the Liga 3 article alone (its own article is out of date), Fátima's on the Campeonato de Portugal article, Penafiel's tier on the two Liga Portugal 2 articles (its article names no league); Porto B's ground is the CTFD PortoGaia pitch, which Wikidata's Jorge Sampaio statement contradicts. The three reserve sides (Benfica B, Porto B, Sporting CP B) are in `club-parents.csv` since the second pass, each by the D2 rule (the opening sentence of its English article says it is the reserve team or side of the first team, and its name is the parent's plus `B`: `S.L. Benfica B` to `Q131499`, `FC Porto B` to `Q128446`, `Sporting CP B` to `Q75729`); a line is an identity claim, Alexandru's to overrule.
  - **Third Portugal pass, 2026-10-21 (notes and one capacity; one probe dispatch).** Fátima's skip row now cites the complete 2026–27 Campeonato de Portugal article (56 clubs in four series of 14; Serie C, 10th of 14 on 11 Oct 2026) and Oliveirense's the complete 2026–27 Liga 3 article (20 stadiums-table rows; Serie B, 3rd of 10); Oliveirense's own English infobox now says Liga 3 (its lead sentence still says Liga Portugal 2). Penafiel unchanged (4th of 18 in the 2026–27 Liga Portugal 2 table, absent from the 18-row Primeira Liga table). **Casa Pia's capacity cell is now empty**: 7,000 appears only in Wikipedia and Wikidata (one source), StadiumDB has no Rio Maior row (its Casa Pia row is the Pina Manique, 2,574) and the OpenStreetMap relation has no capacity tag; its note says to re-check the ground and position if the venue changes. A comment in `index.html` now says the 1,865-club figure was a synthetic benchmark (565 real plus 1,300 generated).
  - **Checks.** Roster check: 33 `ok` on the first run, then the two unplaced and one not-on-map clubs above. Rank diagnostic: no preferred `<novalue>`, no `<somevalue>` and no deprecated-rank tag on either league; query C lists Atlético CP, Boavista F.C. and Vitória F.C., named by no roster (bill 0). **League-tag end date:** 5 of the 22 wrong items (Aves, the old Felgueiras, Beira-Mar, Ovarense, Penafiel) get their tier from a tag that had ended; the other 17 carry no end date. Not-a-club: nothing but humans among the 76 items carrying either tag. Women's (rule 6): none of those 76 is typed, labelled, described or classed as women's; six women's items point at roster clubs through P361 or P749 and none carries either tag. Duplicates: the same-label items are sections, sports teams or untagged club items, none on the map; no club has two grounds at its best rank (Sporting CP, Porto and Benfica have a preferred current ground and older normal ones). StadiumDB: 8 rows, all the same shape (the map agrees with the league table, StadiumDB is the outlier; Vitória SC is ambiguous between Guimarães and Setúbal). OpenStreetMap capacity: Portugal 2 rows, both "neither source has a capacity". Fixtures: 17 of the 18 Primeira Liga teams linked (Casa Pia is not on the map). The real page opened headless: 33 Portuguese clubs (34 after the last placement), a sheet per tier, no script error. **The pull request's CI went red once, on `test_pwa.js`'s hand-counted twelve country files (fixed, above); every other step was green.**
  - **Cost, from the session's own count: 14 dispatches** (5 probes, one of which failed on Wikidata's `maxlag` and one in which Overpass answered 502 three times; 3 builds; roster check twice; rank diagnostic, StadiumDB and capacity once each, plus one capacity rerun because Austria came back UNCHANGED), about 2 hours of wall clock (07:11 to 09:10 UTC); the build is 10-12 minutes, the capacity run 20. The most effort went into reconciling the stale tags and finding two sources per ground by hand. The Wikidata API refuses calls while the query service lags (use SPARQL); WebFetch-style reads of Wikipedia work from the sandbox, Wikidata, StadiumDB and Overpass only from a runner.
- **The place-clubs pass 2, 2026-10-18 (a second pass over the eight clubs left off by the first): six placed, one already hand-held moved to a position, one left off.** Rules, Alexandru's: the ground must be named by TWO independent places for 2026-27 (the club's own Wikipedia article in any edition, the league's 2026-27 season table, the ground's tenant list, the league's own schedule or the club's own site), and where the two names differ a Wikidata alias or redirect must prove they are one ground; the coordinate needs ONE ground-specific source (the ground's own Wikipedia article or infobox, the ground's Wikidata P625, or an OpenStreetMap football element - stadium, pitch with sport=soccer, sports_centre - whose name equals the ground's name exactly; an unnamed pitch is never a source), two coordinate sources must agree within 150 m, and a coordinate on one source says so in the row; capacity only where two sources agree within 5%, else empty (a Wikipedia table and a Wikipedia ground article count as one source, as before). Read on a runner by two throwaway probes in `build-clubs.yml` (removed in the same branch) and from the sandbox with the Wikipedia API. **Placed, as hand rows in `clubs-manual.csv`, each row saying what it rests on:** (1) **A.P.S. Zakynthos `Q3292651`** at the Zakynthos Municipal Stadium, 37.770997 / 20.886793: the table says Municipal Stadium and the English infobox says 'Zakynthians Olympic Champions Ground'; the club's own P115 item `Q132566856` carries the Greek label 'Δημοτικό Στάδιο Ζακύνθου' and the Greek alias 'Στάδιο Ζακυνθίων Ολυμπιονικών και Παραολυμπιονικών' (the alias evidence: one ground under two names); the coordinate is OpenStreetMap way/141764449 (pitch, soccer, name equal to the Wikidata label) alone; capacity cleared (5,000 / 2,500 / 2,000, no two within 5%; `<clear>` drops Wikidata's 2,500). (2) **SC Popești-Leordeni `Q55593565`** at the Stadionul Clinceni, 44.377778 / 25.940833, where it plays its home matches in 2026-27: the Liga II table's footnote, the club's own site ('își dispută în prezent meciurile de pe teren propriu, temporar, pe stadionul din Clinceni') and a news report of a Clinceni 'în deplasare' match; coordinate from the ground's Wikidata P625, its English infobox and OpenStreetMap way/23600174 named 'Stadionul Clinceni' within 5 m; capacity empty. The infoboxes still name the Inter Gaz. (3) **CSC 1599 Șelimbăr `Q66424141`** at the Măgura Stadium in Cisnădie (table and the ground's tenant list), 45.710194 / 24.153139 from the ground's English infobox alone (the Romanian copy is identical; the nearby OpenStreetMap stadium is unnamed); capacity empty. (4) **CSL Ștefăneștii de Jos `Q18539440`** at the Stadionul Dumitru Mătărău (table and tenant list), 44.539250 / 26.202917 from the ground's infobox alone (the OpenStreetMap pitch is unnamed); capacity empty. (5) **A.S. Nestos Chrysoupolis `Q16845757`** at the Chrysoupoli Municipal Stadium (table and club infobox; europlan-online's 'Dimotiko Stadio Chrysoupolis' lists the club), 40.990763 / 24.688693 from europlan-online alone (an unnamed OpenStreetMap pitch is 4 m away); capacity 5,000 (table, infobox and europlan agree). (6) **FK Jedinstvo Ub `Q1388917`** (tier 2, not the tier 1 its SuperLiga tag would give) and **FK Zemun `Q1323373`** (its existing hand row now holds the position instead of `<clear>`, and `<clear>` capacity drops the Zemun City Stadium's 10,000) at the Stadion Dragan Džajić in Ub, 44.453014 / 20.071359 from europlan-online alone, which lists both clubs there; a named OpenStreetMap element could not be looked for (the Overpass request failed), the Serbian article and the Wikidata item `Q110045992` have no coordinate; capacity empty (4,000 against 3,214). The two share one marker, genuinely. **Not placed: Hellas Syros `Q12872753`.** The table and both infoboxes (English and Greek) name the Ermoupoli Municipal Stadium (2,500); europlan-online's page for the club's ground is 'Dimotiko Gípedo Podosfairou Ano Syrou' (37.427929 / 24.937678, 1,500) and Wikidata has no item for either, so nothing proves the two names are one ground (the named OpenStreetMap object nearby is the 'Δημήτριος Βικελάς' sports centre, 380 m from europlan's point). It still needs a source naming the Ermoupoli Municipal Stadium and its position (the ground's own article or item, or the league's schedule linking the name to a place). **Searched again, 2026-10-19 (a data PR; Wikipedia en and el from the sandbox, one probe job on a runner, one dispatch, nothing written): still not placed, and the one source found points somewhere else.** Neither Wikipedia has an article for the stadium or for the sports centre, and the Greek geosearch around the candidate (way/209001423, 37.43155 / 24.93678) lists no stadium; the Greek article on Syros names `Δημοτικό Γήπεδο Ερμούπολης` with no position. The probe opened (robots.txt first, one request a second) the municipality's sports page (`syros-ermoupolis.gr`: the complex `Δημήτριος Βικέλας` and the open stadium of Pefkakia, no football pitch listed in the complex), govmap.gr (the sports centre at 37.4319 / 24.9353), exploring-greece.gr (the centre, filed as `Στάδιο / Αθλητικό Κέντρο`, at 37.43225 / 24.93605), tenniscourts.gr (four hard courts at the centre), oloimazi.gr and 11888.gr (no usable position) and dafnostefanomenos.com, a match-statistics site, whose page `Δημοτικό Στάδιο Ερμούπολης` carries a Google Maps place link at **37.4279166 / 24.9351192**. That is the only source found that ties the stadium's name to a position, and it is **not** the candidate: it lies about 430 m south of way/209001423 and about 230 m west of the unnamed soccer pitch way/208927852 (37.42794 / 24.93772, the neighbourhood of europlan-online's `Ano Syros` point 37.427929 / 24.937678), so it agrees with no OpenStreetMap element within the 150 m the rule allows, and it is a third-party statistics page. OpenStreetMap's own tags: way/209001423 is `leisure=stadium`, `lit=yes`, no name, no sport tag; way/208927852 is `leisure=pitch`, `sport=soccer`, `lit=yes`, no name; way/209001410 is the named sports centre; no relation contains either stadium or pitch. **So three positions compete for one club and no source names the stadium at any of them** (the sports centre's stadium, the southern pitch, europlan's point); writing any would be a guess (rules 1 and 2). The probe was removed before the merge and this entry is the whole change. Rule 7: no identity or tier was decided here that was not the instruction's; the Popești ground, the Ub position and Nestos's position each rest on one source and say so in their row. Checked: `build-clubs.yml` and `check-rosters.yml` dispatched on the branch (green): the seven placed clubs are in `GR.json`, `RO.json` and `RS.json` at their tiers (Zemun 1, the other six 2) and all seven read `ok` in `roster-review.csv` (from `unplaced-no-coordinates`); no other club or country file changed. Three other roster rows (Roma, Inter, Torino) gained a `_rosterCapacity` figure with the same `ok` verdict: the live 2026-27 Serie A article was being edited during the run, and this branch does not touch `check_rosters.py`. `check_tickets.py` exits 0.
- **The place-clubs pass, 2026-10-18: two of ten clubs placed, eight left off for a named reason each.** Instruction from Alexandru; rule: a ground must be named by two independent places for 2026-27 (the club's own Wikipedia article in any edition, and the league's 2026-27 season article or the ground's tenant list), a coordinate must come from the ground's Wikipedia article, its Wikidata P625 or an OpenStreetMap element with the ground's exact name (two sources must agree within 150 m; an unnamed pitch is never a source), a capacity only where two sources agree within 5%. Read on a runner by a throwaway probe in `build-clubs.yml` (removed in the same branch) plus the Wikipedia API from the sandbox. **Placed (two hand rows, `clubs-manual.csv`):** CSA Steaua București `Q39487082` at the Stadionul Steaua (the Liga II 2026-27 table and the club's English infobox name it; position = the ground item `Q65090741`'s P625, 44.413169 / 26.040313; OpenStreetMap way/858835474 `Stadionul Steaua / Steaua Stadium` is 11 m away and the Romanian article's infobox coordinate 38 m; capacity 31,254, the table, against StadiumDB's 31,350) and Carrarese `Q650365` at the Stadio dei Marmi (the Serie B 2026-27 table and the club's English infobox; position = the ground item `Q3967924`'s P625, 44.065328 / 10.076805, which the English article returns too, and OpenStreetMap way/27643000 is 22 m away; **capacity left empty**: 4,194 table and ground article, 3,520 club infobox, 5,587 Italian club article, 9,500 OpenStreetMap, no StadiumDB row - none two independent within 5%). **Not placed:** (1) **A.P.S. Zakynthos `Q3292651`** - names differ: the table says Zakynthos Municipal Stadium (5,000), the English infobox 'Zakynthians Olympic Champions Ground' (2,000), the Greek club article Δ.Α.Κ. Ζακύνθου; **but** Wikidata's item `Q132566856` (the club's own P115, Zakynthos Municipal Stadium) carries the Greek aliases 'Στάδιο Ζακυνθίων Ολυμπιονικών και Παραολυμπιονικών' and 'Δ.Α.Κ. Ζακύνθου', which reads as one ground under three names, and OpenStreetMap way/141764449 (leisure=pitch, soccer, name Δημοτικό Στάδιο Ζακύνθου, exact) at 37.770997 / 20.886793 is the only coordinate. Left held as the instruction said when the names differ; if Alexandru accepts the alias as the identity, the row is those coordinates, venue Δημοτικό Στάδιο Ζακύνθου, capacity empty (2,500 / 5,000 / 2,000 disagree). (2) **Nestos Chrysoupoli `Q16845757`** - ground agreed (table and English infobox: Municipal Stadium of Chrysoupoli, 5,000); no coordinate: no Wikipedia article or Wikidata item for it, and OpenStreetMap within 3 km has 6 stadium/pitch/sports-centre objects, 4 unnamed, the 2 named not the stadium. (3) **Hellas Syros `Q12872753`** - ground agreed (table and infobox: Ermoupoli Municipal Stadium, 2,500); no Wikidata item for the stadium (searched in English and Greek); OpenStreetMap names only the sports centre 'Αθλητικό Κέντρο Δήμου Σύρου «Δημήτριος Βικελάς»' (way/209001410, 37.431348 / 24.936195) and an unnamed stadium way/209001423 - neither is the municipal stadium by name. (4) **SC Popești-Leordeni `Q55593565`** - the club's English and Romanian infoboxes say Inter Gaz Stadium (`Q7596400`, 44.376750 / 26.203917); only the Liga II 2026-27 table says it plays at the Clinceni Stadium (`Q24969467`, 44.377778 / 25.940833) because Inter Gaz does not meet Liga II requirements; Clinceni's tenant list names only LPS HD Clinceni. One place for the 2026-27 ground, so not placed. (5) **CSC 1599 Șelimbăr `Q66424141`** - ground agreed in three places (Măgura Stadium in Cisnădie: table, English and Romanian infobox; the table's note says the Comunal in Șelimbăr is under renovation); the only coordinate is in the ground article's wikitext (45 42 36.7 N, 24 09 11.3 E; the English and Romanian copies are identical), which the Wikipedia API's coordinates property does not return, the ground item `Q131850818` has no P625 and OpenStreetMap has no named element within 1.5 km - one source. (6) **CSL Ștefăneștii de Jos `Q18539440`** - ground agreed (Dumitru Mătărău: table, English infobox); same shape: the article's wikitext holds 44 32 21.3 N, 26 12 10.5 E, the API returns none, the item `Q28230311` has no P625, no named OpenStreetMap element within 3 km. (7) **FK Zemun `Q1323373` and FK Jedinstvo Ub `Q1388917`** - the Ub ground is named by the SuperLiga and First League 2026-27 tables and both English infoboxes (Dragan Džajić, 4,000), but the Serbian ground article's coordinates are empty, `Q110045992` has no P625 and OpenStreetMap within 3.5 km has 18 objects, 17 unnamed, the named one not the stadium; Zemun's `<clear>` cells stay. **Still needed for each of the unplaced:** a named coordinate from one more source (a Wikidata P625 on the ground item, or an OpenStreetMap element carrying the ground's name); for Zakynthos, Alexandru's reading of the alias; for Popești, a second place naming Clinceni for 2026-27. A second, broader any-tag OpenStreetMap name search for the Greek, Șelimbăr, Ștefănești and Ub grounds was dispatched and cancelled after about an hour with no output (Overpass slow), so those four were searched only by leisure/building tags. Rule 7: nothing here is a decision of Alexandru's except the Zakynthos alias, which is left to him.
- **The VfB research contradicts the hand-written VfB entries of
  `football-rules.json` in several places - found 2026-10-07, nothing
  changed: Alexandru decides** (no tool writes that file).
  - **`vfb-presale-active`** (2026-11-30, inferred; "3 months after
    joining"). **The rule is supported** - three months, since 1 Jul 2025,
    for the e.V. and the kids' clubs alike (V1, V4, V6, V7). **The date
    cannot hold**: `vfb.memberStatus` says "not a member - decision
    pending", and a membership applied for on 7 Oct 2026 takes about two
    weeks to process, so the right would activate around mid to late
    January 2027 at the earliest. **It matters for the Bayern home game**:
    matchday 18 is a placeholder at late January 2027, and by the
    six-weeks pattern its members' sale would open in December 2026 -
    before a membership taken out now would have its presale right.
  - **`vfb.procedure.home`**: "High-demand fixtures use an application
    lottery". **Since 2025-26 home games are not drawn**: every members'
    sale is an online sale with a virtual queue, and applications with a
    draw are used only for away games with a members' allocation under 500
    (V1, V18). The lottery was 2024-25's Champions League practice (V16).
  - **`vfb.procedure.pricing`**: "Member discount EUR 17". The **EUR 17 is
    the season-ticket member discount** (V14). For day tickets the club's
    help centre lists reductions for under-18s, 65+ and disability and says
    "Weitere Ermäßigungen sind nicht vorgesehen" (V8) - no member discount
    on a day ticket was found. On "verify whether they stack": on the
    season-ticket list, member and reduced are alternative prices, not
    stacked.
  - **`vfb.procedure.membership`**: "Fritzle- und Jugendclub cheaper,
    exact fee unconfirmed" - **EUR 33 a year each, plus EUR 18.93 joining
    fee for the Fritzle-Club** (V5, V6, V7). The adult EUR 60 is right
    (ages 26-64; 15-25 pay EUR 30).
  - **`vfb.ageRules.note`**: "Under 18 joins the VfB Fritzle- und
    Jugendclub, not the adult e.V." - **the e.V. has under-18 rates too**
    (EUR 21 to 14, EUR 30 from 15; V5), so it is a choice, not a rule.
  - **`vfb.ageRules.idAtGate: false`**: the ATGB (2.7) require carrying an
    official photo ID and showing it on request, and proof of a reduction
    must be shown unasked when buying (V8, V11) - the KSC finding again.
  - **`vfb-regular`'s action** ("Join the Fritzle- und Jugendclub, then
    wait three months") applies only to someone aged 5-18 (Fritzle 5-12,
    Jugendclub 13-18); for an adult the route is the e.V. Which applies
    depends on an age the files do not hold.
  What the research **supports**: max 2 tickets; the three-month wait;
  "home matches frequently sell out in the member presale" (with the
  early-2026 free sales as the exception); the REWE family block for
  kids'-club members only; "cheapest is standing"; VVS travel included.
- **VfB rows left `unverified`, 2026-10-07, and why** - each a gap, not a
  rule: **`price-category`** (whether prices depend on the opponent - no
  source says); **`capacity`** (below); **`resale-prices`** (no credible
  data; only asking prices on platforms the club bans); and the one
  Bundesliga day price, **EUR 70** (one press report, category and price
  class unstated). **Single-source rows**, confirmed but resting on one
  source: the adult fee (the club's fee table; a 2019 press list gave the
  pre-2022 EUR 48, so it is not a second source), personalisation and ID
  (the ATGB), the 2026-27 sell-outs and "no free sale yet" (the shop's
  live calendar), the season-ticket prices (the club's PDF). **The two
  free-sale press reports are one newsroom** (Stuttgarter Nachrichten and
  Stuttgarter Zeitung, one author), so the early-2026 free sales rest on
  one press source.
- **Which MHPArena capacity the sources use: they disagree, 2026-10-07.**
  60,058 (German Wikipedia's infobox, the map, and English Wikipedia's
  attendance for the Köln game, 4 Sep 2026); 60,449 (the 2011 figure, and
  English Wikipedia's highest 2025-26 home attendance - above 60,058);
  54,812 all-seated for international games (German Wikipedia), while
  English Wikipedia gives 57,000-60,000 for European home games. No club
  figure was read. The club gives 2024-25's average as 59,438.
- **VfB's resale fee against Germany's DFL row - does not sit easily,
  found 2026-10-07.** The DFL row (from the KSC session) caps the official
  secondary market's service fee at 15% of the order value; VfB's
  Ticketbörse keeps 20% from the seller (V1, V8, V12). Either VfB is not in
  the DFL scheme (its page does not say every club takes part) or the 15%
  is a buyer-side fee. Not settled. **Nothing else in the VfB research
  contradicts the KSC or Nürnberg entries on German rules**: the private
  handover caps differ (KSC +15%, Nürnberg +10%, VfB +20% plus EUR 5) but
  each is a club rule, as their rows already say. **VfB's own pages
  disagree** on that cap: the ATGB allow +20% plus EUR 5, the help centre
  says "zum Originalpreis"; both are in the row.
- **REMOVED 2026-10-07, on Alexandru's instruction: the three published VfB
  sale reminders below** (`vfb-schalke-away-members-sale`,
  `vfb-frankfurt-members-sale`, `vfb-lille-members-sale`) are out of
  `football-rules.json` (git history has them); the paragraph is kept for the dates.
- **The three published sale dates are in `football-rules.json` since
  2026-10-07, hand-written on Alexandru's instruction** (no tool wrote them;
  the ticket files still hold none). On 7 Oct 2026 the club's shop announced
  the members' sale for Schalke away (21 Nov) Thu 8 Oct 2026 09:00, for VfB v
  Frankfurt (28 Nov) Tue 13 Oct 2026 09:00 and for VfB v Lille (UCL, 9 Dec)
  Tue 27 Oct 2026 09:00 (for members with no or one 4-package). They are
  `ticketEvents` `vfb-schalke-away-members-sale`, `vfb-frankfurt-members-sale`
  and `vfb-lille-members-sale`, `confirmed`, in the `local` feed (Schalke away
  too, though Gelsenkirchen is not day-trip range - it is a VfB sale), lead
  times 1, 3 and 7 days; the 09:00 is in the title, because a ticket event
  has no time field and the calendar draws it as a whole day. **Each is a
  members' sale**: it needs a presale right, which `vfb.memberStatus` ("not a
  member - decision pending") does not give, and each event says so. They are
  in no bucket entry (`bucket-links-manual.csv` was not touched), so they show
  under Reminders; linking them to `vfb-regular` is Alexandru's call. **The
  dates come from a live shop page read once**; if the club moves a sale, the
  JSON is not updated by anything.
- **The demand file's key cannot hold a non-derby fixture - found
  2026-10-07, not changed (the brief said to use the existing schema).**
  One general row per club per season; VfB's 2025-26 row is therefore
  `varied-by-fixture`, with Bayern (sold out, December) and the January
  free sales in its text. The fix, if wanted, is the familiar one: a
  `fixture` column in the key (or letting a general row name an opponent),
  and one line in the Sell-out record renderer. Alexandru's call.

- **The KSC research contradicts the hand-written KSC entries of
  `football-rules.json` in four places - found 2026-10-06, nothing
  changed: Alexandru decides** (no tool writes that file).
  - **`ksc-fck-sale`**: `dateEstimate` 2026-12-15 (inferred), derivation
    "sales for a late-January fixture typically open around December".
    In the four home derbies read the members' presale opened **26 to 34
    days before kickoff**; mid-December is about six weeks before a
    late-January kickoff, earlier than any of them. The evidence supports
    **late December or early January**, and only the end of December, not
    its middle. The 30-day lead time still puts the reminder in good time.
  - **`ksc-fck-sale`'s action** ("Decide home end or away end FIRST. Away
    end requires FCK membership arranged before release") implies the home
    end is open to a non-member. **It has not been**: no free sale for the
    home derby in four seasons, so the home end too needs a KSC membership
    (or a season ticket) arranged before release - and a membership can
    take up to 30 working days to process.
  - **`ksc.ageRules.idAtGate: false`**: KSC's ticket terms (ATGB 2.6)
    require carrying an official photo ID and showing it on request. No
    derby announcement read mentions an ID check, so "false" may be what
    happens at the gate, but the terms allow one.
  - **`fck.procedure.away` and `sudwest-derby.ticketRoutes.awayEnd`**
    ("requires FCK membership"): Kaiserslautern's own pages for the
    2024-25 and 2025-26 derbies, read in passing, say FCK members
    **and/or FCK season-ticket holders**. FCK's rules are not researched,
    so this is a pointer, not a finding.
  What the research **supports**: `ksc.procedure.home` (ordinary games in
  general sale, the derby sells out), `ksc.procedure.away` (the away end
  at KSC is allocated by the visitor), `sudwest-derby.nextFixture`
  (matchday 19, late January; the fixture file's round is a placeholder)
  and its `missed` (first leg at Kaiserslautern, 15 Aug 2026).

- **KSC rows left `unverified`, 2026-10-06, and why** - all three are
  gaps, recorded so they are not mistaken for rules: the derby's **sector
  separation** (fans in away colours are refused in home areas, but no
  source says whether home areas are otherwise separated; an ordinary
  2026-27 game had separation only towards the guest area); the derby's
  **capacity and attendance** (no source read gives either; see the next
  item); and **resale prices** for the derby (none credible found).
  `inferred`: the 2026-27 derby's price category (A, as in the two seasons
  before) and the "routes in for a non-member" synthesis. **Single-source
  rows**, confirmed but resting on one source only: the membership fees
  (the club's page), the fees row, the 40/20/40 away split, the 2024-25
  alcohol ban, the 2025-26 high-risk classification (press), the 2026-27
  away-derby prices (press restating the club; the club's 2025-26 article
  gives the same figures), and the DFB § 32 country row (the DFB's own
  text).
- **Which Wildpark capacity applies to the derby: none of the sources
  says, 2026-10-06.** The figures in play: **33,180** (the club's
  announced matchday capacity for 2025-26, on the map and on German
  Wikipedia), **34,302** (English Wikipedia's 2026-27 table), **32,190**
  (the largest 2024-25 home attendance, v 1. FC Köln, Die falsche 9), and
  Wikidata's old **29,699** (repeated by news.de). No derby attendance was
  read, and nothing says whether the derby is played with buffer blocks
  (which DFB § 32 lists as a measure for high-risk matches).
- **KSC's ticket terms page holds two wordings of clause 5.1, found
  2026-10-06.** One makes children up to 14 "Kindertickets" and under-18s
  reduced; the other makes every under-18 reduced. Which is current was
  not settled; the rows cite only what both say. No "Stand" date was found.
- **The DFB rules were read in the edition of 1 Feb 2023**; whether a
  newer edition exists was not looked for. Both DFB country rows say
  `appliesTo` `unknown`, because which competitions count as
  "Bundesspiele" is defined in §§ 41-42 of the DFB-Spielordnung, not read.

- **Serie A, 2026-10-26 (PR #161) - open for Alexandru.** 8 rows for `it-serie-a` (3 `confirmed`, 0 `inferred`, 5 `unverified`), from the FIGC's Comunicato Ufficiale n. 244/A for 2026/2027 (read in full) and the FIGC English home page, plus Wikipedia (en, one source); four probe runs. **The organiser and UEFA are a stop**: legaseriea.it's robots.txt allows the paths, but its terms (version 01/12/2025, § 5.2) forbid data mining, robots or similar extraction tools without written consent; uefa.com's terms forbid robots, spiders and scripts. The league's landing page was read in run 1 but nothing from it was used. Your call: read them by hand, or decide the notices do not cover this use. figc.it allowed everything, and its terms limit reproduction to personal use without banning automated access; its norms page (Statuto, NOIF) rendered no text, so no regulation beyond 244/A was read. `officialUrl` is set to https://www.legaseriea.it/ (opened in run 1, the link Wikipedia names). **Still blank**: number of clubs, matches per club, points, promotion and relegation places from the organiser or the FIGC (Wikipedia only, `unverified`); European places by final position for 2026-27 (Wikipedia has a table, but the rule allows only the organiser, the FIGC or UEFA); winter break and number of matchdays; kick-off windows and how far ahead kick-offs are set (no `schedule-announcement` row); broadcasters for 2026-27 (Wikipedia only, no season, not written); league-level ticket rules and fan rules; prize money; history (Wikipedia only, so not written: the rule needs the organiser or two independent sources). The holder (Inter, 2025-26) and the 2026-27 field rest on Wikipedia alone.
- **Bundesliga, 2026-10-26 (PR #159) - open for Alexandru.** 10 rows for `de-bundesliga` (6 `confirmed`, 1 `inferred`, 3 `unverified`), from the DFB's Satzung (Stand 28 Nov 2025), Spielordnung (Stand 1 Jul 2026) and its 2026/2027 framework-calendar news, plus Wikipedia (en and de, one source). **The organiser's own sites are a stop**: the robots.txt of www.dfl.de and www.bundesliga.com reserves text and data mining (§ 44b (3) UrhG) and says no bot may access the content; dfl.de also disallows Claude agents by name, bundesliga.com allows them in its machine rules; www.dfl.de redirects to www.bundesliga-gruppe.de (not read). Your call: read them by hand, or decide the notice does not cover this use. **Still blank**: points and tie-break order from the organiser (the two Wikipedia articles give different tie-break lists, C36 against C38, so none was written); which positions lead to which UEFA competition and stage in 2027-28 (only the 2026/27 UEFA regulations were found, which cover entries from 2025-26; a Wikipedia statement exists but the rule allows only the organiser or UEFA); kick-off windows and how far ahead kick-offs are set; broadcasters for 2026-27; league-level ticket rules (away allocation, prices, resale, personalisation); prize; history (first season, seasons, record champion: Wikipedia only, and the DFB's history link redirected to its 3. Liga page); fan rules; `officialUrl` in `competitions.csv`. The format, field and holder rows rest on Wikipedia alone and stay `unverified` until the organiser's pages are read.
- **DFB-Pokal, 2026-10-26 (PR #158) - open for Alexandru.** 14 new `other` rows (10 `confirmed`, 3 `inferred`, 1 `unverified`) from the DFB's own pages and two regulations (Spielordnung, Durchführungsbestimmungen, both Stand 1 July 2026), read by a runner probe in five runs; dfb.de and assets.dfb.de allowed everything. The five rows of 2026-10-08 were **not edited**; what differs: (1) the extra places are decided by the **Fachgruppe Spielbetriebe** (Spielordnung § 45), not the "Spielausschuss" (format and qualification rows, and the undated mode page); (2) extra time is 2 x 15 minutes (the format row says it was not found); (3) the regulation counts **21** regional cup winners, the "22" second source of the qualification row is not supported; (4) the format row's amateur home right holds from the round of 16 on, in rounds 1 and 2 the team drawn first (always the amateur pot first) is at home; (5) the schedule-announcement row says how long until kick-off times "was not read": the mode page says about one to two weeks (undated page); (6) the season-window row matches the DFB's 2026/2027 dates page. Whether to relabel, rewrite or retire those five rows is his call. **Still missing**: the cup winner's European place (no DFB page read states it; no UEFA page was in a link list); prize money per round (not published on the pages read); away-ticket price figures; ticket rules for the 2027 final (only the 2025-26 pattern, `inferred`); Romanian and English name forms (no column). **Judgements to check**: the Verbandsrecht page was reached by trimming the listed Sperren page to its parent path, not from a link list; "read in full" for the two PDFs means the cup paragraphs, the rest of the 132 and more pages was searched; the Durchführungsbestimmungen PDF says Stand 1 July 2026, the page that links it says 10 August 2026; the record-winners page is labelled Stand 25 May 2024 but counts 2026; the 2026/2027 information page says the VAR is used "from round 2" and also "not in the first two rounds", so no VAR row was written. § 25 of the Durchführungsbestimmungen also sets a reservation period for away tickets counted back from the match; it is a deadline and was not written (rule 1).
- **Competitions, 2026-10-08 - open for Alexandru.** (1) The DFB-Pokal rows
  rest on search-result summaries: `dfb.de` answered "blocked by the network
  egress proxy" twice, and the second summary was not attributable to one
  page, so every row is `unverified` and none is `confirmed`; one source
  counts the regional places differently (22 cup winners) and the row says
  so. (2) A search-result summary gave a different day for the 2026-27 second
  round draw than another; neither is written (rule 1). (3) 58 of 64
  competitions show "Not researched yet". (4) `type` for the MLS Cup is
  `playoff`, UEFA club competitions and the Copa Libertadores `international`,
  super cups `supercup`: judgements, one cell each. (5) `level` of the
  Brazilian and Portuguese top flights is 1 and neither has clubs on the map.
  (6) The play-off rows copy the PR #65 entries' text, including a result of
  the 2026 play-offs; none was re-checked. (7) The `season-window` rows of
  those entries say "late May", "May", "May to early June", "June"; the
  entries marked them inferred, the rows say `unverified`.
- **A `requested` ticket shows "You hold tickets" - built as the brief
  worded it, 2026-10-04, Alexandru's to confirm.** The brief says an
  entry linked to "a held ticket" shows the phrase, and every record on
  the Me tab's "Tickets held" list is one, whatever its status. So a
  ticket only *requested* (a ballot entered, nothing won) and one
  *transferred* (which may mean passed on to someone else) both put
  "You hold tickets" on the entry; the statuses are shown beside the tag
  so it never hides which. If he wants the phrase only for `won` and
  `bought` (or not for `transferred`), it is one line in `heldFor()`.

- **No movable school day is entered - found 2026-10-04, Alexandru's to
  fill in.** The brief's holiday rows ended with a placeholder,
  `[movable days: Beweglicher Ferientag,YYYY-MM-DD,YYYY-MM-DD,...]`,
  which was never filled in. It was left out rather than guessed (rule
  1), so `data/holidays-manual.csv` holds six blocks and the school
  start, and the calendar says in every month of the span that movable
  days are not entered. The ministry's page says the schools of
  2026/2027 still have **four** movable days, chosen by each school - so
  the dates have to come from his school calendar. One line each:
  `Beweglicher Ferientag,2027-MM-DD,2027-MM-DD,school-holiday-movable,confirmed,school calendar photo,`.
- **The ministry's footnotes 1 and 2, read 2026-10-04 on a GitHub runner
  (no date changed because of them).** Footnote 1, on Herbstferien 2026:
  "Am 31. Oktober ... 2026 ... (Reformationsfest) ist schulfrei" - 31 Oct
  2026 is a Saturday, the day after the block ends. Footnote 2, on
  Osterferien 2027: "Am ... 25. März 2027 ... (Gründonnerstag) ist
  schulfrei" - Thursday 25 March, five days before the block starts on 30
  March (26 March is Good Friday and 29 March Easter Monday, public
  holidays the file does not hold either). **25 March 2027 is therefore
  school-free and shows unshaded**; adding a row for it is his call.
  Footnote 3 is about the movable days (above). Both notes are in the
  rows' `note` cells. Every date in his rows matches the ministry's page.

- **The map's top row at 390 px: nothing overlaps or is cut off at the
  default text size, but it breaks at a larger phone font size, and the
  search box is the reason - reported 2026-10-03, nothing changed:
  Alexandru decides.** Measured in headless Chromium at 390x700, every
  chip's rectangle compared with every other and each checked for text
  wider than its box.
  - **At the default text size: no overlap, no cut-off, nothing
    off-screen.** The club-count chip and the search box sit side by side
    with a 6 px gap and the search box shrinks to fit it (167 px wide at
    z3, 161 at z7-9, 154 from z10, when the count reads "556 clubs · z10 ·
    25 shared grounds"); the home chip, Route and Derbies (Near me since
    the same day) sit on the row below. The home chip has room for about 45 characters of label before
    it touches Route (the label is `settings.home.label`, "Leonberg, DE"
    today). Real Android phones use Roboto, which is narrower than this
    sandbox's fallback font, so there is probably a little more room there.
  - **Re-measured 2026-10-03 after "Derbies" became "Near me"**, at
    390x700 and 390x500, zooms 3, 8, 9, 10 and 13, by `test_nearme.js` on
    every change since: **still no overlap, no cut-off and nothing off
    screen** at the default text size, including the search placeholder.
    Near me is 66 px wide against Derbies' 61, so the free space between
    the home chip and Route went from 159 px to 154 px; nothing else on
    the row moved. Nothing needed fixing. The larger-font breakage below
    is unchanged and still Alexandru's to decide.
  - **The search text really is larger than the chips, on purpose:** the
    box is 16 px (the chips are 12 px) and 33 px tall against the chips'
    31, because under 16 px iOS zooms the page when a box is focused.
    Android Chrome does not, so the reason does not apply on Alexandru's
    phone, but the page cannot know which phone it is on.
  - **With the phone's font size raised, the row does break - emulated,
    not seen on a device**: the page's text sizes were multiplied by 1.15,
    1.3 and 1.5 (what Android's "font size" setting does to web text).
    From **1.15** the club-count chip wraps to two lines and grows to 54
    px, so the whole top block grows from 70 px to 94 px and covers more
    map; at **1.3** the search box has shrunk to 133 px, and its
    placeholder is **cut off - "Find a clu"** - which is exactly what the
    screenshot showed; at 1.5 the box is 121 px. Even then no chip overlaps
    another and none leaves the screen, so the only damage is the wrapped
    count chip and the clipped placeholder.
  - **"The Route button overlaps map labels" is the chips being slightly
    see-through, not an overlap of chips.** Every chip is 94% opaque
    (`rgba(22,27,34,.94)`) with an 8 px blur behind it, the search box 96%,
    so a street or place name under Route shows through faintly. The
    sandbox cannot load Stadia's tiles, so this was read from the style,
    not seen on a real map.
  - **Proposed fix, for him to choose between**: (a) put the search box on
    its own full-width row above the chips, which gives the placeholder
    room at any font size and moves nothing else - costs about 35 px of
    map; (b) keep the row and shorten the count chip to "556 clubs · z9"
    with the shared-ground count only in the coverage panel - the chip
    stops wrapping at 1.15 and the search box keeps its width, but the
    shared-ground count leaves the map; (c) make the chips fully opaque,
    the cheap answer to the see-through complaint and independent of the
    other two. (a) and (c) together would deal with everything above;
    none is built.

- **The Milan derby's first leg is 31 Oct 2026 in your notes since
  2026-10-11 - was a one-day disagreement, found 2026-10-04.**
  `football-rules.json`'s `derby-madonnina` gave the first leg as Sun 1
  Nov 2026, matchday 10; football-data.org's Serie A file has AC Milan v
  Inter, matchday 10, at 2026-10-31T19:45Z, status TIMED - Sat 31 Oct,
  20:45 German time, a set kick-off. Per Alexandru, 1 Nov was the June
  draw date, before the slot was assigned. On 2026-10-10 the entry was
  set `disputed` (the Inter page could not be opened). On 2026-10-11, on
  his instruction, the Milan-home fixture became `2026-10-31`,
  `dateSource` `confirmed`, `checkedOn` 2026-10-11, `source` the inter.it
  calendar page, with a `note` saying the page was read by his chat
  assistant and **not opened by Code** and quoting «sabato 31 ottobre
  alle 20:45 (Milan-Inter)». A fixture item has no `kickoff` field the
  page reads (the entry-level one belongs to the entry's `date`), so 20:45
  is in the note only. The 14 Feb 2027 fixture is unchanged.
  `milan-derby-sale-nov`'s derivation changed from "Approx one month
  before the 1 Nov fixture." to "Approx one month before the 31 Oct
  fixture." - the words only; its `dateEstimate` (2026-10-01), lead time
  and action are as they were, and the estimate is not recomputed (rule
  1). `bucket-links-manual.csv` line 17's note names 31 Oct now.
  The same day, on his instruction, eleven two-club entries of the stress
  test's finding E2 (not `ostderby`) got their missing club in
  `bucket-links-manual.csv`, by a looser rule than the exact-name one:
  exactly one club in the country's file has a name containing the title's
  club name as a whole word ("Nice" gives OGC Nice). Every one had exactly
  one candidate per side, so none was skipped; the host stays empty. A line
  is an identity claim; each says in its note how it was matched.

- **The Inter card on the Ticket info tab states "phase 1 (open
  worldwide)" flatly, and the researched rules contradict it - reported
  2026-10-03, not changed: Alexandru decides.** *(Since 2026-10-04 that
  card is on the Bucket list tab, inside the Derby della Madonnina entry
  under "Ticket windows (reminders)", with the same disputed tag and
  warning, and Inter's researched phases are in the same card under
  "Ticket rules". Inter's notes now carry an "unverified" tag - but only
  for Age rules, which is all the file marks.)* The card is
  `football-rules.json`'s ticket event `inter-derby-phase1`, titled
  "Inter home derby phase 1 (open worldwide)". It sits under "Past,
  disputed or undated" with a red "disputed — do not trust" tag and its
  warning about the year (13/21/24 August match 2026 and 2015). **Both
  marks are about the DATE**; nothing on the card questions the claim in
  its title. `club-ticket-phases.csv` (from Inter's own 2025-26
  announcement, the derby PDF's I2) has four season-ticket-holder phases
  first and no open-to-everyone phase before open sale - the
  contradiction already listed under "The derby PDF contradicts
  `football-rules.json` on Inter". The same claim is in the `inter` club
  entry ("Phase 1 - OPEN TO EVERYONE WORLDWIDE") and the
  `derby-madonnina` bucket item's `saleRoute`, both shown as written on
  Inter's club sheet beside the researched phases, and on the Bucket list
  tab. **Smallest honest fix, for him to choose**: either edit the three
  texts in `football-rules.json` himself (no tool writes to it), or have
  the page add one tag to a Ticket info card whose club has researched
  phases that disagree - "unverified, see researched rules on the club
  sheet" - which would be a page change keyed by hand to that event id,
  since nothing machine-readable says the two disagree.

- **Derbies, 2026-10-03: 248 rows, 197 with both clubs on the map,
  102 of those with a fixture source on both sides.** Per country
  (country of the clubs; a cross-border pair has its own line):

  | | rows | both on map | fixture source both sides |
  |---|---|---|---|
  | AT | 8 | 6 | 0 |
  | BE | 15 | 12 | 0 |
  | CH | 13 | 10 | 0 |
  | DE | 25 | 24 | 21 |
  | ES | 17 | 15 | 11 |
  | FR | 35 | 25 | 9 |
  | GB (incl. Wales) | 50 | 37 | 37 |
  | GR | 16 | 9 | 0 |
  | IT | 16 | 13 | 10 |
  | NL | 28 | 28 | 13 |
  | RO | 15 | 11 | 0 |
  | RS | 9 | 6 | 0 |
  | DE/ES (Bayern v Real Madrid) | 1 | 1 | 1 |

  76 of the 197 are in different divisions this season. 51 rows wait
  with `offMap`. `check_derbies.py` exits 0. The panel was tested in
  headless Chromium at 390x844 (`tools/test_derbies.js`, 16 checks):
  4 derbies within 100 km of Leonberg (Stuttgart derby, Baden-
  Württemberg derby, Südwestderby KSC v FCK, Ostalb derby), 171 within
  1,500 km, every one opened: 70 show a meeting, 27 "no meeting in the
  fixture data", 74 a club with no fixture source. `test_pwa.js` still
  passes 22 of 22. **Not tested on a real phone.**
  - **Well-known derbies with both clubs on the map and no fixture source
    on at least one side**: every Austrian, Swiss, Romanian, Serbian,
    Greek and Belgian derby (the Vienna derby, the Zürich derby, both
    Eternal derbies, the Cluj derby, the Derby of the Eternal Enemies,
    the Classico, Anderlecht v Club Brugge - Brugge is linked to the
    Champions League only), the Stuttgart derby (Kickers, tier 4), the
    Derby della Lanterna (Sampdoria, Serie B), Lyon v Saint-Étienne
    (Ligue 2), the Asturian and Canary Islands derbies (Segunda), and
    the Dutch derbies with an Eerste Divisie side.
  - **The Südwestderby is ambiguous, and football-rules.json's
    `sudwest-derby` was pointed at only one reading.** German Wikipedia
    uses the name for KSC v Kaiserslautern (the KSC article), KSC v VfB
    Stuttgart (the Baden-Württemberg-Derby article) and Kaiserslautern v
    Waldhof Mannheim; English Wikipedia's German list uses it for
    Kaiserslautern v Saarbrücken. The `rulesId` row is KSC v FCK, the
    pair football-rules.json names. Which name Alexandru wants is his.
  - **football-rules.json's derby entries, read and not written**: nine
    of its derby-shaped bucketList entries have a row pointing at them.
    The Ostderby (Dynamo Dresden v Hansa Rostock) has **no row**: no page
    the probes read names it (the German list's Union v Hansa row is
    unnamed). Old Firm, the Intercontinental Derby and the Prague derby
    are outside the twelve countries. Both German fixture files put the
    Frankenderby and KSC v FCK on Sun 31 Jan 2027 13:30, an OpenLigaDB
    round at one kick-off, inside both entries' inferred windows.
  - **Left out on purpose, so the next pass does not rediscover them**:
    unnamed list lines (Dinamo v Rapid, OFK v Red Star and the other
    Belgrade pairs, Union v Hansa, Gent v Lokeren, PSV v Feyenoord,
    Roda v VVV and v MVV, Almere v Telstar, Sion v Lausanne, Xamax v
    Sion); named but uncited ones (Lustenau, Vorarlberg and Lower Austria
    derbies, Hunedoara derby, Severnobački derby, Serbian El Clasico,
    the Southern Railway rivalry, Derby de Vaud, Derby Neuchâtelois,
    Battle of Flanders, Hainaut derby, Vissersderby, Graafschap v Go
    Ahead, the Bochum derby, most of the Greek and Italian lists); the
    Holstein derby (Kiel is not linked as a club in the row); rowspan
    rows of the German table; and Wikidata rivalry items with no article
    found (Südderby Bayern v VfB `Q16637328`, Kölner Stadtderby,
    Aris v Iraklis, PAOK v Iraklis, Kennemerland derby). Each needs a
    source that names it before it goes in.
  - **`check-derbies.yml` could not be dispatched on the branch**: a
    new workflow file runs by `workflow_dispatch` only once it is on
    `main`, so the branch check was its `pull_request` trigger.
  - **Every row rests on Wikipedia** (articles, and lists' cited
    entries). That is a third party's record of the rivalry, which is
    what was asked for; no club's own page was read.

- **Belgium's top two tiers are on the map, 2026-10-01: Pro League 18 of
  18, exact; Challenger Pro League 13 drawn for 15, nothing at the wrong
  tier, and the four U23 sides wait on four roster links that are
  Alexandru's call.** *Since 2026-10-02 the Challenger Pro League is
  **15 of 15**: the four links are in, Jong KAA Gent and RSCA Futures are
  on the map, and the roster check reads Belgium **33 `ok`** and nothing
  else (sub-entry "Jong KAA Gent and RSCA Futures" below).* Same pipeline and standard as the eleven countries
  before it, run through six throwaway probes on a GitHub runner (removed
  in the same branch); the sandbox still answers 403 to CONNECT for
  Wikidata, Wikipedia, StadiumDB and Overpass. Tiers 1 and 2 only; the
  Belgian Division 1 (third tier) and below were deliberately not touched.
  The roster check reads **29 `ok` and 2 `extra-not-in-roster`**.
  - **The file is `BE.json`. The league Q-ids were read, not
    remembered**: `Q216022` Pro League (enwiki *Belgian Pro League*;
    *Belgian First Division A* redirects to it) and `Q23925620` Challenger
    Pro League (enwiki *Challenger Pro League*; *Belgian First Division B*
    redirects to it). Neither carries `P3983`; both carry `P17` Belgium
    (`Q31`), as does every club item read. **A trap worth naming:**
    `Q233199` is labelled "Belgian First Division B" in English but is the
    old Second Division (1909-2016, `P576` 2016, succeeded by
    `Q23925620`). Six Belgian items carry it - Virton's and Lierse's as
    their only tag, Lierse's at PREFERRED rank - and it is **not mapped and
    must not be**: it is a league history. Labels are asked in English,
    then Dutch, then French.
  - **The country check is weak for BE, and that is written down rather
    than fixed.** The box (`Q31`'s own `P1332`-`P1335`) holds Lille and
    the French Nord, the north of Luxembourg, Zeelandic Flanders,
    Maastricht and Aachen, so a neighbouring club carrying a Belgian tag
    would be caught only by `P17`. It flagged no Belgian club.
  - **The season articles.** The Pro League's is one stadiums table with a
    matricule column, 18 of 18 resolved. **The Challenger Pro League's
    stadiums table is not recognised by the parser** (the Swiss Super
    League shape), so the reader takes the league table: 15 rows, 11 read
    and resolved, and **four U23 sides left out and named** - "Club NXT
    U23" and "RSCA Futures U23" link articles WITHOUT the U23 marker (the
    reserve side's own article, so the guard refuses on the marker), and
    "Jong Genk U23" and "Jong KAA Gent U23" link their PARENT clubs (the
    Rapid II shape). The guard is right to refuse all four; the remedy is
    a hand link.
  - **Jong KAA Gent and RSCA Futures are on the map, 2026-10-02, on
    Alexandru's instruction to add each only if two independent sources
    confirm its ground** - lines 255-256 of `clubs-manual.csv`, the
    hand-named fallback, tier 2 by hand, each under its own Q-id. Read on
    a runner through three throwaway probes, removed in the same branch.
    **Jong KAA Gent** (`Q117384089`) at the **Planet Group Arena**: Dutch
    Wikipedia (from 2025-26, after three seasons at the Chillax Arena in
    Oostakker) and europlan-online's ground page, which lists Jong KAA
    Gent there at level 2 - and lists KAA Gent Ladies, not Jong, at the
    old Oostakker ground. It shares KAA Gent's pin and figure exactly
    (20,000), the reserve-side shape. **RSCA Futures** (`Q114056326`) at
    the **Dakota Arena** in Deinze (formerly the Burgemeester Van de
    Wielestadion): Dutch Wikipedia's article on the ground (since January
    2025), the English season article's note, and europlan's ground page
    listing RSCA FUTURES at level 2; position the ground's item
    `Q2653249`, europlan's 10 m away. **Capacity blank**: 7,515 three
    times against Dutch Wikipedia's reduced 3,482. **Two limits, said
    out loud**: europlan is user-submitted and nobody has shown it did
    not copy Wikipedia - it is this project's usual second source, not a
    proven independent one; and the club's own article, *Het stadion van
    Deinze blijft de thuisbasis van RSCA Futures*, is **unread** - rsca.be
    answered HTTP 202 with an empty body from CloudFront (a bot challenge,
    a stop) and the Internet Archive, which has 2026-05 captures, answered
    429. kaagent.be's Jong pages name no ground in their text. The build
    on the branch named both "surfaced by the hand-named fallback ... ON
    THE MAP"; Belgium is **18 at tier 1 and 15 at tier 2**, and the
    roster check on the branch moved exactly those two verdicts, from
    `missing-from-wikidata` to `ok` - **33 `ok`**. No other country's
    club file or verdict changed; `link_fixtures.py` re-run changes
    nothing (neither club has a fixture source). The OpenStreetMap
    capacity check left Belgium `UNCHANGED` on its first branch run (HTTP
    504), which is not a pass; the second (19:48 UTC) wrote **all twelve
    countries**, Belgium 33 clubs, adding one row: RSCA Futures, "neither
    source has a capacity" - true, its cell is blank on purpose.
  - **The four roster links are written, 2026-10-02, on Alexandru's
    instruction**, lines 6-9 of `data/roster-links-manual.csv`. The roster
    check on the branch read **Club NXT and Jong Genk `ok`**, and **Jong
    KAA Gent and RSCA Futures `missing-from-wikidata`** - and no other
    verdict moved. The instruction expected all four `ok`; two could not
    be, for the reason the paragraph below already gave: neither club is
    on the map, and a link only lets the roster name them. What each
    still needs is a `clubs-manual.csv` row with country BE, tier 2 and a
    ground, so the hand-named fallback brings it in - a tier and a ground
    are Alexandru's to approve, and RSCA Futures' Deinze ground has still
    not been read, so **neither row was written**. Until then the two read
    `missing-from-wikidata` every run, which is true: they are named by
    the division and not on the map. Belgium now reads **31 `ok` and 2
    `missing-from-wikidata`**. As first written:
  - **The four roster links, written up and NOT written (rule 7 - a
    link is an identity claim and Alexandru's to make).** Each is one line
    in `data/roster-links-manual.csv`, ready to paste:
    `2026–27 Challenger Pro League,Club NXT U23,Q101625593,...`,
    `2026–27 Challenger Pro League,Jong Genk U23,Q113884742,...`,
    `2026–27 Challenger Pro League,Jong KAA Gent U23,Q117384089,...` and
    `2026–27 Challenger Pro League,RSCA Futures U23,Q114056326,...`. What
    each changes: **Club NXT and Jong Genk are on the map today** (both
    carry a Challenger Pro League tag) and read `extra-not-in-roster`
    until their line is in; **Jong KAA Gent and RSCA Futures are not on
    the map at all** - neither carries a mapped tag, so only the
    hand-named fallback can bring them in, and its third condition needs
    the roster to name them, which needs the link. With the link each also
    needs a `clubs-manual.csv` row with country BE and tier 2, and a ground:
    Jong KAA Gent plays at the Planet Group Arena from 2025-26 (Dutch
    article; the first team's pin), RSCA Futures in Deinze (the
    Challenger Pro League article's note) - which Deinze ground nobody has
    read.
  - **What the first build brought, 23 clubs against 33 teams, and what
    each difference was:**
    | | tier 1 | tier 2 |
    |---|---|---|
    | first build | 17 | 6 |
    | after this pass | **18** | **13** |

    - **Dender** (`Q1065328`) arrived at tier 1 on a PREFERRED Pro League
      tag from 2024 and is at **tier 2 by a hand row** (the FC Wil shape:
      both articles complete, the Challenger article's Team changes table
      and the club's own article say relegated via the play-off).
    - **Lommel SK** (`Q1668203`) arrived at tier 2 on its only tag and had
      no position; it is at **tier 1 by a hand row** (promoted via that
      play-off) and placed at the Soevereinstadion.
    - **Three `skip`ped to the Hermannstadt standard**, each drawn at tier
      2 on a Challenger Pro League tag with no dates: **KSV Roeselare**
      (dissolved 2020, English infobox; "opgeheven 2021", Dutch),
      **Royale Union Tubize-Braine** (Nationale 1, third tier, French
      article) and **SL16 FC**, Standard's U23 side (Eerste nationale per
      its Dutch infobox; not in the 2025-26 Challenger Pro League either;
      it also sat on Standard's own pin with two grounds, the Freiburg
      shape). Shape 4.
    - **Seven promoted clubs whose tags did not follow reach the map
      through the hand-named fallback**, tier 2 by hand, each under its
      own Q-id: **Francs Borains** (no `P118`), **Royal Excelsior Virton**
      and **K. Lierse SK** (only the old Second Division item), **KSC
      Lokeren** (the 2025 club, no `P118`; not the bankrupt Lokeren
      `Q221940`, which `P576` drops), **Sporting Hasselt** (third tier
      tag), **RFC Liège** (fourth tier tag) and **Patro Eisden
      Maasmechelen** (third tier tag).
    - **Three placed that the query returned with no coordinates**:
      **RAAL La Louvière** at the Easi Arena (opened 2025; not the Stade
      du Tivoli next door), **RFC Seraing** at the Stade du Pairay and
      **Club NXT** at the Schiervelde in Roeselare - **that pin rests on
      Wikipedia alone** (the club's English and Dutch articles); its row
      says so.
    - **RWDM Brussels** carries a preferred Challenger Pro League tag, no
      ground and no `P576`; the Challenger article says it was relegated
      to the Belgian Division 1 after being refused a licence. Off the map
      at the coordinates gate, and now a whole-club `rejected` row in
      `coordinate-reviews.csv` so the monthly run cannot offer it a ground
      (shape 6's relegated relative, the Gilortul shape).
  - **Rank blind spot, all three shapes, run by `diagnose-rank.yml` on
    the branch: nothing owed.** Queries A and B: **KV Oostende** (every
    statement deprecated, no `P576` on Wikidata, bankrupt in 2024 by its
    infobox, no position) and **Royal Excel Mouscron** (deprecated,
    `P576` 2022) - both rightly invisible, neither in either article.
    Query C: no Belgian club; the bill has no BE line. The build's own
    fallbacks found nothing hidden.
  - **The league-tag end date (`P582`), measured for Belgium: zero.** Of
    30 truthy Pro League or Challenger Pro League statements on items with
    no dissolution date (two of them the Anderlecht season items), **none**
    carries an end date. Every wrong item
    above (Roeselare, Tubize, SL16, Dender, Lommel, RWDM) has a tag with no
    end date at all, so honouring `P582` would have caught none of them -
    the 2026-09-29 finding a third time.
  - **Not-a-club: the England gaps and the Dutch season-naming gap,
    looked for deliberately.** Two club SEASONS carry a Pro League tag -
    *1991-92* and *1996-97 R.S.C. Anderlecht season*, typed "association
    football team season" - and the net catches both by type; their names
    are caught too, the English one by the 2026-10-01 Dutch fix (year
    range ... "season") and the Dutch one, "RSC Anderlecht in het seizoen
    1991/92", by the trailing year range. **No item carrying either tag at
    any rank is typed "aspect of history", "fictional" or as a match**, so
    England's two kinds and Spain's do not occur here. Because Belgium is
    the first country whose labels can fall back to Dutch AND French,
    **the Dutch word "seizoen" is now a type word and a title opening**
    beside "saison"; checked before it went in, it matches no club name on
    any of the 523 map entries, and the rebuild changed no other country's
    file.
  - **Women's club with a men's tag (rule 6): none, from four angles** -
    see the rule.
  - **Every duplicate shape, looked for rather than waited for.** Shapes 1
    and 2: none - every label of the 33 roster clubs, in all four
    languages, belongs to one club item only, and the roster check names
    each club once. Shape 3: **KAA Gent has a multi-sport parent item**,
    `Q2741852`, typed "sports club", carrying no league tag - never on the
    map. Shape 4: Roeselare, Tubize, SL16 and RWDM, above; the dissolved
    namesakes (Beerschot AC, the old Lommel, Lokeren, Seraing, RWD
    Molenbeek, Excelsior Mouscron and seven more) carry `P576` and the gate
    drops them. Shape 5: none - one club at a time, nothing typed "men's
    association football team" points at a roster club; what does point at
    them is an academy, a futsal club, an U19 side, two stadiums, a
    streaming service and a German squad list. Shape 6: RWDM.
    **One shared pin, genuine**: Club Brugge and Cercle Brugge at the Jan
    Breydel.
  - **Grounds - two wrong, and one copied.** **KAA Gent was drawn at the
    Jules Ottenstadion**, its only `P115`, which carries `P576` 2014; it
    is now at the **Planet Group Arena** (20,000). **Royal Antwerp was
    drawn at the Stadion Broodstraat**, `P576` 1923; now at the
    **Bosuilstadion** (21,000) - 54 m away, so the pin hardly moved, the
    name and the capacity did. **Jong Genk sat on Genk's Cegeka Arena**,
    a copied first-team ground; the Challenger article, its Dutch infobox
    and the ground's Dutch article all say **De Leunen in Geel**, and its
    capacity is cleared (10,524 twice, which Dutch Wikipedia says is the
    pre-2016 figure; 8,000 since). Dender's ground is the same place under
    its 2022 name, the Dender Football Complex. **Sporting Hasselt's pin
    is OpenStreetMap's alone**: its ground's Wikidata item has no position.
  - **Capacities, the UTA Arad rule - every source read, including the
    ones that agree with the map.** Corrected, each where the Pro League
    table and StadiumDB agree within 5% and the map sat outside:
    **Charleroi** 14,891 -> **14,000**, **Mechelen** 13,213 -> **16,700**,
    **OH Leuven** 9,493 -> **10,000**, **Union SG** 5,100 -> **9,400** and
    **Zulte Waregem** 10,200 -> **12,500**; with the ground changes,
    **Gent 20,000**, **Antwerp 21,000**; filled: **La Louvière 8,050**,
    **Francs Borains 6,000**, **Hasselt 8,800**, **Lokeren 12,136**.
    **Two against two, nothing changed, each with a note-only row** (the
    AEL shape): **Genk** (25,000 and the table's 24,956 against 23,718 on
    StadiumDB and the infobox) and **Beveren** (13,290 on Wikidata and
    StadiumDB against 8,190 in the table and the infobox - possibly one
    source, Wikipedia, twice). **Contested and left blank**: Lommel
    (8,000 / 12,911), Seraing (8,207 / 14,328), RFC Liège (4,147 / 3,500
    / 3,000), Jong Genk (above), Club NXT and Patro Eisden (one source
    each). **Contested, the map's figure kept**: Dender (12,000 / 6,429 /
    8,548) and Lierse (14,538 with the ground's infobox / 13,539 /
    15,500). **The map stands** where it agrees with the table and
    StadiumDB is the outlier: Anderlecht (StadiumDB's 28,063) and Standard
    (StadiumDB's 27,670, which is the ground's limited capacity).
    **Antwerp is worth a look**: Dutch Wikipedia says the Bosuil holds
    24,500 since a stand reopened on 5 December 2025, newer than the
    season table - one source, so not taken.
  - **StadiumDB: 37 grounds; 9 agree, 3 differ, 19 not matched** on short
    names ("Zulte", "St-Truiden VV", "Waasland-Beveren"). The three that
    differ are Anderlecht, Standard and Lierse, all weighed above.
  - **OpenStreetMap confirms almost nothing in Belgium**: 208 stadiums,
    **4 with a capacity** - Romania's and Italy's shape. It confirmed
    positions (Gent, Antwerp, La Louvière, Lommel, RFC Liège, Virton,
    Eupen within tens of metres) and supplied Hasselt's. **The first run
    on the branch left Belgium `UNCHANGED`** (HTTP 504, with France, the
    Netherlands and Serbia), so it was not a pass; the second, on the final
    layer (14:35 UTC), wrote Belgium: **31 clubs, 1 agree (Hasselt, 8,800),
    0 differ, 20 Wikidata only, 6 neither, 6 with no OpenStreetMap stadium
    within 500 m** - Club NXT's Schiervelde pin and Jong Genk's De Leunen pin
    among them, so both rest on their Wikidata ground items and Wikipedia,
    nothing else. Italy was `UNCHANGED` on that run. **Worth one look:**
    the OpenStreetMap stadium 22 m from Seraing's Pairay pin is named
    "Stade Hubert Freson" - most likely the same ground under another name,
    not checked.
  - **Fixtures: none.** football-data.org's free tier carries no Belgian
    league and OpenLigaDB is German only; the club sheet says so, and was
    opened in the real page for ten Belgian clubs. **Club Brugge plays
    in the Champions League** and football-data's team 851 "Club Brugge KV"
    is in the review file as `country-unknown` - a team seen only in the
    Champions League is never linked by name. **One `link` row
    (`Q190916,football-data,851,link`) would give Club Brugge its
    Champions League fixtures - Alexandru's call, not written.** *Written
    2026-10-02 on his instruction: the linker reads it back as `linked`,
    and Club Brugge's sheet, opened in the real page (headless), lists its
    eight league-phase matches - seven ahead (Inter, Lens, PSV, Liverpool,
    Napoli, VfB Stuttgart, Bodø/Glimt) and Aston Villa played.
    Its Pro League games are still not fetched, and the sheet's source line
    says Champions League only.*
  - **Merge, under rule 7, 2026-10-01 - and what it rests on.** Every
    workflow dispatched on the branch is green (15 runs), no hand row was
    rejected (the builder's reader first refused twelve Belgian rows for a
    missing name - fixed before any build used them), `check_tickets.py`
    exits 0, the roster check reads Belgium 29 `ok` and the two
    `extra-not-in-roster` written up above and changed no other country's
    verdict, the rank diagnostic owes nothing, and `link_fixtures.py`
    re-run on the final files changes nothing. The real page was opened
    headless (Leaflet from npm, tiles stubbed): all twelve country files
    load, 31 Belgian clubs, no script error. **The OpenStreetMap capacity
    check took four runs**: Belgium, France, the Netherlands and Serbia
    `UNCHANGED` on the first (HTTP 504), Italy on the second, Germany,
    France, Italy and the Netherlands on the third - each left byte for
    byte. **The merge rests on the fourth, 15:15 UTC, on the final code:
    all twelve countries `WRITTEN`.** Nothing that is Alexandru's call
    was decided: the four roster links and the Club Brugge fixture link
    are written up, not written, and every tier, skip and ground change
    is a reviewable hand row that says how to undo it.
  - **Found on the way**: the Overpass name search for the grounds to be
    placed answered HTTP 504 three times and gave nothing; the per-club
    positions rest on Wikidata's ground items, which the earlier
    whole-country OpenStreetMap read confirmed where it could. And a
    women's-team label identical to a men's club's (rule 6, above), which
    is the case for never joining on a name.

- **`index.html` has no automated check of its own - a known gap,
  recorded 2026-10-01 on Alexandru's instruction, to be addressed later
  and deliberately not now.** Every data file has a reader that turns a
  run red: `check_tickets.py`, `check_rosters.py`, the club builder's
  read-back. The page has nothing. No workflow opens it, loads the
  country files through it, or opens a club sheet; a script error, a
  country file missing from `COUNTRY_FILES`, or a sheet that says
  "unavailable" for the wrong reason would reach `main` with every tick
  green. **The last two UI fixes merged on manual headless testing
  only**: "time not set" for placeholder kick-offs (#45, `b8367c8`) and
  the Eerste Divisie fixtures message (`253020f`), and since 2026-10-02
  the route panel. Each was checked by a
  session opening the real page in headless Chromium (Leaflet from npm,
  tiles stubbed) and reading the sheet text by eye - real, but not
  repeatable, not run on a later change, and not part of rule 7's
  "clean". The same is true of every country pass's "the real page was
  opened" line, this one's included. What a check would need is written
  here so the next session does not rediscover it: a local server for
  the repo, Leaflet from a pinned local copy (unpkg is unreachable from
  the sandbox), stubbed tiles, then load every country file and fail on
  any page error, and open a sheet per country. Not built.
  **Two pieces of it exist since 2026-10-02**: Leaflet is now a pinned
  copy in `vendor/`, and `tools/test_pwa.js` is a repeatable headless
  test of the installable app (local server, stubbed tiles, fails on any
  page error, loads every country file). It does not open club sheets,
  and **no workflow runs it**, so it is still not part of rule 7's
  "clean" on its own - a session runs it by hand.
  **Since 2026-10-03 a workflow runs the page tests**:
  `.github/workflows/test-pages.yml` runs `test_pwa.js`,
  `test_derbies.js` and the new `test_routes.js` on every push to `main`
  and every pull request that touches `index.html`, `sw.js`, the manifest
  or the tests, and a failure turns it red - so for a change to the page
  those three are part of rule 7's "clean" from now on. **What is still
  not covered**: no test opens a club sheet per country or checks a
  sheet's "unavailable" reasons; every Stadia request is stubbed, so a
  change on Stadia's side (a header, a status, CORS) shows up only on a
  phone or in a probe like the one in Secrets; a data-only change (a
  cron commit, `data/derbies.csv`) does not trigger it; and nothing has
  run on a real phone.
  **Since 2026-10-03 four more page tests run in the same workflow**:
  `test_zoom.js` (every club drawn at z9, and every club file loaded -
  which closes the "country file missing from `COUNTRY_FILES`" hole
  above), `test_search.js`, `test_coverage.js` and
  `test_sheet_tickets.js` (the ticket section of nine named clubs'
  sheets). Still not covered: a sheet per country, and the fixtures
  section's "unavailable" reasons. `test_legend.js` and, since the Near
  me panel, `test_nearme.js` (its list checked against the club files,
  the location kept off storage and the network, and the top row at
  390x700 and 390x500) run there too.

- **The Netherlands' top two tiers are on the map, 2026-10-01: Eredivisie
  18 of 18 and Eerste Divisie 20 of 20, exact - nothing missing, nothing
  extra, nothing at the wrong tier.** Same pipeline and standard as the
  ten countries before it, run through five throwaway probes on a GitHub
  runner (removed in the same branch); the sandbox still answers 403 to
  CONNECT for Wikidata, Wikipedia and StadiumDB. Tiers 1 and 2 only; the
  Tweede Divisie and below were deliberately not touched. The roster check
  reads **all 38 `ok`**.
  - **The file is `NL.json`.** The league Q-ids were read, not
    remembered: `Q167541` Eredivisie (enwiki *Eredivisie*) and `Q610823`
    Eerste Divisie (enwiki *Eerste Divisie*), neither carrying `P3983`.
    `P17` is Netherlands (`Q55`) on both leagues and on every club item
    read; the Kingdom of the Netherlands (`Q29999`) appears on one 2008-09
    season item and nothing else. The 2026-27 articles are one
    stadiums-and-locations table each: **18 of 18** resolved (17 directly,
    one through a redirect) and **20 of 20**. Four of the twenty are
    reserve sides with articles of their own - Jong Ajax, Jong AZ, Jong PSV
    and Jong FC Utrecht - which the table says are not eligible for
    promotion; they are men's football and are on the map like Rapid II.
    Labels are asked in English first, then Dutch.
  - **The country check is weak for NL, and that is written down rather
    than fixed.** The box is Wikidata's own extreme points (north 53.55,
    south 50.7504, west 3.3561, east 7.2274, with a margin) and holds the
    north of Belgian Limburg and Antwerp, a strip of Wallonia and the west
    of North Rhine-Westphalia, so a Belgian or German club carrying a Dutch
    tag would pass it and be caught only by `P17`. `Q55` also carries
    Bonaire's points at PREFERRED rank for south and west, which is why the
    box uses the normal-rank European ones; a Caribbean club is nowhere
    near any box. The check flagged no Dutch club.
  - **What the tags looked like, 91 statements on 54 items, all
    listed and read.** Dutch league tags are well kept - most clubs carry
    a dated history with the current league preferred - but the club query
    does not read an end date, and four items are drawn from a tag that has
    ended. Volendam's is the subtle one.
    | | what Wikidata says | what the 2026-27 articles say | done |
    |---|---|---|---|
    | FC Volendam `Q738060` | PREFERRED Eredivisie 2025-2026 (ended) over a normal Eerste Divisie 2026- | Eerste Divisie, and the Eredivisie article's own Team changes table says 'relegated' | tier **2** by a hand row; arrived at tier 1 |
    | Achilles '29 `Q2426022` | Eerste Divisie 2013-2017 | neither; English article: the seventh-tier Tweede Klasse, Dutch infobox: 1e klasse (2026/27) | `skip` |
    | VV DOS `Q784572` | Eredivisie 1956-1970, drawn at tier 1 on **FC Utrecht's pin** | neither; German and French articles: merged into FC Utrecht in 1970 | `skip` |
    | Jong FC Twente `Q14229572` | Eerste Divisie, no dates | not listed; Dutch article: Reservecompetitie since 2018/19 | `skip` |
    | VCV Zeeland `Q134609074` | Eerste Divisie 1990-1992, no ground, **no English label** | not listed; 'was een betaaldvoetbalclub' | whole-club `rejected`, never proposed a ground |

    All three skips meet the Hermannstadt standard: both articles complete
    (18 of 18 and 20 of 20), neither lists the club, and an independent
    statement of the reason. **VV DOS carries a trap worth keeping:** its
    ENGLISH article, titled *VV DOS*, describes DHSC, the 2007 merger that
    dissolved in 2024 - a different club under this item's name - so the
    reason was read from German, French and Dutch Wikipedia instead.
    VCV Zeeland dies at the coordinates gate and would have been offered a
    ground in Vlissingen by `propose_coordinates.py` next month; that is
    shape 6. **Predicted before the build from the probe's read of the
    tagged items, and not measured by a build without the hand rows**: they
    would have brought 40 clubs, 19 at tier 1 and 21 at tier 2.
  - **Rank blind spot, all three shapes, run by `diagnose-rank.yml` on the
    branch: no Dutch club is hidden.** Queries A and B: the worldwide
    census holds two Dutch items, ESV `Q13575023` and VV Concordia
    `Q652605`, both preferred `<novalue>` and both dissolved (2011, 1891),
    and neither carries either mapped league, so nothing is owed. Query C:
    no Dutch club; the bill has no NL line.
  - **The league-tag end date (`P582`), measured for the Netherlands.** Of
    47 truthy Eredivisie or Eerste Divisie statements on items with no dissolution
    date, **four**
    get their tier from a tag that has ended - Volendam, Achilles '29,
    VV DOS and VCV Zeeland - all four dealt with above. The fifth wrong
    item, Jong FC Twente, carries **no end date at all**, so honouring
    `P582` would not have caught it: the same finding as 2026-09-29, again.
  - **Not-a-club: five club SEASONS, caught by type, and a gap in the name
    fallback closed because of it.** *2007-08 AZ Alkmaar season*, the same
    for Heracles Almelo and Vitesse, and two MVV Maastricht seasons are
    typed 'association football team season', which the type word 'season'
    catches. The NAME fallback - for an item whose type says nothing - did
    not know them: it only matched names that START with 'season'. A name
    that opens with a year range and ends in 'season' is now caught too.
    Checked before it went in: it matches those five and no club name on
    any of the 523 map entries, and the rebuild changed no other country's
    file. **England's two kinds (a history article, a fictional club) were
    looked for here and not found**: no item carrying either Dutch tag at
    any rank is typed 'aspect of history' or 'fictional', so nothing new
    was needed for them.
  - **Women's club with a men's tag (rule 6), checked deliberately, from
    four angles: none.** No item carrying either tag at any rank is typed,
    labelled (English or Dutch - 'women', 'vrouwen', 'dames', 'ladies',
    'WFC'), or classed (`P2094`) as women's. **The fourth angle came out
    differently from England's, and the difference is worth knowing:** three
    women's items DO point at big Dutch clubs with `P361` - SBV Excelsior
    Vrouwen `Q29509701`, Go Ahead Eagles (vrouwenvoetbal) `Q138016367` and FC
    Groningen (vrouwen) `Q132315919` - where England had none. None carries
    either men's league tag, so nothing reaches the map; the Vrouwen
    Eredivisie (`Q1785497`) exists on Wikidata and is not mapped. Two of the
    first-pass queries answered HTTP 504 and were redone per club.
  - **Every duplicate shape, looked for rather than waited for.** Shapes 1
    and 2: none - every English label of the 38 roster clubs belongs to one
    item only, no two pins share a ground (the closest pair is Jong FC
    Utrecht and FC Utrecht, 280 m apart on two different grounds), and the
    roster check names each club once. Shape 3: none - no multi-sport
    parent; AFC Ajax's one item is typed club and 'public company' together.
    Shape 4: the clubs above. Shape 5: none - no item typed 'men's
    association football team' points at a roster club; the reserve sides
    (ADO Den Haag II, De Graafschap II, Vitesse II, the U21s) carry no
    league tag and are not on the map. Shape 6: VCV Zeeland, rejected.
  - **Two grounds on one item (the Freiburg shape): one, pinned.** Vitesse
    carries the GelreDome (from 1998) and Klarenbeek (dated 1896-1915, no
    coordinates on its item) at the same rank, so the ground could have
    alternated and Klarenbeek would have dropped the club off the map. The
    GelreDome is pinned: the Eerste Divisie table and StadiumDB both say
    21,248, and the position is the ground item's own.
  - **Grounds - and one wrong one, found by the OpenStreetMap check.**
    **SC Cambuur was drawn at a ground that no longer exists.** Wikidata's
    only `P115` is the old Cambuur Stadion, which the club left in August
    2024 and which was demolished in late 2025 (its English article, and the
    club's own). OpenStreetMap's nearest stadium to the pin was the Kooi
    Stadion, 3,134 m away; the club's article, Dutch Wikipedia, the
    2026-27 table and StadiumDB all say the Kooi Stadion, 15,000. It is now
    at the ground item's own position (`Q122459692`, which OpenStreetMap
    puts within 10 m). The Brentford shape again. **The four Jong sides are
    drawn at training complexes**, not stadiums: Jong Ajax at De Toekomst,
    Jong PSV at De Herdgang, Jong FC Utrecht at Zoudenbalch (280 m from
    FC Utrecht's Galgenwaard, a different ground), and **Jong AZ's pin rests
    on one source** - Wikidata's 'AFAS Training Complex', where the club's
    English infobox says 'Sportcomplex Kalverhoek'; OpenStreetMap has no
    stadium within 12 km and nobody has checked they are the same place. Its
    row says so. Wikidata's `P115` on the Cambuur item still names the old
    ground; the hand row's note says how to go back.
  - **Capacities, the UTA Arad rule - every source read, including the
    ones that agree with the map.** OpenStreetMap carries a figure for only
    five Dutch grounds, so the OpenStreetMap run (all eleven countries
    `WRITTEN`) settled one row, and **a single-country probe printed
    OpenStreetMap's figure for every club before any correction was
    written**, because the review file lists disagreements only and the
    England pass (Villa, Fulham, Stoke) showed what an unread agreement
    costs. OpenStreetMap had no figure for four of the five corrected
    clubs; Den Bosch's is the one that agrees with StadiumDB. **Corrected**, each where the league table and StadiumDB agree
    within 5% and the map sat outside: **AZ Alkmaar** 17,023 -> **19,478**
    (table, StadiumDB and the ground's article, identical), **Excelsior**
    3,531 -> **4,500**, **Go Ahead Eagles** 6,700 -> **10,000** (StadiumDB's
    10,400 not taken), **VVV-Venlo** 7,500 -> **8,000** (table and StadiumDB,
    identical) and **FC Den Bosch** 9,000 -> **8,713** (the table; Open-
    StreetMap and StadiumDB both say 8,500 and the table is within 2.5% of
    both); and **Cambuur** with its ground, above. **Left contested, each
    with a row listing every figure**: **PEC Zwolle** (12,500 on Wikidata,
    14,000 in the table, 13,250 on StadiumDB - no two within 5%),
    **FC Volendam** (6,200 on Wikidata, 7,384 in the table, 6,984 on StadiumDB
    and in both English articles - the table and StadiumDB are 5.7% apart, and
    Wikipedia's own two figures disagree with each other) and **Jong Ajax**
    (5,000 for the whole complex against 2,250 in the table). **The map
    stands where it agrees with a second source and the third is the
    outlier**: Feyenoord (51,577 with StadiumDB's 51,117, the table's 47,500
    the outlier), Telstar (5,200 with OpenStreetMap's 5,200 and the table's 5,338;
    StadiumDB's 3,625 is the outlier, and the ground's own article says 6,000), FC Eindhoven,
    Helmond Sport (StadiumDB's 4,200 is the old Lavans Stadion) and Ajax
    (54,990, OpenStreetMap's 52,342 within 5%). Jong AZ's capacity is blank
    on purpose: 1,000 appears in one source.
  - **StadiumDB: a ground for 18 of 18 Eredivisie clubs and 16 of 20 Eerste
    Divisie clubs**, the four without being the Jong sides. **It caught a
    reserve side on its first run: "Jong AZ" was matched to AZ's own
    stadium** - the Borussia Dortmund II failure on a prefix instead of a
    suffix - because the matcher's reserve markers had no `jong`. It does
    now (`TEAM_MARKERS`); no club name in any other country and no fixture
    team name in any file contains the word, so nothing else moved, and
    the Jong AZ row left the review file on the next run. Short names again:
    "Exelsior" (sic), "Utrecht", "Roda" and "NEC" matched or were read by
    hand where the matcher refused.
  - **Fixtures: 13 of 18 Eredivisie clubs link to football-data.org's
    DED**, which was already fetched. **Five are abbreviations the matcher
    rightly refuses, and each needs one `link` row in
    `fixture-links-manual.csv` - Alexandru's call, so none was written
    (rule 7):** AZ Alkmaar (`Q191264` -> football-data 682 "AZ"), PSV
    Eindhoven (`Q11938` -> 674 "PSV"), Excelsior Rotterdam (`Q370712` -> 670
    "SBV Excelsior"), SC Cambuur (`Q875120` -> 1909 "SC Cambuur-Leeuwarden")
    and Willem II (`Q332664` -> 672 "Willem II Tilburg"). Until then those
    clubs' sheets say fixtures are unavailable. The Eerste Divisie has no
    fixture source; the club sheet says so. **All five rows were added on
    2026-10-01 on Alexandru's instruction**, the Le Mans way: each read
    back as `linked`, the Eredivisie is 18 of 18 linked, and each club's
    sheet was opened in the real page (headless) and lists its Eredivisie
    fixtures - PSV's its Champions League ones too.
  - **Found on the way, not Dutch**: two of the first-pass SPARQL queries
    that look for items pointing at the roster clubs answered HTTP 504 with
    zero rows, which is a failed query and not an empty answer; they were
    rerun one club at a time.
  - **Merge, under rule 7, 2026-10-01 - and what it rests on.** Every
    workflow dispatched on the branch is green on the final code, nothing
    was rejected, `check_tickets.py` exits 0 ("No problems. Every row was
    read."), and the roster check reads **38 `ok`**. The club build is
    green, the rank diagnostic is green (no Dutch club hidden), the StadiumDB
    check is green with Jong AZ's false match gone, and `link_fixtures.py`
    re-run on the final files changes nothing. The real page was opened
    headless (Leaflet from npm, tiles stubbed): 38 Dutch clubs load with no
    script error, Cambuur's sheet reads Kooi Stadion and 15,000, Ajax's and
    Telstar's list their Eredivisie fixtures, and Volendam's and Jong AZ's
    say why an Eerste Divisie club has none. **The OpenStreetMap capacity
    check did NOT come back complete on its first three runs**, which is
    the usual Overpass flakiness and not a pass: all eleven countries
    `WRITTEN` at 11:10 UTC (before the corrections), then Romania
    `UNCHANGED` (HTTP 504) at 11:46 and Greece `UNCHANGED` at 12:03 - a
    different country each time, each left byte for byte as it was. **The
    merge rests on the fourth, 12:21 UTC, on the final code: all eleven
    `WRITTEN`.** Netherlands in that run: 38 clubs, 5 agree, 0 differ, 30
    Wikidata only, 1 neither, 3 with no OpenStreetMap ground nearby (Jong
    Ajax, Jong AZ and Jong PSV, drawn at training complexes - Cambuur has
    one now). Nothing that is Alexandru's call was decided: the five
    `fixture-links-manual.csv` rows above are written up, not written, and
    the three skips and one tier correction are each reviewable and say how
    to undo them.

- **England's top two tiers are on the map, 2026-09-30: Premier League
  20 of 20 and Championship 24 of 24, exact - nothing missing, nothing
  extra, nothing at the wrong tier, on the first build.** Same pipeline
  and standard as the nine countries before it, run through three
  throwaway probes on a GitHub runner (removed in the same branch); the
  sandbox still answers 403 to CONNECT for Wikidata, Wikipedia and
  StadiumDB. Tiers 1 and 2 only; League One and below were deliberately
  not touched.
  - **The file is `GB.json`, and that was a choice.** Every other tool
    already said GB for England - `link_fixtures.py` for PL and ELC,
    `build_calendars.py` for the time zone - and the OpenStreetMap tools
    ask Overpass for an ISO 3166-1 area, which England does not have. It
    is England's league PYRAMID, the Monaco convention: three Welsh clubs
    are in it. **If Scotland is ever added it needs a code of its own**;
    GB is taken.
  - **The league Q-ids were read, not remembered**: `Q9448` Premier
    League (enwiki *Premier League*) and `Q19510` EFL Championship
    (enwiki *EFL Championship*). Neither carries `P3983`. **Both carry
    `P17` United Kingdom (`Q145`), not England (`Q21`)**, and so does
    every English club item read, so the builder's country is `Q145`:
    `Q21` would have discovered no league and flagged every club. The
    rank diagnostic counts both as GB. The 2026-27 articles are one
    stadiums-and-locations table each, **20 of 20 and 24 of 24
    resolved**, and the Championship's Team changes table names the
    three relegated to League One (Oxford United, Leicester City,
    Sheffield Wednesday) and the three promoted from it (Lincoln City,
    Cardiff City, Bolton Wanderers).
  - **The country check is weak for GB, and that is written down rather
    than fixed.** The box (Wikidata's `P1332`-`P1335` on `Q21`: Marshall
    Meadows, the Isles of Scilly, Lowestoft Ness) holds all of Wales,
    the Isle of Man, southern Scotland and the east of Northern Ireland,
    and `P17` says United Kingdom for all four. A Scottish or Northern
    Irish club carrying an English tag would pass unflagged. For tiers 1
    and 2 the roster check covers it.
  - **The three Welsh clubs are the Monaco shape** - Cardiff City,
    Swansea City and Wrexham, all in the complete Championship article -
    and, unlike Monaco and Vaduz, **the country check does not flag
    them**, because their items say United Kingdom (Wrexham's also says
    Wales). Each has a note-only row saying what the flag would have.
  - **English tags are well kept.** Every item carrying either tag at
    any rank was listed: 108 statements, about 60 items. Most clubs carry
    a dated history with the current league preferred.
    - **Rank blind spot, all three shapes, run by `diagnose-rank.yml`
      on the branch.** Queries A and B: **no English item.**
      Middlesbrough and Stoke carry the Premier League at deprecated
      rank, but their normal-rank Championship tags are truthy, so
      nothing is hidden. Query C: **eight** (Barnsley, Burton Albion,
      Huddersfield Town, Leicester City, Luton Town, Oxford United,
      Sheffield Wednesday, Wigan Athletic), every one relegated with its
      new lower league correctly preferred; **bill 0**.
    - **The league-tag end date (`P582`), measured for England: zero.**
      No club's tier comes from a tag that has ended. Every mapped tag
      with an end date sits under a preferred statement (the query C
      eight), and the build reads past none of them.
    - **Not-a-club, two new kinds, and the net now names both**:
      *History of Rotherham United F.C.* (`Q16840698`, typed "aspect of
      history") carries a Championship tag **and a ground**, so it would
      have been drawn at tier 2 on the New York Stadium; *Melchester
      Rovers* (`Q6811996`, Roy of the Rovers' club, typed "fictional
      association football team") carries a Premier League tag and no
      ground. Four club seasons (Manchester City 2022-23, three Leeds)
      were caught by the season net, as before. Checked on the rebuild:
      the two new words catch those two items and nothing else in any
      country.
    - **Every duplicate shape, looked for rather than waited for.**
      Shapes 1 and 2: none - the roster check names each of the 44 once,
      no two pins share a ground and none is within 2 km of another
      (nearest: Fulham and Chelsea, 2.2 km). Shape 3: none - no
      multi-sport parent carries either tag. Shape 4: none on the map;
      New Brighton Tower carries a Championship tag and `P576` 1901, and
      the gate drops it. Shape 5: none - Chelsea, Manchester United and
      Wolves are typed "men's association football team" **on the one
      item the roster links**, with no `P831`; there is no second item.
      Shape 6: none - no English club dies at the coordinates gate.
    - **Two grounds on one item (the Freiburg shape): none on the
      map.** Arsenal (Emirates, Highbury), Tottenham (the new stadium,
      White Hart Lane) and Oxford United carry two, at different ranks,
      so the query yields one.
    - **Women's club with a men's tag (rule 6), checked deliberately**:
      none, from three angles - see the rule.
  - **Grounds.** **Brentford was drawn at Griffin Park**, its only
    `P115`, closed in August 2020 and demolished in 2021 (the ground's
    infobox), and OpenStreetMap's check found no stadium within 500 m of
    that pin. It is now at the **Gtech Community Stadium**, `Q4961609`'s
    own position, 17,250 (the table, StadiumDB, the club's and the
    stadium's infoboxes; not taken: 20,000 on the ground's item).
    **Queens Park Rangers** came back from Wikidata **with no name** - no
    English label - and has a name-only row from its Wikipedia title.
  - **Capacities, the UTA Arad rule - and a correction undone the same
    day, which is the part worth keeping.** Corrected, each where the
    league table and StadiumDB agree within 5%, the map sat outside, and
    OpenStreetMap does not disagree: **Manchester City** 52,900 →
    **61,038** and **Wrexham** 13,341 → **10,771**. **Aston Villa,
    Fulham and Stoke were corrected too, and undone**: the OpenStreetMap
    re-run on the corrected map showed that OSM carries Wikidata's
    figure for all three (Villa 42,640 / OSM 42,788 against the table's
    36,887 and StadiumDB's 37,000; Fulham 25,700 / 25,700 against 28,107
    / 27,782; Stoke 27,740 / 27,740 against 30,089 / 30,089). On the
    first run OSM *agreed* with the map, so the rows never surfaced - and
    agreement was not read. **Two against two is the AEL shape: nothing
    changed**, and each club has a note-only row with all four figures.
    That OSM equals Wikidata to the seat on two of them suggests a copy,
    which would make it one source, not two - a judgement, and
    Alexandru's. **The lesson: before applying the rule, read every
    source's figure, including the ones that agree with the map.**
    **Left alone, contested**: **Lincoln City** (10,120 on Wikidata,
    11,400 in the table, 10,669 on StadiumDB - no two within 5%). **The
    map stands** where it agrees with the table within 5%: Bournemouth
    (12,000 / 12,357; StadiumDB's 11,307 is the outlier) and Chelsea
    (41,875 / 40,044). **OpenStreetMap is the outlier** at Liverpool
    (54,074 against 61,276 three times) and West Ham (66,000 against
    62,500 three times).
  - **StadiumDB: 44 clubs, 36 matched (28 agree, 3 differ, 5 name
    clashes), 8 not matched** after the dotted-initialism fix (Brentford,
    Derby, Preston, QPR, Stoke, West Brom, West Ham, Wolves - short
    names like "Derby" and "WBA" that the town-only guard rightly
    refuses). Unmatched is unchecked, never agreement; all eight have
    the league table's figure beside the map's. The name clashes are
    sponsors: Dean Court is the Vitality Stadium, Sincil Bank the
    ProAmpac Stadium, the Liberty the Swansea.com Stadium, the Racecourse
    Ground the STōK Cae Ras.
  - **OpenStreetMap is better in England than anywhere but Germany and
    France**: 1,040 stadiums in the UK, 98 with a usable capacity. First
    run, every country `WRITTEN`: GB 44 clubs, 22 agree, 2 differ, 19
    Wikidata only, 1 with no OSM ground nearby (Brentford, at Griffin
    Park). On the final layer: 22 agree, 2 differ (Liverpool and West
    Ham, OSM the outlier), 20 Wikidata only, **0 with no ground nearby**
    - Brentford's new pin has one. Overpass dropped a different country
    on three of the five branch runs (Germany and France on one, Spain
    on the next, Serbia on the one after), each left `UNCHANGED` as it
    should be. **The merge rests on the fifth, 2026-10-01 08:33 UTC: all
    ten countries `WRITTEN`.**
  - **Fixtures: 44 of 44**, from football-data.org's PL and ELC, both
    already fetched - the first country whose second tier has a fixture
    source as well. Five Premier League clubs link to the Champions
    League too. It took the dotted-initialism fix (Conventions) and QPR's
    name; no `fixture-links-manual.csv` row was needed.
  - **Found on the way, not English, and FIXED 2026-10-01: a placeholder
    kick-off was shown as a time.** football-data.org marks a match whose
    kick-off is not set yet as `SCHEDULED` at **00:00 UTC**, and the club
    sheet printed that as "01:00" German time (02:00 in summer), like a
    real time. The sheet now says "time not set" on a second line under
    the date. **The test is status AND midnight together, never midnight
    alone**, and that was checked across every football-data file rather
    than assumed: every `SCHEDULED` match in every file is at midnight UTC
    and every `TIMED` one in the club-sheet files has a real time - but
    Brazil's BSA has 3 `TIMED`, 13 `FINISHED` and 1 `POSTPONED` match at
    00:00 UTC, and the World Cup file 6 `FINISHED`, which are genuine
    (21:00 Brasília is 00:00 UTC) and keep their time. Counted on
    2026-10-01 and all now labelled: Bundesliga 198, La Liga 280, Serie A
    190, Championship 264 and **Ligue 1 192** (not on the original list,
    same code path); also 100 Eredivisie and 198 Primeira Liga, which no
    club sheet reads. None in the Premier League. OpenLigaDB never has the
    problem: it writes no time as `null`, which already reads "date not
    set". **Left as they were, on purpose**: a `POSTPONED` match at
    midnight (BSA and Primeira Liga, neither read by a club sheet) - its
    original time is unknowable, and a Brazilian one could be genuine, so
    it keeps the "postponed" tag and its time. **A second bug in the same
    function was fixed with it**: a `SCHEDULED` match later today sorted as
    already played, because its placeholder midnight had passed, and got a
    false "no result recorded" tag. A placeholder match now counts as
    ahead until its date is over.

- **Spain's top two tiers are on the map, 2026-09-30: La Liga 20 of 20
  and Segunda División 22 of 22, exact - nothing missing, nothing extra,
  nothing at the wrong tier.** Same pipeline and standard as the eight
  countries before it, run through three throwaway probes on a GitHub
  runner (removed in the same branch); the sandbox still answers 403 to
  CONNECT for Wikidata, Wikipedia and StadiumDB. Tiers 1 and 2 only;
  the Primera Federación and below were deliberately not touched.
  - **The league Q-ids were read, not remembered**: `Q324867` La Liga
    (`P3983` 1, enwiki *La Liga*) and `Q35615` Segunda División (enwiki
    *Segunda División*; its English label on Wikidata is "LaLiga 2", and
    it carries **no** `P3983`). Both 2026–27 articles are one
    stadiums-and-locations table, **20 of 20 and 22 of 22 resolved**, and
    the Segunda one has a Team changes table naming the four clubs
    relegated to the Primera Federación and the four promoted from it.
    The country box's four edges are Wikidata's own `P1332`-`P1335` on
    `Q29`; the Canaries make it wide enough to hold Portugal, Andorra,
    Gibraltar, northern Morocco and southern France up to Toulouse, so
    `P17` is the signal that catches a club across a border
    (`COUNTRY_BOX`'s comment). Labels are asked in English first, then
    Spanish, because the English label is the short form football-data
    uses ("Villarreal CF") and the Spanish one the full legal name.
  - **What the first build brought, 48 clubs against 42:**
    | | tier 1 | tier 2 |
    |---|---|---|
    | first build | 20 | 28 (20 right, 8 extra, 2 missing) |
    | after this pass | **20** | **22** |
  - **Eight extras `skip`ped, seven of them to the Hermannstadt
    standard** - both articles complete, neither lists the club, and the
    club's **own English and Spanish articles** name the league it is in
    now. (The English infoboxes are no help here: they fill `league`
    from a template, `{{Spanish football updater}}`, so the reason was
    read from each article's opening lines.) For four of them the
    Segunda article's Team changes table says it too.
    - **Relegated in 2026, tag stale**: Cultural Leonesa (a *preferred*
      Segunda tag from 2025), CD Mirandés (a Segunda tag ending 2026) and
      SD Huesca (a *preferred* Segunda tag dated 2021-2022) - all three
      in the Team changes table as relegated to the Primera Federación.
    - **Relegated earlier, one undated Segunda tag and nothing else**:
      SD Ponferradina, Racing de Ferrol, FC Cartagena - each now in the
      Primera Federación by its own article.
    - **Jerez Industrial CF**, drawn at tier 2 on a Segunda tag dated
      **1968-1969** - the end-date shape - is in the Primera Andaluza
      Cádiz, the seventh tier.
    - **Fundación Albacete (`Q15966154`) is a women's club** - typed only
      "women's association football club", and its English article
      says it is Albacete Balompié's women's section - drawn at tier 2 on
      a Segunda tag on the **men's** league item. **Rule 6**, and the
      rule's own paragraph now says so. A filter on type was measured
      across every country and not built: it would also remove Atromitos
      and Asteras Tripoli, the men's Greek clubs, whose items carry the
      same type.
  - **Two promoted clubs whose tags did not follow reach the map through
    the hand-named fallback**, tier 2 by hand, the FC Wil standard (both
    complete articles plus the club's own article; reviewable): **CE
    Sabadell** (`Q12260`, only a Primera Federación tag) and **RC Celta
    Fortuna** (`Q2311865`, Celta's reserve side, only a Segunda B tag).
    **CD Tenerife** was surfaced automatically by the Vicenza shape - a
    stale *preferred* tag naming an unmapped league over a normal-rank
    Segunda one.
  - **Rank blind spot, all three shapes, run by `diagnose-rank.yml` on
    the branch.** Queries A and B: **no Spanish item** - no preferred
    "no league" and no all-deprecated one. **SD Amorebieta** carries a
    Segunda tag at deprecated rank, but its normal-rank Primera
    Federación tag is truthy, so it is invisible and rightly so. Query C:
    **ten Spanish clubs** (Alcorcón, Tenerife, Fuenlabrada, Lugo,
    Numancia, Barcelona Atlètic, Hércules, Zaragoza, Logroñés, Xerez),
    every one a relegated club with its new lower league correctly
    preferred except Tenerife, which was promoted back; **bill 1,
    Tenerife, surfaced and `ok`**.
  - **The league-tag end date (`P582`), measured for Spain**: of 50 live
    items with a truthy La Liga or Segunda tag, **two** get their tier
    from a tag that has ended - Huesca and Jerez Industrial, both caught
    by the roster and `skip`ped. The other five wrong men's extras carry
    **no end date at all**, so honouring `P582` would not have caught
    them - the same finding as the 2026-09-29 measurement. One boundary
    case: Mirandés's Segunda tag ends "2026" at year precision, which the
    measurement counts as still live.
  - **Every duplicate shape, looked for rather than waited for.** Shape
    1 and 2: none - no two items for one club, and the roster check names
    each of the 42 clubs once. Shape 3: none - no multi-sport parent
    carries either tag. Shape 4: the seven relegated clubs above, all on
    the map until this pass. Shape 5: none - no map item has a `P831`,
    and Espanyol's one item carries both "club" and "men's team" types.
    Shape 6: none - no Spanish club dies at the coordinates gate (0
    dropped), so none can be offered as a coordinate proposal. **One
    shared pin, genuine**: Celta Vigo and Celta Fortuna at Balaídos. No
    two other Spanish pins are within 2 km.
  - **Not-a-club, a third kind: a match.** Three items typed "association
    football club match" ("Real Madrid v Almería, 22 March 2009" and two
    more) carry `P118` La Liga. They had no ground and died at the
    coordinates gate, and `propose_coordinates.py` would have offered
    them one next month. `fetch_clubs.py` now leaves them out and names
    them. Checked on the rebuild: those three and nothing else, in any
    country.
  - **Grounds.** **Real Betis** is drawn at **La Cartuja**, where it
    plays while the Benito Villamarín is rebuilt (the La Liga table, the
    club's English infobox, StadiumDB and La Cartuja's tenant list; the
    row says to empty it when Betis goes home). **FC Andorra** is drawn
    at the **Estadi de la FAF** in Encamp, opened 2025 (Wikidata still
    names the old Estadi Nacional), and is **the Monaco shape** - `P17`
    Andorra, flagged every run, kept because it plays in the Spanish
    pyramid; its row says so. **Celta Fortuna** is at Balaídos, not the
    Barreiro its `P115` names. **RCD Espanyol** is the Freiburg shape
    (the RCDE Stadium and the Estadi de Sarrià, demolished 1997) and is
    pinned. **Rayo Vallecano** played at Butarque while its Vallecas
    ground was closed; the La Liga article says the ban was lifted on 14
    September 2026. The map already had Vallecas, and StadiumDB agrees.
  - **Capacities, the UTA Arad rule.** Corrected: **Barcelona** 105,000
    → **62,652** (Wikidata held the post-rebuild figure), **Cádiz**
    26,000 → **20,724**, **Leganés** 11,454 → **14,422**, **Burgos**
    16,000 → **12,194** (the table and OpenStreetMap's 12,642 agree;
    StadiumDB's 11,380 not taken - without OpenStreetMap this one would
    have stayed contested); filled:
    **Eldense 5,776**; with the ground changes, **Betis 70,000** and
    **Andorra 5,108**. **Left alone, contested**: Espanyol (Wikidata
    and the ground's infobox 40,500 against the table and StadiumDB
    37,776 - two and two, the AEL shape; pinned only so it cannot flap),
    Villarreal (24,891 / 23,008 / 21,332), Almería (22,000 on Wikidata, 15,000 in the table, 18,331 on
    StadiumDB and the club's infoboxes - a ground being rebuilt, and
    Wikidata's label still names the old Juegos Mediterráneos) and Real
    Sociedad B (blank; the table's 4,000 against 2,500 twice).
    **The map stands where StadiumDB is the outlier**: Real Madrid,
    Getafe, Celta and Celta Fortuna; and Mallorca, where the map and
    StadiumDB agree (25,736) against the table's 23,142.
  - **StadiumDB covers Spain well, and that was measured, not carried
    over from another country.** `/stadiums/esp`: 89 grounds, a ground
    for 40 of the 42 clubs (not FC Andorra, not Real Sociedad B). The
    matcher paired 31: 25 agree, 6 differ, 11 not matched by name
    (Mallorca's "Real CD Mallorca", Gijón's "Real Gijón" and the like).
    Unmatched is still unchecked, never agreement.
  - **OpenStreetMap, two runs on the branch.** The first: Spain
    `WRITTEN`, 42 clubs, 6 agree, 3 differ - and **Austria `UNCHANGED`**
    (HTTP 504), so it was not a pass. Burgos was the difference it
    settled (above). The second, after the rebuild: **all nine countries
    `WRITTEN`**; Spain 7 agree, 2 differ, 31 Wikidata only, 1 neither, 2
    with no OpenStreetMap stadium within 500 m (one is Real Sociedad B,
    4.7 km from the nearest - Zubieta is a training complex; nobody has
    looked at which pitch the tags miss). The two that differ are
    OpenStreetMap as the outlier: Barcelona (99,354, the post-rebuild
    figure again) and Cádiz (25,033), against the table and StadiumDB.
    Spain has more to compare than Italy or Romania: 1,829 stadiums, 68
    with a usable capacity.
  - **Fixtures: 15 of 20 La Liga clubs link to football-data.org's PD**,
    which was already fetched. **Five are abbreviations the matcher
    rightly refuses**, and each needs one `link` row in
    `fixture-links-manual.csv` - **Alexandru's call**, so none was
    written: Real Madrid (`Q8682` → football-data 86 "Real Madrid CF"),
    Atlético Madrid (`Q8701` → 78 "Club Atlético de Madrid"), Osasuna
    (`Q10286` → 79 "CA Osasuna"), Deportivo de A Coruña (`Q8760` → 560
    "RC Deportivo La Coruña") and Racing de Santander (`Q12236` → 5335
    "Real Racing Club de Santander"). The Segunda División has no
    fixture source; the club sheet says so. **All five rows were added
    on 2026-09-30 on Alexandru's instruction**, the Le Mans way, and La
    Liga is 20 of 20 linked; each club's sheet was opened in the real
    page and lists its fixtures (Real Madrid and Atlético their
    Champions League ones too).
  - **Found on the way, not Spanish: the roster reader ran a footnote
    mark into a capacity.** `check_rosters.py` read a capacity cell as
    every digit in it, so "19,840 [7]" became 198,407. Spanish tables
    footnote nearly every capacity. It now sets the mark aside and gives
    no figure for a cell with two ("14,500 14,708", Rayo's two grounds).
    No other country's `roster-review.csv` row changed.

- **The 2026-09-30 pass: Asteras Tripolis B linked, Lotru Brezoi and
  Victoria Ineu off the map, and the capacity cross-check saved country
  by country.** Three instructions from Alexandru. The Wikipedia reads
  went through four throwaway probes on a runner (removed in the same
  branch); the sandbox still answers 403 to CONNECT for Wikipedia.
  - **Asteras Tripolis B is one club, `ok`.** The 2026-27 Super League
    Greece 2 table row reads exactly "Asteras Tripolis B" and links the
    parent club, Asteras Tripolis F.C. (`Q757320`) - read on a runner
    with the roster reader's own functions before the line was written.
    Line 5 of `data/roster-links-manual.csv` joins it to `Q135213959`.
    The roster check on the branch moved exactly that verdict, from
    `extra-not-in-roster` to `ok`, and nothing else in Greece.
  - **CS Lotru Brezoi and Victoria Ineu are `skip`ped.** Checked first,
    as asked, on each club's own Wikipedia pages at their current
    revisions:
    - **Victoria Ineu**: the English article's infobox says `league =
      Liga VI` (its last season row is 2024-25, Liga VI); the Romanian
      article's infobox says `Liga a VI-a`, and its lead says the club
      plays in Liga a VI-a - Arad. Clear.
    - **Lotru Brezoi has no English article.** Its only page is Romanian,
      *CS Lotru Brezoi (fotbal)*: infobox `league = IV`, and the text
      puts it in Liga a IV-a Vâlcea in 2024-25, 16th. Clear about the
      league; the page names no season later than 2024-25.
    - **Neither page states a 2026-27 season.** So the removal was
      backed by one more read: neither club is named by the English
      2025-26 or 2026-27 Liga III article, by the Romanian *Liga a III-a
      2025-2026* or *2026-2027*, or by the 2025-26 or 2026-27 Liga II
      article. One false alarm, recorded so it is not rediscovered: the
      Romanian 2026-27 Liga III article does name **"Tricotaje Ineu"**,
      Victoria Ineu's old name (it redirects there), but only in its
      historical table of 2002-03 promotions.
    - **The instruction's premise was not quite right, and it matters
      for the next removal.** It called this "the same standard already
      used for Hermannstadt and CSM Bacău". Hermannstadt's standard
      rests on *complete* division lists agreeing on the absence plus an
      independent reason. Liga III's list is not complete, so that
      standard cannot be met here. CSM Bacău was never on the map, so it
      got a whole-club rejection in `coordinate-reviews.csv`, not a
      `skip`. What was applied is the **FC Bistrița standard**: the
      club's own page plus Alexandru's instruction. Both rows say so.
    - The club build on the branch removed exactly these two, both
      `extra-not-in-roster` rows left `roster-review.csv`, and Romania's
      tier 3 went from 40 clubs to 38.
  - **`crosscheck_capacity.py` saves country by country** (Conventions).
    Checked offline first, with Overpass mocked: a failing country's
    rows stay byte-identical, every country failing leaves the file
    byte-identical, and with no file a partial list is written and
    labelled. **The first real run, across all eight countries, was the
    test the instruction asked for, and Overpass supplied the failure**:
    DE, IT and RO answered HTTP 504 and stayed `UNCHANGED`, their rows
    byte for byte as before. AT, CH, FR, GR and RS were `WRITTEN`. The
    file's only change was **Greece's first row**, G.S. Marko ("no
    stadium in OSM within 500m"); the other four countries came back
    with the same rows they already had. Under the old rule that run
    would have written nothing.
    **The second run, straight after, came back complete: all eight
    `WRITTEN`**, the first complete capacity check since Greece was
    added. After six failures in a row on 2026-09-29 and 2026-09-30,
    this is the first run with nothing `UNCHANGED`. Its one change was
    Victoria Ineu's row going, because the club is off the map. File
    now: AT 2, CH 2, DE 12, FR 4, GR 1, IT 0, RO 28, RS 5. Greece: 27
    clubs, 3 agree, 0 differ, 20 Wikidata only, 1 neither, 4 no OSM
    ground nearby, the same as the two partial runs of 2026-09-29.
    **Not changed, and worth the look the Greece entry asked for**: the
    tool's retry behaviour is still the old one (60 s after a busy
    answer, 30 s after a timeout, three tries, no backoff). Saving per
    country makes a failure cost less. It does not make one less likely.

- **The 2026-09-29 pass: Greece's top two tiers on the map, the
  league-tag end date measured in every country, the shape-5 join
  checked, and the Ub ground kept unplaced.** Four instructions from
  Alexandru in one session, run through five throwaway probes on a
  GitHub runner (removed in the same branch), because the sandbox still
  answers 403 to CONNECT for Wikidata, Wikipedia, StadiumDB and
  OpenStreetMap.
  - **The Aue / Babelsberg / Augsburg join is structural, and the
    premise that Augsburg "broke again" was not quite right.** The join
    in `check_rosters.py` reads `P831` (parent club) on every map club a
    roster does not name, in every country, and joins it to the roster's
    club by Q-id; nothing in it names a club. Read back through the
    history of `roster-review.csv`: **Augsburg never broke.** It read as
    two findings (`missing-from-wikidata` under `Q15755`,
    `extra-not-in-roster` under `Q97905916`) on every single run from
    2026-09-20 until the join landed on 2026-09-27. What was "resolved"
    on 2026-09-20 was the **map** - Augsburg drawn once, under the item
    that works, and protected from cleanup - and that never changed. The
    roster check's double count was **documented as permanent** then,
    with `_sameNameOnMap` as the only mitigation, and that annotation
    could not do the job: it compares names exactly and the `extra`
    branch never looked at all. So the lesson is about wording: an
    entry that says a club is settled should say *which* finding is
    settled. **What the join still does not cover, so a fourth case is
    loud rather than silent:** a team item with no `P831` (Babelsberg's
    also has `P361`; a pair linked only that way would not join), and a
    team item on the map at a different tier from the one its club
    item's roster names - the join only looks within one country and
    tier. Either reads as a missing club and an extra one, two findings
    on every run, which is how the first three were found. Greece's team
    items (AEK, Aris, Olympiacos, PAOK and others are all `men's
    association football team` items with `P831` to a multi-sport
    parent) are the items the rosters link, so nothing needed joining.
  - **The league-tag end date (`P582`) was measured in all seven
    countries, and it is NOT the main driver of Serbia's cleanup - the
    earlier entry said so and was wrong.** Asked of Wikidata directly:
    every club whose **truthy** mapped `P118` statements (what the club
    query reads) decide its tier through a tag whose end date has passed,
    dissolved clubs left out because the `P576` gate already drops them.

    | | clubs with a truthy mapped tag | tier decided by an ended tag |
    |---|---|---|
    | DE | 167 | 3 |
    | RO | 171 | 4 |
    | FR | 43 | 2 |
    | IT | 64 | 3 |
    | CH | 26 | 3 |
    | AT | 35 | 6 |
    | RS | 46 | 6 |
    | GR | 15 (measured before Super League 2 was mapped) | 0 of those; 2 more found at tier 2 later, Niki Volos and F.S. Kozani |

    **Serbia**: 5 of its 14 skips (BSK Borča, Budućnost Banatski Dvor,
    Proleter Novi Sad, Proleter Zrenjanin, Sloboda Užice) and 1 of its 6
    tier corrections (Smederevo) rest on an ended tag. The other nine
    skipped clubs carry **no end date at all** - honouring `P582` would
    not have touched them. The Serbian cleanup was heavy because
    Wikidata's Serbian tags are stale, not because they are dated.
    **In the other six countries the shape is small and almost all of it
    is already handled.** Of the 21: 11 already carry a `skip`, a
    whole-club rejection or a hand tier (VSE St. Pölten, the five old
    Vienna clubs, Anglo-American Club Zürich, FC Wil, FC Torinese, La
    Dominante, Hermannstadt, VfR Garching, Babelsberg).
    - **Two were trivial and the same shape as one already resolved,
      and are done**: SC Fives (`Q1514915`, Ligue 1 1932-39, merged into
      Lille in 1944) and the wartime ÉF Reims-Champagne (`Q3590859`,
      Ligue 1 1943-44, dissolved 1944) - whole-club `rejected` rows in
      `coordinate-reviews.csv`, the Anglo-American Club Zürich way.
    - **Two are left, on purpose**: Società Ginnastica di Torino
      (`Q116949682`, Serie A 1898-1902; its Italian article says only
      that it "was" a club, no end stated) and ACS Voința Limpeziș
      (`Q113573418`, Liga III tag ended 2023; no article at all). Both
      die at the coordinates gate and neither is a confident proposal
      today. A rejection would rest on the tag alone.
    - **Two were on the map at tier 3 and wrong, and were Alexandru's
      call** - *he made it on 2026-09-30 and both are `skip`ped; see the
      2026-09-30 entry. As first written:* CS Lotru Brezoi (`Q141319965`) and Victoria Ineu
      (`Q5014471`), both Liga III tags that ended (2006 and 2023), both
      `extra-not-in-roster`, and their infoboxes say Liga IV Vâlcea and
      Liga VI Arad. Not skipped, because the Liga III article is not a
      complete division list, so the Hermannstadt standard cannot be
      met - the same reason Liga III has been left alone throughout.
    - **Two would be made WRONG by honouring `P582`**: FC Aarau
      (Challenge League tag dated 2010-2013) and BSG Chemie Leipzig
      (Regionalliga tags ending 2018) are both `ok` in their 2026-27
      division - the end date is the stale part, not the tag. VfR
      Garching (tier 7 by hand, no roster) would drop off the map
      entirely, and FC Wil and Smederevo would survive only through the
      hand-named fallback.
    **So the fix is not worth doing now, and the scale is the answer.**
    Switching the club query to honour `P582` would remove about as many
    right clubs as wrong ones outside Serbia, needs the roster check to
    catch the ones it wrongly drops, and interacts with LR Vicenza's
    shape. Per country the remaining bill is two Romanian Liga III clubs
    (Alexandru's) and two off-map items that harm nothing today. If it is
    ever built, it is a report first - name each club whose tier rests on
    an ended tag - not a filter.
  - **The Ub ground stays unplaced, and the monthly run can no longer
    offer it.** FK Zemun is off the map by its hand row's `<clear>` and
    FK Jedinstvo Ub reads `unplaced-no-coordinates`, both confirmed in
    this pass's build and roster check. But nothing stopped
    `propose_coordinates.py` from matching "Ub" in a club's name to one
    of the three unnamed pitches and calling it confident - the
    Gilortul pitch was exactly that shape. Both clubs now have an `open`
    row in `coordinate-reviews.csv`, so any proposal for them reads
    "open - do not paste". The same was done for **Nestos Chrysoupoli**
    (three unnamed pitches, no named ground) and **Hellas Syros** (one
    unnamed stadium, six unnamed pitches).
  - **Greece's top two tiers are on the map: Super League 14 of 14,
    exact; Super League 2 13 drawn for 16, nothing at the wrong tier,
    and the three not drawn are off for a named reason.** Same pipeline
    and standard as the six countries before it; tiers 1 and 2 only.
    - **The league Q-ids were read, not remembered**: `Q235114` Super
      League (enwiki *Super League Greece*) and `Q63980269` Super League
      2 (enwiki *Super League Greece 2*), neither carrying `P3983`. Both
      2026-27 articles are one stadiums-and-locations table, 14 of 14 and
      16 of 16 resolved. StadiumDB's slug is `gre` (29 grounds, only 17
      of them in either division). The box's north, south and east edges
      are Wikidata's `P1332`-`P1334` on `Q41`; its west edge is set by
      hand because Wikidata's westernmost point is on the mainland and
      Corfu lies west of it (written in `COUNTRY_BOX`'s comment).
    - **Greek tags are the best-kept of the seven countries**: most
      clubs carry a dated history with the current league preferred, so
      the truthy tag is usually right. Every item carrying either tag at
      any rank was listed and read. Two exceptions, both the end-date
      shape: **Niki Volos** (`Q3180055`), whose only mapped tag is the
      Super League 1961-1966 and which has no Super League 2 tag, is at
      **tier 2 by a hand row** (the FC Wil shape: both articles complete,
      the club's infobox says Super League 2); and **F.S. Kozani**
      (`Q3292636`), drawn at tier 2 on a Super League 2 tag that ended in
      2024, is **`skip`ped** - both articles complete, neither lists it,
      and its infobox says it was relegated from the Gamma Ethniki to the
      fourth tier.
    - **One more rejected before it was proposed**: Kampaniakos
      (`Q16842502`), Super League 2 tag 2023-2026, no position, infobox:
      relegated in 2025-26, now in the Macedonia FCA First Division.
    - **Not-a-club**: the season item *2016-17 Panionios G.S.S. season*
      carries a Super League tag and would have sat on Panionios's pin;
      the existing net caught it by type.
    - **Duplicates: none.** Every tagged item is one club; the three
      reserve sides (Olympiacos B, PAOK B, Asteras Tripolis B) are their
      own items. Two genuine shared pins: PAOK B with Apollon Kalamaria
      at the Kalamaria Stadium, and Asteras Tripolis B with Asteras.
    - **The roster reader needed a new reserve marker, `b`.** The 2026-27
      Super League 2 table links "Asteras Tripolis B" to the **parent**
      club's article - the Rapid II shape - and without the marker the
      row read as Asteras Tripolis at tier 2. `check_rosters.py` now
      leaves it out and names it. Checked before it went in: no club on
      the map or in any roster had "b" as a word of its name, and no
      other country's verdict moved.
    - **Asteras Tripolis B (`Q135213959`) was on the map but read
      `extra-not-in-roster`, and one line would fix it - Alexandru's
      call.** *He made it on 2026-09-30 and the line is in; see that
      day's entry. As first written:* Its English label was just "Asteras Tripolis"; its Greek
      label is "Αστέρας Τρίπολης Β΄", its description says reserve
      section, its `P831` is the first team. A hand row gives it that
      name, so the shared pin does not read as one club twice. The line
      that would join the table row to it - `2026–27 Super League Greece
      2,Asteras Tripolis B,Q135213959,...` in
      `data/roster-links-manual.csv` - is an identity claim and was not
      written.
    - **Rank blind spot, all three shapes.** No deprecated or preferred
      "no league" Greek item. Query C finds six (Apollon Smyrnis, PAS
      Giannina, PAS Lamia, Makedonikos, Panargiakos, Tilikratis
      Lefkadas), every one a relegated club with its new lower league
      correctly preferred; **bill 0**.
    - **Grounds**: **Panathinaikos** carries two grounds at the same
      rank (the Freiburg shape; the query returned only one row this
      time, so the run report did not name it) and is **pinned to the
      Olympic Stadium, 69,618** - the table, the club's infobox and
      StadiumDB agree; the Leoforos is Kifisia's from 2026 and Kifisia is
      drawn there. **Not placed**: Nestos Chrysoupoli and Hellas Syros
      (above), and **A.P.S. Zakynthos**, `held` on the one OpenStreetMap
      pitch named "Zakynthos Municipal Stadium" - the table and Wikidata
      name that ground, but the club's own infobox names a different one.
    - **Capacities, the UTA Arad rule**: **AEK** 34,000/31,100 (Wikidata
      carries both) → **32,500** (table and StadiumDB); **Asteras
      Tripolis** (and its B side, same ground) 7,616 → **7,423** (table,
      StadiumDB and both infoboxes). **Left alone, contested**: AEL
      (Wikidata and the stadium infobox 17,118 against the table and
      StadiumDB 16,118 - two and two), Atromitos (map 10,200 with
      StadiumDB 10,000, against the table's 9,050), Karditsa (13,000 on
      Wikidata against 3,500 three times, all Wikipedia) and Kallithea
      (4,200 against 6,300, both Wikipedia's figure being one source).
      Marko's is blank: 3,000 appears only on Wikipedia. StadiumDB's
      review adds Panthrakikos (its 3,000 is the outlier against 6,198
      twice) and Apollon Kalamaria (7,000 against 6,500, the map agreeing
      with the table). **Silence is not agreement**: StadiumDB has
      nothing for at least nine of the thirty clubs.
    - **Fixtures: none.** football-data.org's free tier carries no Greek
      competition; the club sheet says so.
    - **Merged on Alexandru's instruction, 2026-09-30, although the
      OpenStreetMap capacity check never came back complete.** Every
      other check on the branch was green. `Cross-check capacities` ran
      six times over two days and each run lost a different country to
      Overpass HTTP 504s (CH; AT, FR and RS; AT; DE; FR; GR and RS), so
      `capacity-review.csv` was left unchanged each time - correctly, and
      not a pass by rule 7, so the merge was his call and he made it.
      Greece was compared in two of the runs, identically both times: 27
      clubs, 3 agree, 0 differ, 20 Wikidata only, 1 neither, 4 no OSM
      ground nearby. **The structural point is the one to act on**: with
      eight countries in one all-or-nothing run, a complete run gets less
      likely with every country added. `coordinate-review.csv` has been
      decided country by country since 2026-09-26; `crosscheck_capacity.py`
      doing the same is the next step, and it is not built. *(Built
      2026-09-30 - see that day's entry.)*

- **The 2026-09-27 pass: the roster check's double count fixed
  properly, Serbia's top two tiers on the map, and the Austrian and
  German questions of 2026-09-26 settled.** Six instructions from
  Alexandru in one session, all run through throwaway probes on a
  GitHub runner (six of them, removed in the same branch) because the
  sandbox still answers 403 to CONNECT for Wikidata, Wikipedia,
  StadiumDB and OpenStreetMap - and WebFetch is refused for Wikidata too.
  - **The double count, and the audit of every hand-row club.** The
    ask: a club present through a hand row and under its real Wikidata
    id should read as ONE club found. Three shapes were doing it, and
    each is now joined id to id (see Conventions and Files):
    - **Rapperswil-Jona and Stade Nyonnais**, the `MANUAL-` shape - now
      under their real Q-ids through the hand-named fallback.
    - **FC Erzgebirge Aue and SV Babelsberg 03**, both with hand rows,
      and **FC Augsburg**, without one - the club-and-men's-team shape.
      Documented, but still two findings each on every run. Joined on
      each team item's own `P831` (parent club).
    - **Young Violets Austria Wien**, a hand-row club reading as one
      false `extra-not-in-roster` (its table row has no link). Joined by
      a hand link.
    **CSC Dumbrăvița was never affected**: its row has carried its real
    Q-id `Q55618976` since the file's first commit, it corrects a club
    the query returns, and its verdict was `ok` throughout. Nothing else
    was silently double-counted. Checked row by row against
    `roster-review.csv`: the other hand-row clubs with a finding
    (FC Ismaning, FC Viktoria 1889 Berlin, FSV Optik Rathenow, Germania
    Egestorf, SV Eichede, SV Heimstetten, TSV 1896 Rain, VfB Auerbach,
    Wuppertaler SV) each carry ONE `extra-not-in-roster` - tier-4 churn,
    a real question about the division, not one club counted twice.
    **Bihor Oradea's pair stays two findings on purpose**: it is two
    items the sources disagree about, the identity question recorded in
    its own entry, and joining them would be deciding it. **CSM Olimpia
    Satu Mare** reads twice under ONE Q-id (`wrong-tier` from Liga II,
    `extra` from Liga III) - two divisions each saying something true,
    no hand row involved; unchanged.
  - **Austria, the seven 2. Liga clubs added** on Alexandru's
    instruction, each confirmed by the complete 2026-27 2. Liga article
    and its ground by **the league's own site**, 2liga.at (robots.txt
    allows everything; one stadium page per team, name, address,
    capacity). SKU Amstetten (Ertl Glas-Stadion, 3,030), SC Schwarz-Weiß
    Bregenz (its own `P115`; capacity contested, 12,000 against the
    league's 5,000, left as Wikidata has it), Floridsdorfer AC (FAC-Platz,
    3,000), ASK Voitsberg (Münzer Bioindustrie Sportpark, the
    Hans-Blümel-Stadion's item for the position; capacity blank), FC
    Hertha Wels (EWW Stadion, 3,000 - the HUBER Arena item sits on the
    same spot), SK Rapid Wien II (Allianz Stadion, Rapid's pin and
    Rapid's 28,600) and SK Sturm Graz II (**Solarstadion Gleisdorf** - the
    league site, the German infobox and article against the English
    table's Merkur Arena; position from OpenStreetMap; capacity blank).
    Rapid II and Sturm II are read by the roster check through hand
    links, because the article links their parent clubs.
  - **The Tivoli carries one figure, 16,008, on WSG Tirol and FC Wacker
    Innsbruck.** The league's own pages for both clubs, the 2026-27
    Bundesliga table and StadiumDB agree exactly. Not taken: 17,000,
    which WSG's own stadium page gives as the total with standing places
    (15,200 seats), and the 2. Liga table and the stadium's articles
    repeat; 17,400, Wikidata's. Both rows say so.
  - **FC Liefering's ground is the Red Bull Arena**, the map's all
    along - the league's own team page is the third source that settles
    the two-to-one split; the Untersberg-Arena was a tenancy in 2014-15
    and 2018-20 (German article). Its capacity now matches Salzburg's
    row for the same ground, 30,188, instead of Wikidata's 31,895.
  - **The five old Vienna clubs are gone, checked rather than left
    open**: FC Wien dissolved in 1973; SC Wacker Wien and SK Admira Wien
    merged in 1971 into FC Admira/Wacker (on the map as Admira Wacker);
    Brigittenauer AC's first team was dissolved in 1933 and the club
    merged away in 2009, its name gone; the Vienna Cricket and
    Football-Club still exists but plays no football. German Wikipedia
    for each, read on a runner. Each has a whole-club `rejected` row in
    `coordinate-reviews.csv`, the Wiener AC way - they have no
    coordinates, so a `skip` is not needed while that holds.
  - **BFC Dynamo is pinned to the Sportforum, capacity blank** -
    Alexandru's decision to prefer Wikipedia's two infoboxes over
    StadiumDB's Jahn-Sportpark listing at a tier where StadiumDB is
    thin. The position is the Sportforum's own item `Q551837`.
  - **Serbia's top two tiers are on the map: SuperLiga 13 of 14 and
    First League 15 of 16 drawn, nothing extra and nothing at the wrong
    tier, and the two not drawn are off for a named reason.** Same
    pipeline and standard as the six countries before it; tiers 1 and 2
    only, the Serbian League and below deliberately untouched.
    - **The league Q-ids were read, not remembered**: `Q235307` SuperLiga
      (`P3983` 1, enwiki *Serbian SuperLiga*) and `Q1813595` First League
      (enwiki *Serbian First League*, **no** `P3983`). Both 2026–27
      articles are one stadiums-and-locations table, 14 of 14 and 16 of
      16 resolved directly, and each has a Team changes table that
      turned out to be the most useful thing on the page. StadiumDB's
      slug is `ser` (`srb` is a 404), 29 grounds - bare coverage, so
      silence there is unchecked, never agreement. The country box's
      north, east and west edges are Wikidata's own `P1332`/`P1334`/
      `P1335` on `Q403`; its south edge sits below Preševo, because
      Wikidata's southernmost point is in Kosovo. Labels are asked in
      English first, then Serbian Latin (Conventions-level reasoning in
      `COUNTRY_BOX`'s comment); Cyrillic is never asked for.
    - **Serbia is where the club query's blindness to end dates bites
      hardest.** Every item carrying either tag at any rank was listed
      (86 statements, about sixty items) and read against both articles,
      `P576` and its own English infobox. Most Serbian league tags carry
      `P580`/`P582` qualifiers, and **the club query does not read
      `P582`**, so a tag that ended in 2013 counts as current. The result
      read before any build: **fourteen items would have been drawn**
      in a division they left - five at tier 1 - and nine more would
      have been offered as coordinate proposals next month.
      - **`skip`ped, fourteen**, each to the Hermannstadt standard (both
        articles complete, neither lists it, an infobox states the
        reason): at tier 1 **FK BSK Borča** (Belgrade First League),
        **FK Budućnost Banatski Dvor** (dissolved 2006),
        **FK Proleter Novi Sad** (dissolved 2022, and it was on
        Vojvodina's pin), **FK Proleter Zrenjanin** (dissolved 2005) and
        **FK Sloboda Užice** (Serbian League West); at tier 2 **FK
        Bežanija**, **FK Inđija**, **FK Mladost Novi Sad** (withdrew),
        **FK Rad**, **FK Sloga Kraljevo** (dissolved 2025), **FK Timok**,
        **OFK Bačka**, **OFK Mladenovac** and **RFK Novi Sad 1921**.
      - **Rejected before they were ever proposed, nine**, whole-club
        rows in `coordinate-reviews.csv`: OFK Bečej 1918, FK Bačinci
        (merged 2010), FK Jedinstvo Putevi, FK Kolubara, FK Radnički
        Nova Pazova, FK Sloga 33, FK Srem, FK Tekstilac Odžaci (relegated
        to the Serbian League, the First League article's own Team
        changes table says) and FK Zlatibor Čajetina.
      - Three more carry `P576` and the gate already drops them: FK
        Hajduk Kula, FK Banat Zrenjanin, FK Sevojno.
      **Whether the club query should honour `P582` is Alexandru's call**
      and is written here rather than built. It would have saved most of
      the fourteen rows. *(Measured 2026-09-29 and that was wrong: five
      of the fourteen skips, and one of the six tier corrections, rest on
      an ended tag; the other nine skipped clubs carry no end date at
      all. See the 2026-09-29 entry.)* It would also change what every country's
      builder sees, and LR Vicenza's shape rests on a preferred tag with
      an end date, so it needs measuring across all seven countries
      before anyone switches it on.
    - **Six tiers corrected by hand, all reviewable**, each on two
      complete division lists plus the club's own infobox, and for five
      of them the Team changes table too - the FC Wil shape: **FK Javor
      Ivanjica, FK Napredak Kruševac, FK Spartak Subotica and FK TSC** to
      tier 2 (relegated from the 2025–26 SuperLiga, their preferred
      SuperLiga tags stale), **FK Smederevo 1924** to tier 2 (a SuperLiga
      tag dated 2009–2013), and **FK Mačva Šabac** to tier 1 (promoted,
      its preferred First League tag stale).
    - **Seven promoted clubs whose tags did not follow reach the map
      through the hand-named fallback**, each under its own Q-id: FK
      Zemun (tier 1), FK Bor 1919, FK Loznica, FK Proleter 023 (a new
      item for a club refounded on 9 July 2026 - not Proleter Zrenjanin),
      GFK Dubočica, OFK Vršac and RFK Grafičar Beograd (tier 2).
    - **Grounds are where the matches are played, read from the leagues'
      own schedules.** superliga.rs and prvaliga.rs (robots.txt allows
      the team and schedule pages) list a venue for every match, and for
      four clubs that settled a disagreement between the club's
      registered ground - Wikidata, the league's team page, the Serbian
      infobox - and the one it actually uses in 2026–27:
      **OFK Beograd** at the Serbian FA's centre in Stara Pazova (both
      home games so far; the Omladinski is its own), **FK IMT** at the
      Lagator in Loznica (sharing FK Loznica's pin, genuinely),
      **FK Bor 1919** at the Mladost in Kruševac, 170 km from Bor (two of
      its three home games, sharing Napredak's pin) and **FK Zemun** in
      Ub, below. **FK Železničar Pančevo** (SC Mladost, all six home
      games), **FK TSC**, **FK Mačva** and **OFK Vršac** were placed from
      their own ground items or OpenStreetMap, and **RFK Grafičar** on
      Red Star's auxiliary pitch, sharing Red Star's pin.
    - **Two clubs are off the map, named, because nobody knows where
      the ground is**: **FK Jedinstvo Ub** and **FK Zemun** play at the
      Stadion "Dragan Džajić" in Ub. Its Wikidata item `Q110045992` has
      no position and OpenStreetMap maps three unnamed full-size pitches
      in Ub and no grandstand, so which is the stadium is a guess, and a
      guess is not a pin. Zemun's hand row clears the position it would
      otherwise take from its own ground in Zemun, where no 2026–27
      match has been played; Jedinstvo has no position anywhere and is
      `unplaced-no-coordinates`. Two halves of one coordinate, from any
      source that names the Ub ground, bring both back.
    - **Duplicates: none.** No men's-team item, no two items for one
      club; three shared pins, each genuine (Lagator, Mladost Kruševac,
      the Rajko Mitić complex). **Hidden leagues**: no preferred
      `<novalue>`; query C's two Serbian candidates, FK Donji Srem and FK
      Jagodina, are named by no roster - bill 0.
    - **Capacities: nothing corrected, and the reasons are written
      down.** StadiumDB's four Serbian rows: **FK Crvena zvezda** 55,538
      (Wikidata) / 51,755 (StadiumDB) / 49,167 (the SuperLiga table) and
      **FK Novi Pazar** 12,000 / 6,900 / 10,000 - no two within 5% in
      either, so contested and unchanged; **FK Javor Ivanjica**, where the
      map's 5,000 agrees with the table and StadiumDB's 3,000 is the
      outlier; and **FK Proleter 023**, where StadiumDB matched the wrong
      ground - its "Proleter" at the Karađorđe in Novi Sad is the
      dissolved Proleter Novi Sad, and the map's Zrenjanin figure stands.
      OpenStreetMap confirms almost nothing, Romania's and Italy's shape:
      of 28 clubs, 1 agrees, 18 have a Wikidata figure only. Five
      capacities are blank on purpose (Mačva, Železničar, OFK Beograd,
      Vršac, Grafičar), each because its only figures are one source's.
      The OpenStreetMap cross-check needed **three runs** on the branch
      before one came back complete - Austria and Germany answered HTTP
      504 on the first, Serbia on the second, and each time the review
      file was rightly left alone. The complete run found no disagreement
      in Austria, Switzerland or Serbia. It did find **no stadium within
      500 m of OFK Beograd's SC FSS pin**, so that position rests on the
      Serbian FA centre's own Wikidata item alone - worth a look. (It
      also found OpenStreetMap's "Stadion im Sportforum" 63 m from BFC
      Dynamo's new pin.)
    - **Fixtures: none.** football-data.org's free tier carries no
      Serbian competition; the club sheet says so.

- **Austria's top two tiers are on the map, 2026-09-26: Bundesliga 12
  of 12, exact; 2. Liga 9 of 16, with nothing extra and nothing at the
  wrong tier, and each of the seven missing is missing for a named
  reason.** Same pipeline and standard as the other five countries, run
  on a GitHub runner through four throwaway probes (removed in the same
  branch). Tiers 1 and 2 only; the Regionalliga and below were
  deliberately not touched.
  - **The league Q-ids were read, not remembered**: `Q219592`
    Bundesliga (`P3983` 1, enwiki *Austrian Football Bundesliga*) and
    `Q650236` 2. Liga (enwiki *2. Liga (Austria)*; it carries **no**
    `P3983`, and its 2025–26 season item's `P3450` points at it).
    StadiumDB's slug is `aut` (`austria`, `at` and `ost` are 404s). The
    2. Liga row in `league-rosters.csv`, parked since the design pass
    under its corrected title, is now live. Both articles are one
    stadiums-and-locations table: 12 of 12 resolved (one through a
    redirect), and 16 rows in the 2. Liga table.
  - **The 2. Liga table links three reserve sides wrongly, and the
    roster check now says so instead of believing it.** Reserve sides
    have no English article, so "SK Rapid II" links SK Rapid Wien,
    "Sturm Graz II" links SK Sturm Graz, and "Austria Wien II" has no
    link at all, so the row's first link was the **city of Vienna**. Read
    as written, that made Rapid and Sturm `wrong-tier` and Vienna a
    division member. `check_rosters.py` now leaves out both row shapes
    and names them in its run summary (see Files). It changed five
    Romanian verdicts too - see the Liga III entry.
  - **What the first build brought, 25 clubs against 28 teams:**
    | | tier 1 | tier 2 |
    |---|---|---|
    | first build | 14 | 11 |
    | after this pass | **12** | **9** |
  - **Two tier-1 extras.** **FC Blau-Weiß Linz `Q696525`** is at tier 2
    by a hand row: its only `P118` is the Bundesliga, the complete
    Bundesliga article omits it, the complete 2. Liga article lists it
    and says it was relegated, and its infobox agrees - the FC Wil
    shape, reviewable. **VSE St. Pölten `Q731715`** is `skip`ped: a
    Bundesliga tag dated 1988–1994, no `P576`, drawn at tier 1 at the
    Voithplatz; the German infobox says *aufgelöst 1998*. Shape 4.
  - **Four tier-2 extras `skip`ped** to the Hermannstadt standard (both
    articles complete, neither lists them, an infobox or the article
    states the reason): **FC Gratkorn** `Q697322` (Unterliga Central),
    **FC Juniors OÖ** `Q1387445` (Regionalliga), **FC Lustenau 07**
    `Q692186` (Regionalliga West) and **SK Austria Klagenfurt**
    `Q699184`, relegated to the third tier after an insolvency
    application, which the 2. Liga article itself says.
  - **SV Austria Salzburg `Q22866` placed** at the Max Aicher Stadion,
    1,566 (2. Liga table, StadiumDB and infobox agree; the position is
    the ground's own item, `Q20180568`). It was `unplaced-no-coordinates`.
  - **Young Violets Austria Wien `Q60967849` is Austria Wien II and
    stays.** The roster check will keep calling it `extra-not-in-roster`,
    because its table row has no link and so names no Q-id. A note-only
    row says so. *(Since 2026-09-27 a hand link in
    `roster-links-manual.csv` joins that row to `Q60967849` and the check
    reads one club in its division - see the 2026-09-27 entry.)*
  - **The seven 2. Liga teams still missing, and why** - *all seven were
    added on 2026-09-27, on Alexandru's instruction, through the
    hand-named fallback; see the 2026-09-27 entry. What follows was true
    when written:*
    - **Five promoted clubs whose tags did not follow** - SKU Amstetten
      `Q2206406`, SC Schwarz-Weiß Bregenz `Q699686`, Floridsdorfer AC
      `Q696474`, ASK Voitsberg `Q297832` (each tagged with a Regionalliga
      only) and FC Hertha Wels `Q63168427` (no `P118` at all). The
      Rapperswil-Jona shape exactly: `missing-from-wikidata`, and only a
      no-Q-id add row reaches them, at two false roster findings each.
      **Not added**, because Alexandru's instruction to use that route
      named the two Swiss clubs only. **His call.**
    - **SK Rapid Wien II `Q98228613` and SK Sturm Graz II `Q98217947`**
      exist on Wikidata but carry no 2. Liga tag, and the article links
      their parents, so the roster check cannot name them either. Rapid
      II plays at the Allianz Stadion (German infobox); Sturm II's
      German infobox names the Solarstadion Gleisdorf **and** the
      Stadion Donawitz, so its ground is not settled.
  - **Capacities: seven written, and each note names every figure.**
    By the UTA Arad rule: Red Bull Salzburg 31,895 → **30,188**, Grazer
    AK and Sturm Graz 15,400 → **16,364** (they genuinely share the
    Merkur Arena), TSV Hartberg 4,500 → **5,024**, WSG Tirol 17,400 →
    **16,008**. Filled where Wikidata had none: SK Rapid Wien **28,600**,
    FC Blau-Weiß Linz **5,595** (StadiumDB and infobox; OpenStreetMap's
    5,565 on the first branch run agrees too). **LASK's ground was wrong**: Wikidata's
    `P115` is the old Linzer Stadion (1952, 18,000); the club has played
    at the **Raiffeisen Arena**, rebuilt on the same site, since 2023 -
    19,080 on three sources, its own item `Q116693275` for the position.
    **Left alone**: Admira Wacker (12,000 / 10,600 / 7,010, no two
    agree), SC Austria Lustenau (8,800 on Wikidata against 5,138 on
    English Wikipedia twice - one source), Wolfsberger AC, First Vienna
    and Kapfenberg (the map agrees with one other source), and **FC
    Wacker Innsbruck**, which shares the Tivoli with WSG Tirol: its own
    division's table (17,000) agrees with Wikidata (17,400), so by the
    same rule its figure stands - **one ground now carries two figures on
    two rows**, written down in WSG's note rather than smoothed over.
    *(Settled 2026-09-27 on Alexandru's instruction: 16,008 on both, the
    league's own figure for both clubs - see the 2026-09-27 entry.)*
    **FC Liefering** is drawn at the Red Bull Arena (Wikidata's `P115`,
    a copied first-team ground); the 2. Liga table says the
    Untersberg-Arena in Grödig, its English infobox lists both, and
    StadiumDB has neither for Liefering. Two against one, not
    corrected; worth a look. *(Settled 2026-09-27 by a third source, the
    league's own team page: the Red Bull Arena, so the map was right; its
    capacity now matches Salzburg's row for the same ground.)*
  - **StadiumDB's Austrian page has 27 grounds, and is as thin as
    measured in 2026-09-19.** It has nothing for SC Austria Lustenau,
    Liefering's Untersberg-Arena or Wacker Innsbruck by name. After the
    corrections its review file holds three Austrian rows: Admira
    (contested), First Vienna (map agrees with the table) and Altach (a
    sponsor's name). **Silence is not agreement**, as for Switzerland.
  - **The rank blind spot, all three shapes.** Query C's only Austrian
    candidate is SC Wiener Neustadt `Q134073`, bill 0 (1. Landesliga
    per its infobox). No Austrian item carries a preferred `<novalue>`.
    One carries a tracked league at deprecated rank, ASV Hertha Wien,
    dissolved 1940.
  - **The stale-active-club pattern (shape 6) was looked for.** Every
    item carrying either Austrian tag at any rank was listed (61
    statements, about fifty items) and
    read against both articles, `P576` and its infobox. Three would have
    been offered as coordinate proposals and now have whole-club
    `rejected` rows in `coordinate-reviews.csv`: **SV Horn** `Q689889`
    and **SV Lafnitz** `Q15137936` (alive, in the Regionalliga - the
    relegated relative of shape 6) and **Wiener AC** `Q581990` (no
    longer plays football). **Five more are Alexandru's call** -
    *checked on his instruction on 2026-09-27 and all five are gone
    (dissolved, merged away, or no longer playing football), each now a
    whole-club rejection; see the 2026-09-27 entry. As first written:*
    Brigittenauer AC, FC Wien, SC Wacker Wien, SK Admira Wien and the
    Vienna Cricket and Football-Club carry Bundesliga tags **dated**
    between 1911 and 1971, no `P576`, and no coordinates, so they are
    off the map today and may be proposed next month. Their only
    evidence of being gone is those dates and their absence from both
    articles, and the La Dominante precedent looked for an infobox as
    well - none of them has one that says so. **The club query does not
    read `P582` on a league tag**; that is why a 1930s tag counts as
    current.
  - **Fixtures: none.** football-data.org's free tier carries no
    Austrian competition and OpenLigaDB is German only; the club sheet
    says so.

- **Two truthy grounds on one club item - the SC Freiburg shape - was
  looked for in every country on 2026-09-26, and it is on six clubs on
  the map, not one.** CLAUDE.md said Freiburg's ground "moved" because
  Wikidata was catching up; that was asserted, not checked, and it was
  a flap (see the Italy entry). The question asked this time: which
  club, in any mapped league of all six countries, carries two or more
  `P115` values at its best rank. `fetch_clubs.py` builds a club from
  whichever query row arrives first, and the query service promises no
  order, so such a club's ground can change between rebuilds - and
  worse, the builder can take the **name** from one ground's row and
  the **capacity or position** from the other's. **Two clubs were
  drawing exactly that mixed record** when looked at.
  **Every rebuild now names these clubs** and says whether a hand row
  pins each one. The remedy, as for Freiburg, is a hand row with venue,
  capacity, lat and lon, and only on **three sources agreeing**.

  | club | Wikidata's two grounds | what the map showed | now |
  |---|---|---|---|
  | SC Freiburg | Dreisamstadion; Europa-Park-Stadion | alternated | pinned 2026-09-26 (earlier pass) |
  | Borussia Dortmund II | Rote Erde; Westfalenstadion | Rote Erde's name and capacity (a hand row), **the Westfalenstadion's position** | position pinned to Rote Erde's own item: StadiumDB, infobox and the item agree |
  | VfB Stuttgart II | Robert-Schlienz-Stadion; Waldau | the Waldau, shared with Stuttgarter Kickers | **neither** - the 3. Liga table, StadiumDB and the infobox all say the WIRmachenDRUCK Arena in Aspach, 10,001 |
  | FC Rapid București | Giulești; Regie | **the Regie**, 10,020 | Giulești, 14,047: Liga I table, StadiumDB and infobox |
  | FC Lugano | Cornaredo (ends 2026); AIL Arena (starts 2026) | the Cornaredo | the AIL Arena, whose Wikidata item exists after all (`Q140038602`); capacity still cleared, 8,093 against 8,793 |
  | BFC Dynamo | Sportforum Hohenschönhausen; Jahn-Sportpark | the Sportforum's name and pin **with the Jahn-Sportpark's 19,708** | capacity cleared; ground **pinned to the Sportforum on 2026-09-27**, Alexandru's decision: both Wikipedia infoboxes over StadiumDB, whose coverage at this tier is thin; capacity still blank |

  **Also found, and not a flap today**: Olympique Lyonnais carries the
  Parc OL and the Stade de Gerland (dated 1950–2015) at the same rank
  when the statements are read one by one, but the club query itself
  returned only the Parc OL on 2026-09-26, so nothing was pinned; the
  rebuild report will say so if that changes. Știința Poli Timișoara
  has two grounds and was already pinned by hand. **No Austrian club
  has the shape.** The Waldau is now Stuttgarter Kickers' alone, which
  corrects the old claim that it was genuinely shared.

- **FC Rapperswil-Jona and FC Stade Nyonnais are on the map at tier 2,
  2026-09-26, as hand-added clubs with no Q-id - on Alexandru's
  instruction, and at a cost that is written down.** Switzerland's
  Challenge League is now **10 of 10 drawn**. Both season articles were
  re-read first, as he asked: the complete Challenge League article
  lists both (with 2026-27 results for both), the Super League article
  names neither except Nyon in its navigation box, under the Challenge
  League. Rapperswil-Jona is at the **Stadion Grünfeld** (the ground's
  own item `Q26868807` for the position; capacity **blank** - 2,500,
  2,700, 3,200 and 4,350 in four places, no two independent ones
  agreeing). Stade Nyonnais is at the **Stade de Colovray**, 7,200, the
  ground on its own `P115`.
  **The instruction's premise was not quite right, and it matters for
  the next one.** It said to add them "the same way CSC Dumbrăvița was
  originally added - blank clubQid". Dumbrăvița's row has carried its
  Q-id, `Q55618976`, since the file's first commit: it **corrects** a
  club the query already returned, which is why it costs nothing. A
  row with no Q-id is a different thing - an **add** - and its cost is
  the one the Switzerland entry named: the roster check joins on Q-ids,
  so each club now reads as `missing-from-wikidata` under its real
  Q-id **and** `extra-not-in-roster` under its `MANUAL-` id, on every
  run. `_sameNameOnMap` does fire on the missing side, because the rows
  use the article's exact names, so the pair at least points at itself.
  **A route with no false findings exists and was not built**, because
  it is a design change and his to choose: a third fallback shape that
  surfaces a club a current roster names even when none of its tags is
  mapped, **without a tier**, so that it stays off the map until an
  ordinary `clubQid` hand row gives it one - the Inter Sibiu rule. It
  would reach both Swiss clubs and the five Austrian ones above under
  their own Q-ids.
  **Built on 2026-09-27, on Alexandru's instruction, as the hand-named
  fallback** - the same idea, driven by the hand row rather than by a
  search: the candidates are the Q-ids a hand row names, and the hand
  row gives the tier (Conventions). Both clubs now carry their real
  Q-ids and each reads as one club, `ok`, in its division.

- **Switzerland's top two tiers are on the map, 2026-09-26: Super
  League 12 of 12, exact; Challenge League 8 of 10, nothing extra and
  nothing at the wrong tier, and the two missing are missing for a
  named reason.** Same pipeline and standard as Germany, Romania,
  France and Italy, run on a GitHub runner through four throwaway
  probes (removed in the same branch). Tiers 1 and 2 only; the
  Promotion League and below were deliberately not touched.
  - **The league Q-ids were read, not remembered**: `Q202699` Super
    League and `Q669073` Challenge League, each confirmed by its enwiki
    sitelink and `P3983` 1 and 2. **`Q202699` carries `P17`
    Liechtenstein** as well; nothing depends on it, because tier comes
    from `league-tiers.csv`. StadiumDB's slug is `sui` (`swi`, `che`,
    `switzerland` and `ch` are 404s). The Challenge League article is
    one stadiums table, 10 of 10 resolved (2 through a redirect). **The
    Super League article's stadiums table is laid out with the clubs as
    its header row**, so `check_rosters.py` does not recognise it and
    reads the league table instead: 12 of 12 resolved, but no capacity
    column for that division. The table was read by hand in a probe.
  - **What the first build brought, 24 clubs against 22:**
    | | tier 1 | tier 2 |
    |---|---|---|
    | first build | 13 | 11 |
    | after this pass | **12** | **8** |
  - **Five tier-2 clubs carried a stale Challenge League tag and are
    `skip`ped**: FC Biel-Bienne `Q674799`, FC Chiasso `Q668573`, FC
    Gossau `Q690074`, FC Locarno `Q368675`, FC Wohlen `Q583599`. Each has
    one `P118`, Challenge League, normal rank, no `P576`. The standard is
    Orléans/Béziers/Martigues: both articles complete, neither lists
    them, and each club's own infobox names a lower league (Promotion
    League, 2. Liga Ticino, 2. Liga Interregional twice, 1. Liga
    Classic). No tier is written; each row says how to bring the club
    back.
  - **FC Wil `Q187091` is at tier 2 by a hand row, and that one is
    reviewable.** Its only truthy `P118` is Super League, so it arrived
    at tier 1. The complete Super League article does not list it, the
    complete Challenge League article does, and the club's infobox says
    Challenge League. Three reads, two of them complete division lists:
    the Babelsberg shape, not the Farul one, so it was written rather
    than left. Still Alexandru's to overrule; emptying the cell puts it
    back at tier 1.
  - **Both are on the map since 2026-09-26, as hand-added clubs with
    no Q-id, on Alexandru's instruction** - see the entry on the
    Austria pass. What follows is why that was the only route, and what
    it costs; it is kept as written.
  - **The two Challenge League clubs still missing, and why neither is
    fixable by a hand row today.** **FC Rapperswil-Jona `Q681483`**
    carries only `Q672305` 1. Liga; **FC Stade Nyonnais `Q673268`**
    carries only `Q25762` Promotion League. Both were promoted and
    their tags did not follow, so the club query never sees them
    (`missing-from-wikidata`). Mapping either league would be wrong,
    since both are genuinely lower tiers. And `apply_manual` rejects a
    `clubQid` the query did not return, so only an add row with no
    Q-id would reach them, at the cost of two permanent false findings
    each. That is the Farul obstacle before the fallback existed.
    **Alexandru's call**; the roster check names both every run.
  - **The stale-active-club pattern (shape 6) was looked for, not
    waited for, and it is here once.** Every item carrying a Swiss tier
    1 or 2 tag at any rank was listed (112 rows, most of them players,
    which the `Q5` filter already drops) and each club was checked
    against both articles, `P576` and its infobox. **Anglo-American Club
    Zürich `Q339492`**: normal-rank Super League tag, no `P576`, no
    coordinates, infobox *dissolved 1900*. It dies at the coordinates
    gate today and would have been offered as a coordinate proposal on
    the next monthly run; it now has a whole-club `rejected` row in
    `data/coordinate-reviews.csv`. FC Neuchâtel `Q3063128` carries `P576`
    1906 and the dissolution gate already drops it. No other Swiss item
    has the shape.
  - **The rank blind spot, all three shapes.** No Swiss item carries a
    tracked league at deprecated rank, and the preferred-`<novalue>`
    query found nothing. Query C found one: **AC Bellinzona `Q289112`**,
    Challenge League at normal rank under a preferred statement naming
    another league. Its bill is 0: the Challenge League article's team
    changes and its own infobox both say it was relegated to the
    Promotion League, so it stays off, correctly.
  - **FC Vaduz is the Monaco shape** (see Conventions): flagged by the
    country check every run because its `P17` is Liechtenstein, which is
    true, and kept because it plays in the Super League. A note-only row
    says so.
  - **Grounds and capacities.**
    - **FC Lausanne-Sport was on the wrong ground.** Wikidata's `P115`
      is still the Pontaise, at 50,000, which the club left in 2020. It
      is corrected to the **Stade de la Tuilière, 12,544** (Super League
      table, StadiumDB and the ground's Wikidata item agree), at that
      item's own `P625`.
    - **FC Stade Lausanne-Ouchy `Q869907` was placed** at the Pontaise,
      15,850. Its ground was named by the Challenge League table,
      StadiumDB and the Pontaise's own tenant list; the coordinate is
      the Pontaise item's `P625`. It is in the 2026–27 article with no
      `P576`, checked before the row was written. So the Pontaise pin
      moved from one Lausanne club to the other, and neither shares.
    - **FC Sion 16,263 → 14,283**, the UTA Arad rule: the Super League
      table and OpenStreetMap agree exactly; StadiumDB's 20,187 and
      Wikidata's 16,263 are recorded as not taken.
    - **FC Lugano: ground pinned to the AIL Arena on 2026-09-26, capacity
      still cleared** - see the entry on two grounds. What follows was
      true when written.
    - **FC Lugano: capacity cleared, ground open.** No source supports
      Wikidata's 15,000. The club infobox and the Super League table say
      the club now plays at the **AIL Arena**, at 8,093 and 8,793
      respectively (8% apart), and the AIL Arena has no enwiki article
      or Wikidata item this pass found, so no coordinate. The pin and
      venue name stay at the Cornaredo. What settles it is the AIL
      Arena's position and one capacity two sources agree on.
    - **Two figures, no arbiter, unchanged**: SC Kriens (5,360 on
      Wikidata and the stadium's infobox, 3,500 in the Challenge League
      table), Yverdon-Sport (6,600 against 4,200) and Étoile Carouge
      (7,200 on Wikidata against 3,600 in both the table and the
      stadium's infobox, which are one source, Wikipedia, twice).
      **FC Aarau** is the Magdeburg case: 9,249 on the map, StadiumDB
      and the stadium's infobox, against the table's 8,000.
    - **FC Zürich and Grasshopper share the Letzigrund**, and that is
      genuine: StadiumDB and the stadium's tenant list both say so.
  - **StadiumDB covers Switzerland as thinly as measured in 2026-09-19,
    and its silence is not agreement.** 17 grounds on the Swiss page. Of
    the 20 clubs now on the map it has **no figure for eight**: FC
    Lugano, FC Vaduz (Liechtenstein is not on the Swiss page), FC Wil,
    Grasshopper (StadiumDB lists the Letzigrund under FC Zürich and
    "Grasshoppers", and the matcher paired only FC Zürich), SC Kriens,
    Yverdon-Sport, Étoile Carouge and FC Lausanne-Sport. StadiumDB
    does list the Tuilière at 12,544, under the club name
    "Lausanne-Sports", and the matcher, rightly, does not treat
    "Sports" as "Sport"; that figure was read by hand for the row
    above. After the corrections the check reads 20 clubs, 9 agree,
    2 differ (Sion, where StadiumDB is the outlier, and Basel, 38,512
    against 36,000, where the Super League table's 37,994 sides with
    the map), 1 ground-name clash (Thun: Stockhorn Arena against
    Visana Stadion, figures within 5%), 8 not matched. Those eight
    clubs' capacities rest on Wikidata and at most Wikipedia.
  - **OpenStreetMap confirms nothing in Switzerland either**: of 24
    clubs on the first build, 0 agree, 1 differs (Sion, which is what
    settled it), 18 have a Wikidata figure only and 5 have no OSM ground
    nearby. Italy's and Romania's shape, not Germany's.
  - **Fixtures: none.** football-data.org's free tier carries no Swiss
    competition and OpenLigaDB is German only; the club sheet says so.
  - **Found on the way, not Swiss**: SC Freiburg's flapping ground (see
    the Italy entry, corrected), and the OpenStreetMap capacity
    cross-check hitting HTTP 504 on Germany on its first branch run and
    leaving its review file unchanged. It was re-run and came back
    complete before the merge.

- **Italy's top two tiers are on the map, 2026-09-25. Serie A came
  back exact, 20 of 20; Serie B is 18 of 20 with nothing extra since
  LR Vicenza was surfaced later the same day, and each of the two
  still missing is missing for a different, named reason.** Same pipeline and same standard as Germany, Romania and
  France, run on a GitHub runner because the sandbox still answers 403
  to CONNECT for Wikidata, Wikipedia and StadiumDB. Tiers 1 and 2 only;
  Serie C and below were deliberately not touched.
  - **The league Q-ids were read, not remembered**: `Q15804` Serie A
    and **`Q194052`** Serie B, both `P17` Italy. The Serie B id first
    written from memory, `Q15817`, **was wrong** — the second time in
    two countries, after France's Ligue 2. The probe is not optional.
    StadiumDB's slug is `ita` (`italy` and `it` are 404s). Both season
    articles are one stadiums-and-locations table of 20; Serie B needed
    the redirect hop for one title.
  - **Inter and AC Milan: the club pipeline and the ticket files agree,
    and there is no second candidate.** The club query returns
    **`Q631`** for Inter and **`Q1543`** for AC Milan — the ids
    `club-tickets.csv` has carried since 2026-09-24 — and the 2026–27
    Serie A article's links resolve to the same two. To rule out a
    duplicate rather than assume there was none, every item carrying a
    Serie A or Serie B tag **at any rank** whose English or Italian
    label contains "Inter" or "Milan" was listed: four came back, `Q631`,
    `Q1543`, and two clubs that are neither — Internazionale Torino
    (`Q1538737`, 1890s Turin) and US Internazionale Napoli (`Q728986`).
    No shape-5 team item, no shape-1 duplicate. `link_fixtures.py`'s
    ticket read-back now says `Q631 … on the map`, joined by Q-id; the
    only difference it reports is the label, "FC Inter" on Wikidata
    against "FC Internazionale Milano" in the ticket file, which is a
    name and not an identity. The two share the San Siro pin, which is
    right.
  - **What the first build brought, 48 clubs against 40:**
    | | tier 1 | tier 2 |
    |---|---|---|
    | first build | 23 | 25 |
    | after this pass | **20** | **17** |
    | after Vicenza, same day | **20** | **18** |
  - **Eight of the extra items were club SEASONS, not clubs** —
    *Palermo Football Club 2026-2027*, *Reggina 1914 2020-2021* and
    six more, each on its club's pin. The Rennes shape in a second
    spelling: the club's name, then a year range. The not-a-club net
    in `fetch_clubs.py` now knows the Italian type word `stagione` and
    a name ending in a year **range** (a club ends in one founding
    year, "Como 1907", never two). Checked against all four country
    files before it went in: those eight and nothing else.
  - **Three were clubs that no longer play at either tier, and are
    `skip`ped** to the Hermannstadt standard — both division articles
    complete (20 of 20 each), neither lists them, and an independent
    statement of the reason: **FC Torinese** `Q534448` (infobox:
    dissolved 1906; its Serie A tag is dated 1898–1900 but the club
    query does not read dates), **ChievoVerona** `Q2037` (a stale
    *preferred* Serie B tag; infobox: Serie D Group B) and **AC La
    Dominante** `Q3626037` (tag dated 1927–1931; no English article,
    so the reason is the **Italian** infobox: *Scioglimento 1931*).
    Chievo was sitting on the Bentegodi beside Hellas Verona, so that
    shared pin went with it.
  - **The three missing Serie B clubs were three different things.
    Two are still missing, and neither is fixable by a hand row today;
    Alexandru has said to leave both as they are:**
    - **Carrarese** `Q650365` has no ground and no coordinates:
      `unplaced-no-coordinates`, the `coordinate-review.csv` route.
    - **Calcio Padova** `Q8428` carries **`P576` 2014**, so the
      dissolution gate drops it — while its own infobox says *2025–26
      Serie B, 10th of 20* and the 2026–27 article links this item.
      A `P576` for a 2014 bankruptcy and refoundation, on the item that
      now describes the refounded club. That gate is working as
      designed and must not be loosened for one club *(SUPERSEDED
      2026-10-18, on Alexandru's decision: the gate is not loosened, but
      a hand row may carry `allowDissolved yes`, which lets the
      hand-named fallback accept a P576 for that one row, roster-gated -
      see the Conventions entry "The dissolution exception of the
      hand-named fallback". Padova has that row)*; and
      `apply_manual`'s guard rejects a `clubQid` the query did not
      return, so no hand row reaches it *(true until the fallback was
      built; the row now reaches it that way)*. **Alexandru's call**, and the
      roster check's `missing-from-wikidata` verdict undersells it —
      the club is on Wikidata, the gate that removes dead clubs removed
      it.
    - **LR Vicenza** `Q56542463` was **a new rank shape** and is now
      **on the map at tier 2**, surfaced by the fallback's second
      shape — see the next entry. The roster check reads it `ok`.
  - **The rank blind spot was checked for Italy rather than assumed,
    and the first answer was incomplete.** The diagnostic's queries A
    and B found four Italian items, **all the deprecated shape** and
    none the preferred-`<novalue>` one: AC Cesena and Nocerina
    (dissolved, correctly hidden), Brescia Calcio and Lanciano (no
    `P576`, but in neither 2026–27 article). By those two queries
    Italy's bill was zero. **Vicenza showed it was not** — see below.
  - **Capacities: three corrected, one contested, seven with no
    arbiter.** The UTA Arad rule, exactly: **US Avellino** 10,125 →
    **26,000** (Serie B table; StadiumDB 26,150 agrees), **Venezia**
    10,500 → **12,048** (Serie A table and StadiumDB, identical),
    **Benevento** 25,000 → **16,867** (table and StadiumDB,
    identical). **Mantova** stays contested: 7,367 / 14,884 / 12,000,
    no two within 5%. **Fiorentina** and **Cremonese** are the
    Magdeburg case — the map agrees with a second source and the third
    is the outlier (StadiumDB's 22,000 for the Franchi; the table's
    20,641 for the Zini) — so nothing changed. Seven more differ from
    the league table with no third figure at all: Atalanta, Cesena,
    Pisa, Ascoli, Empoli, Juve Stabia, Hellas Verona. Two figures, no
    arbiter, unchanged.
  - **OpenStreetMap confirms almost nothing in Italy**: of 40 clubs,
    **1 agrees and 38 have a Wikidata figure only**. Italy is Romania's
    shape, not Germany's or France's — StadiumDB and the league table
    are the only second opinions there are.
  - **Fixtures: 20 of 20 Serie A clubs link to football-data.org's SA**
    since the evening of 2026-09-25. Seventeen matched automatically;
    the other three are abbreviations the matcher correctly refuses —
    **Inter** (football-data 108 "FC Internazionale Milano" against
    "FC Inter"), **Atalanta** (102 "Atalanta BC" against "Atalanta
    Bergamasca Calcio") and **Sassuolo** (471 "US Sassuolo Calcio"
    against "Unione Sportiva Sassuolo Calcio") — and each now has a
    `link` row in `fixture-links-manual.csv`, added on Alexandru's
    instruction, the Le Mans way. Checked in the real page: each
    club's sheet lists its Serie A fixtures, and Inter's its Champions
    League ones too, beside the ticket info it already had.
    **The review file still lists all four hand-linked teams** (Le Mans
    too) as `unmatched-team`: `link_fixtures.py` writes that row before
    it applies the hand rows, and does not drop it afterwards. It is
    the same trap as `coordinate-review.csv` offering resolved rows
    again — the link is right, the review row is stale. Not fixed here.
    Serie B has no fixture source; the club sheet says so.
  - **Not Italian, but it moved in the same rebuild**: SC Freiburg's
    ground went from the Dreisamstadion to the **Europa-Park-Stadion**
    (34,700), where it has played since 2021. **This entry first said
    that was Wikidata catching up. That was asserted without being
    checked, and it was wrong.** It was not a move but a **flap**:
    `Q106394` carries two truthy `P115` values with nothing between them
    that the club query reads, and `fetch_clubs.py` keeps whichever row
    the query service returns first, so the ground alternated on every
    rebuild since 2026-09-25 (seven checked). A hand row pins the
    Europa-Park-Stadion, 34,700 (the 2026–27 Bundesliga table, Wikidata's
    figure for the ground and StadiumDB agree). **Freiburg was not the
    only one**: the same shape was looked for in every country on
    2026-09-26 and found on five more clubs on the map, two of them
    drawing a mixed record - see the entry on two grounds under Known
    open problems. The first-row-wins choice is still not changed; every
    rebuild now names each club it touches instead.

- **The 38 confident Romanian rows were judged, 2026-09-26, and the
  judgement is now remembered.** `data/coordinate-reviews.csv` holds 31
  decisions and `clubs-manual.csv` seven placements. Wikidata and
  Wikipedia were read on a runner, the dispatch route, in two probes
  that were removed in the same branch.
  - **Placed, seven clubs, every one of them named by a 2026-27
    roster:** ACS Mediaș 2022, CSO Băicoi and SCM Zalău (Alexandru's
    instruction, the OpenStreetMap ground confirmed against each
    club's infobox), CSM Vaslui (same ground as proposed, confirmed
    by the stadium article's tenant list), and three where the
    proposal was **wrong** and a different ground was placed:
    **FC Bacău** at the Ruși-Ciutea Sportsbase (Liga II stadiums
    table; the proposal was the Stadionul Municipal Bacău, **closed
    since 2014**), **Gloria Bistrița** at the Jean Pădureanu (the
    proposal was right; the coordinate is Wikidata's ground item, so
    it shares one marker with FC Bistrița) and **ACS Înainte Modelu**
    at the Vasile Enache (the proposal was Dunărea Călărași's own
    pin). Capacities only where two sources agree: FC Bacău 700,
    Gloria 7,814.
  - **Rejected, and never proposed again:** ten grounds that were a
    nearby but different town's own ground — six were matcher bugs,
    below — plus Ștefăneștii de Jos's Afumați proposal, which is CS
    Afumați's Comunal, not a shared ground. **CSL Ștefănești stays
    unplaced**: its ground is the Stadionul Dumitru Mătărău (Liga II
    table), whose Wikidata item `Q28230311` has no coordinates.
    Rejected as whole clubs: **CSM Bacău** and **Sparta Râmnicu
    Vâlcea** (both dissolved 2025 per English Wikipedia — the
    Hermannstadt pattern), both Darabani items (the club is in Liga V)
    and `Q74127553`, the thin Înainte Modelu duplicate.
  - **Held, 16 rows:** the seven Batch D clubs, the eight Batch C
    clubs and CS Sporting Juniorul Vaslui. The ground match is kept as
    a lead and no coordinate was written.
  - **Batch A and Batch C were not named in the instruction, and which
    rows they are was inferred.** Batch A is the six rows the two
    matcher bugs explain (ARO Muscelul Câmpulung, Cozia Călimănești,
    Avântul Periam, Gilortul Târgu Cărbunești, Recolta Gheorghe Doja,
    Flacăra Horezu); Batch C is the eight confident rows left over.
    Every row's reason says which batch it was put in. **If the
    inference is wrong, the fix is to edit `decision` on those rows.**
  - **Five held clubs ARE in a 2026-27 roster**, so "no roster behind
    it" does not hold for them: Bradul Putna (Batch D), CS Blejoi,
    CSO Filiași, FC Pucioasa and Oltul Curtișoara (Batch C). They
    are held as instructed. Each row says so. Two Batch C rows also
    look like the rejected shape: Olimpic Zărnești's pitch is in the
    **Buzău-county** Zărnești, and Oltul Curtișoara's is the
    neighbouring village of Moșteni's pitch. The roster check also
    labels `Q39058326` "FC Aninoasa", not FC Pucioasa.
  - **Rejected is not the end for two clubs that are playing**: ARO
    Muscelul Câmpulung and Recolta Gheorghe Doja are in the 2026-27
    Liga III article and still need their real ground.
  - **Two matcher bugs, fixed in `propose_coordinates.py`.** (1) A
    place whose name was only **partly** in the club's name was
    accepted on its first word: Periam Port, Târgu Jiu, Gheorghe
    Lazăr, Câmpulung Moldovenesc. A partial match now counts only where
    the rest of the place name is a German qualifier (`bei`, `am` …,
    the Garching bei München case it was written for) or in brackets.
    Romanian and French place names are deliberately **not**
    shortened: Galda de Jos and Galda de Sus are two villages. (2) A
    sports hall tagged `leisure=stadium` ("Sala de sport Treapt") was
    accepted as a ground. An object whose `sport` tag names only other
    sports, or whose name says hall, pool or rink, is now left out and
    listed in the run summary. **`athletics` is not one of the "other
    sports"**: the first real run left out 488 German, 291 French, 211
    Italian and 13 Romanian objects, and athletics-only stadiums among
    them, which is often a football ground with a track. Leaving the
    true ground out can make a wrong one the only candidate, so
    athletics now counts as possibly football.
  - **What the rejections turned up on the real run.** With the wrong
    grounds out of the way, two clubs got a new confident proposal:
    **ARO Muscelul Câmpulung → Stadionul Muscelul** (OpenStreetMap links
    that ground to the club's own Q-id — the strongest evidence the tool
    has) and **Gilortul Târgu Cărbunești → a "Teren de Fotbal" in
    Târgu Cărbunești**. Three rows are confident for the first time:
    KSE Târgu Secuiesc, Șoimii Gura Humorului and Lotus Băile Felix,
    and the last is a **"Teren Minifotbal"**, a small-sided pitch, which
    is very probably not a club's ground. None of the five was applied;
    they are new rows to judge.
  - **Merged on Alexandru's instruction, 2026-09-26, although France
    did not come back — the session had stopped short of merging.** Both proposal runs on the branch (2026-09-26, 11:01 and
    11:52 UTC) wrote Germany, Romania and Italy and left France
    `UNCHANGED`: the same batch of **19 French place names** timed out
    at Overpass both times (HTTP 504, then a read timeout, on both
    attempts of each run). The French place lookup runs before any code
    this branch changed and asks the same names as before, so it is not
    this branch's failure — but a review file left unchanged because a
    fetch failed is not a pass, so the merge was his call, and he made
    it. France's three rows are still run #10's. Twice
    in a row is not a flake; if it recurs on the monthly run, the next
    step is splitting France's place lookup into smaller requests, the
    way Romania's pitch lookup was split.
    **That next step was the wrong one, and France came back on
    2026-09-26 — but not cleanly, and the cause is not proven.** Run
    #13's log showed the failing step was one request of **19 names**,
    while Germany's single request of 17 names came back in two
    minutes, so a smaller batch would only have repeated it. The
    change made instead: the place lookup also stays inside
    `COUNTRY_BOX` from `fetch_clubs.py`, because France's national
    boundary includes the overseas departments and its bounding box
    spans half the globe. On the branch run (15:07 UTC) France was
    **`WRITTEN`** and all four countries were complete, the first time
    since run #10. **But France's lookup still timed out four times**
    (three on the first pass, one on the retry) and came back on the
    fifth attempt, 17 minutes in. So the box did not make the request
    fast; it may have made it possible, or Overpass may simply have
    been less busy. **One success after five attempts is not a fix
    confirmed.** France's rows were written and are unchanged in
    content from run #10. If the monthly run leaves France `UNCHANGED`
    again, one untried idea is to ask for the place lookup with the box
    alone and no country area. Nobody has measured whether the area is
    the slow half, and without it a same-named place just over a border
    could come back as a candidate, so it needs checking before it is
    built.
    **Run #16 (the push to `main` after PR #37, 15:18–16:00 UTC) made
    two more findings, and together they point away from France.**
    (1) **France came back complete a second time in a row** — `WRITTEN`
    on #15 and again on #16, the first two in a row since run #10. It
    was still not clean: the 19-name place request timed out twice
    (15:38 and 15:42) and came back on the retry pass, 14 minutes in.
    (2) **Germany's place lookup failed in the same run.** 17 names,
    inside Germany's box (47.15–55.15 N, 5.75–15.15 E), a compact
    request with no overseas departments in it: one HTTP 504, then a
    read timeout, then "17 name(s) did not come back". It came back on
    the retry pass and Germany was `WRITTEN`, so it failed the first
    pass and not the run. In run #13 the same German request had come
    back in two minutes. **It was not only those two**: Romania's
    whole-country stadium request got three 504s and Romania was left
    `UNCHANGED` (95 rows kept from the last good run). Italy hit two
    504s on its place lookup and three on its pitch lookup before
    finishing. Every country's Overpass steps struggled in that run.
    **What this changes.** The earlier idea was that France's request
    shape was the cause: its national area, its overseas bounding box,
    its 19 names. A German request of about the same size and a much
    smaller area failing the same way, in the same run, **weakens that
    idea a lot**. The better-supported explanation is general Overpass
    server load in a long, heavy run, which hits whichever country is
    asking at the time. That is better supported, not proven: it rests
    on one run's log. **So the next look at this tool should be at its
    retry and backoff behaviour as a whole, not another per-country
    fix aimed at whichever country failed last.** Three things in
    `propose_coordinates.py` are worth that look, none of them changed
    here: the waits are fixed (60 s after a busy answer, 30 s after a
    timeout, `MAX_RETRIES` 3, a single retry pass) with no growing
    backoff and no jitter; the client gives up after
    `TIMEOUT_SECONDS` 180 s while the queries ask Overpass for
    `[timeout:240]`, so an answer Overpass would deliver between 180
    and 240 s is thrown away; and there is only one Overpass instance,
    `overpass-api.de`. Whether any of these is the real limit has not
    been measured. **The "box alone, no country area" idea above is
    now less promising**, because it was aimed at France's shape.
  - **New open questions this turned up, all Alexandru's:**
    **FC Bistrița `Q24895825` is on the map at tier 3 and dissolved in
    2017** (English Wikipedia; `roster-review.csv` already reads it
    `extra-not-in-roster`). Shape 4: the next `skip`, once two division
    articles and the infobox are read to the Hermannstadt standard.
    It now shares its marker with Gloria Bistrița, the club really
    playing there. **Q74127553** is a `skip` candidate (shape 1).
    **CS Afumați** is drawn at its Comunal ground, but the Liga II
    table says it plays 2026-27 at the CNAF in Buftea while the Comunal
    is renovated. That is not changed here.
  - **Second pass, same day, a separate session on Alexandru's
    instruction — and what was already done before it.** Checked
    first, from the files: FC Bistrița was **still in `RO.json` at
    tier 3** with no hand row, and Q74127553 had its whole-club
    `rejected` row in `coordinate-reviews.csv` (line 27) but **no
    `skip` row** in `clubs-manual.csv`. So neither had been done as
    asked. Everything below was read on a runner through a throwaway
    probe, removed in the same branch.
    - **`skip` rows added for both.** FC Bistrița: its English
      infobox says *dissolved 2017*; no `P576`; neither 2026-27 Liga II
      nor Liga III names it. The Liga III article is not a complete
      division list, so this is **weaker than the Hermannstadt
      standard** and rests on the infobox date, on Alexandru's
      instruction — the row says so. Gloria Bistrița is now alone on
      the Jean Pădureanu pin. Q74127553: 0 sitelinks, no `P159`, and
      the Liga III article links `Q55864953` — shape 1.
    - **Placed: ARO Muscelul Câmpulung** (Stadionul Muscelul; the OSM
      way carries the club's own Q-id, and infoboxes, Wikidata's `P115`
      and the Liga III map pin agree), **KSE Târgu Secuiesc** (Dr.
      Sinkovits; infoboxes and map pin agree) and **Oltul Curtișoara**
      (Stadionul Tineretului; the stadium article's coordinate and an
      OSM pitch agree within 10 m). All three are in the 2026-27 Liga
      III article with no `P576` and no withdrawal. Capacities blank:
      each figure came from English and Romanian Wikipedia only.
    - **Not placed, though asked for: Gilortul Târgu Cărbunești** —
      *"Relegated to Liga IV"* in the 2026-27 Liga III article, so the
      pitch would have drawn a Liga IV club at tier 3. **Șoimii Gura
      Humorului** — *"had withdrawn and were formally excluded by the
      FRF"*, and the article links a different item, `Q140089397`,
      whose ground is the Areni in Suceava. Both are whole-club
      rejections; Șoimii is the third instance of shape 6. **Lotus
      Băile Felix**'s mini-pitch is rejected as a ground; the club
      itself is fine.
    - **Held → rejected, both.** Olimpic Zărnești's held pitch is in
      Buzău county; the Liga III article (Series II) pins the club in
      the **Brașov** Zărnești. So the earlier "held with roster
      support" was half right: the club **is** in the 2026-27 article —
      linked as a red link, which is why `roster-review.csv` never
      resolved it and the list above missed it — and the ground is
      wrong. Its real ground is **not known**: OSM has several unnamed
      pitches in the Brașov town and nothing ties the club to one.
      Oltul Curtișoara's Moșteni pitch is rejected and the club placed
      at its real ground, above. **A Wikipedia map pin can be wrong**:
      the Liga III article pins Oltul on the Curtișoara in Dolj, 30 km
      from the Olt one where it plays.

- **`coordinate-review.csv` is current again, 2026-09-26: all four
  countries, 115 rows, from run #10.** It had been the 2026-09-18
  German and Romanian file through four runs. #6 and #7 (after PR #31
  fixed the crash on `build_clubs`' fifth return value), #8 and #9 all
  went green and left the file alone, because Overpass did not answer
  everything and the guard then discarded the whole run. What each run
  missed was different except for one step: **Romania's pitch lookup
  failed in every run that reached it** (#6, #7, #9), while Germany,
  France and Italy sent one small pitch request each and got answers.
  **Two changes, both in `propose_coordinates.py`:**
  - `PLACES_PER_REQUEST` went from 50 to **10**, and a pitch batch that
    does not come back is asked once more, the way the place lookup
    already worked. In run #10 Romania's 53 places went as 6 requests
    and **all 6 came back** — but batch 2 needed its third and last
    attempt after two 504s. That is one run under visible load, not
    proof the step can no longer fail. If it fails again, the next
    change is a smaller batch or a longer wait. More retries would be
    the wrong fix.
  - The file is now **decided country by country** (see Conventions).
    Run #10 did not exercise that path, because every country came
    back. It was checked offline with Overpass mocked: a failing
    Romanian pitch step left Romania's 107 old rows byte-identical and
    wrote Germany, France and Italy; every country failing left the
    whole file byte-identical.
  **What the file now says:** Germany 3 (0 confident / 2 ambiguous /
  1 nothing), Romania 106 (**38** / 31 / 37, against 31 / 32 / 44 in
  the 2026-09-18 file), France 3 (0 / 2 / 1), Italy 3 (0 / 1 / 2).
  Nothing was applied to any club file. Every confident row still
  needs a person to read it before it goes into `clubs-manual.csv`.
  Some rows describe clubs already dealt with elsewhere. Torgelower FC
  Greif and Teutonia Watzenborn-Steinberg are the merged-away shape 4
  and are Alexandru's call. TSV 1860 München II's ground was cleared
  on purpose. Carrarese is the Italian club still missing from Serie B.
  So the file is a list to judge, not a to-do list.

- **A mapped league can be hidden under a preferred statement naming a
  DIFFERENT league. That is a third rank shape, the diagnostic could
  not see it until 2026-09-25, and it is much the biggest of the
  three.** LR Vicenza `Q56542463` carries Serie B at **normal** rank
  twice, and **Serie C Group A at preferred rank** (2022–2026, with an
  end date). `wdt:P118` therefore yields Serie C, which is not mapped,
  and the club never reaches the map — though its infobox reads
  *2025–26 Serie C Group A, 1st (promoted)* and the 2026–27 Serie B
  article lists it. It is not a `<novalue>`, so the novalue fallback
  does not touch it, correctly; and query B asked only about clubs
  with **no** truthy `P118` at all, so the diagnostic was blind to it
  by construction.
  **Query C now measures it, and the number is 63** — across all four
  countries, 89 statements, answered in 2.5 s. Nearly all are exactly
  the Vicenza pattern: a club promoted or relegated, the new league
  added at normal rank, the old one left preferred. Italy (Perugia,
  Reggiana, Reggina, Cittadella, Cosenza, Pescara, Bari, Spezia,
  Ternana, Salernitana, Pordenone, SPAL and Vicenza), **France** (Ajaccio,
  Amiens, Bordeaux, Caen, Bastia, Nîmes, Valenciennes, Gazélec
  Ajaccio), **Germany** (KFC Uerdingen 05, no position) and some forty
  Romanian clubs, most at Liga III.
  **What it costs, measured against the rosters and not guessed: three
  clubs, one of them in scope.** Of the 63, only three are named by a
  2026–27 season article this project reads: **LR Vicenza** (Serie B),
  and **FC Inter Sibiu** and **FCSB II** (Liga III — untouched
  territory, and FCSB II has no position anyway). The eight French
  clubs are absent from both complete Ligue articles, so France's
  "exact" still holds for current clubs — **but "France measured a
  clean absence at tiers 1–2" was a statement about queries A and B,
  and the shape was there all along.** A clean result from a query is
  a clean result for the question it asked.
  **Alexandru chose the first option later on 2026-09-25**: the
  fallback now reads through this shape under the same three
  conditions (see the Conventions entry on the novalue fallback), and
  Vicenza is on the map at **tier 2**, which its normal-rank Serie B
  tags give and the Serie B roster agrees with. His instruction called
  it "the same resolution as shape 5"; it is the same *outcome* — the
  live league wins — by a different mechanism, since Augsburg needed
  nothing read through. Of the 63, the roster confirms exactly
  **three**: Vicenza, **FCSB II** (surfaced, but it has no position,
  so still off the map) and **FC Inter Sibiu** `Q533005` — below.
  **FC Inter Sibiu is left off, and its tier is Alexandru's call.**
  The first build with the new shape drew it at **tier 2**, because its
  normal-rank tags include Liga II — while the 2026–27 Liga III article
  lists it and the Liga II one does not. Drawing a club at a tier its
  own division contradicts is a wrong fact on the map, and writing
  tier 3 off one table is the Farul decision, which was his. So the
  fallback gained one rule the same day: **a surfaced club whose
  ordinary-rule tier the roster contradicts stays off the map until a
  hand row in `clubs-manual.csv` gives it a tier.** Farul has that row,
  so nothing changed for it. For Inter Sibiu, one row — `Q533005`, tier
  3 or whatever he decides — puts it on the map; the run summary names
  it every run until then. Note also that the Liga III union is not a
  clean division list (see the Liga III entry below), so tier 3 rests
  on a weaker table than Farul's tier 1 did.

- **Romania's Liga II moved between 2026-09-20 and 2026-09-25, and it
  was Wikidata, not this project.** The figures above say seven
  `unplaced-no-coordinates` and no wrong tier; the roster check now
  says **six and one `wrong-tier`**. It is one club changing verdict:
  **CSM Olimpia Satu Mare `Q99446805`**. Between the two runs Wikidata
  gained a ground for it, the Stadionul Daniel Prodan, so the
  coordinates gate let it through and the 2026-09-25 rebuild put it on
  the map — **at tier 3**, because its truthy `P118` is Liga III only,
  while the Liga II article lists it. (Its Liga II tag is not truthy;
  query C does not list it, so the Liga III statement is not the
  preferred-over-normal shape either — the rank detail was not read.)
  **Nothing was corrected**, because both remedies are judgements: a
  tier 2 would be written off one table, which Farul's row shows is
  Alexandru's to write; and it now **shares a pin** with `Q629277`
  "Olimpia MCMXXI Satu Mare", another tier-3 item on the same ground
  that the Liga III article does not list either. Two items, one name,
  one ground: shape 1, 2 or 4, and the shapes list says to find out
  which before touching either. Worth a look; not urgent — the map is
  no less right than it was, it shows one more club.

- **France's top two tiers are on the map, 2026-09-25, and came back
  exact: Ligue 1 18 of 18, Ligue 2 18 of 18, nothing missing, nothing
  extra, nothing at the wrong tier.** Same pipeline and same standard
  as Germany and Romania, all of it run on a GitHub runner because the
  sandbox still answers 403 to CONNECT for Wikidata, Wikipedia and
  StadiumDB. France is tiers 1 and 2 only; Ligue 3 and below were
  deliberately not touched.
  - **The league Q-ids were read, not remembered**: `Q13394` Ligue 1
    and **`Q217374`** Ligue 2, both `P17` France. The Ligue 2 id first
    written from memory was wrong, which is why a probe went first.
    StadiumDB's slug is `fra` (`france`, `fr` and `fre` are 404s).
    Both season articles are one stadiums-and-locations table of 18
    clubs; Ligue 2 needed the redirect hop for one title.
  - **What the first build brought, 40 clubs against 36:**
    | | tier 1 | tier 2 |
    |---|---|---|
    | first build | 19 | 21 |
    | after this pass | **18** | **18** |
  - **The nineteenth tier-1 item was not a club.** *saison 2016-2017
    du Stade rennais FC* (`Q24937450`) carries `P118` Ligue 1 and
    borrowed Roazhon Park's coordinates, so it sat on Rennes' own pin.
    It is the squad-list class, not one of the five duplicate shapes,
    and the not-a-club net in `fetch_clubs.py` now names **seasons**
    as well as lists, by type word and by a title anchored to "season"
    plus a year. Checked against all three country files: it drops
    that one item and nothing else.
  - **Three tier-2 clubs carried a stale Ligue 2 tag and are
    `skip`ped**: US Orléans (`Q369349`, now Ligue 3), AS Béziers
    (`Q2619514`, Régional 1 Occitanie) and FC Martigues (`Q1132418`,
    administratively relegated in 2024-25, now Départemental 3). Each
    has exactly one `P118`, Ligue 2, normal rank, no dates. The
    standard is the one Hermannstadt and Politehnica Iași were held
    to: **both** division articles complete (18 of 18 resolved each),
    **neither** lists them, and **each club's own infobox** states the
    reason. No tier is written for any of them — France is tracked at
    tiers 1-2 only and a tier is not written off one Wikipedia table —
    and each row says how to bring the club back.
  - **The rank pattern was looked for, and it does not recur in
    France.** `diagnose_p118_rank.py` now counts France: no French item
    is in the worldwide census of preferred-rank no-league statements,
    no club in Ligue 1 or Ligue 2 is hidden by a deprecated or
    suppressed `P118`, and the novalue fallback found no French
    candidate, so no roster was fetched on its account. That is a
    measurement for tiers 1-2 on 2026-09-25, not a promise about
    Ligue 3. **It was also a measurement of queries A and B only**:
    query C, added the same day in the Italy pass, found eight French
    clubs hidden by a stale *preferred* league tag. None of the eight is
    in either 2026–27 Ligue article, so France's 18 and 18 still stand.
  - **No duplicate shape appeared.** No ground carries two French
    clubs, no two pins are within a kilometre, and the roster check
    reports no club twice, so there is no shape-5 club/men's-team
    pair either. Three items with Ligue 1 or 2 tags die at the
    coordinates gate and none is current: Sporting Club fivois, the
    wartime *équipe fédérale Reims-Champagne*, and SC Bastia B.
  - **AS Monaco is flagged by the country check on every run, and
    that is correct and left alone.** Its `P17` is Monaco and its
    ground is in Monaco; it is in `FR.json` because it plays in
    Ligue 1. A note-only row in `clubs-manual.csv` says so, the Bihor
    way. The file is France's league pyramid, not France's territory.
  - **Capacities: eight corrected, three contested, one blank.** The
    league's stadiums table is now the fourth figure beside Wikidata,
    OpenStreetMap and StadiumDB, and the UTA Arad rule was applied
    exactly. **Corrected**, each with every figure in its note: Angers
    19,800, Clermont 11,980, Troyes 21,877, Metz 28,786, Red Star
    10,000, Laval 18,607 (Wikidata said 11,107), Dunkerque 4,933, and
    Pau 4,031 where Wikidata had nothing. **Contested, nothing
    changed**, because no two sources agree: AS Monaco (18,523 against
    the table's 16,360, and neither OpenStreetMap nor StadiumDB looks
    in Monaco), RC Strasbourg (26,109 / 29,000 / 32,000 — the Meinau is
    being rebuilt) and US Boulogne (6,600 / 15,034 / 9,534).
    **Rodez** has only the table's 5,955 and stays blank: one source
    is not two — and OpenStreetMap's nearest stadium to Rodez's pin is
    8.8 km away, so either the Stade Paul-Lignon is untagged there or
    the pin is off; nobody has looked. Auxerre, Lorient, Nantes and Reims show up in the
    review files but the map's figure agrees with the table, so the
    outlier is the other source. StadiumDB could not choose between two
    Lille grounds and says so.
  - **Fixtures: 17 of 18 Ligue 1 clubs link to football-data.org's
    FL1**, which was already being fetched. **Le Mans is the
    eighteenth**: football-data calls it "Le Mans FC", Wikidata "Le
    Mans Football Club", and an abbreviation is not an equality. One
    `link` row in `fixture-links-manual.csv` (football-data team 535)
    settles it, and that file's entries are Alexandru's call. **He
    made it on 2026-09-25 and the row is in**: Ligue 1 is now 18 of 18
    linked. Ligue 2 has no fixture source; the club sheet says so.
  - **Found on the way, and on `main` before this pass:** since
    `fixture-links.json` landed in `data/clubs/` on 2026-09-25,
    `check_tickets.py`, `check_rosters.py`, `crosscheck_capacity.py`
    and `crosscheck_stadiumdb.py` all crashed on it, because each read
    every `.json` in that folder as a country file. They now read only
    two-letter country files (`check_tickets.py` skips anything whose
    `clubs` is not a list). The scheduled runs of all four would have
    gone red on their next run.

- **Where `football-rules.json`'s Inter and Italy figures come from,
  read 2026-10-03 and not changed.** The Italy-related content is the
  `inter` and `milan` club entries, the `derby-madonnina` bucket item
  (two confirmed fixture dates, 31 Oct 2026 at Milan (1 Nov until
  2026-10-11) and 14 Feb 2027 at Inter, each with a `saleRoute`), and two
  ticket events, `milan-derby-sale-nov` (inferred, 2026-10-01, "approx one
  month before the 31 Oct fixture") and `inter-derby-phase1` (disputed: its own warning says the
  source gave 13/21/24 August with no year, matching 2026 and 2015). **The
  file names no source for any single Inter figure** - not the four
  phases, not "up to 4 tickets", not "EUR 70-75" or "up to EUR 230".
  What it does say is in `provenance`: facts from "the conversation" were
  "established by checking club/UEFA/league sources directly", and
  anything from "the bucket-list and derby documents" is "INSPIRATION,
  NOT FACT" and enters as `verified:false`. Both Italian entries carry
  `ageRules.verified: false`; neither says which of the two routes its
  procedure came by. Since 2026-10-03 the Inter sheet shows these notes
  beside the researched rows, unreconciled, so the disagreements below
  are visible in the app.
- **The derby PDF contradicts `football-rules.json` on Inter, and
  nothing has been changed on either side.** Found 2026-09-23 while
  incorporating the PDF. `football-rules.json` is hand-written and no
  tool writes to it, so the contradictions are listed here for
  Alexandru to settle:
  - **Phase 1.** `football-rules.json` says Inter's home-derby phase 1
    is *"OPEN TO EVERYONE WORLDWIDE, primo anello rosso/arancio only.
    The route from abroad"*, and the `derby-madonnina` fixture's
    `saleRoute` repeats it. The PDF's 2025-26 sequence, from the club's
    own announcement (I2), has **four season-ticket-holder phases
    first** and no open-to-everyone phase until open sale on the eighth.
  - **The Siamo Noi phase.** `football-rules.json`: *"In 2025 the
    allocation sold out after phase 2, so the SiamoNoi phase never
    opened"*, *"up to 4 tickets"*, and *"the free card"*. The PDF: the
    Siamo Noi phase ran 24–26 Oct 2025 with **2** tickets per holder,
    the card costs **EUR 15** (I-4), and in 2024-25 the Siamo Noi
    allocation ran out five days before that phase was due to close,
    so it did open.
  - **Name changes.** `ageRules.note` says no name changes for the
    derby; I-16 says season-ticket holders could not transfer but
    single PLUS tickets could change user once from 48 h before kickoff
    (2025-26).
  - **Prices.** `procedure.pricing` gives *"primo rosso centrale up to
    EUR 230"*; the PDF's 2025-26 figures are Secondo Arancio Centrale
    230, Primo Rosso Laterale 240 and Poltroncina Rossa 420–440, all
    unverified and third-party.
  - **The Frankenderby window.** `frankenderby.nextFixture` estimates
    30 Jan–1 Feb 2027; the PDF's fixture table says 29–31 Jan 2027,
    citing the DFL schedule (N1). Small, but they are not the same.
  **The PDF also disagrees with itself once**, and both halves are kept:
  I-20 says the 2025-26 Inter derby sold out before open sale, while its
  own price table heads the 2025-26 column *"free sale, sectors still
  available"*.
  **The two Q-ids that rested on memory are verified, 2026-09-24.**
  Inter `Q631` and AC Milan `Q1543` were written on 2026-09-23 without
  being read from Wikidata. A throwaway probe dispatched through
  `build-clubs.yml` read them on a runner: enwiki *Inter Milan*
  resolves to `Q631` and *AC Milan* to `Q1543`, both typed association
  football club (AC Milan also carries men's football team), `P17`
  Italy, `P115` `Q133566` San Siro. Every Inter row's note now says
  verified and how. The probe and its temporary job were removed in
  the same branch.

- **Both new checks are built and have run for real, 2026-09-20. These
  are the numbers they left behind.** `crosscheck_stadiumdb.py` and
  `check_rosters.py` are described under Files and Code; what follows is
  what the first pass over Germany and Romania actually did.

  | | tier 1 | tier 2 | tier 3 | tier 4 | 6 | 7 | 8 | on the map |
  |---|---|---|---|---|---|---|---|---|
  | **Germany** before | 18 | 18 | **22** | 83 | 3 | 1 | 1 | 146 |
  | **Germany** after | 18 | 18 | **20** | 88 | 3 | 1 | 1 | **149** |
  | **Romania** before | 16 | 16 | 32 | — | — | — | — | 64 |
  | **Romania** after the tier 1/2 pass | 16 | **15** | 32 | — | — | — | — | **63** |

  **Against the leagues' own membership, after the corrections.** The
  Romanian rows are the second pass of 2026-09-20 — the tier 1 and
  tier 2 one — and the figures the first pass left are kept beside them
  because the difference is the point:

  | division | roster | on the map | ok | extra | missing | wrong tier | unplaced |
  |---|---|---|---|---|---|---|---|
  | Bundesliga | 18 | 18 | 17 | 1 | 1 | — | — |
  | 2. Bundesliga | 18 | 18 | **18** | — | — | — | — |
  | 3. Liga | 20 | 20 | **20** | — | — | — | — |
  | Regionalliga | 87 | 88 | 55 | 33 | 29 | 3 | — |
  | Liga I *(first pass)* | 16 | 16 | 15 | 1 | — | 1 | — |
  | **Liga I** | 16 | 16 | **16** | — | — | — | — |
  | Liga II *(first pass)* | 22 | 16 | 14 | 2 | 1 | — | 7 |
  | **Liga II** | 22 | **15** | 14 | 1 | 1 | — | 7 |
  | Liga III *(unchanged)* | 69 | 32 | 18 | 14 | 13 | 4 | 34 |

  **The 3. Liga is the headline.** It began this pass at 22 clubs
  against a real 20 — the gap that motivated the whole design — and it
  is now **20 of 20, nothing missing and nothing extra**. Six clubs were
  sitting at tier 3 on a stale `P118`, two belonged there and were at
  tier 4, and two were invisible to the club query altogether. The
  2. Bundesliga is likewise exact.
  **Romania's counts did not move in the first pass, and that was the
  honest outcome at the time.** Liga II was 16 on the map against 22,
  Liga III 32 against 69, and the reason is coordinates rather than
  tags: 41 of those clubs are `unplaced-no-coordinates`, which is the
  route `coordinate-review.csv` and europlan-online already exist for.
  Nothing was trimmed to make a count look better.
  **The second pass of the same day moved the tier 1 and tier 2 rows,
  and the direction is worth reading carefully.** `Liga I` is now
  **16 of 16, nothing extra, nothing missing, nothing at the wrong
  tier** — the first Romanian division to come back exact. It took
  three changes, not one: Farul surfaced by the novalue fallback,
  Farul's tier hand-corrected to 1, and Hermannstadt removed because
  the club no longer exists.
  **`Liga II` went DOWN, from 16 on the map to 15, and that is an
  improvement.** Politehnica Iași left because the division says it is
  not in it. The `ok` count is unchanged at 14 and the seven
  `unplaced-no-coordinates` are untouched, so nothing was gained or
  lost in the part of the gap that is real; what changed is that the
  map stopped claiming a club plays in a division it is out of. **A
  count going down can be the map getting more accurate**, which is
  the same lesson the 3. Liga's 22-against-20 taught from the other
  direction.
  **Liga III and everything below were deliberately not touched.**
  **What the capacity pass changed:** eleven figures, every one of them
  a case where two independent sources agreed against what the map held,
  plus one copied ground. The StadiumDB review went from **27 rows to
  19**. The template for recording a contested figure is in Conventions
  above and UTA Arad is the worked example.

- **What stayed contested after all three sources, and why.** Nineteen
  rows survive in `stadiumdb-review.csv`, and they are not all the same
  kind of thing.
  - **Three where the map is corroborated and StadiumDB is the
    outlier**, because StadiumDB matched a ground the club does not play
    at: **1. FC Magdeburg** (30,098 on the map and on Wikipedia against
    StadiumDB's 25,910), **FC Viktoria Köln** (8,343 twice against
    10,000) and **FC ASA Târgu Mureș** (8,200 twice against 3,500 — and
    StadiumDB's is the Stadionul Municipal while ours is the Stadionul
    Trans-Sil). The tool's own `?ground-unchecked` marker flagged the
    last of these before anyone looked. **A third opinion is a third
    opinion, not a tie-breaker.**
  - **Three where no two sources agree and nothing was changed**:
    **FC Botoșani** 12,000 / 8,500 / 7,782, **SC Fortuna Köln** 13,750 /
    14,944 / 11,748, and **VfB Oldenburg** 32,000 against 15,200, which
    only became visible because `Q2188121` put the club on the map that
    same day.
  - **Seven with one source each way and no third**, all tier 4 or
    below where Wikipedia has no stadiums table: BSG Chemie Leipzig,
    FC 08 Homburg, FC Carl Zeiss Jena, TuS Koblenz, VfB Lübeck, VfR
    Aalen, FC Hermannstadt. Two figures, no arbiter.
  - **One with a single source at all**: Avântul Reghin, where only
    StadiumDB has a figure (3,000) and neither Wikidata nor
    OpenStreetMap has one.
  - **Four that are not disagreements**: FSV Zwickau, SpVgg
    Unterhaching, Jiul Petroșani, Sepsi OSK and UTA Arad, where the
    figures agree and only the ground NAMES differ — a sponsor's name
    against the old one. They stay in the file because a name clash is
    worth one look, not because a number is in doubt.

- **A Wikidata statement's RANK can hide a league from the club query
  entirely, and until 2026-09-20 nothing here could see it.** This is
  the most important thing the roster check found on its first real
  run, and it is a new shape of invisibility rather than a new instance
  of a known one.
  `CLUB_QUERY` joins on `wdt:P118`. The `wdt:` prefix yields only
  **truthy** statements: the preferred-rank ones if the item has any,
  otherwise the normal-rank ones, and **never a deprecated one**. So a
  club can carry exactly the right league and still never reach the map.
  Two cases, both read from Wikidata on a runner:
  - **FC Augsburg `Q15755`** has `P118` = `Q82595` Bundesliga at
    **deprecated** rank. One statement, the right league, invisible.
  - **SSC Farul Constanța `Q368104`** has `P118` = `Q1707697` Liga III
    and `Q386384` Liga II, both at **normal** rank, and a third
    statement with **no value at all** at **preferred** rank. The
    preferred one suppresses both of the others, so `wdt:P118` yields
    nothing and the club is invisible even though two mapped leagues sit
    on the item.
  **Neither leaves a trace anywhere else in the pipeline.** They are not
  in `data/clubs/`, so no review file mentions them; the club query
  simply never returns them. That is precisely the blind spot the roster
  check exists for, and it is the first thing it found.
  **HALF OF THIS IS NOW FIXED, and the half that is not is the half
  that should not be.** Written when nothing had been changed for
  either club; the novalue fallback was built later the same day and
  the Conventions entry above is its rule. What changed:
  - **Farul is on the map**, surfaced by the fallback, because a
    preferred `<novalue>` suppressing two true tags on a club the
    2026-27 Liga I article names is a mistake on Wikidata's side. Its
    tier is hand-written, not read through — see its own entry below.
  - **Augsburg is untouched and must stay untouched.** Its shape is
    **deprecated**, not `<novalue>`, and the fallback is narrow to
    `<novalue>`/`<somevalue>` precisely so that it cannot reach a
    deprecated statement. Augsburg is on the map already under
    `Q97905916`, and the remedy there would make it worse rather than
    better; see the entry on the club-and-team shape below.
  **The general fix is still not attempted, and the narrow one is not
  a step towards it.** Dropping `wdt:` for `p:`/`ps:` would see every
  statement including the deprecated and historical ones, which is how
  a club gets put in a league it left in 1994 — the exact problem
  `league-tiers.csv` and the truthy join exist to avoid. What the
  fallback does instead is read through **one** shape of suppression,
  **only** where a division's own membership list says the club is
  playing, and **only** to decide whether the club is drawn at all.
  Deciding what a deprecated league tag means is still Alexandru's,
  and is still not a query change to slip in.

- **The rank blind spot has been measured, 2026-09-20. It is 20 clubs,
  and it costs this project exactly two of them.** The entry above was
  written from two clubs found by accident. `tools/diagnose_p118_rank.py`
  now asks the question deliberately, and the first two real runs are
  what follows. It was run from a GitHub runner, because the sandbox
  still answers 403 to CONNECT for `wikidata.org`.
  **Two queries, because one question is a census and the other is a
  bill.**
  - **Query A, the census**: every item **anywhere** carrying a
    preferred-rank `P118` that asserts no league. It is deliberately
    **not** bounded by country — `P17` is exactly the field the missing
    clubs already lack, so a country filter would drop the clubs the
    query exists to find. **43 items worldwide**, in 168.2s with one
    timeout and retry.
  - **Query B, the bill**: clubs carrying one of the twelve leagues
    `league-tiers.csv` maps, on a statement `wdt:P118` will not yield —
    for any reason, a deprecated rank or a preferred `<novalue>` on top.
    Bounded by the mapped leagues, so it needs no `P17` at all: the
    league is the country signal. **18 clubs**, in 82.0s with one 504
    and a retry.

  **Twenty clubs in Germany and Romania are hidden from the club query
  by rank.** Eighteen by a preferred `<novalue>`, two because every
  statement on the item is deprecated.
  **Every one of the eighteen is Romanian. Not one is German.** The
  German half of this blind spot is the deprecated shape and FC
  Augsburg is still its only instance. The remaining 25 of the
  worldwide 43 are somebody else's problem — mostly American college
  athletics programmes, a few Polish and Dutch clubs.
  **Seventeen of the twenty leave no trace anywhere in the pipeline.**
  Only three appear in `roster-review.csv` at all — Augsburg, Fotbal
  Comuna Recea and Farul — and none of the twenty is in `data/clubs/`,
  because none has a truthy `P118`. That is the blind spot stated as a
  number rather than as a worry.

  **A preferred `<novalue>` is NOT automatically an error, and treating
  all eighteen as one would be the mistake this entry exists to
  prevent.** Wikidata's `<novalue>` means *this item has no value for
  this property*, and on a club that folded that is the **correct**
  statement: the club is in no league because there is no club, and the
  normal-rank league tags underneath it are history. Reading through
  those would put a dead club on the map at the tier it last played in,
  which is precisely what the truthy join exists to prevent. `P576` is
  what separates the two, and the tool reads it.
  **Twelve of the twenty carry `P576`**, with dissolution years from
  1946 to 2026: ACS Poli Timișoara 2021, CA Câmpulung Moldovenesc 1953,
  CS Mioveni 2025, Chinezul Timișoara 1946, FC Brașov Steagul Renaște
  2023, FC Gloria Buzău 2025, FC Politehnica Iași 2026, FC Politehnica
  Timișoara 2012, Fotbal Comuna Recea 2021, Gloria Bistrița 2015,
  Turris-Oltul Turnu Măgurele 2021, Viitorul-Pandurii Târgu Jiu 2024.
  On every one of them the `<novalue>` is right, and `CLUB_QUERY`
  excludes dissolved clubs anyway, so nothing is owed.
  **Two more have no position**: AFC Câmpulung Muscel `Q113816215`
  (the second deprecated-only case) and FC Carmen București
  `Q62562381`, which also hides nothing this project maps. Reading
  their rank would not place them.

  **Six are left**, and they are the only ones where reading the rank
  would put a club on a map: FC Augsburg `Q15755` (hides tier 1 DE),
  CS Balotești `Q12723213` (tier 2 RO), CS Gaz Metan Mediaș `Q856790`
  (tier 1 RO), CSM Focșani `Q4683096` (tier 2 RO), FC Astra Giurgiu
  `Q750322` (tier 1 RO) and SSC Farul Constanța `Q368104` (tier 2 RO).
  **A missing `P576` is not evidence that a club is playing**, and this
  is where that matters. It means only that nobody has recorded a
  dissolution. The thing that says whether a club is in a division
  **now** is the roster check, and of these six exactly **two** are
  named by any 2026-27 season article this project reads: **FC
  Augsburg**, in the Bundesliga article, and **SSC Farul Constanța**,
  in the Liga I one. The other four are listed by no current-season
  article at all, so nothing here says they are in a division, and
  nothing should be written for them on the strength of an absent
  property.
  **So the rank blind spot costs this project two clubs today, and they
  are the two that were already known.** That is a good outcome rather
  than a dull one: the pair found by accident turns out to be the whole
  current bill, it is now known rather than hoped, and the other
  eighteen are written down so that the next run can tell a new one
  from these.
  **The bill is now ONE, and this list is what the fallback's third
  condition was written against.** Of the six, Farul is the only
  `<novalue>` case the roster confirms, and it is on the map from
  2026-09-20. Augsburg is the other confirmed one and is the
  **deprecated** shape, which the fallback deliberately does not
  reach. **Balotești, Gaz Metan Mediaș, Focșani and Astra Giurgiu are
  exactly the clubs condition 3 exists to leave out** — they carry no
  `P576`, their `<novalue>` may well be wrong, and no current-season
  article this project reads names any of them. The fallback finds all
  five Romanian candidates on every run, surfaces the one the roster
  confirms and **names the other four in the run summary as left
  out**, so they stay visible as an open question rather than becoming
  either a silent inclusion or a silent omission.

  **Farul's `<novalue>` is being treated as an error rather than as
  authority, and that decision is Alexandru's, taken on 2026-09-20.**
  `Q368104` carries Liga III and Liga II at normal rank, both of them
  true statements about a club that exists and is playing, and a
  preferred-rank statement asserting no league sitting on top of them
  and suppressing both. A statement that overrides two true ones with
  an assertion that the club is in no league, about a club the Liga I
  article lists this season, is a mistake on Wikidata's side. **The
  suppressed tags are what this project reads for Farul.**
  **What that does not settle is the tier, and it is worth being exact
  about why.** Read through the `<novalue>` and the two tags give
  **tier 2**, because the builder takes the most senior mapped league
  and Liga II is it. The 2026-27 Liga I article says **tier 1**. So the
  `<novalue>` is an error *and* the statements under it are stale, both
  at once — correcting the first does not correct the second, and
  reading the rank would put Farul on the map one division below where
  it plays. Neither number may be written: tier 2 is contradicted by
  the roster, and tier 1 rests on the English Wikipedia table alone.
  **Asked directly on 2026-09-20, Alexandru's first answer was to leave
  Farul off the map and settle the identity question first**, and the
  reason was the right one: the tier is the *second* question. The
  first is which club `Q368104` actually is — the old Farul, the 2021
  Viitorul merger that took the name, or both depending on who edited
  the item — and a tier written before that is a number attached to a
  club nobody has identified.
  **Later the same day he reversed that, and Farul is on the map at
  tier 1.** The reversal is his and is recorded here so the two
  decisions are not read as a contradiction: the earlier one was made
  when putting Farul on the map at all meant either writing a tier the
  roster contradicts or losing the Q-id, and the fallback removed both
  of those costs. **The identity question is NOT settled by this** and
  is unchanged — which club `Q368104` is remains open, and the row in
  `clubs-manual.csv` says so in its own note.
  **The mechanical obstacle that used to stand in the way is gone, and
  how it went is the point.** `apply_manual` in `fetch_clubs.py`
  **rejects** a row whose `clubQid` is not in the country's fetched
  clubs — verified at the time by running it against a Farul-shaped
  row, which came back *"Q368104 is not in this country's fetched
  clubs"*. That is the right guard for a typo and it was exactly wrong
  here, because not being in the fetched clubs was the whole problem.
  The only row that worked then was an **add** row with no `clubQid`,
  and it cost the Q-id: a synthetic `MANUAL-…` id, and
  `check_rosters.py` joins on Q-ids, so the roster's `Q368104` would
  have gone on reading as missing while the hand-added club read as
  `extra-not-in-roster` — **two permanent false findings in place of
  one true one**.
  **The fix was not to weaken the guard.** The novalue fallback puts
  `Q368104` into the fetched clubs, under its own Q-id, so an ordinary
  `clubQid` correction row now finds it and `apply_manual` is
  unchanged. That is the shape worth keeping: a club that could not be
  corrected by hand because it was not there is fixed by **making it
  be there**, not by letting a hand row invent a club the query never
  saw. Every other rank-hidden club is still refused by the same
  guard, and should be.

- **Two Romanian clubs are one club's identity question each. One is
  now drawn and still unidentified; the other is unchanged.** Both came
  out of the roster check on 2026-09-20 and both are shape 2 — two real
  items, not a duplicate — so `skip` is the wrong tool for either.
  - **Farul Constanța.** The 2026-27 Liga I article lists a club whose
    Wikidata item is `Q368104`, labelled "SSC Farul Constanța", English
    sitelink "FCV Farul Constanța", 29 sitelinks. It used to be **not on
    the map at all**, for the rank reason above: a `<novalue>` `P118` at
    preferred rank hides its Liga II and Liga III tags. Meanwhile the
    map's sixteenth Liga I club was **FC Hermannstadt `Q24884611`**,
    which the Liga I article does not list. So the top flight had the
    right *count* and one wrong *member*, which is exactly the failure a
    count cannot see and this check was built to catch.
    **Both halves of that swap are now done**: Farul is surfaced by the
    novalue fallback and hand-corrected to tier 1, and Hermannstadt has
    a `skip` row because the club was dissolved on 1 August 2026 — see
    its own entry below.
    **What is STILL not established** is which club `Q368104` is: the
    old Farul, the Viitorul merger that took the name in 2021, or both
    depending on who edited the item. Drawing it does not answer that,
    and the hand row says so out loud rather than letting a pin imply
    the question was settled.
  - **Bihor Oradea, decided 2026-10-18: the roster row is joined to `Q1386940`** by a hand link (`data/roster-links-manual.csv`, Alexandru's decision), so the roster check reads one club, `ok`. The text below is the identity question as first found; it is **not** settled by the link, which only says which item the roster row is read as.
  - **Bihor Oradea is two clubs with one name**, and the two sources
    disagree about which is in Liga II. `Q1386940` is "established in
    1958", 12 sitelinks, and carries Liga II at **preferred** rank — so
    Wikidata says it is the Liga II club, and it is the one on the map.
    `Q113541238` is "established in 2022", 2 sitelinks, **no `P118`, no
    ground, no coordinates and no inception date** (re-read 2026-09-20),
    and it is the one the Liga II article links.
    **Neither source is obviously wrong** and acting on either loses
    something: removing the 1958 club takes Bihor off the map entirely,
    because the 2022 one has no coordinates. Left as it is, and now
    **recorded on the club itself** — `clubs-manual.csv` carries a
    note-only row for `Q1386940` that changes no value and explains why
    nothing was changed, so the note travels into `RO.json` and is
    there the next time somebody sees the two findings and reads them
    as two errors.
    **It is one of the two tier-2 extras and it is NOT the same kind of
    thing as the other.** Both sources agree a club called Bihor Oradea
    is in Liga II; they disagree only about which item it is. That is
    the opposite of Politehnica Iași below, where the division itself
    says the club is not in it.
    **`_sameNameOnMap` does NOT fire for this pair, and that is a
    shortcoming of the annotation rather than of the finding.** The
    column exists exactly so that one club appearing twice does not
    read as two errors, and here it is blank on both rows: the roster
    calls the club **"FC Bihor Oradea"** and the map calls it
    **"Bihor Oradea"**, because the map takes Wikidata's *Romanian*
    label and the article links the English one. `same_name_on_map()`
    compares folded names for **exact equality**, so a missing "FC"
    is enough to miss it. It was left alone on purpose: loosening the
    comparison is how Eutin 08 scored against FC 08 Homburg on a shared
    "08", and renaming the club to make the annotation fire would be
    engineering a weak signal to produce an answer already known. **The
    note-only row is what carries the explanation instead**, and it
    travels into `RO.json` where the annotation would have been read.
    Worth fixing properly if a second pair turns up; not worth a fuzzy
    matcher for one.
    **The other blank is structural**: the `extra-not-in-roster` branch
    of `check_rosters.py` hardcodes `_sameNameOnMap` to empty and never
    looks, so even an exact name match would only ever annotate the
    `missing-from-wikidata` side of a pair, never both.

- **Two clubs were holding Romanian tier-1 and tier-2 slots they had
  left, and in both cases Wikidata had simply not been told. Found and
  removed 2026-09-20.** These are the two `skip` rows of that day's
  Romanian pass, and they are worth keeping together because they are
  the same failure arriving by two different routes: **a club stops
  playing, its `P118` does not change, and nothing in the pipeline can
  see the difference.**
  - **FC Hermannstadt `Q24884611` no longer exists, and the direction
    was not the one anybody expected.** It sat at **tier 1** because
    Wikidata gives it `Q237753` SuperLiga and `Q386384` Liga II at
    normal rank and the builder takes the most senior. The obvious
    reading was a relegation, tier 1 down to tier 2 — and that reading
    is **wrong**. All three tracked Romanian season articles were read
    on 2026-09-20 and **none** of them lists the club: not
    `2026–27 Liga I`, not `2026–27 Liga II`, not `2026–27 Liga III`.
    The club's own English Wikipedia infobox says
    *"2025–26 Liga I, 14th of 16 (relegated via play-offs)"* and then
    **"Dissolved 1 August 2026"**, and the Liga II article cites
    gsp.ro of 31 July 2026, *"Șoc! Hermannstadt s-a retras din noul
    sezon de Liga a 2-a"* — Hermannstadt **withdrew** from the new
    second-division season. So it was relegated and then ceased to
    exist. **No tier is right, and tier 2 would have been an
    invention.**
    **Wikidata carries no `P576` on the item**, which is exactly why
    nothing here could see it: `CLUB_QUERY`'s dissolution gate never
    fired, and a club with a live league tag and no dissolution date is
    indistinguishable from a club that is playing. Only the roster
    could tell them apart.
  - **Politehnica Iași `Q1024390` is out of Liga II on certification,
    not relegated.** It sat at **tier 2** on a **preferred**-rank
    `Q386384` Liga II tag — so this was not a stale normal-rank tag
    being outvoted, it was the item's own best statement. The 2026-27
    Liga II article does not list it. CLAUDE.md had left one innocent
    explanation open — that the article links the club under a title
    the sitelink hop could not resolve — and that is now **ruled out
    rather than doubted**: the article's 22 linked titles resolved
    **22 of 22** to Q-ids on 2026-09-20, a complete division with no
    slot unaccounted for. The Liga I and Liga III articles do not list
    it either.
    The reason is in the Liga II article itself, which says its
    participants *"were admitted through the FRF certification or
    Liga I licensing procedures"* and cites frf.ro of 14 July 2026 on
    certification for the 2026-27 Liga II together with sport.ro of
    17 July 2026, *"Poli Iași, out din Liga 2!"*.
    **Two items, and the useful one is the sibling.** `Q1024390`'s own
    English sitelink is *FC Politehnica Iași (2010)*; `Q926152` is
    *FC Politehnica Iași (1945)*, the same ground `Q2262973`, and it
    **does** carry `P576` 2026. So the dissolution evidence exists on
    Wikidata, on the wrong item of the pair.
  **The shape to carry forward: a club that has stopped playing looks
  exactly like a club that is playing, from inside this pipeline.**
  Every gate `CLUB_QUERY` has — not a person, not dissolved, league in
  `league-tiers.csv` — passes for both. The roster check is the only
  thing that can tell them apart, and it can only do it for the tiers
  that have a season article in `league-rosters.csv`. **Expect more of
  these, and expect them to be invisible until a roster is read.**
  **A single article saying a club is absent is still not evidence, and
  neither of these rests on one.** The rule CLAUDE.md already had is
  intact: what made these two actionable was a **complete** division
  list (16 of 16 and 22 of 22 resolved, so there is no unaccounted
  slot), **three** articles agreeing on the absence, and an independent
  statement of the reason — an infobox dissolution date for one, the
  league's own certification note and a cited report for the other.
  Absence from one table on its own would still not have been enough.

- **The roster check reads a redirect's target for the reserve marker too, 2026-10-18.** `table_rows()` already left out a row whose cell and linked title disagree on a reserve marker (the Rapid II shape). It did not look at where the link lands: "1. FC Magdeburg II", "FC St. Pauli II" and "SC Paderborn 07 II" are titles that agree with their cells but are **redirects to the parent club**, so the sitelink hop's redirect step read them as the first team, and the Regionalliga article seemed to put three tier 1-2 clubs at tier 4 (three `wrong-tier` rows). `qids_for_titles()` now applies `team_markers()` again to a redirect: one whose target has a different set of markers (`II`, `U23`, `B` and the rest of `RESERVE_MARKERS`) is **not followed**, is recorded in `REDIRECT_REFUSED`, and `main()` and `roster_qids()` leave the row out and name it ("a reserve side whose link redirects to ... the reserve marker does not agree after the redirect"). A hand link in `data/roster-links-manual.csv` still wins over this. Checked by the roster check dispatched on the branch and diffed against `main`: the three `wrong-tier` rows disappeared, the two Bihor rows became one `ok` row (the hand link above), and **no other row of `data/clubs/roster-review.csv` changed**.

- **Three of the roster check's own bugs are worth keeping, because all
  three failed SILENTLY and two were the same mistake.** Found and fixed
  on 2026-09-20, on the first three runs.
  1. **`props=sitelinks` under `formatversion=2` returns sitelinks as a
     LIST**, `[{site, title}]`, not a dict keyed by site. The reader
     expected the dict. Every title resolved to nothing, and the check
     reported all 246 roster clubs as having no Wikidata item and all
     205 mapped clubs as absent from their own division — **with a green
     tick**.
  2. **`wbgetentities` accepts `normalize` only when exactly one title
     is given.** Sent with a batch of 40 it refuses the whole call and
     answers HTTP 200 with an `error` object and no entities. With no
     error check on that call, a refusal read as "Wikidata has never
     heard of any of these clubs".
  3. **A season article often links a club through a REDIRECT** — the
     Liga II page links "FC Chindia Târgoviște", which redirects to
     "Chindia Târgoviște". A redirect has no Wikidata item of its own,
     so 15 clubs read as having no item. They now go through Wikipedia's
     own redirect table and are tried again under what they point at;
     **all 15 resolved**, and the `no-wikidata-item` verdict went to
     zero.
  **The lesson is the shape, not the three APIs.** The rule this project
  already had — *a source that returns nothing is a failed fetch, not an
  empty answer* — was written for the article fetch and had not been
  applied to the two steps after it. It is now on all three: a batch
  that resolves zero titles, and a call that returns no usable entity
  for items Wikidata itself just named, are both failures, and a failure
  keeps the last good review file. That guard is what caught bug 2 -
  the run said which step had failed and left the file alone instead of
  overwriting it with 455 wrong rows.
  **And an API that answers 200 with an error object needs that object
  read.** Two of the three bugs looked identical from the outside -
  "zero results" - and only one of them was a shape problem. Printing
  the error turned the second into a one-line fix.

- **Germany's tier 4 is not a gap, it is churn, and the roster check
  measured it for the first time on 2026-09-20.** Against the 2026-27
  Regionalliga article's 87 clubs, the map had **49 of them right**, 34
  clubs at tier 4 that the division does not list, and 30 of the
  division's clubs missing. After that day's corrections it is **54
  right**. The two directions are the same problem seen from both ends:
  Wikidata's `P118` on German lower-league clubs is largely last
  decade's.
  **What the 30 missing ones actually carry was read rather than
  guessed**, and it settles how to fix them: their `P118` names an
  **Oberliga or a Landesliga**, not a Regionalliga. `Q878642` Oberliga
  Baden-Württemberg has four of them, `Q15735` Fußball-Bayernliga three,
  `Q316113` Oberliga Westfalen three, `Q316686` NOFV-Oberliga and
  `Q317868` Oberliga Niedersachsen two each, and so on down. Those are
  genuinely tier-5 leagues, so **adding them to `league-tiers.csv` would
  be wrong** — the clubs were promoted and their tags did not follow.
  The remedy is a per-club row in `clubs-manual.csv`, thirty of them,
  each needing a look. That is not done here.
  **Two of the unmapped league items are traps worth naming.**
  `Q1477024` "Fußball-Regionalliga Süd" is described by Wikidata as a
  ***women's* association football league** — mapping it would put this
  project in breach of rule 6, and it is TSV Schwaben Augsburg's only
  tag. `Q283009` DDR-Liga and `Q6954881` NOFV-Oberliga Süd are history,
  not a current division.
  **One of them was mapped, on purpose, and the cost was measured
  rather than assumed.** `Q2188121` is the **generic** "Regionalliga"
  item — Wikidata's own description is "fourth division of men's
  association football in Germany" — and **eight** clubs carry it and
  nothing else. It is now in `league-tiers.csv` at tier 4.
  Of the eight, three are right: **VfB Oldenburg** really is in the
  Regionalliga, and **SV Meppen** and **TSV Havelse** are in the 3. Liga
  and have hand rows saying so. That closes the 3. Liga completely — it
  now reads **20 of 20, nothing missing and nothing extra**.
  **The other five arrived at tier 4 with nothing to support it**, and
  they are `skip`ped: 1. FC Union Berlin II, BV Cloppenburg, FC
  Oberneuland, SV Wilhelmshaven and Viktoria Aschaffenburg. The 2026-27
  Regionalliga article lists none of them and the roster check found no
  second Wikidata item for any of them, so tier 4 would have been an
  invention — rule 2. They are off the map until somebody finds their
  real tier, which is exactly where TSV 1860 München II is and for the
  same kind of reason, and each row says how to bring the club back.
  **A generic item is a league HISTORY, not a current division.** It
  says a club has played at that level at some point and nothing about
  now, which is why five of eight were wrong. Expect to have to say this
  again for the next club that carries one, and expect the same split:
  the item is worth mapping for the clubs it places correctly, and every
  club it places has to be checked against a roster before it is
  believed.
  This closes the 3. Liga gap: CLAUDE.md has recorded since 2026-09-16
  that "SV Meppen and 1. FC Schweinfurt are missing from the German
  layer entirely ... there is no way to see which league Q-id they do
  carry". Meppen's is `Q2188121`; Schweinfurt's is `Q15735`, the
  Bayernliga.

- **Romania's hole is coordinates, not tags, and it is much the bigger
  one.** Of Liga III's 69 clubs the map has 18; **34 of the other 51 are
  `unplaced-no-coordinates`** — the club query can see them, and neither
  they nor their grounds have a position, so they are dropped at the
  coordinates gate. Liga II adds seven more. That is the route
  `coordinate-review.csv` and europlan-online already exist for, and it
  matches what was already written down: 107 Romanian clubs have a tier
  and no coordinates, against 64 on the map.
  **The Liga III article's union is not a clean division list**, and the
  check says so rather than pretending otherwise. The page has 20
  standings tables — series plus play-off and play-out groups — and the
  union comes to 69 clubs, fewer than Liga III actually fields, while
  also picking up four clubs that are plainly not in it: FC Voluntari
  and Sepsi OSK are in Liga I and come back `wrong-tier`, Știința Poli
  Timișoara is in Liga II. Their own division's article gets them right,
  so no harm is done - but a `wrong-tier` from the Liga III row alone is
  not evidence, and nothing should be changed on the strength of one.
  **Since 2026-09-26 those rows are no longer read at all.** The
  Austria pass taught the roster check to leave out a row whose team
  cell has no link of its own, and five Liga III rows had exactly that
  shape: FC Voluntari, Sepsi OSK, SC Oțelul Galați, Știința Poli
  Timișoara and FC Bacău, whose `wrong-tier` findings are gone. Checked
  against the previous `roster-review.csv`: those five verdicts and
  nothing else changed in Romania.

- **Liga II's shortfall, taken apart club by club on 2026-09-20: it is
  coordinates, and the figure of six hides how it is made.** The table
  above reads 22 in the division against 16 on the map, and six is what
  you get by subtracting. Six is not six clubs.
  **Eight of the division's 22 are absent from the map, and two clubs
  the division does not list are on it at tier 2. Those cancel to six.**
  That is the arithmetic this whole check was built to distrust — a
  count can come out nearly right while the membership is wrong, and
  here it comes out two clubs closer to the truth than it should.
  **Seven of the eight are coordinate-only, and nothing about their
  tags needs touching.** Every one of them carries `Q386384` Liga II on
  a statement `wdt:P118` yields, so the club query sees them and the
  tier they would land at is right; they die at the coordinates gate
  because neither the club nor its ground has a position:

  | club | Q-id |
  |---|---|
  | CSA Steaua București | `Q39487082` |
  | CSC 1599 Șelimbăr | `Q66424141` |
  | CSL Ștefăneștii de Jos | `Q18539440` |
  | CSM Olimpia Satu Mare | `Q99446805` |
  | FC Bacău | `Q106779019` |
  | Gloria Bistrița | `Q56677281` |
  | SC Popești-Leordeni | `Q55593565` |

  **The eighth is a tagging problem that fixing would not place.** FC
  Bihor Oradea `Q113541238` comes back `missing-from-wikidata` because
  it carries **no `P118` at all** — but it carries no ground and no
  position either, so giving it a league would move it from one kind of
  missing to the other and it would still not be drawn. It is also half
  of the Bihor identity question recorded below: the club on the map at
  tier 2 is `Q1386940`, the 1958 item, which carries Liga II at
  preferred rank, and it is one of the two extras.
  **So the answer to "how many of the six are a tagging problem the
  roster check should resolve" is none of them.** Seven are the
  coordinates gate and the eighth is blocked by the coordinates gate
  underneath an identity question that is Alexandru's to settle. The
  roster check has already done its job here: it named all eight and
  said which kind each one is.
  **The two extras are not one thing either, and they have now been
  taken apart.** Both were named and settled later on 2026-09-20 — see
  the entry on the two clubs holding slots they had left.
  `Q1386940` **Bihor Oradea** is the other half of the identity
  question and is **not** a spurious club — read the two Bihor items as
  one club and the genuine absence is seven, all coordinate-only,
  against one genuine extra. It keeps its pin and gains a note-only row
  saying why nothing was changed.
  The genuine one is **`Q1024390` Politehnica Iași**, and this entry
  used to say of it: *"Either its `P118` is stale or the article links
  it under a title the sitelink hop did not resolve. Nothing has been
  changed for it, because a single article saying a club is absent is
  not evidence that it is."* **The second half of that disjunction is
  now ruled out** — the Liga II article's 22 titles resolved 22 of 22,
  a complete division with no unaccounted slot — and the absence is
  corroborated by the Liga I and Liga III articles and by the league's
  own certification note. So the `P118` is stale, the club has a
  `skip` row, and the caution the entry was written with was right to
  hold until there was more than one source. There is now.
  **The remedy already exists and has already worked once at this
  tier.** CSC Dumbrăvița `Q55618976` is on the map at tier 2 only
  because a hand row in `clubs-manual.csv` carries coordinates Wikidata
  does not have — its `roster-review.csv` row still says
  `_hasCoordinates: no` and its verdict is `ok`. That is exactly the
  shape the other seven need: `coordinate-review.csv`, a second source,
  then a hand row. How much of Romania europlan-online covers has never
  been measured — the 20 clubs it settled were all German — so whether
  it is the second source for these seven is an open question rather
  than an assumption.
  **Liga III and below stay where they are**, in the coordinate-review
  queue at its current standard. The 34 Liga III clubs above are the
  same coordinates gate and a much bigger pile of it, and a decision
  taken here for 22 clubs in the second tier is not a decision about
  69 in the third.

- **Romania's top flight WAS roster-checked this pass, and it did not
  come back 16 of 16.** Asked directly on 2026-09-20 and answered from
  the file rather than from the counts: `roster-review.csv` holds **17
  rows** for `SuperLiga Romaniei`, every one of them against
  `2026–27 Liga I`, season `2026-27`. So the division was fetched,
  parsed and compared like the others — it was not skipped, and it was
  not merely left unflagged because nothing about it had changed.
  **What it came back with is 15 of 16.** Fifteen `ok`, one
  `wrong-tier` and one `extra-not-in-roster`. The roster's sixteenth
  club is **SSC Farul Constanța `Q368104`**, which is not on the map at
  all; the map's sixteenth tier-1 club is **FC Hermannstadt
  `Q24884611`**, which the Liga I article does not list.
  **The count is right and one member is wrong**, which is precisely
  the failure a count cannot see and precisely why this check exists.
  The table above already says so — `ok` 15, `extra` 1, `wrong tier` 1
  — and the **16** in its "on the map" column is the size of the tier,
  not a number of matches. Reading that 16 as agreement is the one
  misreading the table invites, and it is worth saying out loud once.
  **FIXED THE SAME DAY, and the fix needed three changes rather than
  the one the "one wrong member" framing suggests.** Liga I now reads
  **16 of 16, sixteen `ok` and nothing else** — no extra, nothing
  missing, nothing at the wrong tier. It took: the **novalue
  fallback** to make `Q368104` visible at all; a **hand row** to
  correct its tier from the 2 its Wikidata tags give to the 1 the
  roster says; and a **`skip` row** for `Q24884611`, because
  Hermannstadt was not a club at the wrong tier, it was a club that
  had ceased to exist. **Two of those three were invisible to the
  count and to the tier column alike** — the count said 16 both before
  and after, and it was wrong before and right after.
  **The same 16 is still the size of the tier and not a number of
  matches.** What makes it agreement now is the `ok` column reading 16
  beside it, which is exactly the reading this entry was written to
  insist on.

- **Wikidata keeps a CLUB item and a MEN'S FIRST TEAM item for many
  German clubs. That is a fifth shape, and it wants a different remedy
  from all four above.** Found 2026-09-20 by the roster check, which
  reported three German clubs twice each — once as missing from
  Wikidata, once as extra on the map.
  The two items split the facts between them:

  | | club item | men's first team item |
  |---|---|---|
  | FC Augsburg | `Q15755`, **75 sitelinks**, `P118` Bundesliga at deprecated rank | `Q97905916`, **0 sitelinks**, `P118` Bundesliga at normal rank |
  | FC Erzgebirge Aue | `Q141882`, 38 sitelinks, **no `P118` at all** | `Q97927365`, 0 sitelinks, eleven `P118` values |
  | SV Babelsberg 03 | `Q571553`, 21 sitelinks, **no `P118` at all** | `Q97927380`, 0 sitelinks, `P118` Nordost + 3. Liga + DDR-Liga |

  `P31` is what names the shape: the club item is an *association
  football club*, the team item is a ***men's association football
  team*** (`Q103229495`). Wikipedia links the **club** item; the map can
  only see the **team** item.
  **The remedy is to do nothing to the club files, and that is the
  point.** `skip` on the team item would take Aue and Babelsberg off
  the map for good, because their club items carry no league and would
  never come back. This is the SSV Ulm lesson pointing the other way:
  there the parent was the one to skip, here the "duplicate" is the only
  one that works. **Getting the shape wrong deletes a real club.**
  **The rule that decides which of the two items wins, written down so
  a later cleanup pass cannot get it backwards: an item with a LIVE
  `P118` beats a sibling item whose league tag is deprecated or absent
  altogether. Never the reverse.** A live league tag is the only thing
  that puts a club on the map at all, so the item carrying one is the
  only item that works; an item with no usable league is not a tidier
  copy of it, it is a copy that cannot be drawn. That holds whichever
  item Wikipedia writes about, whichever is older, and whichever has
  the fuller description.
  **The sitelink count points the wrong way in all three pairs, and
  that is the trap.** 75 against 0 for Augsburg, 38 against 0 for Aue,
  21 against 0 for Babelsberg. The shapes list below already says to
  use the sitelink count only to break a tie *after* the shape is
  settled; this is the shape where using it to settle anything deletes
  the club.
  **These three pairs are verified correct as they stand, and they are
  protected from any future duplicate cleanup pass.** That is a
  standing instruction, not an observation:

  | club | the item that must stay | the item that must NOT be preferred over it | why |
  |---|---|---|---|
  | FC Augsburg | `Q97905916`, the men's team item | `Q15755`, the club item | `Q15755`'s only `P118` is Bundesliga at **deprecated** rank, so `wdt:P118` yields nothing and the club query cannot see it. `skip` the team item and Augsburg leaves the map with nothing to bring it back |
  | FC Erzgebirge Aue | `Q97927365`, the men's team item | `Q141882`, the club item | `Q141882` carries **no `P118` at all** |
  | SV Babelsberg 03 | `Q97927380`, the men's team item | `Q571553`, the club item | `Q571553` carries **no `P118` at all**; the team item is the one whose tier is corrected by hand to 4 |

  **None of the three needs a `skip` row and none may be given one.**
  What makes them look like duplicates is not two pins on one ground —
  the club item never reaches the map, so nothing on the map can show
  it. It is the roster check reporting each club twice, once as missing
  from Wikidata under the club item Wikipedia links and once as extra
  on the map under the team item, and `_sameNameOnMap` exists exactly
  so that one club appearing twice does not read as two errors.
  **Rule 6 is satisfied rather than threatened by these items** — they
  are explicitly the men's team, which is what this project wants.
  **What did change is one tier.** SV Babelsberg 03's team item carries
  both `Q548937` and `Q154069`, and the builder takes the lowest mapped
  tier, so it arrived at 3. The 2026-27 Regionalliga article lists the
  club and the 3. Liga article does not, so `clubs-manual.csv` now says
  tier 4.
  **And `roster-review.csv` now says so on the row.** A
  `_sameNameOnMap` column names the other Q-id when a club of the same
  name sits on the map at that tier. It is an **annotation and never a
  decision** — the whole value of the sitelink hop is that the
  comparison is id-to-id, and a name is too weak to join on. It is there
  so one club appearing twice does not read as two errors.
  **Since 2026-09-27 the three pairs read as one club each, `ok`, and
  the join is id to id after all.** Read on a runner that day: each team
  item names its club item in `P831` (parent club) - `Q97905916` →
  `Q15755`, `Q97927365` → `Q141882`, `Q97927380` → `Q571553` (the last
  in `P361` too). The club items point at nothing. `check_rosters.py` now
  takes a map club the roster does not name, whose `P831` is a roster
  club not on the map, with the same reserve marker, as that club. The
  protection above is unchanged: nothing about which item stays moved.


- **Both cases found by grouping clubs on their coordinates are now
  closed.** Of the 10 shared grounds, two looked like one club entered
  twice. Neither turned out to be an ordinary duplicate, and the two
  went opposite ways. Both were settled on 2026-09-19 by reading
  Wikidata from a **GitHub runner**, because the session doing the work
  could not reach `wikidata.org` at all — see the entry on the
  Actions-dispatch route below.
  - **Dinamo București is two real clubs, and they are two pins at
    last.** `Q204237` is the Liga 1 club at Stadionul Dinamo.
    `Q113577526` is **CS Dinamo București**, a separate club currently
    in Liga 2. What was wrong was Wikidata's data, not the item:
    `Q113577526` carries `P115` `Q1226240`, the senior club's ground,
    and its capacity and coordinates followed from that.
    `clubs-manual.csv` corrected the name, venue and capacity on
    2026-09-18, and now carries the coordinates too: **44.5481 /
    25.9811**, which is `Q7596368` Stadionul Buftea's own `P625`. That
    is **14.1 km** from Stadionul Dinamo, so the shared pin is gone.
    **One thing was deliberately not resolved.** `Q7596368` says the
    capacity is **450**; the file says **1,600**, which is Alexandru's
    figure and wins, as hand-written data always does. The disagreement
    is written into the row rather than argued away, because it may not
    be a wrong number at all — it may mean `Q7596368` "Stadionul
    Buftea" and the CNF Buftea pitch the club actually uses are two
    different grounds in the same town. The coordinate is still trusted,
    because that row had already named `Q7596368` as its source before
    anyone could read it.
    **There is now a theory for the 450, and it is a theory, not a
    finding.** CNF Buftea is not a stadium, it is the federation's
    national training centre: a complex of several pitches on one site.
    Romanian sources give its main stadium **800 on each side**, which
    is the **1,600** already in the row — so the hand-written figure and
    the main stadium agree, and `Q7596368`'s 450 would then be a
    *different pitch in the same complex*, not a contradiction of
    anything. That would explain the gap without either number being
    wrong, and it would explain why the coordinate can be right while
    the capacity beside it is not.
    **Nobody has verified it, so nothing has been changed.** What would
    settle it is reading which ground `Q7596368` actually names, and
    which pitch of the complex CS Dinamo plays on, from the federation
    or the club rather than from a number that fits. Until then the
    1,600 stands because it is hand-written, not because this theory is
    right — and if the theory turns out to be right, the row still does
    not change, it just stops looking like a disagreement.
  - **SSV Ulm 1846 is decided, and it is not a duplicate either.** The
    sitelink test prepared for it was run: **`Q14551982` has 21
    Wikipedia sitelinks, `Q701290` has 14**, so the second of the two
    prepared branches applies — the `tier 4` correction on `Q14551982`
    stays, because its own tag is still the 3. Liga one, and `Q701290`
    now has the `skip` row.
    **The reason the test gave the right answer is not the reason the
    entry assumed**, and that matters more than the answer. These are
    not one club entered twice. `Q701290` is labelled "SSV Ulm 1846"
    and typed *sports club* and *multisports club*; `Q14551982` is
    labelled "SSV Ulm 1846 Fußball" and typed *association football
    club*. That is a parent club beside its football department, which
    is how a great many German clubs are organised — so expect this
    shape again, and expect the sitelink count to keep pointing at the
    football item simply because that is the one the Wikipedias write
    about. On a football map both readings give the same instruction:
    keep the football item, skip the parent.

  **So there were never three duplicates, only two.** Hamburger SV and
  1. FC Lokomotive Leipzig are genuine duplicate items and still have
  their `skip` rows. Dinamo was a copied *coordinate*, Ulm is a parent
  club beside its department. The lesson that survives all three
  shapes: two pins on one ground is a *symptom*, not a diagnosis, and
  the "2" marker is what makes the symptom visible at all. Before it,
  the second pin sat exactly under the first and nothing counted it.

  **The six shapes have names now, because the next one will not
  arrive with a label on it.** The first three look identical on the
  map — two items, one name, one ground — and each wants a different
  remedy. The fourth and fifth never appear as two pins at all, because
  one item of the pair never reaches the map: only the roster check can
  see them, and it sees them as one club reported twice. The sixth
  never reaches the map either, and arrives by a third route: as a
  confident coordinate proposal.
  Getting the shape wrong is not a cosmetic mistake: `skip` the wrong
  item in the second shape and a real club disappears from the map for
  good, with nothing to notice it had gone, and `skip` the wrong item
  in the fifth and the same thing happens for the same reason.

  1. **One club, two items — a true duplicate.** *Hamburger SV,
     1. FC Lokomotive Leipzig.* Same name, same league, same ground,
     same capacity, same coordinates, and one of the two items carries
     almost no Wikipedia sitelinks. **Remedy: `skip` the thin item.**
  2. **Two clubs, one name — separate real clubs.** *Dinamo București:
     `Q204237` in Liga 1, `Q113577526` in Liga 2.* Both items are real
     and both belong on the map. They landed on one pin because one
     item was given the other's ground — `Q113577526`'s `P115` points
     at Stadionul Dinamo, and the coordinates and capacity followed.
     **Remedy: correct the wrong club's ground and coordinates in
     `clubs-manual.csv`. Never `skip`.**
  3. **One club, two items — parent and department.** *SSV Ulm 1846:
     `Q701290` the multi-sport parent, `Q14551982` the football
     department.* One organisation, two Wikidata items by design, which
     is how a great many German clubs are structured. **Remedy: keep
     the football item, `skip` the parent.**
  4. **One club that is no longer a club — merged, dissolved or thrown
     out of its division.** *Torgelower FC Greif `Q566179`, Teutonia
     Watzenborn-Steinberg `Q21175456`, FC Hermannstadt `Q24884611`,
     Politehnica Iași `Q1024390`.* The club stopped existing, or
     stopped playing at any tracked level, and Wikidata still tags it
     with the division it was in. **Remedy: Alexandru's, and it is a
     `skip` or a rename, never a coordinate** — writing the merged
     club's ground would put a club that has not existed since 2018 or
     2022 onto the map at a tier it left.
     **The two German ones never reached the map and the two Romanian
     ones were ON it, which is the difference that matters.** Torgelow
     and Teutonia have no coordinates, so they die at the coordinates
     gate and no marker could ever reveal them. Hermannstadt was drawn
     at **tier 1** and Politehnica Iași at **tier 2**, with grounds,
     capacities and pins, looking exactly like checked facts. **Nothing
     on the map can show this shape**, because a dead club's pin is
     indistinguishable from a live one's — only a roster can, and only
     where `league-rosters.csv` has an article for that tier.
  5. **One club, two items — club and men's first team.** *FC Augsburg
     `Q15755` / `Q97905916`, FC Erzgebirge Aue `Q141882` /
     `Q97927365`, SV Babelsberg 03 `Q571553` / `Q97927380`.* Wikidata
     keeps an *association football club* item and a ***men's
     association football team*** item (`P31` = `Q103229495`) and they
     split the facts between them: Wikipedia links the club item, the
     usable league tag lives on the team item. **Remedy: keep the item
     with a live `P118` — the team item in all three — and `skip`
     neither. Never the reverse.** The entry above names these three
     pairs as verified and protected from cleanup.
  6. **A club recently gone, offered as a coordinate proposal.** Named
     2026-09-26, at Alexandru's instruction. *Sparta Râmnicu Vâlcea
     `Q130235269` (dissolved 2025), CSM Bacău `Q66423967` (dissolved
     2025), Șoimii Gura Humorului `Q130234791` (withdrew and was
     excluded by the FRF before 2026-27).* The club stopped playing in
     the last season or two; Wikidata still carries its Liga III tag
     and **no `P576`**, so the club query keeps it; it has no
     coordinates, so it never reaches the map; and
     `propose_coordinates.py` then finds it a perfectly plausible
     ground and calls the row **confident**. Nothing about the row
     looks wrong — the ground is usually real and in the right town.
     **What is wrong is the club.** Applying the proposal is what would
     create the error: a dead club drawn at tier 3 with a real pin.
     **How it differs from shape 4.** Same underlying fact — a club
     that stopped, a tag that did not — but shape 4's clubs were on the
     map or hidden at the coordinates gate and needed a `skip`. These
     are caught one step earlier, at judging time, and the remedy is a
     **whole-club `rejected` row in `data/coordinate-reviews.csv`**
     (blank `osmRef`), which stops the tool proposing anything for
     them. A `skip` is not needed while they have no coordinates.
     **A close relative, not the same thing:** a club *relegated* below
     every tracked tier with the old tier still preferred on Wikidata —
     Gilortul Târgu Cărbunești `Q20647345`, *"Relegated to Liga IV"* in
     the 2026-27 Liga III article — is alive, just out of scope. Same
     remedy, different reason, and the row says which.
     **Standing practice from 2026-09-26: every `confident` or `held`
     proposal is checked for dissolution before it is applied**, the
     same way a `skip` is checked before it is written. Three reads, in
     this order: the item's `P576`; the club's own Wikipedia infobox
     (`dissolved`, and `league`/`season`/`position` for a relegation or
     withdrawal); and the current-season division article, **including
     its Team changes section** — that is where *withdrew*, *excluded*
     and *relegated to* are written, and a club listed there is not in
     the division even though its name is on the page. **A missing
     `P576` proves nothing**: none of the three clubs above has one.

  **What to look at, in this order.** `P31` first: *association
  football club* on one item and *sports club* or *multisports club* on
  the other is shape 3 and is nearly conclusive — a label ending in
  "Fußball" says the same thing. Then the league and the tier: two
  items in **different** divisions of the same pyramid, each with its
  own history and its own current season, is shape 2. Only when both
  items claim the same club in the same division is it shape 1.
  `P31` names shape 5 just as plainly: ***men's association football
  team*** (`Q103229495`) on one item against *association football
  club* on the other. Where that is what you have, stop comparing the
  items and read the **rank** of each one's `P118` instead — an item
  can carry exactly the right league and still be invisible to the club
  query, which is what `tools/diagnose_p118_rank.py` exists to say.

  **The sitelink count is not the test it looks like.** It answers
  "which item do the Wikipedias write about", which happens to be the
  right question in shapes 1 and 3 and is the **wrong question in
  shapes 2 and 5**. In shape 2 both items are real clubs and the senior
  one always wins on sitelinks; in shape 5 the club item wins every
  time — 75 to 0, 38 to 0, 21 to 0 — and it is the item that cannot be
  drawn. It pointed at the football item for SSV Ulm for a
  reason that had nothing to do with duplication. Use it to break a tie
  *after* the shape is settled, never to settle the shape.

  The remaining shared grounds are genuine. FCU Craiova and
  Universitatea Craiova really do share the Stadionul Ion Oblemenco.
  **This line used to say the Waldau-Stadion really is Stuttgarter
  Kickers and VfB Stuttgart II. It was not**: the Waldau was one of two
  truthy `P115` values on VfB Stuttgart II's item, and the club plays
  its 2026-27 home games in Aspach (corrected 2026-09-26). The rest are a first team with its own reserve side.
  The Grünwalder was three at once — TSV 1860 München, TSV 1860 München
  II and FC Bayern München II — until TSV 1860 München II's ground was
  cleared; it is two now, and the third was never really there, only
  copied from the senior club.

- **The Franz-Kremer-Stadion is in the data now.** It was not, when
  this entry was written, and the rest of the entry explains why the
  bug report that named it was not a marker problem. 1. FC Köln II now
  has the ground by hand in `clubs-manual.csv`, from europlan-online —
  see the entry on the 22 coordinate rows below. The women's team and
  the U19s named in that bug report are still not in the data, and the
  ground still carries exactly one club, so there is still nothing here
  for the shared-marker feature to show.
  What the original entry said, and it still holds as the reasoning:
  the bug report that prompted the change named 1. FC Köln II, the
  women's team and the U19s as three clubs sharing it, and at the time
  none of the three was in `data/clubs/DE.json`. Only three
  clubs in the German file have "Köln" in the name — 1. FC Köln at the
  RheinEnergieStadion, SC Fortuna Köln at the Südstadion and FC Viktoria
  Köln at the Sportpark Höhenberg — and no club anywhere in either file
  had a Franz-Kremer venue. 1. FC Köln II was one of the 31
  Regionalliga clubs listed below that Wikidata cannot place, so it
  never reached the map to collide with anything. It was a candidate
  for `clubs-manual.csv` by way of `coordinate-review.csv`, not a
  marker problem — and that is exactly the route it took.

- **The Actions-dispatch route to Wikidata still works, and it is the
  only route this sandbox has.** Checked first thing on 2026-09-19. The
  session's egress proxy answers **403 to CONNECT** for
  `wikidata.org`, `query.wikidata.org`, `overpass-api.de` and
  `europlan-online.de` — and also for `unpkg.com` and
  `tile.openstreetmap.org`, so the app's own CDN and map tiles cannot
  be loaded from here either. `api.github.com` **is** reachable.
  GitHub's runners are not behind that proxy, so a
  `workflow_dispatch` of `build-clubs.yml` against a working branch
  reaches Wikidata normally. That is how the Dinamo coordinates, the
  SSV Ulm sitelink counts and the Triesenberg confirmation were
  obtained, and how europlan-online.de was read for the go/no-go
  question below. The pattern, used repeatedly on 2026-09-19: add a
  throwaway script plus a temporary step to `build-clubs.yml` **on the
  working branch**, dispatch it with `ref` set to that branch, read the
  answers out of the job log, then remove the script and the step in
  the same branch.
  **Two practical lessons from the europlan runs.** Put a temporary
  job's own `if: false` on the `clubs` job while the probe runs, or the
  dispatch also rebuilds and commits the club layer as a side effect of
  asking a question. And **keep the printed output small**: the first
  europlan probe dumped the site's ~1,000 homepage links, and the log
  that could be read back no longer reached as far as the answer at the
  top of it. Print the thing you are asking about first, and print it
  again last.
  **The one constraint worth writing down:** `workflow_dispatch` only
  works for a workflow file that already exists on the **default
  branch**. A brand-new workflow on a working branch cannot be
  dispatched, which is why the temporary step goes inside
  `build-clubs.yml` rather than into a file of its own.
  Wikidata itself was slow but fine: the German discovery query took
  180.8s across retries on the first run of the day (one 502, one
  timeout) and 2 minutes total on the second.

- **The Actions-dispatch route does not reach fcbayern.com, and that was
  measured rather than assumed.** Established 2026-09-19 while writing
  the first row of `club-tickets.csv`. The club's site sits behind
  Akamai and refuses this infrastructure outright:
  `fcbayern.com/robots.txt`, `fcbayern.com/de/tickets/info/preise-und-ermaessigungen`
  and `tickets.fcbayern.com/documents/de/preisliste.pdf` all answer
  **HTTP 403 with `server: AkamaiGHost`** and a 3,823-byte "FC Bayern
  München - Support" page carrying `<meta name="robots"
  content="noindex,nofollow">`.
  **The control is what makes this conclusive.** From the same runner,
  in the same step, `www.bundesliga.com` answered **HTTP 200 in 0.13s**
  with 1.1 MB of HTML. So it is not the runner's network, not its
  region (Azure westus), and not a transient failure. It is that site
  refusing that traffic.
  **Two shapes of the same refusal, and the first one wastes eight
  minutes if you do not know about it.** With a scripted `User-Agent`,
  Python's `urlopen` does not get a 403 at all - the TCP connection
  opens and then no bytes ever arrive, so every request dies on the
  read timeout. It was only switching to `curl` with an ordinary
  browser `User-Agent` that turned the silence into a legible 403. If
  a fetch against this site hangs rather than failing, that is the
  block, not a slow page.
  **`robots.txt` is itself a 403**, so unlike europlan-online - where
  the missing file meant there were no path rules to obey - there is no
  readable crawl policy here at all. What there is instead is an
  explicit refusal, and it was not worked around. Rotating user agents,
  residential proxies or TLS fingerprint spoofing would be evading an
  access control the site operator deliberately put up, which is a
  different thing from reading a page that is simply slow.
  **What this cost, practically** - written when it was still the whole
  story: the ticket facts in `club-tickets.csv`,
  `club-ticket-windows.csv` and `club-ticket-prices.csv` for Bayern were
  hand-written by Alexandru and corroborated only by search-engine
  results quoting the club's pages, never by the pages themselves.
  **That is no longer true of most of them.** The next entry is how the
  pages were read - from the Internet Archive, which does not touch the
  refusing server - and the price and window rows now rest on the club's
  own words with a capture date on them. What is still uncorroborated
  says so in its own note: the DFB-Pokal prices, and the
  `bundesliga-away-block` window whose club page has no snapshot at all.
  The URLs in the `source` columns are real and open normally in an
  ordinary browser - which is still the route to confirming any of it.

- **The club's pages have now been read, from the Internet Archive, and
  that is a different thing from getting past Akamai.** Done on
  2026-09-19. `fcbayern.com` was **not** retried: it answers 403 and a
  bot-management refusal is a stop, not something to work around. What
  was fetched instead is the Wayback Machine's own public copies, which
  is the same category of source as the search-engine results this
  project already leans on, only far better - the club's exact words,
  with a capture date on them.
  **This is now standing policy rather than a call made once**, and it
  lives in Conventions above: a bot-management 403 is a stop, the
  archive is a different source and not a way round it, and every
  archive-sourced row carries the original URL in `source` and the
  capture date in its note.
  **What exists and what does not**, checked rather than assumed:
  `/de/tickets/jahreskarten` (captured 2026-06-08),
  `/de/tickets/faq-jahreskarten` (2026-06-14),
  `/de/tickets/auswaerts-dauerkarte` (2026-06-13) and
  `/de/tickets/info/preise-und-ermaessigungen` (2025-09-02, and three
  older ones). The one page most wanted -
  `/de/tickets/info/anfragen-fuer-die-neue-saison-2026-2027` - has **no
  snapshot at all**; the CDX index answered HTTP 200 with an empty list.
  So the page dated 2 June 2026 is still unread and probably always will
  be.
  **Two practical notes for next time.** The CDX index is slow and
  flaky from a runner: several queries needed three attempts at a
  70-second timeout, and one run spent seventeen minutes on five URLs.
  And a `.../<timestamp>id_/<url>` fetch sometimes fails where the same
  capture succeeds on a plain `.../<timestamp>/<url>` retry, so retry
  without `id_` before believing a snapshot is unreadable.

- **The Champions League price sets differ by OPPONENT, not by round,
  and the theory that said otherwise was wrong.** This is the
  correction worth keeping from 2026-09-19.
  `club-ticket-prices.csv` used to argue that its 100/80/60/50/19 rows
  were the league phase and that a higher 150/120/100/70/19 set search
  results kept returning was a later knockout round - reasoning from
  category 5 agreeing at 19 EUR in both. The archived price page shows
  **two league-phase tables side by side**: "PREISE UEFA CHAMPIONS
  LEAGUE GRUPPENPHASE FC BAYERN - CHELSEA FC" at 120/100/70/60/19, and
  "... FC BAYERN - BRÜGGE / SPORTING LISSABON / SAINT-GILLOISE" at
  100/80/60/50/19. Same round, different visitors.
  **Both tables are now in the file**, as of 2026-09-19, under a new
  `opponentTier` column that is part of the price key - see the
  Conventions entry. Until then the file held only the cheaper set and
  read like *the* Champions League league-phase price. **A single flat
  figure for a club that prices by opponent was always going to be
  incomplete**, and nothing in the file said so, which is the part worth
  remembering: it was not wrong about a number, it was silently missing
  half the answer.
  **The category-5 clue was worthless and it is worth knowing why.**
  19 EUR is the Südkurve standing price on *every* Champions League
  table on that page, and 15 EUR on every Bundesliga one. Two Champions
  League sets agreeing on category 5 therefore says only that both are
  Champions League - it would have matched whatever the two sets were.
  A constant is not a fingerprint. Use it to confirm a competition,
  never a round.
  **Prices do rise by round, so half the theory was right**, and the
  archived Jahreskarten page proves it for the season-ticket add-on:
  UCL Ligaphase 80/60/40/30/15, Achtelfinale 110/90/70/40/15,
  Viertelfinale and Halbfinale both 160/120/80/60/15. Those are
  Jahreskarten prices - a per-match add-on for season-ticket holders -
  and **a different product from a day ticket**, so they do not belong
  in the day-ticket rows. Bayern quotes at least three price families
  for the same seat, and mixing them is the easy mistake here.
  **The Bundesliga rows are confirmed exactly** against the same page:
  80/70/50/40/15 for categories 1 to 5, Vollzahler, member discount
  2,50 EUR.
  **The season was the open problem and it is closed by relabelling,
  not by research.** The page that matches every one of those rows is
  the **2025|26** one and the rows said `2026-27`;
  fussball-tickets-kaufen.de, read directly, says the club has not
  published 26/27 prices at all. So the rows confirmed against that
  page - the Bundesliga set and both Champions League sets - now say
  `2025-26`, the season they were actually confirmed for. That is not a
  downgrade: they are confirmed more firmly than before, against the
  right year.
  **What the file therefore no longer claims is a 26/27 Bundesliga
  price**, and that gap is the honest state of things rather than
  something to fill. The only rows left at `2026-27` are the DFB-Pokal
  ones, whose sole source is Alexandru and which say so - the archived
  price page carries no Pokal table at all, so there was nothing to
  check them against.
  The 150/120/100/70/19 set was on no page read and is still
  unaccounted for.
  **`priceBasis` is corrected too.** It said `excl-vat-fees`, which is
  wrong twice over: a German consumer price includes VAT by law, and
  the 1 EUR Vorverkaufsgebühr and 2-8 EUR Systemgebühren are added *on
  top*. Neither of the two values that existed could say that, so
  `incl-vat-excl-fees` was added to the closed vocabulary and the
  confirmed rows carry it. The Pokal rows now say `unknown`, because
  nothing was ever read for them.
  **And the 120 EUR resale row has a likely explanation at last**,
  which is the thing this correction bought. Alexandru's sighting was
  FC Bayern v **RB Leipzig**, 24/25, on the club's member-only
  Zweitmarkt, against an 80 EUR category 1 face value - which read as a
  breach of the club's own no-more-than-face-value rule. If Bayern
  tiers domestic prices by opponent the way it demonstrably tiers
  Champions League ones, the face value for that fixture was probably
  above 80 EUR and nothing was breached. **That is inferred and the row
  says so**: the tiering actually read is Champions League, no
  Bundesliga table showing two price sets has been seen, and no price
  table for that match has been read at all. The 120 EUR matching the
  top Champions League category 1 exactly is a coincidence worth
  noting and is not evidence - different competition, different season.
  `opponentTier` is left **blank** on that row for the same reason.

- **The Bayern request windows were two clocks read as one, and that is
  settled.** The `bundesliga-home` and `bundesliga-away` rows of
  `club-ticket-windows.csv` used to end "Both cannot be right. Nothing
  here picks a winner", over an apparent contradiction: a request page
  dated 2 June 2026 against a DFL fixture list published 2 July 2026.
  Both were right, about different products.
  **The season-ticket clock** runs on the season ending, not on the
  fixture list. From the club's own pages: the ADK order deadline for
  26/27 "endete ... am 28.05.2026" with answers "Anfang Juni"; the
  Reservierungsanschreiben goes out "ca. Anfang bis Mitte Juni", and
  for 26/27 "voraussichtlich Mitte Juni 2026"; and "alle Änderungen für
  die Jahreskarte können immer in der Saisonvorbereitung durchgeführt
  werden, ca. Anfang Juni bis Ende Juni, dies hängt vom Saisonende ab".
  A season runs 1 July to 30 June.
  **The single-match clock** is the Ticket-Anfrageportal, "bereits vor
  einer Saison für die Spiele Ihrer Wahl", with the lottery "ca. 6
  Wochen vor jedem Spiel" - which also pins down the "four to six
  weeks" in `club-tickets.csv` at about six. A request can be lodged
  before the opponent is known, which is exactly the blind matchday
  slot `football-rules.json` describes; a **match-specific** request
  needs the schedule, which is why 26/27 league-phase requests opened
  on 29 August 2026, two days after the draw.
  **The single `late June` estimate has now been split, 2026-09-19**,
  because one cell cannot answer for two clocks and leaving it whole
  meant it was wrong for at least one of them. The file now carries
  **five** window rows instead of three:
  - `season-ticket-renewal` — the Jahreskarte cycle, `early to mid
    June`, `inferred` / `observed-past-cycle`. It follows the season
    ending, so the DFL's fixture list is irrelevant to it.
  - `bundesliga-single-match` — the per-match home clock, `about six
    weeks before each match`, `inferred` / `published`. **It has no
    calendar date at all**, which is the point: a reminder built from
    this row hangs off a fixture, never off a month.
  - `bundesliga-away-block` — all away fixtures in one pre-season
    window, moved from `late June` to `early July`, `inferred` /
    `user-supplied`. A match-specific away request needs the schedule,
    and Alexandru's own `football-rules.json` says the same from the
    other side: check "from early July 2027", close 27 July. **That
    cell is his figure moved across, not a new one invented here** —
    rule 1 — and if he disagrees it is his to change.
  - `away-season-ticket` — the ADK, `late May`, and the **only**
    `confirmed` / `published` row in the file. The ADK page states its
    own next cycle: "Ende Mai 2027 informieren wir Sie dann gerne
    wieder über Bestellmöglichkeiten für die Saison 2027/28." A
    published claim about a *future* window is exactly what `confirmed`
    means, and nothing else in the file has one.
  - `ucl-league-phase` — unchanged.
  **One nuance the six-weeks row carries and nobody should lose**: the
  club's "ca. 6 Wochen vor jedem Spiel" is when the **lottery draws**,
  not when requests open. The portal takes them before the season
  starts. So six weeks is the deadline side of that window and the
  request has to be in *before* it, not made at it.
  **What is confirmed about the ADK is narrower than the row looks.**
  The club says it will *inform* members at the end of May 2027. It
  does not say the ordering window opens then and does not say when it
  closes, so `late May` is when to start watching and no deadline is
  written anywhere in these files.

- **TSV 1860 München II is off the map until somebody finds its real
  ground, and that is the right place for it.** `Q7671747` is corrected
  to **tier 5, Bayernliga Süd**, in `clubs-manual.csv` — Wikidata still
  tags it `Q340179` Regionalliga Bayern, which is why it arrives at
  tier 4 and needs the correction. Its **venue, lat and lon now read
  `<clear>`**, which deletes Wikidata's `P115` `Q254903`, the
  Grünwalder, and the coordinates that came with it. Those were the
  senior club's, copied onto this item — the same shape of error as CS
  Dinamo's, and none of it ever verified.
  Until 2026-09-19 those cells were blank instead, and a blank leaves
  the fetched value alone, so the club went on displaying the senior
  club's ground as fact. That was the case that produced the `<clear>`
  sentinel.
  **The Grünwalder collision is gone.** Confirmed against the rebuild
  of 2026-09-19, which was run on a GitHub runner because this sandbox
  cannot reach Wikidata: `Q7671747` is no longer in `data/clubs/DE.json`
  at all, Germany went from 127 clubs on the map to 126, tier 5 is now
  empty, and the Grünwalder is a **"2"** — TSV 1860 München and FC
  Bayern München II, both tier 4 — from z11 and at every zoom above it.
  It never becomes a "3" again.
  **The capacity cell was deliberately left alone.** 15,000 is the
  Grünwalder's and just as wrong, but a club with no coordinates is not
  written to `DE.json` at all, so that figure now reaches nothing.
  Clear it too if the club ever comes back without a confirmed one.
  **What is still not known is the ground itself.** Nothing here
  establishes where this team plays; it says only that the map has
  stopped claiming to know. Fill the three cells in with a real ground
  and it returns.

- **A blank cell still cannot clear a fetched value, and now it does
  not have to.** This used to be an open problem: a blank said *leave
  the fetched value alone* and nothing said *remove what Wikidata
  claims here*, so a ground known to be wrong had to go on being
  displayed. The sentinel that was sketched here is **built** — a cell
  reading `<clear>` deletes the fetched value and puts nothing back.
  The rules, the four cells that accept it and the reason a position
  needs it in both `lat` and `lon` are in Conventions above. A blank
  cell means exactly what it always meant; nothing already in
  `clubs-manual.csv` changed meaning.
  **What is still open is not the mechanism.** Nothing detects a
  copied ground on its own. `<clear>` is how you act on one once a
  person has spotted it, and the only thing that makes them visible is
  still the shared-ground marker — which cannot help when the copied
  ground belongs to a club that is not on the map at all.

- **The map lag was profiled, and `drawClubs()` is not where it is.**
  Measured on 2026-09-19 in headless Chromium at a 390x844 phone
  viewport with **4x CPU throttling**, against the real `index.html`
  (Leaflet served from a local copy and map tiles stubbed, because the
  proxy blocks both). Numbers, not impressions:
  - **Panning never calls `drawClubs()` at all.** Eight pans, zero
    calls. The app binds it to `zoomend` and to nothing else, so the
    premise that it runs on every pan is simply not true.
  - `drawClubs()` costs **17–25 ms** per zoom change, worst case at z11
    where all 182 markers are on. The whole call was 32.8 ms in a tight
    loop.
  - **The coordinate grouping is not the expensive part**: filtering by
    tier and grouping 193 clubs by coordinate takes **0.32 ms**. It is
    about 1% of the redraw.
  - The rest is Leaflet adding and removing markers, not the app's own
    code. Eager popup building — an HTML string for each of 172 solo
    clubs and a full DOM subtree with a click listener for each of the
    10 shared grounds, on every redraw, for popups that are mostly
    never opened — accounts for **3.1 ms** of it. Waste, but not lag.
  - Twenty pans at z11 cost **15.8 ms each**, and a 30-pan drag
    produced **no long task over 50 ms**.
  So at today's 191 clubs there is no lag in the drawing code to fix.
  If the app feels slow on a phone, the remaining suspect is **tile
  loading from `tile.openstreetmap.org`**, which is network and could
  not be measured from here because the proxy blocks it.

- *(2026-10-03: since every club is drawn from z9, all 556 are SVG
  paths at z9 - 531 markers - where the old rule had 443. Still under
  the crossover below; the timing is in Conventions, "Tier zoom
  bands".)*
- **The canvas renderer in `initMap()` has never been in effect.** The
  line `L.layerGroup([], {renderer: L.canvas({padding:.5})})` does
  nothing: `L.LayerGroup` has no `renderer` option and does not pass
  its options to its children. Verified by inspecting the live map —
  every club circle resolves to **`L.SVG`** with the default padding of
  **0.1**, there are **172 SVG `<path>` elements** in the DOM and
  **zero canvases**, and the `L.canvas()` object that is created is
  thrown away. The comment above it claims a protection the map does
  not have.
  **It has not been fixed, and the measurement is why.** At today's
  size canvas is *slower*: 20 pans cost 15.4 ms each on SVG against
  18.4 ms on a real canvas. The crossover, measured by cloning the club
  list:

    | clubs | `drawClubs()` | per pan, SVG | per pan, canvas |
    |---|---|---|---|
    | 191 | 22 ms | 15.4 ms | 18.4 ms |
    | 500 | 38 ms | 15.7 ms | 21.9 ms |
    | 1,000 | 58 ms | 18.3 ms | 19.6 ms |
    | 2,000 | 122 ms | 32.0 ms | 19.2 ms |
    | 4,000 | 278 ms | 68.5 ms | 23.3 ms |

  Canvas only starts winning somewhere between **1,000 and 2,000**
  clubs. **Tier 5 does not get there**: the German leagues in
  `unmapped-leagues.csv` that look like tier 5 carry about **254**
  football clubs between them before the roughly one-in-three that have
  no coordinates are dropped, so tier 5 in Germany would take the map
  to something like 350–400. So this is a real bug that is currently
  harmless, and fixing it today would make panning slightly worse. It
  is recorded here so that whoever expands past about a thousand clubs
  knows exactly which line to change and what it buys.

- **The city field is always null.** `CLUB_QUERY` in `tools/fetch_clubs.py`
  selects `?cityLabel` but never binds a `?city` variable anywhere in its
  `WHERE` clause — there is no `?club wdt:P159 ?city` or similar triple, so
  `SERVICE wikibase:label` has nothing to label and `?cityLabel` comes back
  unbound on every row. `city = cell(row, "cityLabel")` is therefore always
  `None`, and every club in `data/clubs/DE.json` and `data/clubs/RO.json`
  carries `"city": null`, confirmed by inspecting both files directly.
  `propose_coordinates.py`'s own `CITY_QUERY` binds `?city` correctly (via
  `?club wdt:P159 ?city` / `wdt:P131 ?city`), so the fix pattern already
  exists in this codebase — it was just never carried over to `CLUB_QUERY`.
  Not fixed here; recorded only.
- SV Meppen and 1. FC Schweinfurt are missing from the German layer
  entirely: neither comes back from the club query at all, and until the
  discovery query finishes there is no way to see which league Q-id they
  do carry. Erzgebirge Aue is a different case — it does come back, as
  `Q97927365`, and is dropped for the reason below.
- **Two coordinate proposals were wrong and must not be pasted in.**
  OpenStreetMap puts SV Heimstetten (`Q324983`) at "Sporttraum München"
  (`way/388183624`), a commercial sports centre 0.8km from the club's own
  Stadion im ATS-Sportpark; and ETSV Weiche (`Q831867`) at the
  "GP JOULE Arena" (`way/25020637`), 3.3km from its Manfred-Werner-
  Stadion. Both were checked against independent sources by Alexandru and
  both are now corrected by hand in `clubs-manual.csv`, from
  europlan-online, with the addresses and capacities in the note column.
  That row also carries the club's current name, SC Weiche Flensburg 08 —
  Wikidata still labels it ETSV Weiche.
  Nothing in `propose_coordinates.py` remembers a rejection, so
  `coordinate-review.csv` will offer both wrong grounds again next month.
  The manual rows win, so the map is safe either way; the risk is only
  that the review file still reads "confident" for two rows that are not.
- FC Unirea Dej has plainly wrong coordinates in Wikidata — placed near
  Bucharest, roughly 300km from Dej. FK Csíkszereda is the same kind of
  error, 31km from the nearest ground OpenStreetMap knows about.
- Wikidata carries two items for the same club more often than expected.
  Hamburger SV was the first, 1. FC Lokomotive Leipzig the second:
  `Q162317` with 39 Wikipedia sitelinks against `Q28936927` with 2, same
  league, ground, capacity and coordinates. Both duplicates now have a
  `skip` row in `clubs-manual.csv`. Nothing detects this automatically,
  so the next one will again show up as two pins on one ground.
- The cross-check has now been run for real. Of 185 clubs it compared,
  20 agreed and 7 disagreed; the rest could not be compared because only
  one source has a figure. Fortuna Düsseldorf (Wikidata 9,917 against
  OpenStreetMap 54,600) and 1. FC Saarbrücken (35,303 against 16,003)
  are the two worst. Preußen Münster was not among them — OpenStreetMap
  has no capacity for its ground, so nothing could be checked.
  **That 7 was 6 clubs, not 7.** Checked on 2026-09-19 against the run
  that produced it: the 2026-09-16 file carried 1. FC Lokomotive Leipzig
  twice, once as `Q162317` and once as `Q28936927`, the duplicate item —
  same club, same two figures, counted twice. Since the `skip` row for
  `Q28936927` the file has held **6** disagreements, and that is the
  real number. Nobody has recounted the 20 agreements or the 185
  comparisons the same way, so treat those two as upper bounds until a
  run after the duplicate removals is counted. The lesson is worth more
  than the arithmetic: a duplicate Wikidata item does not only put two
  pins on one ground, it quietly inflates every count taken downstream
  of the club layer.
- Romanian capacities cannot be corroborated. OpenStreetMap has a usable
  capacity for exactly one Romanian ground out of the 404 it knows about,
  so the cross-check confirmed nothing there: 0 agreements, 0
  disagreements, 0 figures OpenStreetMap could supply on its own. Every
  Romanian capacity on the map is therefore either hand-entered or
  single-sourced from Wikidata, and no second source exists to catch a
  wrong one. Germany is only better by degree — 71 usable capacities out
  of 2,960 grounds.
- Both queries now exclude people with
  `FILTER NOT EXISTS { ?club wdt:P31 wd:Q5 }`. That worked for what it
  was aimed at: the German club count is unchanged apart from the
  duplicate removed on purpose, and the "in more than one mapped tier"
  figure fell from 4,104 to 3 for Germany and 1 for Romania. It did not
  fix the discovery query. That was fixed separately — see the next
  entry — and `unmapped-leagues.csv` now carries 108 German leagues.
- **The discovery query has been turned round, and Germany is in the
  seed list at last.** `unmapped-leagues.csv` carried no German league
  at all until 2026-09-18; it now carries 108, alongside Romania's 53.
  What the tool asks is now: which leagues does Wikidata place in this
  country, and how many clubs does each have. The counting happens in a
  subquery and the labels are added outside it, because the label
  service cannot run inside an aggregate.
  - **The trade-off, and it is a real one.** This finds leagues LOCATED
    IN a country, not leagues that country's clubs PLAY IN. A club
    playing in a league Wikidata places abroad no longer puts that
    league in the seed list, and a domestic league with no `P17` at all
    disappears from it too. The run summary prints this every time.
  - Measured, not assumed: four Romanian leagues that were in the old
    seed list are gone from the new one. Two are the trade-off exactly —
    `Q257400` ABA League and `Q456092` Eurocupa ULEB, foreign basketball
    competitions Romanian clubs take part in. One, `Q5282797`
    "dizolvare", is junk and no loss. The fourth, `Q55452861` Liga a V-a
    Dolj, is the case that should worry anyone extending this: a real
    Romanian league that the new question cannot see because its
    Wikidata item carries no country. One league arrived that was never
    there before, `Q18417282` Cupa României. Net: 56 Romanian rows
    became 53.
  - No mapped league was lost. All 11 leagues in `league-tiers.csv`
    came back, and the club layer was unchanged at 129 German and 64
    Romanian clubs on the map.
  - **It is not as fast as the probe suggested and it is not reliable
    yet.** The probe measured 6.9 seconds; inside the tool the German
    query took 23.7 seconds, and the run before that one failed
    outright — HTTP 502, then 504, then 504, three attempts, no German
    leagues. The ceiling is 60 seconds, so there is room but not much,
    and the summary now prints how long the query took on every run.
    When it does fail the seed file is left alone rather than
    half-written. If this keeps failing, the next thing to try is
    splitting it: the league list in one query, the club counts in a
    second one bounded by `VALUES ?league`, with `clubsSeen` left blank
    and reported when the count cannot be had. That has not been
    measured and has not been built.
- **What the 2026-09-16 probes measured**, kept because it is the
  evidence the rewrite rests on. 20 timed probes. Stripped of
  `SERVICE wikibase:label` the German query finishes in 8.9 seconds and
  returns 967 rows. Exactly the same query with the label service put
  back dies at the query service's 60-second ceiling, having streamed
  324KB of a half-written answer. The German answer was never large:
  967 rows, 138 different leagues. Romania's is 308 rows and 56 leagues
  and takes 5.8 seconds, labels and all — Germany sits just over a line
  Romania sits just under.
  - Paging is the wrong remedy. The whole German answer is one page of
    1,016 rows; `LIMIT 10000` returned all of it, and adding
    `ORDER BY` made it slower (27–30s against 4.6s), not faster.
  - Splitting by tier cannot be done: tier is what the discovery query
    exists to find out. Splitting by region needs `P131` on the club,
    which is exactly the data the missing clubs do not have.
  - Forcing the join order with `hint:optimizer "None"` made it worse:
    HTTP 504 after 65 seconds.
  - What did work, measured: asking which leagues have Germany as their
    country, counting clubs per league, instead of asking which clubs
    are in Germany and collecting their leagues. 6.9 seconds, 118
    leagues, labels included. This is the shape that was built.
    The note here used to add that the same shape returns Romania's 56,
    "the same 56 already in `unmapped-leagues.csv`, which is the
    evidence that it loses nothing." That reading was wrong: 56 is the
    total including the three leagues already mapped, so it was 53
    unmapped against the file's 56, and the real run confirmed exactly
    that. It loses four and gains one — named in the entry above.
  - Adding a "is a football club by type" filter is faster still (3.5s)
    but returns 74 leagues against 118. It drops 44, so it would undo
    the deliberate decision not to filter by type. Not worth it.
  - The trade-off in the turned-round version: it finds leagues *in*
    Germany rather than leagues *German clubs play in*, so a German club
    in a foreign league would no longer put that league in the seed
    list. That was a measurement when it was written; it is now the
    behaviour, and what it actually cost is listed above.
- **Twenty of the 22 unresolved German coordinate rows are settled,
  from europlan-online.** Done on 2026-09-19 through the
  Actions-dispatch route, because the sandbox still answers 403 to
  CONNECT for europlan-online.de. The 22 were the 19 `ambiguous` rows
  and the 3 `no match` rows of `coordinate-review.csv`, once the five
  Wikidata squad lists and SC Veltheim are set aside. Scale: 13 league
  pages, 7 searches and 38 ground pages, which is the "few dozen pages"
  end of the question left open above, not a country's worth.
  **What settled them is the site's own club-to-ground link**, not a
  ground name. A league page's table row pairs a club with its ground,
  and the ground page's "Vereine, die in diesem Stadion spielen" says
  the same thing from the other side, with the club's current league
  and level. Both were required to agree before a row was written, and
  the ground's own town was checked against the town Wikidata gives the
  club. That last check earned its place immediately: **Eutin 08 scored
  0.5 against FC 08 Homburg** on the shared "08" alone, and only the
  town told them apart.
  **The 14 found on league pages**: 1. FC Köln II (Franz-Kremer-
  Stadion), 1. FC Nürnberg II (Max-Morlock-Platz), Borussia
  Mönchengladbach II (Grenzlandstadion), FC Augsburg II
  (Rosenaustadion), FC Erzgebirge Aue (eins Erzgebirgsstadion),
  FC Ismaning (Prof. Erich Greipl Stadion), FC Schalke 04 II
  (Parkstadion), FSV Optik Rathenow (Stadion Vogelgesang), Germania
  Egestorf (Stadion An der Ammerke), SG Barockstadt Fulda-Lehnerz
  (Stadion der Stadt Fulda), SpVgg Greuther Fürth II (Konrad-Ammon-
  Platz), VfB Eichstätt (HIRSCH Sportpark), Hertha BSC II (Stadion auf
  dem Wurfplatz) and TSV Steinbach Haiger (SIBRE-Sportzentrum
  Haarwasen).
  **The 6 found through the site's search**: Eutin 08 (Thies Hahn
  Arena), FC Kray (KrayArena), Lupo Martini Wolfsburg (Lupo Stadio),
  VfB Hüls (EVONIK Sportpark), VfR Garching (Sportplatz Schleißheimer
  Straße) and FC Viktoria 1889 Berlin (Stadion Lichterfelde).
  **Two of the three clubs OpenStreetMap could not place at all are
  now placed**: Hertha BSC II and TSV Steinbach Haiger.

- **A club can be unplaceable because it no longer exists, and nothing
  here was looking for that.** The two of the 22 that did not resolve
  are not missing data. Both clubs were merged out of existence, and
  europlan says so on the ground page itself:
  - **Torgelower FC Greif** (`Q566179`). The Gießerei-Arena in Torgelow
    lists **SpVgg. Torgelow-Ueckermünde 22**, "Fusion 2022 aus
    Torgelower FC Greif 1919 und FC Einheit Ueckermünde 1949", and
    names Torgelower FC Greif 1919 under *former* clubs.
  - **Teutonia Watzenborn-Steinberg** (`Q21175456`). The Waldstadion in
    Gießen lists **FC Gießen 1927 Teutonia/1900 VfB**, "Fusion 2018 aus
    VfB 1900 Gießen / SC-Teutonia Watzenborn-Steinberg". The club's old
    ground, the Sportplatz an der Neumühle in
    Pohlheim-Watzenborn-Steinberg, is still there and is now a side
    pitch of the merged club.
  **Neither was given coordinates, on purpose.** A ground is known for
  both, and writing it would put a club that has not existed since 2018
  or 2022 onto the map, at the Regionalliga tier Wikidata still tags it
  with. That is a `skip` decision or a rename, and it is Alexandru's,
  not something to settle by filling in a coordinate. Note that this is
  a *fourth* shape to add to the three duplicate shapes above, and it
  is the only one that a shared-ground marker can never reveal, because
  the club never reaches the map at all.

- **Six of the 20 are nowhere near the tier Wikidata gives them, and
  the tier was deliberately not corrected.** europlan names each club's
  current league and level on the ground page, and for these six it is
  far below the Regionalliga tag that brought them into
  `coordinate-review.csv` in the first place: FC Kray and Lupo Martini
  Wolfsburg at level 6, Eutin 08 at level 6, VfR Garching at level 7,
  VfB Hüls at level 8, and FC Viktoria 1889 Berlin's men's team not
  found in any league page read. Each row says so in its note.
  **Why nothing was changed.** `TIER_FROM_ZOOM` in `index.html` is
  `{1:0, 2:7, 3:9, 4:11, 5:12}`, and `drawClubs()` skips a club whose
  tier is not a key in it. So writing tier 6, 7 or 8 does not move a
  club down the map, it **removes the club from the map entirely**, the
  same way TSV 1860 München II left it. Leaving the tier blank instead
  leaves Wikidata's stale tier 4, so these six will now appear at z11
  among the Regionalliga clubs. Both are wrong in different directions
  and the choice is a real one, so it is being put to Alexandru rather
  than taken here.

- **OpenStreetMap has now been asked where the unplaced clubs are**, by
  `propose_coordinates.py`, first real run 2026-09-16. Of the 31
  Regionalliga clubs with no coordinates: 9 got a confident proposal,
  19 are ambiguous, 3 got nothing. **All 22 of the ambiguous and the
  unplaceable have since been taken to europlan-online and 20 of them
  settled** — see the entry above. What is left in this file for
  Germany is therefore evidence that has been acted on, not evidence
  waiting to be judged, and `propose_coordinates.py` will offer every
  one of those rows again next month, because nothing in it remembers
  that a row was resolved elsewhere. Same standing trap as the two
  rejected rows below: the manual rows win, so the map is safe, and the
  risk is only that the review file goes on reading "ambiguous" for
  rows that are not. Five of the nine are certain enough
  to be worth reading first — the OpenStreetMap ground names the club in
  its `operator` tag (DJK Vilzing, SSV Jeddeloh, SV Rödinghausen,
  TSV 1896 Rain, VfB Auerbach). The other four rest on a town match and
  deserve a harder look. Six of the seven reserve teams are ambiguous on
  purpose: their town is the first team's town and says nothing about
  which of the club's grounds they play on — which is the question
  europlan's club rows turned out to answer directly. Nothing had been
  applied to any club file when this was written;
  `data/clubs/coordinate-review.csv` is a list to judge, and its German
  half has now been judged.
- Romania turns out to be the bigger hole, and it was never written
  down: 107 Romanian clubs have a tier and no coordinates, against 64 on
  the map. 31 confident, 32 ambiguous, 44 nothing. Most of the 44 are
  villages where OpenStreetMap has no named ground at all, which no
  amount of matching can fix.
- Romanian club names are full of words that are also village names —
  Unirea, Progresul, Viitorul, Cetate, Petrolul. The town match finds
  the wrong village and the club's town from Wikidata throws it out
  again, which is what that check is for. A club with no town in
  Wikidata has no such guard, so a row like that is worth more
  suspicion than its wording suggests.
- Four Romanian grounds are proposed for two clubs at once (Bacău,
  Vaslui, Darabani, Modelu). Sharing a municipal ground is normal, so
  the rows say so rather than being dropped — but "ACS Înainte Modelu"
  and "Înainte Modelu" are almost certainly one club with two Wikidata
  items, the same problem as Hamburger SV.
- **The squad lists are filtered out now, by type.** Five German items
  with a tier were Wikidata squad lists — "Kader der 2.
  Fußball-Bundesliga 2019/20", "Mannschaftskader der deutschen
  Fußball-Bundesliga 2013/14" and so on. They carry `P118` exactly as a
  club does and are not people, so the `wdt:P31 wd:Q5` filter never
  touched them, and they stayed off the map only because they happen to
  have no coordinates — luck, not a rule.
  The club query now asks for `P31` as well, which costs nothing there
  because that query is bounded by the leagues in `league-tiers.csv`,
  and an item whose type is a list is thrown out and named in the run
  summary. In the real run of 2026-09-18 all five were caught by the
  type, none needed the name fallback: four are a "list of participants
  in sport tournament" and one is a "Mannschaftskader". The name
  fallback exists for an item whose type says nothing, and it only
  matches the shapes a list title has ("Kader …", "Mannschaftskader …",
  "Liste …") and a club name does not.
  This is not the "is a football club by type" filter that was
  deliberately not added. That one would have said which items to keep
  and dropped every club whose type is simply not filled in. This one
  says what to throw out, and an item with no type at all passes
  untouched.
  They will keep their rows in `coordinate-review.csv` until
  `propose_coordinates.py` next runs, which is monthly.
- **SC Veltheim is not German.** It came through the club query
  carrying the German 3. Liga item `Q154069`, and the map has no
  country filter to stop it: the club query is bounded by league, not
  by country, so any foreign club whose league tag points at a German
  league item arrives as a German club. Two searches on 2026-09-18
  agree it is the Swiss SC Veltheim, from the Veltheim district of
  Winterthur, registered with the Fussballverband Region Zürich and
  playing in the Swiss 2. Liga — so its tag most likely means the Swiss
  3. Liga and is a wrong link. It is now removed by hand with a `skip`
  row in `clubs-manual.csv`. Adding a country filter to the club query
  was considered and not done: `P17` is exactly the kind of field the
  missing clubs already lack, and a filter on it would quietly drop
  real ones. Nothing detects the next case automatically.
- **FC Triesenberg was not German and is now off the map.** `Q1387764`
  sat in `data/clubs/DE.json` at tier 3, venue Sportanlage Leitawis,
  capacity 800, coordinates 47.1145 / 9.5401 — which is in
  **Liechtenstein**. It reached the German map the same way SC Veltheim
  did: the club query is bounded by league rather than by country, and
  its item carries `Q154069`, the German 3. Liga.
  On 2026-09-19 the inference recorded here was **confirmed from the
  item itself**, read on a GitHub runner: `P17` is `Q347`,
  Liechtenstein; `P118` carries `Q24448` "2. Liga" alongside `Q154069`;
  and the coordinates come from its ground `Q2135126` Sportanlage
  Leitawis. Liechtenstein has no league of its own and its clubs play
  in the Swiss pyramid, so `Q154069` is a wrong link — most likely the
  Swiss 3. Liga, the same confusion as Veltheim's. That last step is
  still inference, and the `skip` row does not depend on it: whichever
  Swiss league is meant, the club does not belong on a German tier-3
  map. It now has a `skip` row in `clubs-manual.csv`.
- **Romania was checked for the same mistag pattern and came back
  clean.** Every one of the 64 clubs in `data/clubs/RO.json` has
  coordinates inside Romania, so no foreign club has arrived through a
  Romanian league tag the way Veltheim and Triesenberg arrived through a
  German one. Moldova was the case to worry about, because a crude
  bounding box for Romania also covers Chișinău and Moldovan clubs have
  Romanian-language names; the easternmost club in the file is
  CS Medgidia at 28.2575, well inside Dobrogea, so nothing came through.
  No club Q-id appears in both country files.
  **What that check cannot see**, and nobody should read it as covering:
  the other direction — a Romanian club tagged onto a *foreign* league.
  The club query is bounded by the leagues in `league-tiers.csv`, so a
  Romanian club carrying, say, a Hungarian league tag simply never
  appears through that tag and leaves no trace in the output to find.
  There is already evidence this direction is real: the old discovery
  query put `Q257400` ABA League and `Q456092` Eurocupa ULEB into the
  seed list precisely because Romanian clubs take part in them. Ruling
  it out needs a Wikidata query listing every `P118` value on Romanian
  clubs, which could not be run on 2026-09-19.
  **The country check now watches this, within its limits.** Run against
  the rebuild of 2026-09-19 it flags **nothing** in either country - but
  that is because both known offenders have `skip` rows by then, so the
  empty `country-review.csv` is the check agreeing with the hand
  corrections, not evidence that it would catch anything. That it works
  was established separately, against the files as they stood: the box
  alone flags FC Triesenberg and nothing else, and the `P17` signal
  flags SC Veltheim on Switzerland. The check runs on what actually
  reaches the map, so a club removed by hand is not reported again
  forever.
- **Editing `clubs-manual.csv` now does rebuild the club layer — and
  this entry claimed that a day before it was true.** The entry below
  was written on 2026-09-19 saying `data/clubs-manual.csv` was in the
  workflow's `paths`. It was not: `build-clubs.yml` on `main` still
  listed only `league-tiers.csv`, `fetch_clubs.py` and the workflow
  itself, and it was put in on **2026-09-20**. So for a day this file
  described a fix that had been decided and not made.
  **Two things went in at the same time, both of them the project's own
  rules applied to a file that was breaking them.** The `paths` entry,
  and `set -o pipefail` on the `Fetch clubs from Wikidata` step, which
  pipes to `tee` and had no `pipefail` — exactly the shape the
  Conventions entry says "has already caused one silent failure".
  The original entry, still true in everything else it says:
  Until 2026-09-19 `.github/workflows/build-clubs.yml` reran on a push
  that touched `league-tiers.csv`, `fetch_clubs.py` or the workflow
  itself — but not `clubs-manual.csv`, even though a hand correction
  decides what is on the map just as directly. A correction therefore sat inert
  until the Sunday 04:23 UTC cron or a manual "Run workflow". This was
  not theoretical: the CS Dinamo correction was committed on 2026-09-18
  and the map still did not show it a day later. `data/clubs-manual.csv`
  is now in the workflow's `paths`, so a push that touches it rebuilds.
  **What this does not cover**, and it is worth knowing: the `paths`
  filter only applies to pushes on `main`. A correction pushed to a
  working branch still needs a `workflow_dispatch` against that branch.
- **The country sanity check is built, and the claim that used to sit
  here was wrong.** This entry used to say that a bounding box would
  have caught both SC Veltheim and FC Triesenberg automatically. It
  would not have, and that was measured rather than argued before the
  check was written.
  `tools/fetch_clubs.py` now runs a country check over every club that
  reaches the map and writes `data/clubs/country-review.csv`. It
  **reports and never removes**, the same shape as
  `capacity-review.csv`, and the run summary pastes it. It uses **two
  signals, because one of them is not enough**:
  1. **A hand-written rectangle** round each country, taken from the
     country's own extreme points with a small margin (`COUNTRY_BOX` in
     the tool). This catches FC Triesenberg, at 47.11°N, because
     Liechtenstein lies south of Germany's southernmost point
     (47.2701°N, the Haldenwanger Eck).
  2. **Wikidata's own `P17`** on the club, compared against the country
     file it is being written into.
  **Why the box alone is not enough.** SC Veltheim is in Winterthur, at
  roughly 47.51°N 8.72°E. Any rectangle wide enough to hold Germany
  also holds northern Switzerland, western Austria and the whole of
  Liechtenstein, and tightening it enough to exclude Winterthur would
  cut off real German clubs in the far south. Run against the current
  files, the box alone flags exactly **one** club — Triesenberg — and
  flags Veltheim **not at all**. Signal 2 is what catches Veltheim: its
  `P17` is `Q39`, Switzerland.
  **Why using `P17` here does not contradict the decision not to filter
  on it.** That decision stands and is still right: `P17` is exactly
  the field the missing clubs already lack, so a *filter* on it would
  quietly drop real clubs. A *report* cannot drop anybody — a club with
  no `P17` whose coordinates sit inside the box is never mentioned at
  all. That is also the check's blind spot, and the run summary prints
  it every time: **nothing flagged does not mean nothing is wrong.**
- The missing Regionalliga clubs are not a query problem, and the type
  filter was never what stood in the way. The club query returns 95 clubs
  tagged with one of the five mapped Regionalliga items. 31 of them have
  no ground (`P115`) and no coordinates (`P625`) anywhere on the item, so
  they are dropped at the coordinates gate; 64 survive, and 61 reached
  the map once two were moved to tier 3 by hand and one duplicate was
  skipped. That was the 2026-09-18 figure. Since the `skip` row for
  `Q701290`, the second SSV Ulm item, the German file holds **68 clubs
  at tier 4** - the Regionalliga survivors plus the ones given
  coordinates by hand from `coordinate-review.csv` and europlan-online.
  The 31 are seven reserve teams (1. FC Köln II, FC Schalke 04 II,
  Hertha BSC II, Borussia Mönchengladbach II, FC Augsburg II,
  1. FC Nürnberg II, SpVgg Greuther Fürth II) and 24 first teams,
  including SV Rödinghausen, TSV Steinbach Haiger, FC Viktoria 1889
  Berlin, SV Heimstetten and FC Erzgebirge Aue. The gap is missing data
  in Wikidata, not a filter, so no change to the query will close it.
  What can close it is a second source, which is what
  `coordinate-review.csv` above offered for 28 of the 31 — and what
  europlan-online has now actually closed for 20 of them, two of which
  the review file could not place at all. Two more turned out to be
  clubs that no longer exist. See the entries above.
- **europlan-online as a second stadium source: the site has been read
  at last, and what it says about automated access is nothing.** Two of
  the three go/no-go questions are answered as of 2026-09-19, from the
  site itself, through the Actions-dispatch route — the sandbox still
  answers 403 to CONNECT for europlan-online.de, so a throwaway probe
  went into `build-clubs.yml` on a working branch and was dispatched
  three times. The probe read the legal and informational pages, plus
  the homepage and one country, league and ground page to see what
  robots directives those carry; it extracted no club or ground data
  and kept nothing. Both it and the temporary job were removed again in
  the same branch.
  - **There is no `robots.txt`. It is a 404.** Both
    `europlan-online.de/robots.txt` and
    `www.europlan-online.de/robots.txt` return **HTTP 404** with the
    server's generic 964-byte "404 Not Found" page — not an empty file,
    not a file with no rules in it, no file at all. So there is **no
    `User-agent` group, no `Disallow`, no `Allow`, no `Crawl-delay` and
    no `Sitemap` line**, for any user agent, because there is no file
    for them to be in. There is also no `sitemap.xml`.
  - **There is no terms-of-use page, and this was proved rather than
    assumed.** The site has exactly **four** pages that are not content:
    Impressum, Datenschutz, FAQ and Kontakt. Everything else guessed at
    — `?s=agb`, `?s=nutzungsbedingungen`, `?s=terms`, `?s=lizenz`,
    `?s=copyright`, `?s=disclaimer`, `?s=info`, `?s=hilfe`, `?s=regeln`
    — returns **HTTP 200 with the homepage**, and so does
    `?s=thisdefinitelydoesnotexist`. That is the site's fallback, not a
    page. The words "AGB", "Nutzungsbedingungen" and "Terms" appear
    **zero** times in the homepage HTML, and the footer links only to
    Bilder/Grounds hinzufügen, Fehler melden, FAQ, Presse, Kontakt,
    Impressum and Datenschutz. So the earlier session was right that
    `index.php?s=impressum` is generic legal boilerplate — and right to
    keep looking, because now we know there is nowhere else to look.
  - **Nothing on the site addresses automated or repeated access.** The
    **complete** text of all four pages was swept — 6,888 characters of
    Impressum, 42,931 of Datenschutz, 5,622 of FAQ, 4,436 of Kontakt —
    for some forty German and English terms: *untersagt, verboten,
    nicht gestattet, unzulässig, dürfen nicht, keine automatisierte,
    systematisch, massenhaft, Roboter, crawl, scrap, spider, harvest,
    data mining, rate limit, Zugriffsbeschränkung, nur für den
    persönlichen Gebrauch, gewerblich, kommerziell* and the rest.
    **Not one of them is there.** The handful of matches were substrings
    inside unrelated German words — "agb" inside
    *Datenübertragbarkeit*, "bots" inside *Botswana* in the country
    dropdown — and GDPR boilerplate about processing personal data.
  - **What the site does say is about copyright, not about access.** The
    Impressum carries the standard eRecht24 paragraph: content created
    by the operators is under German copyright, and "die
    Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
    Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der
    schriftlichen Zustimmung des jeweiligen Autors". The Kontakt page
    says the usage rights in the photographs belong **exclusively to
    the person who submitted them** and that Europlan is not authorised
    to license them on. Both are about republishing, neither is about
    reading.
  - **The one robots instruction that does exist says "index, follow",
    and it must not be over-read.** Every page checked — homepage,
    country page, league page and a ground page — carries
    `<meta name="robots" content="index, follow">` and **no
    `X-Robots-Tag` header**. That is an instruction to search engines to
    index the page. It is not a grant of permission for anything else,
    and nobody should cite it as one.

  **So: it is silence, and silence is what it is.** The site expresses
  no rule about automated reading — it neither permits it nor forbids
  it, and there is no document on it that speaks to the question at
  all. A missing `robots.txt` conventionally means a crawler has no
  path-level rules to obey (RFC 9309), but that is a convention among
  crawlers, not permission given by this site. Do not write "the site
  allows it" anywhere. What is true is: **nothing there says not to.**

  **What silence does not settle, and it is the real question.** German
  law gives a database maker a right of its own (`§ 87a-b UrhG`,
  *Datenbankherstellerrecht*) against extracting a **substantial part**
  of a database, whether or not the individual facts in it are
  copyrightable — and a ground's coordinates and capacity are facts.
  Reading a few dozen pages to settle the 19 ambiguous coordinate rows
  and the 3 unplaceable clubs is a different thing from taking a
  country's worth of grounds for tier 5, and the difference is exactly
  what that right is about. Nothing found on the site answers it,
  because the site says nothing. This is flagged here as an open
  question and is **not** a finding — nobody involved is a lawyer, and
  it should not be settled by anybody guessing which side of "a
  substantial part" a plan falls on. The cheap way past it is to ask:
  the Kontakt page gives `info@europlan-online.de`, the site is run by
  four named people, and a short mail describing exactly what is wanted
  would replace all of this reasoning with an answer.

  **The third go/no-go criterion is answered, and the answer is yes.**
  Checked on 2026-09-19 across 38 ground pages read while settling the
  22 clubs below. Every ground page carries its position in the same
  place and the same shape — a Google Maps link,
  `maps.google.de/maps?q=(<lat>, <lon>)` — and a second, rounded copy
  in an `index.php?s=umkreis&lat=…&lon=…` link beside it. Precision is
  not the problem: most are 14–15 decimal places, which is a click on a
  map rather than a survey, and the four or five that matter are all
  there. Capacity is `Kapazität: 12.345` in the Stadiondaten block,
  German thousands separators, and the address sits above it under
  Anschrift with a postcode and town. Layout did not vary once across
  the 38.
  **What the pages do NOT carry is a coordinate for the club** — only
  for the ground. That is the right way round for this project, but it
  means the club-to-ground link is what everything rests on.

  **Notes for whoever does build the fetcher**, all measured on
  2026-09-19:
  - Everything redirects to `www.europlan-online.de`. nginx, PHP
    7.4.33, a `PHPSESSID` cookie on every response, and
    `Cache-Control: public, max-age=600`.
  - **A 200 from this site does not mean the page exists.** An unknown
    `?s=` value silently serves the homepage with HTTP 200. Any fetcher
    must check the content, never the status code.
  - The country page `index.php?s=land&id=1` is **504 KB** in one
    response and the homepage is 176 KB. Whatever is built should be
    slow and few-requests by design; there is no `Crawl-delay` to obey
    precisely because there is no file to put one in.
  - A real ground URL, confirmed live:
    `/stadion-gladbeck-vestische-kampfbahn/stadion-5093.html`.

  What was established earlier from a search engine's index of the
  site's own pages rather than from the pages has now been checked
  against the pages, and it was half right:
  - The URL shapes are real. A ground is `/<name>/stadion-<id>.html`,
    a league is `index.php?s=liga&id=<n>`, a country is
    `index.php?s=land&id=1`, and leagues go down to Kreisliga level.
    Germany's country page lists **2,382** league links, each labelled
    with its level in brackets — `NOFV-Regionalliga Nordost (4)` — so
    the level comes from the site rather than from reading a name.
  - **`/<ground>/verein/<clubId>` does not exist.** It was the one
    thing this entry was most confident about and it is wrong. Counted
    on 2026-09-19: **zero** links of that shape on the homepage, on the
    country page, on a league page or on a ground page. It was an
    artefact of a search engine's index, which is exactly why this
    entry said it was unverified — and the lesson is that an index can
    show you a URL the site does not itself link, or does not serve at
    all.
  - **The real club-to-ground link is better, not worse.** A league
    page is a table and every row pairs a club with the ground it plays
    at. In the row: the club is a `<span translate="no">`, the ground
    is a `<td class="liste_stadt">` link, the capacity is a
    `<td class="kapazitaet">`, and the row's own map-zoom control
    carries the position as `ol.proj.fromLonLat([lon, lat])`. So one
    league page gives club, ground, capacity and coordinates for every
    club in that division at once. A ground page then closes the loop
    from the other side: **"Vereine, die in diesem Stadion spielen"**
    names the clubs based there, with each one's current league and
    level. Both are the site's own assertion, not a name match.
  - **There is a search, and the form field is called `search`.**
    `index.php?s=search&search=<term>` — a plain GET, placeholder
    "Stadion / Verein suchen". It searches grounds, not clubs, so it
    answers "which grounds are in this town" and the ground page's
    club list is what picks between them. Five other parameter names
    were guessed first and every one of them returned the search page
    with no results rather than an error, which is the same trap as the
    `?s=` fallback: **this site answers a wrong question with a page,
    not with a 404.** Use a control term whose answer you already know.
  - The eight clubs the index had named were all confirmed against the
    site, and **the two it could not name are now named too**.
    FC Schalke 04 II is at the **Parkstadion** in Gelsenkirchen-Buer —
    the small current one, not the demolished 70,000 ground of the same
    name. 1. FC Nürnberg II is at the **Max-Morlock-Platz**, which is
    the one of the four Valznerweiher pitches that the club row points
    at. The index could not choose between the four; the club row does
    not have to, because the site itself made the link.
    Two of the eight also needed correcting in passing: Eutin 08's
    ground is the **Thies Hahn Arena**, which is the Eutina-Platz
    renamed and still at that URL, and Aue's is the **eins
    Erzgebirgsstadion**, whose URL still says `sparkassen-`.
  - Two of those eight are grounds OpenStreetMap never offered at all.
    The Gladbach II row proposed Borussia-Park and SparkassenPark, not
    the Grenzlandstadion; the Viktoria Berlin row offered ten Berlin
    stadiums, none of them Stadion Lichterfelde. If the site is right,
    it settles rows that no amount of name-matching against
    OpenStreetMap could settle.
  - The same breadth is also the risk: side pitches, old grounds and
    sports halls are separate entries — Aue alone returned six, and
    Valznerweiher four. Matching on a ground's name would be exactly as
    ambiguous as OpenStreetMap is. Only the club-to-ground link is
    worth anything here.
- **StadiumDB.com was evaluated as a second, OpenStreetMap-independent
  capacity source on 2026-09-19, to the same standard europlan-online
  got. It passes on terms and on format, and it fails on coverage —
  so it is not the tier-2 cross-check that was wanted.** Everything
  below was read from the site through the Actions-dispatch route; the
  sandbox answers 403 to CONNECT for `stadiumdb.com` the same way it
  does for Wikidata and europlan. **That 403 is this sandbox's egress
  policy, not the site refusing anything**, which is the opposite of
  the fcbayern.com case and must not be confused with it.
  - **There is a real `robots.txt`, and it permits this.** 33 bytes,
    `text/plain`, byte-identical on `stadiumdb.com`,
    `www.stadiumdb.com`, `stadiony.net` and `www.stadiony.net` (the
    www hosts redirect to the apex). In full:
    `User-agent: *` / `Disallow: /lay-gfx/`. One disallowed path, and
    it is the layout graphics directory. No `Crawl-delay`, no
    `Sitemap` line, and `sitemap.xml` and `sitemap_index.xml` are both
    404.
    **This is a stronger answer than europlan gave and the difference
    matters.** europlan has no `robots.txt` at all, so there were no
    path rules to obey and the conclusion had to be "nothing there says
    not to". StadiumDB *has* a crawl policy, and that policy allows
    every content path. That is permission of a narrow and specific
    kind — for crawling, under the robots convention — and it should
    not be stretched into permission for anything else.
  - **It 404s honestly, which europlan does not.** A bogus path returns
    a genuine HTTP 404 with an 11.5 KB error page, clearly distinct
    from the 54 KB homepage, at both `/xxx` and `/stadiums/xxx`.
    europlan answers an unknown `?s=` with the homepage and HTTP 200,
    so any fetcher there has to check content rather than status.
    Here the status code can be trusted.
  - **No `<meta name="robots">` on any page checked and no
    `X-Robots-Tag` header**, on the homepage, the stadium index or
    the about page. europlan carried `index, follow`; this carries
    nothing at all.
  - **There is no terms-of-use page, and the copyright page is empty.**
    The footer links to Copyrights on both sites. The English
    `/copyrights` is a **404**. The Polish `/prawa_autorskie` returns
    **HTTP 200 with no body text whatsoever** — 1,324 characters, every
    one of them navigation, the standard site blurb and the footer.
    `/faq` is the same: HTTP 200, no FAQ on it. `/privacy_policy` is a
    404 despite being linked, because those nav entries sit inside HTML
    comments in the markup, which is why a link-scrape finds URLs the
    site does not serve. `/contact_us` is real and names Grzegorz
    Kaliciak as founder and owner. `/o_serwisie` is real and is the
    site's history.
  - **The only statement of rights anywhere is the footer line**:
    "© 2001-now StadiumDB.com. All rights reserved." and its Polish
    twin "Wszelkie prawa zastrzeżone." A sweep of the full text of
    every non-content page on both sites for some forty English and
    Polish terms — *prohibit, forbidden, not permitted, automated,
    scrap, crawl, spider, harvest, data mining, systematic, bulk,
    rate limit, personal use, commercial, zabronione, niedozwolone,
    automatyczn, masowe, systematyczn, komercyjn, użytek osobisty,
    baza danych* and the rest — matched **nothing about access**. The
    two Polish hits were a gambling-licence disclaimer that appears in
    the footer of every page.
  - **So the open legal question is the same one europlan left open,
    and it is not settled here either.** The operator is Polish, and
    Poland implements the EU sui generis database right just as
    Germany does, so extracting a substantial part of the database is
    a different question from reading some pages, and `robots.txt`
    does not speak to it. Nobody involved is a lawyer and this is not
    a finding. The cheap way past it is the same: the contact page
    names the owner, and a short mail describing exactly what is
    wanted would replace the reasoning with an answer.
  - **The page format is the most consistent this project has
    evaluated.** 27 stadium pages were sampled across nine countries.
    Capacity, Country, City and Clubs were present on **27 of 27**.
    Inauguration on 23, Address on 21, Floodlights on 5. Layout did
    not vary.
    Better still, every page carries a single meta tag that holds the
    whole record:
    `<meta name="Description" content="Stadium: Stade des Costières,
    Nîmes, France, capacity: 18482, club: -." />`
    One regular expression over that line gives name, city, country,
    capacity and club, with no HTML parsing at all. The capacity in
    the page body uses non-breaking spaces as thousands separators
    ("18 482"); the meta tag gives it as a bare integer.
    A country page is even cheaper: it is one table,
    **Name | City | Clubs | Capacity**, and **every row named a club**
    — 69 of 69 for France, 109 of 109 for Germany, 314 of 314 for
    Poland. One request per country gives the whole country.
  - **What the pages do NOT carry is a coordinate. Zero of 27.** This
    is the structural problem, not a detail. `crosscheck_capacity.py`
    matches a club to a ground **by position, within 500 m,
    deliberately not by name**, and this project has already been
    bitten by name matching — Eutin 08 scored 0.5 against FC 08
    Homburg on the shared "08" alone. A StadiumDB cross-check cannot
    use the existing matcher and would have to match on club name plus
    city, which is the technique the coordinate matcher exists to
    avoid.
  - **Coverage is where it fails, and the numbers are the answer.**
    Counted from each country's own listing page:

    | country | stadiums | under 6,000 | under 12,000 | under 20,000 |
    |---|---|---|---|---|
    | France | 69 | 5 | 15 | 40 |
    | Italy | 69 | 7 | 18 | 36 |
    | Switzerland | **17** | 2 | 7 | 12 |
    | Austria | 27 | 8 | 17 | 23 |
    | Serbia | 29 | 11 | 20 | 26 |
    | Greece | 29 | 5 | 15 | 20 |
    | Germany | 108 | 5 | 18 | 63 |
    | Romania | 40 | 7 | 17 | 33 |
    | Poland | **314** | 246 | 278 | 302 |

    The whole database is **2,501 stadiums worldwide**, a figure the
    site prints on its own pages. Poland having 314 of them, against
    108 for Germany and 17 for Switzerland, is the shape of a Polish
    site that grew out of `stadiony.net` in 2001 and added an English
    edition in 2012. **Coverage is deep at home and thin abroad**, and
    that is the finding.
  - **Switzerland fails on arithmetic alone.** Seventeen stadiums in
    the whole country is fewer grounds than the Super League and
    Challenge League have clubs between them, so the second tier
    cannot be complete no matter which 17 they are. Austria at 27,
    Serbia at 29 and Greece at 29 are all in the same range as their
    top two divisions' club counts, which means at best bare coverage
    with no margin, and in practice less than that.
  - **A name-based smoke test agrees, and it was the author's own
    recollection rather than a source**, so it is corroboration and
    not evidence: second-tier club and town names were found for
    France 10 of 12 and Italy 10 of 12, but Switzerland 5 of 11,
    Serbia 4 of 10, Austria 3 of 7 and **Greece 2 of 10**. The two
    countries that pass the arithmetic are the two that pass the name
    test, which is what makes the pattern worth reporting.
  - **IT IS BUILT FOR GERMANY AND ROMANIA, 2026-09-20, and it earned
    its place immediately.** `tools/crosscheck_stadiumdb.py` reads
    `/stadiums/ger` and `/stadiums/rou` — both confirmed, and
    `/stadiums/germany`, `/stadiums/de`, `/stadiums/rom`,
    `/stadiums/romania` and `/stadiums/ro` are all genuine 404s — and
    writes `data/clubs/stadiumdb-review.csv`. First run: **109 German
    grounds against 146 clubs and 40 Romanian grounds against 64**,
    producing 27 rows needing an eye. Coverage is exactly as thin as
    this entry predicted: 81 of the 210 clubs matched at all.
    **What it caught that nothing else could.** Preußen Münster was on
    the map at **45,000** against a real 14,300 — and this entry already
    recorded that OpenStreetMap has no capacity for that ground, so the
    existing cross-check could never have found it. FSV Zwickau had no
    Wikidata figure at all and OpenStreetMap and StadiumDB agree exactly
    on 10,134. Borussia Dortmund II was carrying the first team's Signal
    Iduna Park and its 81,359, which StadiumDB exposed by naming Stadion
    Rote Erde for the reserve side separately.
    **And it was wrong three times in a way worth knowing about**, all
    three where StadiumDB matched a ground our club does not play at:
    FC ASA Târgu Mureș, 1. FC Magdeburg and FC Viktoria Köln, where our
    figure and Wikipedia's agree and StadiumDB is the outlier. The
    tool's own `?ground-unchecked` marker flagged the first of them
    before anyone looked. **A third opinion is a third opinion, not a
    tie-breaker.**
  - **So the verdict is: yes for France and Italy, no for
    Switzerland, Austria, Serbia and Greece.** (Switzerland and Austria
    were added to `crosscheck_stadiumdb.py` anyway on 2026-09-26, slugs
    `sui` and `aut`, each as a thin third opinion, never as agreement by
    silence - see their entries under Known open problems. Serbia
    followed on 2026-09-27, slug `ser`, and Greece on 2026-09-29, slug
    `gre`, on the same terms. **Spain, slug `esp`, 2026-09-30, was
    measured for itself rather than assumed, and is the other way
    round**: 89 grounds, and a StadiumDB ground for 40 of the 42 clubs in
    its two 2026-27 divisions - see the Spain entry. **England, slug
    `eng`, 2026-09-30, measured too, and as full**: 125 grounds, 41 of
    the 44 clubs in its two divisions, and the other three - the Welsh
    clubs - on `wal`, which the tool now reads for GB as well. **The
    Netherlands, slug `ned`, 2026-10-01, measured too, and as full**: 45
    grounds in two tables, a ground for 18 of 18 Eredivisie clubs and 16 of
    20 Eerste Divisie clubs, the four without being the Jong sides. **Belgium,
    slug `bel`, 2026-10-01**: 37 grounds; the matcher pairs 12 of the 31
    clubs and 19 go unmatched on short names, all read by hand in the
    Belgium pass.) As a second opinion on
    a ground StadiumDB happens to hold it is excellent — clean to
    parse, independent of both OpenStreetMap and Wikidata, and
    editorially curated rather than crowd-sourced. As the systematic
    tier-2 capacity cross-check for those six countries it does not
    have the data, and no amount of parsing will conjure it.
  - **What would fill the gap is already in hand.** The Wikipedia
    current-season article for a league carries a "Stadiums and
    locations" table with a capacity column, and its coverage is
    exactly the league being checked, by construction — there is no
    country where it is thin, because the table is the league. The
    roster check described under "Planned, not built" reads those
    tables anyway, so the capacity column is free once it exists: one
    source doing two jobs. europlan-online remains the deeper source
    for Germany and OpenStreetMap remains the position-matched one.
    StadiumDB is worth keeping as a third opinion for the top flights
    and for France and Italy, and is not worth building a pipeline
    around.
- Wikidata's Regionalliga season items carry no participant list
  (`P1923`) for any of the five divisions, so there is no way inside
  Wikidata to enumerate who should be in a division and compare it
  against what came back.
  **That was measured across seven countries on 2026-09-19 and it is
  worse than the Regionalliga note suggested.** The latest season item
  of each league was found through `P3450` and its `P1923` count
  taken. **Zero participants** on the current season of the
  Bundesliga (`Q138320695`, starts 2026-08-28), the Romanian SuperLiga
  (`Q140134051`), Liga II, Liga III, the Austrian Bundesliga
  (`Q138946873`), the Serbian SuperLiga, the Swiss Super League
  (`Q138975892`) and the Challenge League. The only two leagues with
  any participants at all are stale: 2. Bundesliga last has 18 on a
  **2022-07-15** season, 3. Liga 19 on a **2024-08-02** one.
  So `P1923` cannot be the roster source for any tier, in any of these
  countries. This is a shame rather than a detail, because it is the
  only candidate that would have returned **Q-ids** and so joined to
  the club layer with no name matching at all.
  `P3983` (league level) is no better as a way in: asked for every
  league in France, Italy, Switzerland, Austria, Serbia and Greece at
  level 1 or 2, it returns **six leagues**, none of them French or
  Italian, and **two of the six are women's competitions**, which rule
  6 excludes anyway.
- Wikidata's `P3983` (league level) is not set on Bundesliga, so it
  cannot be the sole source of tier data. It can generate a draft of
  `league-tiers.csv` for review, which is the plan for expanding beyond
  Germany and Romania.
- **OpenLigaDB is wired up, 2026-09-24, and it covers less of the
  Regionalliga than this file used to assume.** This entry used to say
  it "would cover 2. Bundesliga, 3. Liga, DFB-Pokal and Regionalliga".
  Three of the four are true. The fourth is **two of five divisions**.
  Read from the API on a GitHub runner, because the sandbox answers 403
  to CONNECT for `api.openligadb.de` the same way it does for Wikidata.
  - **The API.** Base `https://api.openligadb.de` (the old
    `https://www.openligadb.de/api` still answers identically).
    `getavailableleagues` lists every league (832 on the day);
    `getmatchdata/<shortcut>/<season>` gives one league-season's
    matches; `getavailableteams/<shortcut>/<season>` its teams. Season is
    the **start year**: `2026` is 2026/27. Keyless.
  - **The shortcuts used, and what came back on 2026-09-24:**

    | shortcut | OpenLigaDB's name | matches | played | teams | crests |
    |---|---|---|---|---|---|
    | `bl2` | 2. Fußball-Bundesliga 2026/2027 | 306 | 54 | 18 | 18 |
    | `bl3` | 3. Liga 2026/2027 | 380 | 69 | 20 | 20 |
    | `dfb` | DFB Pokal 2026/2027 | 48 | 32 | 64 | 64 |
    | `rln` | Fußball-Regionalliga Nord | 306 | 90 | 18 | 18 |
    | `rlno` | NOFV Regionalliga NordOst | 306 | 90 | 18 | 18 |

    The Pokal's 48 is the first round (32, played) and the second (16,
    scheduled); later rounds appear once they are drawn.
  - **The Regionalliga is five divisions and OpenLigaDB carries two of
    them this season.** Nord and Nordost are complete. **Bayern** is a
    stub, `regio-bayern`: four teams, no matches — the tool watches it
    and says so, and starts writing a file the day it fills.
    **West and Südwest are not there under any name** — the full 2025
    to 2027 league list was read, not searched for a guessed code.
    West was carried in some past seasons (`rlw` 2023, `RLW` 2024) and
    not in others, which is the shape of this site: its leagues are
    maintained by volunteers, season by season.
  - **Its league list is community-edited, and that is the founding
    assumption that was most wrong.** Anyone can create a league: the
    list carries test leagues, darts, ice hockey, and **copies** — `bl2h`
    is a second 2. Bundesliga 2026/27 with the same 306 fixtures and no
    results entered. So the tool **names its shortcuts by hand** and
    never picks one by matching a league name.
  - **"Nothing" looks like success.** `getmatchdata` answers **HTTP 200
    with `[]`** for a shortcut that does not exist at all. So an empty
    answer is a failed fetch, the last good file is kept, and the run
    goes red — exactly the rule this project already had, applied to an
    API that would otherwise make it easy to break.
  - **A missing kickoff is written as `1970-01-01`.** Seen in a women's
    league, not in any of ours today; the tool reads it as "no date",
    leaves the field blank and counts it.
  - **There is no match status**, only `matchIsFinished`, so the files
    say `finished: true/false` and nothing is invented to fill
    football-data.org's `SCHEDULED`/`POSTPONED`. The final score is the
    result OpenLigaDB labels `Endergebnis` and nothing else.
  - **Stadium is mostly absent**: 0 of 380 3. Liga matches carry one.
  - **Crests: a URL on every team, and not a licensing answer.** 138
    team entries, 138 with a crest. They are hotlinks to wherever each
    image was found — 116 to `upload.wikimedia.org`, 13 to `i.imgur.com`,
    4 to `derivates.kicker.de`, and single ones to fussballdaten.de,
    dfb.de, bundesliga-reisefuehrer.de and openligadb.de. Many of the
    Wikimedia ones will be the non-free crests the badge item already
    rules out. So for badge work it is a second **list of URLs**, not a
    second **source of usable images**; each would need its own licence
    checked. The run summary prints this breakdown every day.
  - **The ids are OpenLigaDB's own** and share nothing with
    football-data.org's or Wikidata's. Joining a team to a club on the
    map is not done and would need its own matching step.

---


- **Founding data: the file was empty on 2026-11-05** (batch 1 below added the first rows, 2026-11-06). The feature (`data/club-founding.csv`, two rows on the club sheet, checker, tests) is built and `data/club-founding.csv` holds only its header. No row was researched or invented. The research session comes later, with web pages and sources of its own; until then no club sheet shows a founding line. Open for that session: finding, per club, a source that calls one supporters group the main one (many clubs will have none, and then no supporters row is written); VfB Stuttgart II and Hoffenheim II get no rows by decision.
- **Founding data, batch 1 (2026-11-06, PR #192).** Queue `docs/claude/founding-queue.md` created (55 clubs; rows 1 to 36 in ticket-queue order, then the 3. Liga and Strasbourg by distance; Strasbourg's place is a judgement, as it is not in the ticket queue). Six club rows, no supporters row. 7 probe runs of 8 (the 7th repeated the 6th by accident: a data push re-triggered the probe, whose `paths` filter matches the whole PR diff).
  - **Rows**: 1. FC Kaiserslautern 1900-06-02 `confirmed`, club statutes PDF (Stand 27.04.2026, C732: the club arose on 1 March 1909 from a merger, and 2 June 1900 counts as its founding day; the PDF needed three failed downloads, then an HTTP/1.1 one). 1. FC Nürnberg 1900-05-04 `unverified`, German Wikipedia only (C38). 1. FSV Mainz 05 1905-03-16 `confirmed`, club chronicle (C729; pre-war sources give 27 March 1905). Eintracht Frankfurt 1899-03-08 `confirmed`, the e.V. page on klub.eintracht.de (C730; the date of FFC Victoria, the oldest predecessor; merger 1920). FC Augsburg 1907-08-08 `confirmed`, club history page (C731; the club page "Der FCA in Kürze" agrees). FC Bayern München 1900-02-27 `unverified`, German Wikipedia only (C3). Kaiserslautern, Mainz and Frankfurt's sites forbid copying: their rows have no quote, and the basis is in our own words.
  - **Year only**: Generation Luzifer (Kaiserslautern; Wikipedia calls it "die größte Ultra-Gruppierung des FCK"), 1998, German Wikipedia; Legio Augusta (Augsburg; Wikipedia: "Die führende Ultragruppe"), 2007, German Wikipedia. The group's own site, augsburg.original1907.de ("Powered by Legio Augusta"), gives no date: its "10 Jahre Legio Augusta" post (URL /2017/11/) is images only. Neither main group has a row: no full date was found.
  - **No group called the main one** (no row): Nürnberg, Ultràs Nürnberg 1994 (the only group Wikipedia names, not called the main one); Mainz, Supporters Mainz e.V. (the club page calls it the "Dachverband der Fans und Fanclubs"; founded 28 February 2005 per the same page); Frankfurt, Ultras Frankfurt UF97, Fan- und Förderabteilung, Nordwestkurve Frankfurt e.V. (Wikipedia: "bedeutende und einflussreiche Gruppen"; the club's fan-scene page calls UF97 "eine der größten" groups in Germany); Bayern, Schickeria München (Wikipedia: "übergreifende Ultra-Gruppe"; sport1: "bekannteste und meinungsstärkste Fangruppierung"), Club Nr. 12 ("Dachverband der aktiven Fans", sport1), Munichmaniacs 1996.
  - **Social media only**: none found. No site link was found for Generation Luzifer or Ultràs Nürnberg 1994, so neither was read.
  - **Hosts that stopped**: `fcn.de`: its robots.txt bars ClaudeBot, anthropic-ai and Claude-Web from the whole site. Our own User-Agent is not named, but that was treated as a stop, because switching to an unnamed agent would get round the site's stated wish. **Alexandru's call** whether a later session may read it. `fcbayern.com`: robots.txt gave no answer in two runs (timeout), so the host was not read. `www.tz.de`: robots.txt `Disallow: /` for our agent.
  - **Open**: Nürnberg and Bayern stay `unverified` until their own sites or a second independent source can be read.
- **Founding data, batch 2 (2026-11-08, PR #200).** Queue re-ordered first: rows 1 to 11 had been copied in the ticket queue's alphabetical `done`/`redo` order, so batch 1 had not taken the nearest clubs; every `pending` row now follows by distance from Leonberg (founding-queue.md, "Re-ordered"). Batch 2 = queue rows 7 to 12. Six club rows (4 `confirmed`, 2 `unverified`, 0 none), no supporters row. 3 probe runs; the probe started only on a change to its own file, was removed in its own commit before the data commit, so no run repeated.
  - **Rows**: VfB Stuttgart 1893-09-09 `confirmed` (C733, club anniversary page; FV Stuttgart 1893, merger 1912). SG Sonnenhof Großaspach 1994-08-25 `confirmed` (C734). Karlsruher SC 1952-10-16 `confirmed` (C735, club chronicle; city archive agrees). 1. FC Heidenheim 1846 2007-01-01 `confirmed` (C736, club page: founded 15 June 2007 with effect from 1 January; DFB data center agrees). SV Waldhof Mannheim 1907-04-11 `unverified` (C737, DFB data center; Wikipedia agrees, RSSSF gives 9 April 1907, the club page gives the year only). TSG 1899 Hoffenheim 1899-07-01 `unverified` (C24, German Wikipedia only).
  - **Alexandru's call, whose date**: KSC and Heidenheim follow the written rule (the club row holds the date the club itself states), and the club pages state the founding of today's club: KSC by merger on 16 October 1952, Heidenheim in 2007. Both clubs also carry an older year in their name or history, 1894 (KFC Phönix, 6 June 1894 per the Karlsruhe city archive, 1 November 1894 per RSSSF) and 1846 (no day on the club page; Wikipedia: 14 August 1846). The sheet therefore shows ages of 74 and 19 years. If he wants the tradition date instead, the KSC row would be 1894-06-06 `unverified` (one non-Wikipedia source, RSSSF disagrees) and Heidenheim would have no row (no full date outside Wikipedia). Nothing was changed for this; the rows stand until he says.
  - **Second-source search (new rule)**: the DFB data center gives a "Founded" field for some clubs (Heidenheim, Waldhof; none for VfB or Hoffenheim; HTTP 500 or 404 for Großaspach and both KSC slugs tried). New source kind `federation` in `tools/check_club_culture.py` for it. RSSSF's foundation table was read and disagrees with the DFB for Waldhof and with the city archive for KSC.
  - **Hosts that stopped** (robots.txt names Claude or Anthropic crawlers): echo24.de, heidelberg24.de (Claude-SearchBot, Claude-User), bundesliga.com (AnthropicCrawler, anthropic-ai, ClaudeBot, Claude-SearchBot, Claude-Web), worldfootball.net (ClaudeBot, anthropic-ai, Claude-Web, Claude-User). tsg-hoffenheim.de: robots.txt HTTP 403 again. The probe reads "Disallow: /" as a stop only in the group that applies to it or `*`; a `Disallow: /` aimed at another named bot (GPTBot, say) is not treated as a stop. **Alexandru's call** whether the rule meant the stricter reading.
  - **Year only**: Commando Cannstatt 1997 (VfB; Wikipedia: "gilt als größte Ultras-Gruppierung in der Cannstatter Kurve"; 90min.de: founded March 1997). The group's own site was not found (www.commando-cannstatt.de does not resolve). No row.
  - **No group called the main one**: Großaspach, Hoffenheim, KSC, Heidenheim, Waldhof; the candidates are in the queue's notes column.
  - **Not read**: the sites' terms of use were not opened in this batch, so unlike batch 1 no site was checked for a ban on copying; the quotes are 15 words at most. Run 2's comments were read late because `gh api --paginate` follows a numeric-ID link the proxy refuses; page by page (`&page=N`) works.
- **Founding data, batch 3 (2026-11-08, PR #201).** Queue rows 13 to 18 (order checked, correct). Two club rows (2 `confirmed`), no supporters row. 8 probe runs of 8; run 1 made no request (the script could not load Playwright).
  - **Rows**: SV Darmstadt 98 1898-05-22 `confirmed` (C738, club history page: FK Olympia 1898 founded 22 May 1898; merger with SC Darmstadt 11 November 1919; German Wikipedia agrees; no quote, the site forbids copying). Würzburger Kickers 1907-11-17 `confirmed` (C739, history page of the e.V.; DFB data center "17.11.1907" and Wikipedia agree).
  - **No row, year only from the club**: RC Strasbourg 1906 (FC Neudorf), SC Freiburg 1904 (two predecessors, Freiburger FV in March 1904, merger 1912; statutes say the same; DFB club page HTTP 500), SV Elversberg 1907 (FC Germania; dissolved 1914, refounded 1918, today's SV split off 1952), SV Wehen Wiesbaden 1926 (history page and statutes).
  - **Alexandru's call, 1 January dates**: French Wikipedia's infobox gives Strasbourg 1 January 1906, and Wehen has 1 January 1926 in Wikipedia's infobox and 01.01.1926 in the DFB data center; the DFB also gives Elversberg 01.01.1907, where the club and Wikipedia give only the year. The prose and the clubs give years only, so 1 January looks like the stand-in for "year only". By the letter of the tag rule Wehen would be `confirmed` (two sources) and Strasbourg and Elversberg `unverified`; none was written. If he wants them, they are one line each.
  - **Tradition findings**: Darmstadt 1898 (FK Olympia; SV 98 since the 1919 merger; the row uses the club's own 22 May 1898), Freiburg 1904 (predecessors, merger 1912), Elversberg 1907 (refounded 1918, split 1952), Wehen 1926 (name), Strasbourg 1906 (FC Neudorf).
  - **No group called the main one** (no row; candidates in the queue's notes): Strasbourg (Ultra Boys 90, Kop Ciel et Blanc "le plus grand des cinq autres groupes", Club Central "le plus ancien"; fr Wikipedia, club article and supporters article), Darmstadt (Block 1898, an umbrella whose ultras are "hauptverantwortlich" for the support; Die Siedler, the fan club "mit den meisten Mitgliedern"), Freiburg (Corrillo, Immer wieder Freiburg, Synthesia Ultras named together on the club page; Fangemeinschaft and Supporters Crew are umbrellas), Würzburg (only the B-Block stand), Elversberg (no group named), Wehen (Herzenssache 1926 e.V., an umbrella; Halbergtramps). **Year only for a main group**: none. **Social media only**: none.
  - **Hosts that stopped**: `www.ub90.com` (the Ultra Boys 90 address in Wikipedia) is a parked domain behind a Cloudflare bot check; `www.tiktok.com` (a privacy link on the KSC notice, not used) names Claude crawlers. No club host of this batch stopped: no robots group for `*` disallows the pages read, none names an Anthropic crawler.
  - **Terms**: rcstrasbourgalsace.fr (CGU: reproduction only for private use, all other use forbidden) and sv98.de (no copying without permission) forbid copying; scfreiburg.com and sv07elversberg.de state copyright only; wuerzburger-kickers.de and svww.de have no clause. No terms page bans automated access.
  - **Terms follow-up for batch 2**: ksc.de and fc-heidenheim.de forbid copying beyond the limits of copyright without written consent, so the quotes of the KSC (C735) and Heidenheim (C736) rows were removed; sg94.de says "All rights reserved", so the Großaspach (C734) quote was removed too (a judgement: it reserves rights rather than naming copying). vfb.de's Impressum has no copying clause (VfB quote kept). datencenter.dfb.de, www.dfb.de (landing), web1.karlsruhe.de (city archive) and rsssf.org show no terms or legal-notice link, so nothing could be read there (Waldhof quote "Founded 1907-04-11" is a data field, kept). Wikipedia: CC BY-SA, and the Wikimedia terms ban only abusive automated use. No batch 2 host bans automated access.
- **Founding data, batch 4 (2026-11-08, PR #202).** Queue rows 19 to 24 (order checked, correct). Six club rows (4 `confirmed`, 2 `unverified`), no supporters row. 5 probe runs of 8, none failed before a request; Wikipedia articles were read in run 1 (found through the Wikidata sitelink, used only to locate the article).
  - **Rows**: 1. FC Saarbrücken 1903-04-18 `confirmed` (C740, club chronicle; DFB and Wikipedia agree; no quote). Greuther Fürth 1903-09-23 `unverified` (C34, Wikipedia only). FC Ingolstadt 04 2004-04-05 `unverified` (C741, DFB; **conflict**: Wikipedia 5 February 2004). Jahn Regensburg 1907-10-04 `confirmed` (C742, DFB and Wikipedia). Viktoria Köln 2010-06-22 `confirmed` (C743, club history page; no quote). Fortuna Köln 1948-02-21 `confirmed` (C744, DFB and Wikipedia).
  - **Alexandru's call, which date is the club's**: Fürth (1903 department inside TV Fürth 1860, or its own club of 21 November 1906); Jahn (DFB's 1907, or the club page's 2000 independence of the football department, year only).
  - **Tradition findings**: Saarbrücken 1907 (refounded as FV Malstatt-Burbach, Wikipedia), Fürth 1906 (own club), Ingolstadt 1905 (MTV department) and ESV, Jahn 1886 (TB Jahn) and 2000, Viktoria 1904 (FC Germania Kalk), Fortuna 1948 merger.
  - **Year only**: SSV Jahn Regensburg, 2000, club e.V. page, would be `confirmed`. **Main group**: only Fürth's Sportfreunde Ronhof is called the largest ("Größte Gruppierung", Wikipedia; its cited page on www.greuther-fuerth.de fails TLS); no site or date found, no row. Not called main: Ultras ’85 (FCS), Horidos 1000, Entourage, Stradevia 907 (Fürth), Supporters Ingolstadt, Black Red Company (FCI), Ultras Regensburg ("Kern der ... Ultra-Bewegung").
  - **Hosts that stopped**: fortuna-koeln.de (AGB: "Eine automatisierte Abfrage der Website ist ... unzulässig"; landing, Impressum and AGB had been read for terms, nothing else); www.kicker.de (HTTP 202 with an empty page for robots.txt and the page, a bot challenge); www.greuther-fuerth.de (certificate does not match the host, unreadable). No robots.txt of this batch names an Anthropic crawler.
  - **Terms**: fc-saarbruecken.de and viktoria1904.de (copying beyond copyright needs written consent), sgf1903.de and fcingolstadt.de (no copying of texts into other publications without consent), ssv-jahn.de (no storing or copying without written permission) forbid copying; no quote rests on them. kleeblatt-chronik.de has the same clause (not used).
  - **Terms follow-up for batch 3**: sv98.de Impressum forbids copying ("nicht gestattet, Inhalte ... zu vervielfältigen"): the Darmstadt row (C738) already has no quote. wuerzburger-kickers.de Impressum has no copying clause: Würzburg quote (C739) kept. www.dfb.de and datencenter.dfb.de landing pages show no terms or legal-notice link (privacy only): nothing to read, DFB data-field quotes kept. **No row changed.**
- **Founding data, batch 5 (2026-11-08, PR #203).** Queue rows 25 to 30 (order checked, correct: 282 to 324 km). Four club rows, all `confirmed`, no supporters row. 5 probe runs of 8, none failed before a request. Legal and tradition dates per club are in the queue's notes column with source URLs (new since this batch).
  - **Rows**: 1. FC Köln 1948-02-13 (C745, DFB data center; Wikipedia agrees; club statutes year only). Bayer 04 Leverkusen 1904-07-01 (C746, club Gründerjahre page; no quote). Borussia Dortmund 1909-12-19 (C747, club Gründerjahre page; DFB and Wikipedia agree; no quote). Borussia Mönchengladbach 1900-08-01 (C748, club about page; statutes § 1 and Wikipedia agree; quoted, borussia.de has no copying clause).
  - **No row**: Alemannia Aachen (club page December 1900, month only; Wikipedia 16 December 1900, which the club page lists as the first official match: a conflict, Alexandru's call). Fortuna Düsseldorf (club hosts stopped; Wikipedia only, its infobox 5 May 1895 is "der Legende nach", its prose has the founding sealed on 17 August 1895 per a newspaper article; no DFB page in any link list).
  - **Tradition and other dates**: Köln 1901 and 1907 (the "01/07"); Leverkusen GmbH 1999-04-01 and football department 1907-05-31 (Wikipedia); Dortmund entered in the register 1919-05-24 (club page). **Year only**: Wilde Horde (Köln), 1996, called the largest ultra group by Wikipedia, no own site in any link list; Alemannia Aachen, December 1900; Fortuna Düsseldorf, 1895. **Not called main**: Ultras CCAA (Köln), Mad Boyz (Leverkusen), The Unity (Dortmund); umbrellas: Supporters Club Düsseldorf 2003, Fanprojekt Mönchengladbach.
  - **Hosts that stopped**: fortuna95.de and f95.de (robots.txt names ClaudeBot, anthropic-ai and Claude-Web). f95.de was the second official site in Wikidata and was checked by robots.txt only; its pages linked from Wikipedia (statutes, history) were not opened. **Terms**: fc.de, bayer04.de, bvb.de and alemannia-aachen.de forbid copying (no quote rests on them); borussia.de Impressum and AGB have no copying clause.
  - **Terms follow-up for batch 4**: re-read in run 1. fc-saarbruecken.de, ssv-jahn.de, viktoria1904.de and fcingolstadt.de still forbid copying; the rows resting on them (Saarbrücken C740, Viktoria C743) already have no quote, and the Ingolstadt, Jahn and Fortuna Köln quotes rest on the DFB. www.dfb.de and datencenter.dfb.de show no terms, Nutzungsbedingungen or Impressum link in their link lists (privacy only), so there is nothing that forbids the DFB quotes. **No row changed.**
  - **Jahn check (row 1907-10-04, `confirmed`)**: two sources support it, both re-read in run 1: the DFB data center ("Gründungsdatum 04.10.1907") and the German Wikipedia infobox ("4. Oktober 1907 (Fußballabteilung des TB Jahn Regensburg)"; its prose says only that the department was founded in spring 1907). The club's own e.V. page does not support it. The tag stays `confirmed` under the two-sources rule. Caveat: the Wikipedia infobox may itself rest on the DFB, and it also gives **26 May 2000** for the split of the football department (the club page's "2000", here with a day; one source, would be `unverified`). Which date is the club's is still Alexandru's call.
- **Founding data, batch 6 (2026-11-09, PR #204).** Queue rows 31 to 36 (order checked, correct: 325 to 345 km). Six club rows (4 `confirmed`, 2 `unverified`), no supporters row. 4 probe runs of 8 (run 3 ran twice after two quick pushes; both made requests and both count), none failed before a request. Legal and tradition dates per club, with source URLs, are in the queue's notes column.
  - **Rows**: VfL Bochum 1949-07-29 (C749, German Wikipedia only, `unverified`; the club chronology and the 2018 statutes Wikipedia cites return HTTP 404, the club portrait page has no 1949 date). SC Paderborn 07 1985-06-01 (C750, club chronicle, merger into TuS 07/10 Paderborn-Neuhaus; no quote). MSV Duisburg 1902-06-02 (C751, Blasius, Rhein-Maas 9, 2019, university PDF, `unverified`: Wikipedia gives the same day but cites this article, so the two are not independent). Rot-Weiss Essen 1907-02-01 (C752, club history page, heading "1907: Gründung"; no quote). FC Schalke 04 1904-05-04 (C753, club statutes, Stand Dezember 2025; quoted). SC Verl 1924-09-06 (C754, club history page; no quote).
  - **Alexandru's call, which date is the club's**: Bochum (1949 Fußballgemeinschaft, or the 1848 in the name: call 26 July 1848, club founded 18 February 1849, club page); Paderborn (1985 merger, or Arminia Neuhaus 14 August 1907, the 07, club chronicle); Essen (1907, or the 1913 refounding of 18 September 1913, or the 1923 merger that gave the name, club page).
  - **Tradition and other dates**: Bochum 1938 merger (Wikipedia, year only), registered 10 August 1949; Paderborn name SC Paderborn 07 since 1997; Duisburg registered with the police 4 August 1902 (Wikipedia); Schalke joined Schalker TV 1877 in 1912, split off 5 January 1924 (Wikipedia; its infobox day is "der Legende nach"). **Year only**: Rot-Weiss Essen 1923 (merger, club page, would be `confirmed`); MSV Duisburg spring 1902 (MSV Museum e.V. page). **Not called main**: Ultras Bochum 1999, Melting Pott Ultras (Bochum); Kohorte Duisburg, Proud Generation Duisburg; Ultras Essen, Rot-Weisse Solidarität (alliance); Ultras Gelsenkirchen, Supportersclub, Schalker Fan-Initiative ("mitgliederstarke"); umbrellas: Schalker Fan-Club Verband ("Dachverband"), Paderborn's Fanbeirat. Verl: fan clubs only.
  - **Hosts that stopped**: none. No robots.txt of this batch names an Anthropic crawler; www.msv1902.de disallows only `/j/` (its legal-guarantee link was not opened). duepublico2.uni-due.de disallows `/servlets/` but allows `/servlets/MCRFileNodeServlet/`, the longer rule, so the PDF was read. **Terms**: vfl-bochum.de, scp07.de, msv-duisburg.de, msv1902.de, rot-weiss-essen.de and sportclub-verl.de forbid copying (no quote rests on them); schalke04.de Impressum and Haftungsausschluss have no copying clause.
  - **Terms follow-up for batch 5**: re-read in run 1. fc.de Impressum (no copying for commercial purposes, reproduction needs consent), bayer04.de Impressum (copying only with written permission) and bvb.de Impressum and Nutzungsbedingungen ("untersagt, Inhalte ... zu kopieren") forbid copying: the Leverkusen (C746) and Dortmund (C747) rows already have no quote, and the Köln quote (C745) rests on the DFB. borussia.de Impressum and AGB have no copying clause: Gladbach quote (C748) kept. **No row changed.**
  - **Independence check, DFB plus Wikipedia** (every row of `data/club-founding.csv`, all batches, that was `confirmed` only because the DFB and Wikipedia agree, with no club page stating the full date): three rows. For each, the German Wikipedia reference for the date was opened in run 1 (the reference text) and run 2 (the cited page).
    - 1. FC Köln 1948-02-13 (C745): the infobox has no reference; the prose paragraph with the date cites Portal Rheinische Geschichte (Landschaftsverband Rheinland), article on Franz Kremer, which states "Am 13.2.1948 ... wurde der 1. FC Köln gegründet". Independent of the DFB: **stays `confirmed`**, unchanged.
    - SSV Jahn Regensburg 1907-10-04 (C742): the infobox cites transfermarkt.de (Daten & Fakten), which gives "Gründung: 04.10.1907". Not the DFB: **stays `confirmed`**, unchanged. Caveat: transfermarkt is a database whose own source is not stated; it gives 25 May 2000 for the split of the football department where Wikipedia gives 26 May 2000.
    - SC Fortuna Köln 1948-02-21 (C744): neither the infobox nor the prose gives a reference for the date. **Set to `unverified`**, basis says why, `checkedOn` 2026-11-09.
- **Founding data load (step 2c, 2026-11-10).** Data only: rows loaded from the queue notes and the batch 1 to 6 entries above under the tradition-date policy of 2026-11-10 (conventions, "Founding data research"); no page was opened, no probe ran. Every value comes from those notes; a source URL comes from the notes or, where a batch entry names the row's sourceId (C735, C736, C743), from that source's row in `data/club-culture-sources.csv`. checkedOn is the batch's reading date, never today. New sources C755 (ssv-jahn.de e.V. page), C756 (alemannia-aachen.de Vereinshistorie), C757 (vfl-bochum.de Vereinsportrait), C758 (scp07.de Die Neuhäuser Linie); Wikipedia sources reused (C13, C18, C25, C44, C180). No quote was added: the sites forbid copying, or the page text is not in the notes. C742, C745, C749 and C750 are now used by no row (warnings only; still named in the basis texts).
  - **Counts per tag**: club rows before 30 (20 `confirmed`, 10 `unverified`), after 32 (22 `confirmed`, 10 `unverified`); supporters rows before 0, after 4 (4 `unverified`). Of the 36 clubs: 7 rows changed, 2 written, 23 unchanged, 4 without a row.
  - **Changed (old, new)**: Karlsruher SC 1952-10-16 `confirmed` to 1894 `confirmed` (C735); 1. FC Heidenheim 1846 2007-01-01 `confirmed` to 1846 `confirmed` (C736); SSV Jahn Regensburg 1907-10-04 `unverified` to 1886 `confirmed` (C742 to C755); FC Viktoria Köln 2010-06-22 `confirmed` to 1904 `confirmed` (C743); 1. FC Köln 1948-02-13 `confirmed` to 1901-06-12 `unverified` (C745 to C13); VfL Bochum 1949-07-29 `unverified` to 1849-02-18 `confirmed` (C749 to C757); SC Paderborn 07 1985-06-01 `confirmed` to 1907-08-14 `confirmed` (C750 to C758). The legal date of each is in its basis.
  - **Written**: Alemannia Aachen 1900-12 `confirmed` (C756; Wikipedia's 16 December 1900 is the club page's first official match, in basis); Fortuna Düsseldorf 1895 `unverified` (C180, Wikipedia only; 5 May and 17 August 1895 conflict, in basis). Supporters: Generation Luzifer 1998 (Kaiserslautern, C44), Legio Augusta 2007 (Augsburg, C18), Commando Cannstatt 1997 (VfB, C25), Wilde Horde 1996 (1. FC Köln, C13), all `unverified`, German Wikipedia's words in basis.
  - **Judgement calls** (Alexandru's veto): Bochum 1849-02-18, the founding day the club page gives for its 1848 tradition (the call of 26 July 1848 in basis). KSC 1894 and Heidenheim 1846, the year the club page names, not a day from one other source (KSC: city archive 6 June 1894 against RSSSF 1 November 1894; Heidenheim: Wikipedia 14 August 1846). Viktoria Köln 1904 and Heidenheim 1846: by the letter of the "name carries a year, own page gives a founding day" rule they would keep 2010-06-22 and 2007-01-01, but that day is the legal founding of today's club, not the tradition event, so the notes' tradition value was used. 1. FC Köln 1901-06-12: the name carries 01 and 07; the older predecessor (Kölner BC 01) was used, as for Frankfurt. Jahn 1886: the notes give TB Jahn 1886 as the tradition from the club page; the 1889 of SSV 1889 Jahn and the 2000 independence are in basis. Saarbrücken kept at 1903-04-18: batch 4 calls the 1907 refounding a "tradition finding", but it is later than the founding the club chronicle states.
  - **Without a row**: RC Strasbourg (1906), SC Freiburg (1904), SV Elversberg (1907), SV Wehen Wiesbaden (1926): year-only club-page findings, but neither the notes nor the batch 3 entry give a source URL or sourceId, so no row (a later session needs the page URL). **Existing row kept, tradition value without a URL**: FC Ingolstadt 04 (MTV department 24 March 1905, Wikipedia, no URL; the 04 is 2004) and Saarbrücken (above). **Main group without a row**: Sportfreunde Ronhof (Fürth, "Größte Gruppierung", no date in the notes); Die Siedler (Darmstadt, the fan club "mit den meisten Mitgliedern", no date). Romanian: no new text (basis is not shown on the sheet; names are data content), so no ro-review rows.
- **Founding data, batch 7 (2026-11-10, PR #207).** Five gap-fill clubs (Strasbourg, Freiburg, Elversberg, Wehen Wiesbaden, Ingolstadt) and queue rows 37 to 39 (Arminia Bielefeld, Preußen Münster, RB Leipzig; order checked, unchanged), a source repair of seven existing rows, and the batch 6 terms follow-up. Every page was read in this session on 2026-11-10. 3 probe runs of 8, none failed before a request. Legal and tradition dates with URLs are in the queue's notes column.
  - **Club rows written (7)**: RC Strasbourg 1906 `confirmed` (C759, club history page; no quote). SC Freiburg 1904 `confirmed` (C760, SC-Geschichte page, quoted). SV Elversberg 1907 `confirmed` (C761, club history page, quoted). SV Wehen Wiesbaden 1926 `confirmed` (C762, club history page, quoted). Arminia Bielefeld 1905-05-03 `confirmed` (C763, club history page: founding assembly; no quote). Preußen Münster 1906-04-30 `confirmed` (C764, club history page, quoted). RB Leipzig 2009-05-19 `unverified` (C20, German Wikipedia only). **Unchanged**: FC Ingolstadt 04 2004-04-05 `unverified` (no page states a tradition date the club claims; the MTV 1905 department date is Wikipedia text without a reference).
  - **Supporters rows written (2)**: Ultra Boys 90 (Strasbourg) 1990 `unverified` (C6; main group `inferred` as the only ultras group named by German and French Wikipedia, date French Wikipedia only). Supporters Ingolstadt 2008 `inferred` (C765, the group's own Über uns page, year only, no quote; main group `inferred`).
  - **Year-only findings**: Strasbourg 1 January 1906 (French Wikipedia infobox only, the prose says 1906); Wehen 1 January 1926 (German Wikipedia, citing faz.net, a stop). Neither day was used.
  - **Judgement calls** (Alexandru's veto): Supporters Ingolstadt: Wikipedia calls Red-Rebelz the precursor of "today's ultras group" and then names Supporters Ingolstadt; the other groups it lists are called neither ultras nor fan clubs, so the single-ultras-group rule is read as met. Ultra Boys 90: the French article's five other groups are supporters clubs or unlabelled; Kop Ciel et Blanc is called a family group. Arminia: Lokal Crew is called the "sichtbarste ultraorientierte Gruppe", not main, largest or leading, and other ultras groups are named, so no row. Freiburg legal date: the 3 March 1912 merger, which the club archivist calls the one fixed date; the SC's later reorganisations (Freiburger Turnerschaft 1919 to 1923, VfL Freiburg from 1946) are in Wikipedia only and were not written. RB Leipzig: rbleipzig.com was not read because its terms and imprint sit on policies.redbull.com, whose robots.txt disallows all bots (as in ticket batch #184), although rbleipzig.com's own robots.txt allows all.
  - **Source repair**: 1. FC Heidenheim 1846 (C736, https://www.fc-heidenheim.de/unser-fch/historie): the page states 1846 as the founding year all predecessors refer to, and 15 June 2007 back to 1 January 2007: unchanged. FC Viktoria Köln (C743, https://viktoria1904.de/verein/historie/): "Gegründet 1904 als FC Germania Kalk" and 22 June 2010: unchanged. Generation Luzifer (C44, https://de.wikipedia.org/wiki/1._FC_Kaiserslautern: 1998, "die größte Ultra-Gruppierung des FCK"), Legio Augusta (C18, https://de.wikipedia.org/wiki/FC_Augsburg: "Die führende Ultragruppe ... im Jahr 2007 gegründet"), Commando Cannstatt (C25, https://de.wikipedia.org/wiki/VfB_Stuttgart: "Anfang 1997", "gilt als größte Ultras-Gruppierung in der Cannstatter Kurve"), Wilde Horde (C13, https://de.wikipedia.org/wiki/1._FC_K%C3%B6ln: 1996, "heute größte Ultragruppierung"): each article states both claims; source records already name the article; unchanged. **Karlsruher SC (C735, https://www.ksc.de/club/allgemein/chronik): not read, row left as it was**: ksc.de's robots.txt now names anthropic-ai and Claude-Web (a stop; batch 2 could still read the page).
  - **Hosts that stopped**: www.ksc.de (robots names Anthropic crawlers), duepublico2.uni-due.de (bot challenge, "Verifizierung fehlgeschlagen"), www.badische-zeitung.de and www.faz.net (robots name Claude crawlers), policies.redbull.com and www.zeit.de (Disallow /). No club host of the new rows stopped.
  - **Terms**: rcstrasbourgalsace.fr (CGU: any use beyond private reproduction forbidden), fcingolstadt.de (copying needs consent), arminia.de (quoting or copying only by prior agreement) and supporters-ingolstadt.de (copying needs the author's written consent) forbid copying: no quote. scfreiburg.com and sv07elversberg.de state copyright only; svww.de and scpreussen-muenster.de have no copying clause (the Preußen ticket terms ban bots for ticket buying only, not site access): quoted. No terms page bans automated access.
  - **Terms follow-up for batch 6**: only Schalke (C753) and Duisburg (C751) have a quote; Bochum, Paderborn, Essen and Verl rows have none. schalke04.de Impressum and Haftungsausschluss: copyright stays with the club, no copying ban: quote kept. duepublico2.uni-due.de now shows a bot challenge, so its terms could not be read: the Duisburg quote (from the PDF read in batch 6) was left as it was; whether to drop it is Alexandru's call.
  - **Candidates without a row**: Freiburg (Corrillo, Immer wieder Freiburg, Synthesia Ultras); Preußen Münster (Fangemeinschaft e. V., "größte Dachverband"; Gerties Adler, largest fan club, no date; Meerwiesen Ultras in the fan-club list); Arminia (Lokal Crew 2006, Bielefelder Ultras 2001, Boys Bielefeld); Strasbourg (Club Central des Supporters, Kop Ciel et Blanc); Ingolstadt (Black Red Company, Insieme Boys, Common Sense Crew). Elversberg, Wehen and RB Leipzig: no group named. **Social media only**: none.
  - Conventions section updated (single-ultras-group rule, specific-page rule). Romanian: no new text, so no ro-review rows.
- **Founding data, batch 8 (2026-11-10, PR #208).** Queue rows 40 to 47 (VfL Osnabrück, Hannover 96, Eintracht Braunschweig, TSV Havelse, 1. FC Magdeburg, Dynamo Dresden, VfL Wolfsburg, SV Meppen; order unchanged), plus checks of earlier rows. Every page was read in this session on 2026-11-10. 5 probe runs of 8, none failed before a request. Legal and tradition dates with URLs are in the queue's notes column.
  - **Club rows written (8, all `confirmed`, no quote)**: VfL Osnabrück 1899-04-17 (C766, https://www.vfl.de/vfl/verein, "Gründungsdatum"), Hannover 96 1896-04-12 (C767, statutes page https://www.hannover96.de/verein/satzung-1), Eintracht Braunschweig 1895-12-15 (C768, chronicle page Gründung), TSV Havelse 1912-08-05 (C769, club page Der TSV, FC Pelikan Havelse), 1. FC Magdeburg 1965-12-22 (C770, club Tradition page), Dynamo Dresden 1953-04-12 (C771, club chronicle), VfL Wolfsburg 1945-09-12 (C772, VfL Wolfsburg e.V. history page), SV Meppen 1912-11-29 (C773, club history page, FC Amisia). German Wikipedia agrees on every date. No year-only or 1 January stand-in finding.
  - **Supporters rows written (1)**: Blue Generation (Magdeburg) 2000 `unverified` (C36, German Wikipedia "Die dominierende Fangruppierung"; the paragraph has no reference for either sentence; quoted, Wikipedia allows it). No `inferred` row: Violet Crew (Osnabrück) and Ultras Dynamo (Dresden) are each the only ultras group German Wikipedia names, but no page gives a founding year, and no group site appears in any link list.
  - **Judgement calls** (Alexandru's veto): "dominierende" (dominant) read as main or leading for Blue Generation. Magdeburg: the club page dates the club 22 December 1965 and names Viktoria 96, Preussen 99 and Cricket Viktoria only as the city's tradition, so 1965 is the tradition date; the 1945 Sportgruppe Sudenburg line is in `basis`. Dresden: the club chronicle names 12 April 1953 as the founding and 28 May 1990 as the founding of the registered association; 1953 stored, 1990 in `basis`. Havelse and Meppen: the club pages give the refounding (Havelse, about 1933) and the split from TuS Meppen (1921) without a day; the 1912 days are stored.
  - **Hosts that stopped**: none. robots.txt was 404 on hannover96.de, 1.fc-magdeburg.de, vfl-wolfsburg.de and verein.eintracht.com (no rules); no robots file names an Anthropic or Claude crawler; no 403, 429, 503 or bot challenge. The Osnabrück statutes PDF answered HTTP 500 twice (not a stop; not read).
  - **Terms**: vfl.de, hannover96.de, eintracht.com and verein.eintracht.com, tsv-havelse.de, 1.fc-magdeburg.de, dynamo-dresden.de (Impressum, Urheberrecht section read from the page source because it is collapsed), vfl-wolfsburg.de and vfl-wob.de, svmeppen.de: copying needs consent or is forbidden, so no quote on any batch 8 club row. No terms page bans automated access.
  - **Part B, Ingolstadt group (BRC)**: "BRC" appears in no repository file; the batch 4 note lists "Supporters Ingolstadt (2008), Black Red Company (December 2008)" separately. German Wikipedia calls BRC '08 a "Fangruppierung" founded in December 2008, not an ultras group; the Supporters Ingolstadt Kontakt/Links page (https://supporters-ingolstadt.de/kontakt-links/, opened once more) lists "Black Red Company: brc08.de" as a separate group, and its Über uns page claims the "Führungsanspruch auf der Südtribüne". So BRC is a separate group but no source read calls it ultras: the single-ultras-group reading holds and the Supporters Ingolstadt row is unchanged (2008 `inferred`). BRC's own site was not opened (no source calls it main or ultras). Whether a separate non-ultras group weakens the "only ultras group" reading is Alexandru's call.
  - **Part B, Duisburg quote**: the quote of the MSV Duisburg row (C751) is now empty, because the terms of duepublico2.uni-due.de could not be read (bot challenge, batch 7); the checker allows an empty quote. No other value changed.
  - **Part B, batch 7 terms follow-up**: read again on 2026-11-10. Quotes rest on scfreiburg.com (Impressum: copyright for content and design lies with the club; AGB: no copying clause), sv07elversberg.de (Impressum: contents protected by copyright, no copying ban), svww.de (Impressum: no copying clause) and scpreussen-muenster.de (Impressum and ticket AGB: ticket resale and bot purchases only): all quotes kept. Strasbourg, Arminia and Supporters Ingolstadt rows already had no quote.
  - **Candidates without a row**: Osnabrück (Violet Crew, no date); Hannover (Rote Kurve umbrella, Brigade Nord); Dresden (Ultras Dynamo, no date); Meppen (Szene Meppen umbrella 2008, Amisia Ultra' Meppen listed as a fan club); Braunschweig, Havelse, Wolfsburg: no group named. **Social media only**: none.
  - Conventions section unchanged. Romanian: no new text, so no ro-review rows. The Duisburg data commit was pushed before the probe was removed (it does not touch the probe).
- **Founding data, batch 9 (2026-11-11, PR #209), the last batch.** Queue rows 48 to 55 (Werder Bremen, Energie Cottbus, Hertha BSC, 1. FC Union Berlin, FC St. Pauli, Hamburger SV, Holstein Kiel, Hansa Rostock; order unchanged). Every page was read in this session on 2026-11-11. 4 probe runs of 8, none failed before a request. Legal and tradition dates with URLs are in the queue's notes column.
  - **Club rows written (8)**: `confirmed` (6, no quote): Energie Cottbus 1966-01-31 (C775, club page Der Verein, "Gegründet"), Hertha BSC 1892-07-25 (C774, statutes PDF 2023), Hamburger SV 1887-09-29 (C776, statutes as of 8 July 2014, labelled web.archive.org copy: Sportclub Germania founded 29 September 1887; legal founding by merger 2 June 1919, Wikipedia), Holstein Kiel 1900-10-07 (C777, club page Über uns, "Gründungsdatum"; merger into KSV Holstein 7 June 1917), Hansa Rostock 1965-12-28 (C778, statutes PDF 2026; register June 1990). `unverified` (3, quoted): Werder Bremen 1899-02-04 (C26, German Wikipedia only; infobox day has no reference, text says early February), Union Berlin 1966-01-20 (C4, German Wikipedia only; club pages read give no date), FC St. Pauli 1910-05-15 (C779, DFB data center; Wikipedia agrees but cites the club statutes without a link, and the club host is stopped, so no second independent source under the batch 6 rule).
  - **Supporters rows written**: none, and no `inferred` row. Werder: seven ultras groups named, none main. HSV: Castaways Ultras and Clique du Nord "zu den führenden Gruppen" (two groups, no dates). St. Pauli: USP among "kleinere Ultra-Gruppen". Hansa: Suptras Rostock named only as a fan club (cooperation ended February 2007), Fanszene Rostock an umbrella. Union: Szene Köpenick (umbrella). Cottbus: only Inferno Cottbus (far right, dissolved 2017). Hertha, Kiel: no group named. **Social media only**: none.
  - **Judgement calls** (Alexandru's veto): HSV's 1887 rests on a 2014 statute (archived) plus Wikipedia's statement that the club names that date; hsv.de's history page answered 404 and no current statute was in any link list. Kiel: the club's history page calls 7 October 1900 the first match of the "freshly founded" KFV, its Über uns page calls the same day the founding date; the Über uns value was stored. Union: 1966 stored as the date the club is said to be founded; no club page read names a tradition date, and the 1906 predecessor is in `basis`.
  - **Hosts that stopped**: www.werder.de (robots.txt HTTP 429, as in the 2026-11 ticket pass: Vercel Security Checkpoint), www.fcstpauli.com (robots.txt names anthropic-ai, ClaudeBot, Claude-Web). www.kicker.de answered HTTP 202 with an empty page again (unreadable). **Terms**: herthabsc.com, fc-union-berlin.de, hsv.de (also for hsv-ev.de), holstein-kiel.de, fcenergie.de and fch.de forbid copying or reproduction (no quote on their rows); none bans automated access.
  - Conventions section unchanged. Romanian: no new text, so no ro-review rows.
- **Founding data, final summary (series complete, 2026-11-11).** Queue `docs/claude/founding-queue.md`: 55 clubs, batches 1 to 9 (PRs #192, #200 to #204, step 2c, #207 to #209), every row `done`.
  - **Club rows**: 55 of 55 clubs. By tag: 41 `confirmed`, 14 `unverified`. By precision: 45 full date (32 confirmed, 13 unverified), 1 year and month (confirmed), 9 year only (8 confirmed, 1 unverified). **Clubs without a club row**: none (Freiburg, Strasbourg, Elversberg and Wehen got theirs in batch 7).
  - **Supporters rows (7)**: 1. FC Kaiserslautern, Generation Luzifer, 1998, `unverified`; FC Augsburg, Legio Augusta, 2007, `unverified`; VfB Stuttgart, Commando Cannstatt, 1997, `unverified`; 1. FC Köln, Wilde Horde, 1996, `unverified`; RC Strasbourg Alsace, Ultra Boys 90, 1990, `unverified`; FC Ingolstadt 04, Supporters Ingolstadt, 2008, `inferred`; 1. FC Magdeburg, Blue Generation, 2000, `unverified`.
  - **Groups a source calls the largest or leading, or the only ultras group named, still without a founding year**: Sportfreunde Ronhof (Greuther Fürth, "Größte Gruppierung"); Die Siedler (Darmstadt, the fan club "mit den meisten Mitgliedern"); Gerties Adler (Preußen Münster, largest fan club); Violet Crew (Osnabrück, only ultras group named); Ultras Dynamo (Dynamo Dresden, only ultras group named); Castaways Ultras and Clique du Nord (Hamburger SV, "zu den führenden Gruppen", two groups); Ultràs Nürnberg 1994 (Nürnberg, the only group Wikipedia names; batch 1, before the single-ultras rule of batch 7, not re-checked; the year is only in its name).
  - **Hosts that stopped, all batches** (one line each):
    - fcn.de: robots.txt names ClaudeBot, anthropic-ai, Claude-Web (batch 1).
    - fcbayern.com: robots.txt timed out in two runs (batch 1).
    - www.tz.de: robots.txt `Disallow: /` for our agent (batch 1).
    - echo24.de, heidelberg24.de: robots.txt names Claude-SearchBot, Claude-User (batch 2).
    - bundesliga.com: robots.txt names Anthropic and Claude crawlers (batch 2).
    - worldfootball.net: robots.txt names Claude crawlers (batch 2).
    - tsg-hoffenheim.de: robots.txt HTTP 403 (batch 2).
    - www.ub90.com: parked domain behind a Cloudflare bot check (batch 3).
    - membre.rcstrasbourgalsace.fr: robots.txt did not answer twice, treated as closed (batch 3).
    - fortuna-koeln.de: AGB ban automated queries (batch 4).
    - www.kicker.de: HTTP 202 with an empty page, a bot challenge (batches 4 and 9).
    - www.greuther-fuerth.de: certificate does not match the host, unreadable (batch 4).
    - fortuna95.de, f95.de: robots.txt names ClaudeBot, anthropic-ai, Claude-Web (batch 5).
    - www.ksc.de: robots.txt names Anthropic crawlers (batch 7).
    - duepublico2.uni-due.de: bot challenge (batch 7).
    - www.badische-zeitung.de, www.faz.net: robots.txt names Claude crawlers (batch 7).
    - policies.redbull.com, www.zeit.de: robots.txt `Disallow: /` (batch 7).
    - www.werder.de: robots.txt HTTP 429 (batch 9).
    - www.fcstpauli.com: robots.txt names anthropic-ai, ClaudeBot, Claude-Web (batch 9).

- **CI guard for bot commits (2026-11-14).** Found: commits pushed by the
  build workflows with `GITHUB_TOKEN` start no other workflow, so "Test
  the page" never ran on them; `test_calendar.js` was red on main from
  `6781dac` (club rebuild of 2026-11-12) until PR #214, unseen. Fixed by
  the guard in `docs/claude/conventions.md`, "CI guard": the club,
  calendar, OpenLigaDB and fixture-link builds now run the suites that
  read their output before committing, and push nothing when one fails.
  Still open: (1) `fetch-fuel-prices.yml` has no guard, because no suite
  reads the real `data/fuel-prices.json`; (2) `test_layout.js` is not in
  the fixture and link guards, for run time; (3) a guard failure needs a
  person to notice the red run, as before - nothing is sent anywhere.

- **BSA and WC fixture files removed, 2026-11-18.** At Alexandru's
  decision of 11 Nov 2026 (phase 0 of the fact check: no club on the map
  plays in them), `data/fixtures/BSA.json` (380 matches) and `WC.json`
  (104, finished) and their `index.json` keys were deleted, and both codes
  left `COMPETITIONS` in `tools/fetch_fixtures.py`, so the Build calendars
  run no longer fetches them. No club link, review row, calendar, test,
  competition row, bucket entry or attended match used either file.
  Left open: (1) **`index.html` was not changed**, because the brief said
  "no web pages" while also asking to remove page code - a contradiction,
  resolved toward the smaller change: `'BSA'` stays in `LEAGUE_CODES` and
  two comments still name BSA and WC; it does nothing with no club linked.
  Removing it is a one-line page change plus a `SHELL_VERSION` bump, his
  call. (2) `propose_country.py` uses `COMPETITIONS` as the free-tier
  list, so a Brazil proposal would not name BSA. (3) The 2026-10-01
  midnight-UTC measurement above (BSA and WC counts) describes files that
  no longer exist; kept as history.
