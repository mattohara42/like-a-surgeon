# BUILD_PLAN

Milestones are gates. Do not begin a milestone until the previous one is
reviewed and signed off in chat. Data expansion (see "Track D") runs in
parallel and has no gate.

---

## M0 — Documentation and decisions

Read `CLAUDE.md` and `SPEC.md`. Produce or update `ASSUMPTIONS.md` and
`QUESTIONS.md`. Resolve the questions with Matt before M1.

**Gate:** Matt has answered `QUESTIONS.md`.

---

## M1 — Data layer and loader

The single most important milestone. No UI work of any kind, including scratch
renderers.

1. Finalize `data/SCHEMA.md` against the seed files.
2. Build the sharded data layout: `data/artists/*.json`, `data/edges/*.json`,
   `data/scenes/*.json`, `data/machines/*.json`, `data/labels/*.json`,
   `data/threads/*.json`, `data/demos/*.json`, plus `data/manifest.json`.
3. Write `tools/validate.js`: checks every reference resolves, every required
   field is present, every confidence tier is legal, no orphan nodes, no
   duplicate ids. Run it in CI-style from the command line.
4. Solve the `file://` problem now. Dev uses `tools/serve.js` (Node, stdlib
   only). Release uses `tools/bundle.js` to inline all JSON into a single
   `data.bundle.js` module. Both must be one command.
5. Expand the seed dataset to the M1 target: 120 artists, 25 machines, 20
   scenes, 30 labels, 350 edges, 5 threads. At least 60 edges cross lineages.
   At least 30 edges carry a demo id.

**Gate:** Matt reviews a generated report of counts by lineage, edge type, and
confidence tier, plus the twenty edges you are least sure about, plus twenty
randomly sampled `whatToListenFor` fields. Reading those twenty is the real
quality check on the whole dataset.

**Gate passed.** Matt reviewed `docs/m1-gate-report.md` and closed M1 in chat.
The step-5 dataset targets were not met at closing (39 artists of 120, 61 edges
of 350, 12 machines of 25) and they are not abandoned: they move to Track D as
its destination, which is where the plan always said data expansion lives.
`npm run report` keeps measuring the distance. Closing M1 opens M3, since M2
shipped ahead of the gate.

---

## M2 — Graph renderer

Static first, no timeline. Left-to-right time axis, lineage lanes, SVG, viewport
culling from the first commit. Pan and zoom. The three semantic zoom levels with
collapse and expand animation. Node and edge hit testing. Render the whole M1
dataset at 60fps or raise the problem.

**Gate:** performance at 2x the M1 dataset size, simulated by duplication.

**Shipped ahead of its gate** (A72). The 2x check was run headless, where
`render()` averaged 1.9ms against a 16.7ms budget. A spot check in a real
browser is still logged in BACKLOG.

---

## M3 — Reading surface

Detail panels for nodes and edges. Reading-level selector with localStorage,
shipping two-way (Teen, Adult) at M3 and widening to three-way when the Kid
register lands in Track D. Build the selector to read available registers from
the data rather than hardcoding two.
Confidence legend. Search. Outbound streaming-search links. Typography pass.

**Gate:** Matt's 13-year-old uses it without instruction and gets somewhere.

**Build complete, gate open.** Every step in `docs/m3-architecture.md`
shipped in PRs #16 to #21, plus Arrange by (Q19), which Matt asked for
mid-milestone. On 2026-10-03 Matt removed Arrange by and the reading-level
selector as confusing: the map is laid out by lineage only, and the Teen and
Adult texts were merged into one (A343). `docs/m3-gate-notes.md` covers how to run the gate session.
M4 does not open until the gate is passed.

**Gate passed.** Matt passed M3 in chat on 2026-09-29 and opened M4. The
work since the build closed (welcome card and missions, quiet dot-to-dot
edges, the ripple, depth fade, reduced motion, the colour-vision palette)
is logged in A249 to A259.

---

## M4 — Audio engine

`audio/` module. Machine voices, the ported SQUELCH 303 worklet, the dub FX
chain, pattern playback, A/B switching. Demo definitions load from
`data/demos/`. Visual feedback tied to playback. A global mute and a volume
that a kid cannot blow his ears out with.

**Gate:** ten demos across three lineages, each tied to a real edge.

**Opened** 2026-09-29. The design goes to `docs/m4-architecture.md` for
sign-off before any `audio/` code is written, as M1 to M3 did.

**Moved on** 2026-09-30. Matt started M5 with nine playable demos (A278
to A280), skipping demos 5 and 10 for now. The Planet Rock A/B is still a
draft (Q30). The by-ear listen, and the Safari and Firefox check (Q27),
are still to do.

---

## M5 — Timeline, threads, overlays

Timeline scrub with play/pause and keyboard stepping. Thread player with
framing text and audio through-line. The four overlays.

**Gate:** a cold reader can complete a thread start to finish and explain what
they learned.

**Opened** 2026-09-30. The design is in `docs/m5-architecture.md` for
sign-off before any code, as M1 to M4 did. Most of the timeline already
exists, so M5 is mainly the thread player and the lenses.

**Built** 2026-09-30, steps 1 to 6 (A281 to A288): the receding past, the
thread player, five launch threads, and the lenses (replaced on 2026-10-03
by the tag list on each edge's panel, A343). Waiting on the gate,
which Matt runs with a cold reader; `docs/m5-gate-notes.md` is the script.

**Added ahead of the gate** 2026-10-02, at Matt's request: Six Degrees of
Weird Al (A340), a route-finding game on the same drawer, chip and
route-lighting pattern as the thread player. It stays on the welcome card
for the gate session; a cold reader choosing it over a thread is a
finding.

---

## Cards — the phone version (outside the milestone order)

Matt asked for it on 2026-09-30 with the M5 gate still open (A309).
Design and gate are in `docs/cards-architecture.md`. **Built**
2026-09-30 (A310). **Gate:** the kids use it on their own phones without
being shown how, each gets five cards in and can say what one connection
was about, and it is checked on a real iPhone in Safari. Six Degrees of
Weird Al was added to Cards on 2026-12-08 (A347).

---

## M6 — Polish and release

Transitions, keyboard navigation everywhere, empty and error states, a first-run
guided tour, bundling, offline verification, then a hosting path.

---

## Track D — Data expansion (parallel, ungated, never finished)

Runs alongside every milestone from M1 forward. Adding an artist is one file
(`data/manifest.json` is generated, so there is no manifest line to edit).
`docs/adding-artists.md` is the working guide: the file, the edges, what
picks a new artist up automatically, and what the Six Degrees game needs.
Each expansion batch is its own commit with its own
validator run and its own confidence-tier report.

Suggested batch order after M1:
1. Deepen dub, electro, and Detroit, the spine Matt cares most about.
2. Underground and 80s/90s hip-hop production lineage in depth.
3. Outre electronic: musique concrete, Radiophonic Workshop, krautrock, IDM.
4. Fill the rock spine forward to the present.
5. Machines and labels to full coverage.
6. ~~Kid (7-11) register written across the whole dataset.~~ Dropped on
   2026-10-03 when the reading levels were removed (A343).
7. Long tail, forever.

Progress: batches so far have covered dub, electro and Detroit, the UK
rock spine, the founding Bronx generation, 80s hip-hop production, and
all three Q21 batches (90s groups and producers, the most-sampled breaks,
classic rock), batch 3 (outré electronic) in a first pass, a funk/dub
batch (A180), an orphan-closing batch that connected Transmat, KMS
and Rockers International to the main graph (A184), a bridge-edge
pass that merged three more scene/label islands without adding new
nodes (A189), and a sample-hub/Native Tongues batch (A191) that added
Isaac Hayes, the Isley Brothers, Bob James, Syl Johnson, De La Soul,
Prince Paul and Mantronix, plus the Casio MT-40 machine. Batch 5 is
half done. Machines exceeded 25 in PR #23 and again this batch, and
labels later reached their target too. A small label batch added Stones Throw Records,
closing a gap already visible in Madlib's, MF DOOM's and J Dilla's own
blurbs, plus Stan Getz and Luiz Bonfá as a sample hub into J Dilla's
'Runnin''. An overnight run then closed out the last Q21 sample-hub
waits (Michael Jackson, Joni Mitchell and Janet Jackson), gave the Amen
break its jungle crossing (Shy FX), closed the G-funk gap (George
Clinton solo and Dr. Dre), and authored two new scenes, `britpop` and
`cologne-krautrock`, the latter deliberately kept separate from
`dusseldorf-kling-klang` despite both sitting under the "krautrock"
umbrella, since their institutional roots (a state broadcaster's studio
against a band's private one) are genuinely different stories. Two more
batches followed: Enjoy Records (Bobby Robinson) and Big Daddy Kane
closed further BACKLOG waits, then a `uk-jungle` scene joined Shy FX
with Goldie, whose own account of inspiring David Bowie's 'Earthling'
(1997) runs this map's usual older-artist-shapes-younger-successor
pattern in reverse. A batch bringing MC Shan, Kool G Rap and Roxanne
Shanté onto the map, each with a documented Marley Marl production
edge, brought the artist count to 120 and **met the M1 target** for the
first time; the Juice Crew is nearly closed out too (only Craig G still
waited, and A240 later closed that). A `chess-records` label batch followed, giving the rock spine
its first blues-label edge (the Rolling Stones' 1964 Chicago sessions),
then `sheffield-idm` joined Aphex Twin and Autechre as a scene built
around a label's marketing decision (Warp's 1992 "Artificial
Intelligence" compilation) rather than a shared city, and `motown`
closed with an edge into Michael Jackson (Berry Gordy reassigning
"I Want You Back" from Gladys Knight to the Jackson 5). A final batch
added `stax` and the `memphis-stax` scene, splitting one history (the
label's 1968 catalogue crisis, and the in-house writing system that
predates and outlasts it) across a label edge into Isaac Hayes and a
scene edge into The Charmels. A four-label batch then met the M1
label target (30): Loud (Wu-Tang's solo-freedom deal), Food (sending
Blur's second album back for a single), Island (the Compass Point band
built around Sly and Robbie) and Elektra (shelving KMD's 'Black
Bastards'), each with one label edge into an artist already on the
map. Atlantic was planned and dropped (A229). A scene batch then met the M1 scene target
(20): the Juice Crew in Queensbridge, Native Tongues, West Berlin, Long
Island and Los Angeles gangsta rap, all built from artists already on
the map, with nine edges including two Honey Drippers and James Brown
samples on 'Eric B. Is President' (A233, A234). An edge-only batch followed with eleven edges
between nodes already on the map, closing the Kling Klang orphan and
linking Joy Division back to Bowie and Kraftwerk (A236). A second edge-only
batch added eight more, among them Hendrix's Isley Brothers apprenticeship,
the Minimoog bass on 'Flash Light' and two Trax label edges (A237). A third edge batch
added five more, including two label edges an artist's own record
already implied (Ariwa, Sugar Hill) and the 1975 move of James Brown's
horn section into P-Funk (A238). A fourth batch added six more,
including the Willie Dixon/Chess Records credit dispute behind 'Whole Lotta
Love' and Kool G Rap's line into Nas (A239). A run of smaller batches then closed named waits in BACKLOG:
Craig G and Boogie Down Productions (A240), Shel Talmy and the Brunswick
orphan (A241), five producers (A242), On-U Sound with African Head Charge
and Tackhead (A243), and Nirvana, Madonna, Coolio and Rick Derringer
(A244 to A247), which anchored the Weird Al parody edges and closed the
last plain-name `keyProducers` entries on his record. The most recent
batch gave Autechre the Sheffield IDM scene edge Aphex Twin already had
(A248). The Six Degrees work of 2026-10-01 and 10-02 then used the
report's new reach section as a worklist: twelve edges between nodes
already on the map closed most of the gap (A332, A333, A335, A336).
Then four Yankovic edges to artists already on the map (A337) and eleven
new artists, each with its parody edge (Queen, the Knack, Devo, Toni
Basil, Lady Gaga, Chamillionaire, the Doors, Frank Zappa, Eminem, Robin
Thicke and the Foo Fighters), plus five edges tying them into the rest of
the map (A338, A339), brought every artist within six hops. `npm run
report` has the current distance on every remaining target.

## Definition of done for any milestone

Validator passes. No console errors. `CONFIG` holds every tuning value.
`ASSUMPTIONS.md` current. `BACKLOG.md` updated with everything deferred.
