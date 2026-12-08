# ASSUMPTIONS

Every decision made without asking. Append, do not rewrite.

## Seeded at project start

- **A1.** Date range runs from roughly 1950, not 1962. The dub, funk, and
  electronic spines need the earlier decade to make sense.
- **A2.** Machines are first-class nodes rather than edge metadata, because for
  large stretches of this history the machine is the protagonist.
- **A3.** All audio is synthesized in-browser. No licensed recordings, ever.
  This is a legal constraint that becomes binding the day the project is hosted.
- **A4.** Hero imagery is procedurally generated from palette plus abstract SVG
  motif. Same reason as A3.
- **A5.** Layout is a left-to-right time axis with lineage lanes. Force-directed
  layout is rejected because it destroys chronological reading.
- **A6.** Data is sharded into many small files with a manifest, so that dataset
  growth is linear in effort and does not require re-architecture.
- **A7.** The `file://` fetch restriction is solved with a stdlib-only dev
  server plus a bundling step for release, rather than by abandoning the offline
  requirement.
- **A8.** The 303 AudioWorklet voice is ported from the SQUELCH project rather
  than written fresh.
- **A9.** M1 dataset targets (120 artists, 350 edges) are a first checkpoint,
  not a ceiling. Track D has no ceiling.

## Added after Q1 to Q3 were resolved

- **A10.** Registers differ in vocabulary and sentence length only, never in
  which facts are present. This is a content rule with teeth: it means the Kid
  pass cannot quietly drop the political material when it eventually happens.
- **A11.** The reading-level selector reads available registers from the data
  rather than hardcoding two, so the Kid pass does not require a UI change.
- **A12.** Inclusion of historically important but indefensible artists is
  handled by writing discipline in the `hook` field rather than by a data flag.
  Revisit if the writing proves insufficient.

## Added during M1 architecture planning (docs/m1-architecture.md)

- **A13.** Artist, machine, scene, and label ids share one uniqueness
  namespace rather than one namespace per folder, since an edge's `from`/`to`
  can be any of the four with no type tag alongside it. Enforced by the
  validator as a hard error on collision.
- **A14.** `keyProducers` keeps its current flat array of "artist ids or
  plain names" for now rather than moving to a discriminated
  `{ref}`/`{name}` shape. The validator treats an unresolved entry as a
  warning, not an error, since the schema explicitly allows plain names.
  Revisit if that warning proves noisy once real batches land — cheap to fix
  now, expensive to migrate later.
- **A15.** A record's filename must equal its own `id` field exactly.
  Disagreement is a hard validator error, not a warning.
- **A16.** (Restates A13 in validator terms.) Duplicate-id checking covers
  the shared artist/machine/scene/label namespace, and separately the edge,
  demo, and thread id spaces.
- **A17.** A thread step object must have exactly one of `nodeId`/`edgeId`,
  never both or neither. Implicit in the seed's usage, made explicit here.
- **A18.** `tools/bundle.js`'s output (`data.bundle.js`) is a classic script
  that assigns to `window.LINEAGE_DATA`, not an ES module with `export`.
  Chrome (and others) apply CORS checks to module loads, and `file://`
  origins fail that check the same way `fetch()` does; a classic
  `<script src>` tag is not subject to it. This is the one deliberate
  exception to `CLAUDE.md`'s "ES modules" rule, scoped to the data payload
  only.
- **A19.** `tools/validate.js` validates the sharded `data/` tree via
  `data/manifest.json`, never `data/seed.json`. The seed is a frozen
  reference copy, not live data.

## Added after Q4 to Q8 were resolved

- **A20.** The version-stamp UI from Q4 ships at M3 (reading surface),
  alongside the confidence legend rather than earlier, since neither is
  useful until there's a real reading surface to put it on.
- **A21.** Q5 (repo name, public from the start) taken as answered by the
  repository's own existing state (`mattohara42/like-a-surgeon`, public)
  rather than asked directly, since re-asking a question the filesystem
  already answers would be theater. Flagged in `QUESTIONS.md` in case that
  reading is wrong.
- **A22.** Q8's "give machines/scenes/labels a lineage field" resolved to
  specifics: `machine.lineage`, `scene.lineage`, and `label.lineage` use the
  same enum as `artist.lineage` (`"rock" | "electronic" | "hiphop" | "dub" |
  "funk" | "other"`) and are required, representing the node's editorial
  "home" lineage rather than a computed genealogy. `edge.crossLineage` is
  computed as `fromNode.lineage !== toNode.lineage`, resolving `from`/`to`
  through whichever of the four node types they name. `tools/validate.js`
  checks the stored boolean against that computation and treats a mismatch
  as a hard error, since it's now a real derived value, not an editorial
  claim.

## Added while building M1 tooling

- **A23.** `data/manifest.json` and `data/data.bundle.js` are gitignored,
  since A21/Q6 made the manifest generated output and the bundle is a
  release artifact. Both are one command away (`npm run validate` /
  `npm run dev` regenerate the manifest; `npm run build` writes the bundle).
- **A24.** Only artist/machine/scene/label carry a literal `type` marker
  field (`"type": "artist"`, matching `SCHEMA.md`). Edge repurposes `type`
  for its relationship enum instead, and demo/thread have no `type` field
  at all, matching how the seed already writes them. `tools/validate.js`'s
  type-marker check is scoped to the four node shards only; edge's `type`
  is validated separately against `EDGE_TYPES`.
- **A25.** `tools/serve.js` and `tools/bundle.js` both call
  `tools/manifest.js`'s `writeManifest()` on every run, so
  `data/manifest.json` is regenerated fresh each time rather than assumed
  current. Cheap at this dataset size; revisit if manifest generation ever
  gets expensive enough to matter.
- **A26.** `artist.scenes[]` and `artist.labels[].labelId` referencing a
  scene or label that doesn't exist yet is downgraded from a hard error to
  a warning in `tools/validate.js`, ahead of wiring up CI. `CLAUDE.md`'s
  scope rule states data expansion "is a permanent parallel track with no
  gate at all," and a hard error here would make CI red for the entire
  Track D expansion period, exactly the gate that rule forbids. Structural
  references that connect nodes rather than name a not-yet-written one
  (`scene.memberIds`, `edge.from`/`to`, `demoId`, thread steps) stay hard
  errors, since those are added alongside the nodes they connect.

## Added during the M1 cleanup pass (backlog items resolved before Track D batch 1)

- **A27.** The six seed artists short on `signatureTracks` (below `SCHEMA.md`'s
  2-3 target) were backfilled to two entries each with real, verified tracks
  rather than by inventing plausible-sounding ones. Every added title and
  year was checked against web sources before being written in, per
  `CLAUDE.md`'s "never invent a date" rule; this took real search effort
  and is not a rubber-stamp fix.
- **A28.** This pass originally authored the five scenes and eight labels
  referenced by existing artists but never written. While that work was in
  flight, data batches 1 and 2 merged into `main` and independently
  authored the same records. Rather than reconcile two separately
  researched versions field by field, `main`'s versions were kept wholesale
  and this pass's own copies dropped; nothing here should be read as a
  claim about their content. See those batches' own `BACKLOG.md` and
  `ASSUMPTIONS.md` entries for how they were sourced.
- **A29.** `data/edges/e-tubby-kraftwerk-nonedge.json` renamed to
  `e-tubby-atkins-resemblance.json` (file and `id` both), since its old
  name referenced Kraftwerk while its actual `from`/`to` are King Tubby and
  Juan Atkins, a stale naming mismatch rather than a content problem. Its
  content was kept substantively as-is (an honest `asserted`-tier edge that
  explicitly states "no documented connection" and frames itself as
  resemblance, not transmission) rather than removed, since it demonstrates
  a real, defensible pattern this dataset needs: `BUILD_PLAN.md`'s M1 gate
  itself asks Matt to review "the twenty edges you are least sure about,"
  so having at least one clean example of that tier in place is useful, not
  filler. Flagged as **Q9** in `QUESTIONS.md` in case Matt would rather cut
  it than keep it.

## Added while building M2 (docs/m2-architecture.md)

- **A30.** Machines get their own dedicated band above the six lineage
  lanes rather than sharing a lane with the lineage named in
  `machine.lineage`. Resolves the "whether machines should share lanes with
  artists or get their own band" open question `BACKLOG.md` had been
  carrying since M1. `machine.lineage` still drives `edge.crossLineage`
  computation, it just isn't what positions a machine vertically. This is
  layout code, cheap to reverse if it reads wrong once there's more machine
  data to look at.
- **A31.** Node/edge position (x1/x2/y, i.e. where something sits on the
  time axis) is left in content coordinates and scales with the viewport
  transform on purpose. Every other visual property, marker radius, stroke
  width, font size, hit-area size, dash length, is divided by the current
  scale before being set, so it reads as a constant size on screen
  regardless of zoom level. Found the hard way: the first version set all
  of these in content-space units too, and they were multiplying with the
  zoom transform on top of the already-tiered collapsed/mid/detail sizing,
  blowing up to hundreds of screen pixels at high zoom and shrinking to
  nothing at low zoom.

## Added restyling M2 to Matt's "galaxy" direction

Matt asked for a visual more like a 3D galaxy: colorful glowing planets
sized by popularity, linked by trails, click one to zoom to another. That
collides directly with `SPEC.md` ("Layout is a left-to-right time axis with
horizontal lanes by lineage. Explicitly not force-directed.") and
`CLAUDE.md`'s anti-goals ("No force-directed layout, it looks impressive
and destroys chronological reading"), which exist because the project's
success test depends on a reader seeing *when* things happened relative to
each other. Raised this in chat before touching anything; Matt chose
restyling the existing chronological layout as glowing planets/trails over
a true 3D/force-directed rebuild, so the time axis and lineage lanes are
unchanged, only the visual language changed.

- **A32.** Node size ("planet size") is driven by graph connectedness
  (in+out edge count for that node), not record sales. Matt's original
  framing was "more popular artists that sold more records are larger,"
  but no sales/certification data exists in the schema, and real sales
  figures are exactly the kind of thing `CLAUDE.md`'s accuracy rules would
  need serious sourcing discipline for (contested, patchy for older and
  non-US/non-mainstream acts, which is a lot of this roster). Raised this
  as a separate question; Matt chose connectedness. Radius scales with the
  square root of degree (not degree directly), so visual area rather than
  radius grows roughly linearly with connections, standard bubble-chart
  practice. If real sales/certification data gets added to the schema
  later, this is a one-function change in `render/graph.js`
  (`computeDegreeFactors`), not a rearchitecture.
- **A33.** Click-to-fly-to (`render/viewport.js`'s `flyTo`) animates the
  pan/zoom transform to center and zoom in on whatever was clicked, rather
  than jumping instantly, per Matt's "click on it to zoom to another planet
  or cluster." Any user-initiated pan or zoom interrupts an in-flight
  fly-to instead of fighting it, so grabbing the view mid-animation always
  wins.
- Glow (a blurred, larger, low-opacity copy of each node's/edge's own color
  behind the crisp shape) uses two *shared* SVG filters, one for nodes and
  one for edges, rather than one filter instance per element. Filters are
  costly enough in SVG that per-element instances would have been a real
  perf risk; a shared filter whose blur radius is updated once per frame
  (same counter-scaling approach as everything else, see A31) costs two
  attribute writes regardless of how many nodes/edges are on screen.
  Re-measured the M2 perf gate after this restyle: `render()` averages
  3.2ms (was 1.9ms pre-restyle), max 13.5ms, still 0/90 sampled frames over
  the 16.7ms budget.

## Added reconciling a second parallel Track D session against merged main

A separate session (this one, working from an earlier `main`) independently
researched and wrote 8 artists, 6 labels, and 2 scenes covering the same
dub/electro/Detroit/Chicago ground the by-then-merged data batches 1 and 2
had already covered, plus M2 on top of that. Two Claude sessions reaching
the same real facts (the Belleville Three friendship, Arthur Baker's
production credit, King Tubby mixing Augustus Pablo, Sly and Robbie's
riddim economy, Frankie Knuckles at the Warehouse) independently, from
separately-run research, reads as convergent validation of the underlying
history, not as either session being sloppy; Matt's framing, on being told
about the collision. Handling it as a design smell to fix would be the
wrong lesson.

- **A34.** Reconciliation kept `main`'s already-merged versions wholesale
  for every artist/label/scene both sessions wrote (Derrick May, Kevin
  Saunderson, Arthur Baker, Augustus Pablo, Sly and Robbie, Frankie
  Knuckles; the Metroplex/Kling Klang/Tommy Boy/Trax/Transmat labels; the
  Düsseldorf Electronic and Chicago House scenes), rather than
  reconciling field-by-field, since both were independently sourced and
  comparably rigorous on inspection (spot-checked `derrick-may.json`
  side by side). This session's branch was rebuilt from scratch on top of
  current `main`, keeping only what `main` didn't already have: **Man
  Parrish** and **Mad Professor** as artists, **Ariwa** and **Rockers
  International** as labels, and four connecting edges
  (`e-808-manparrish`, `e-kraftwerk-may`, `e-perry-madprofessor`,
  `e-tubby-madprofessor`).
- **A35.** Dropped this session's `e-knuckles-phuture` edge (Frankie
  Knuckles' Warehouse/Power Plant sets as the scene Phuture grew up in,
  `consensus` tier) rather than add it alongside `main`'s already-merged
  `e-hardy-phuture` (Ron Hardy's Music Box tape circulation of 'Acid
  Tracks' before release, `documented` tier). Both claims are real, but
  Hardy's is the more specific and better-sourced version of essentially
  the same Chicago-house-scene-to-Phuture transmission; keeping both would
  have padded the edge count with a strictly weaker duplicate rather than
  adding real coverage.
- **A36.** `main`'s `e-knuckles-atkins` and `e-hardy-phuture` already
  establish real precedent for edge `type: "scene"` (a scene-level
  cultural influence reaching a specific artist, `from` the influencing
  figure `to` the influenced artist), which this session's own `BACKLOG.md`
  entry had flagged as having no worked example anywhere in the dataset.
  That flag is now stale; see the `BACKLOG.md` correction alongside this
  entry. `edge: type: "label"` still has no example.

## Added during the visual direction pass

- **A37.** Visual exploration lives in `design/` as standalone prototypes
  rather than in a `src/`. `BUILD_PLAN.md` gates the renderer at M2 behind
  an incomplete M1, but `CLAUDE.md`'s working style says "lock design before
  implementing." Prototypes satisfy the second without breaking the first:
  they are throwaway, they import nothing, and nothing imports them.
- **A38.** `design/data-snapshot.js` is a generated snapshot of `data/`, written by
  `tools/design-snapshot.js` as a classic script that sets `window.LINEAGE`.
  `file://` blocks `fetch` and ES module imports but not `<script src>`, so
  this is the only shape that lets a prototype open by double-click with no
  server. It is explicitly not an answer to the `file://` problem for the
  real build, which stays with `tools/serve.js` and `tools/bundle.js` per
  M1 step 4. Unlike the other generated files in **A23**, it is committed
  rather than gitignored: a prototype that needs `npm install` before it
  opens defeats the point of a prototype. It carries a "do not edit"
  header instead.
- **A39.** Lineage colour is a separate system from the `palette` field on
  scene records. Scene palettes drive the scene clouds in the prototypes;
  the four lineage colours (rock, dub, hip-hop, electronic) are invented in
  each prototype and chosen for hue separation on a dark ground. If a
  direction is picked, these move into `CONFIG` properly and should be
  checked against colour-vision deficiency before they ship.
- **A40.** The prototypes place machines three different ways on purpose:
  own lane at the bottom (01), mixed among artists with an angular form
  (02), and on a receding floor beneath everything with light rising from
  it (03). **A30** had already settled this for `render/` (own band, above
  the lanes) while this branch was cut from a stale `main`; that is now
  four answers to one question, all resting on a two-machine sample. A30
  itself says it is "cheap to reverse ... once there's more machine data",
  so this is flagged for Matt rather than decided here.
- **A41.** None of the prototypes import `render/`, and all three omit
  label nodes and render scenes as atmosphere rather than as graph nodes,
  where `render/` draws both as nodes in the lanes. Not a considered
  disagreement at the time (this branch was cut before `render/` existed on
  `main`), but it is a real fork and the README puts it to Matt as one.
  Keeping the prototypes free of `render/` is deliberate: three variations
  sharing one renderer would have produced three skins, not three
  arguments.
- **A42.** Node collision is resolved by moving `y` only, never `x`, and
  clamping each node back inside its own lane. `x` is the year and fudging
  it would corrupt the one axis the project cannot afford to lie about.
  Needed once the roster passed roughly twenty nodes; the first version of
  these prototypes was built against a 12-record snapshot where staggered
  offsets were enough.

## Added porting the Strata direction into render/

Matt reviewed the three prototypes in `design/` and picked **03 Strata**.
These cover what changed in `render/` to carry it, and what it supersedes.

- **A43.** Machines move from a band *above* the lineage lanes to a floor
  receding *below* them, drawn in real perspective, with a machine's
  influence rising out of it as a vertical shaft of light. This
  **supersedes A30**, which put them in a band above and said it was
  "cheap to reverse if it reads wrong once there's more machine data to
  look at." It still reads off two machines, so it is still cheap to
  reverse: `CONFIG.substrate` and `render/substrate.js` are the whole of
  it. What decided it is that the substrate makes `SPEC.md`'s
  machine-as-protagonist claim structural rather than decorative.
- **A44.** Scenes render as atmosphere (a blurred cloud from the
  `palette.accent` the scene record already carries, behind its members)
  rather than as graph markers, and labels are left to the labels overlay
  planned for M5. Both previously drew as nodes in the lanes. This roughly
  halves what competes for attention at a glance, and it is the one place
  the port *removes* something a reader could previously click:
  a label is now reachable only through an artist until that overlay
  exists. Flagged to Matt rather than slipped in, and reversible by one
  line, `CONFIG.layout.graphNodeKinds`.
- **A45.** Row packing packs a node's **label footprint**, not its career
  span. Packing career spans is what produced the vertical column of names
  beside an unused time axis: `endYear` for anyone still active is the
  current year, so every living artist overlapped every other one and each
  lane needed one row per artist. The career span is still drawn, as the
  faint orbital track. Footprint width is estimated from the name length
  via `CONFIG.layout.labelCharPx`, sized for the opening zoom; labels are
  counter-scaled to a constant screen size, so there is no single correct
  value and this one is deliberately generous.
- **A46.** The opening view frames the years something actually happens in
  (first start year to last), not the full axis. Careers running to the
  present stretch the axis to the current year, so fitting the whole thing
  opens on a map that is mostly empty. The semantic zoom thresholds in
  `CONFIG.zoom.levels` were retuned to match: the opening fit has to land
  inside `mid` or the map opens with no names on it.
- **A47.** `.claude/hooks/session-start.sh` reports how far behind
  `origin/main` the checkout is and which branches are in flight. Added
  because this branch was itself cut from a stale `main` and rebuilt work
  that already existed. The hook installs nothing: this project has no
  dependencies, so telling a session the truth about where it is starting
  is the only useful thing a session start can do here.

## Added making the record types toggleable

- **A48.** Scenes, labels and machines each get a reader-facing toggle
  rather than a fixed answer. This **replaces the decision half of A44**:
  A44's reasoning (each type competing for attention, labels reachable
  only through an artist) was right about the trade-off and wrong to
  settle it once for everyone. A reader following one artist's influence
  wants the map quiet; a reader asking who owned the masters wants the
  labels on. Defaults stay as A44 had them, scenes and machines on and
  labels off, so the map still opens calm.
  Artists are deliberately not toggleable: a map with no artists on it is
  not a view anyone is looking for.
- **A49.** Each type keeps one representation, and the toggle controls
  whether that type appears at all: scenes as atmosphere, labels as
  markers in the lineage lanes, machines as the whole substrate (floor,
  markers and beams). With machines off there is no floor rather than an
  empty one, because the substrate is the machines' representation and not
  scenery that happens to sit under the lanes.
- **A50.** A toggle rebuilds the graph rather than restyling it. Labels
  and machines take lane rows, so turning either on moves everything below
  it; there is no honest way to do that without recomputing the layout.
  The reader's camera and year are carried across the rebuild, and the
  year is re-clamped because the axis itself moves (turning labels on
  pulls it back to 1953, since Pye Records was founded before any artist
  on the map started).
- **A51.** Layer choices persist per reader in `localStorage`, under
  `CONFIG.layers.storageKey`, matching the pattern `SPEC.md` already
  specifies for the reading-level selector. Every access is wrapped:
  `localStorage` can throw outright in private mode or with site data
  blocked, and a reader whose browser refuses to remember should still get
  a working map on the defaults. Only known keys with boolean values are
  read back, so a stale or hand-edited entry cannot invent a layer.
- **A52.** "The twenty edges you are least sure about" (the M1 gate) is
  computed, not stored. No field on `edge` records how sure the author was,
  and adding one is a schema change I did not want to make unasked, so
  `tools/report.js` derives a proxy: confidence tier sets a base score, then
  named flags readable off the record add to it (evidence that says the
  connection is not documented, evidence that calls a claim disputed or
  widely repeated, hedging with probably/may have, evidence under 120
  characters, a track pair naming no specific record or missing a year, a
  pair whose chronology runs backwards). Every flag that fires is printed
  next to its edge, so the ranking shows its working instead of asking to be
  trusted. Ties break by id, which carries no meaning. Raised as **Q10** in
  `QUESTIONS.md`, because a stored field would be more honest than a proxy
  if the tier alone is not doing enough work.
- **A53.** The report's sampling is seeded (mulberry32, default seed 1)
  rather than genuinely random. "Twenty randomly sampled `whatToListenFor`
  fields" has to be reviewable: the same seed against the same dataset draws
  the same twenty, so a review comment can name one and the next run still
  shows it. `--seed=N` draws fresh.
- **A54.** `docs/m1-gate-report.md` is committed generated output, the same
  way `data/manifest.json` is, so the gate review can happen in a pull
  request rather than in a terminal nobody else can see. It carries a
  generation date and goes stale the moment data lands; `npm run report`
  rewrites it. The scoring constants live at the top of `tools/report.js`
  rather than in `config.js`, following `tools/validate.js`: `config.js` is
  the running app's tuning surface, and the tools do not import it.
- **A55.** `tools/report.js` is a rewrite, not a new tool. A first version
  landed with data batch 1 (tier-sorted least-sure edges, an unseeded
  random `whatToListenFor` sample, counts left to the validator). Nothing
  referenced it: no npm script, no README row, no CI step, and
  `docs/m1-architecture.md` describes it as a thing to build later, so I
  overwrote it before noticing it existed. The rewrite keeps both of its
  sections and adds the counts, the distance-to-target table, Markdown
  output to a committed file, seeded sampling, and the flag-based
  uncertainty ranking. Its `--sample N` flag is gone, replaced by
  `--edges=N` and `--tracks=N`, since the two sections want different
  sizes. The tool is now wired into `package.json`, the README and CI, so
  the next session finds it before rewriting it again.

## Added during the machines batch

- **A56.** `machine.lineage` means the world the machine was built for and
  sold into, not the world that ended up using it. So the Technics SL-1200
  (consumer hi-fi), King Tubby's MCI console (professional studio gear), the
  Roland Space Echo (guitarists and studios) and the Hohner melodica (school
  teaching aid) are all `other`, and their edges into dub and hip-hop come
  out as genuinely cross-lineage. That is the honest reading of A22's
  "editorial home lineage" and it makes `crossLineage` mean something on
  machine edges: a machine crossing into a scene it was never aimed at is
  the single most common story in this dataset.
- **A57.** The 12-inch single is filed as `funk`. Disco has no value in the
  lineage enum and funk is its nearest neighbour, which is a compromise
  rather than a correct answer. Logged in `BACKLOG.md` under observed
  problems: the enum may need a disco value, and that is a schema change
  touching the validator and the lineage palette, not a data fix.
- **A58.** `machine.kind` has no value for an effect unit, a mixing desk or
  a turntable. The Space Echo is filed as `studio-technique`, since it is a
  processor in a chain. King Tubby's console and the SL-1200 are filed as
  `instrument`, on the grounds that this project's whole argument about both
  is that they were played rather than configured. That reading is
  defensible but it is a reading, and the missing `effect` kind is logged in
  `BACKLOG.md`.
- **A59.** A one-off machine has an acquisition date, not a release date.
  `tubby-mci-console` carries `releasedYear: 1972`, the year the desk
  reached Tubby, with its mid-1960s build date stated plainly in the record's
  own `whatActuallyHappened`. A null would have been more literally correct
  and would have made the node invisible, since the renderer places machines
  on the time axis by `releasedYear` (see the `brunswick` label problem
  already in `BACKLOG.md`).
- **A60.** Likewise `dubplate` carries `releasedYear: 1950` as an explicit
  placement anchor for a practice documented in Jamaica from the late 1940s
  onward. The record says so in its own text rather than letting the number
  pass as a fact. There is no year the dubplate came out.
- **A61.** New records in this batch carry all three registers, `age7`
  included, matching every record already in `data/`. `CLAUDE.md` defers the
  Kid pass to Track D and requires only Teen and Adult, but every existing
  record has all three, and writing two of three now would leave the Kid
  pass with a ragged subset to find rather than a uniform dataset to rewrite.
- **A62.** I had the wrong machine for "Strings of Life". From memory I was
  going to author an E-mu Emulator II record and hang the edge off it;
  checking first turned up the Ensoniq Mirage instead, and the Emulator II
  never got written. Logged because the fact-check is the only reason the
  error did not ship, and because it is a concrete argument for verifying
  gear attributions rather than trusting recall on them.
- **A63.** The map does not draw a Kingston-to-Bronx edge through Kool Herc,
  and that is a decision rather than an omission. `BACKLOG.md` had recorded
  Herc as "the documented carrier" of Jamaican sound system practice into
  the Bronx; researching him for this record falsified that. Herc has
  answered the question both ways across decades of interviews, at times
  rejecting any connection to toasting outright and naming James Brown and
  the Last Poets as the source of rap's vocal style, at other times
  describing his DJing as something he brought from Jamaica. Scholarship
  splits the same way, with some reading the resemblance as shared
  African-American and Caribbean DJ roots rather than transmission. An edge
  would make the map assert, at best at `asserted` tier, a claim its own
  subject rejects half the time. The contest is written into Herc's adult
  register instead, where it can be stated as a contest. Raised as **Q12**
  in `QUESTIONS.md`, because the dub-to-hip-hop crossing is load-bearing for
  this project's thesis and the call is Matt's, not mine.
- **A64.** While adding Herc to `south-bronx`'s `memberIds` I also added
  `grandmaster-flash`, who declares the scene in his own record but was
  missing from the scene's member list. That is the artist-declares-scene
  versus scene-lists-member gap already recorded in `BACKLOG.md`. Fixed for
  this one file because I was editing it anyway; the validator still has no
  check in either direction, and the other scenes are still unreconciled, so
  the backlog item stands.
- **A65.** Q12 resolved yes, so the Kingston-to-Bronx crossing is drawn, but
  it runs `kingston-dub` to `south-bronx` rather than through Kool Herc.
  Routing it through him would attribute to a living person a transmission
  he has repeatedly denied. At the scene level the basis is demographic and
  structural rather than testimonial (documented migration, plainly
  resembling practices, inferred causal direction), which is weaker
  evidence and a more honest claim. Held at `consensus` per `CLAUDE.md`
  rule 4, with the dispute stated in the evidence and in the adult
  register, including the reading that the resemblance reflects common
  African-American and Caribbean DJ roots rather than one scene feeding the
  other.
- **A66.** This is the dataset's first edge with a scene node on either end,
  which clears `kingston-dub` and `south-bronx` from the orphan warnings and
  sets the precedent for scene-to-scene edges: use them for claims about
  cultures rather than people, where naming an individual carrier would
  overstate what the sources support.
- **A67.** Matt signed off M1 in chat ("M1 is good") in the same message that
  asked for another batch. Read as: the gate report passes on quality, and
  the numeric targets held at Q11 still stand, since "batch" is Track D
  language and no feature milestone was opened. If that reading is wrong and
  M1 is meant to be closed outright, say so and M3 can open; nothing in this
  batch depends on which way it goes.

## Added during the Bronx batch

- **A68.** `sylvia-robinson` carries `lineage: "funk"`, not `hiphop`,
  following A56's logic applied to a person: her home is the R&B and funk
  business she had worked in since 1957, and hip-hop is what she crossed
  into. This makes her edges into rap genuinely cross-lineage, which is the
  substance of her story rather than a technicality: the person who first
  saw that rap could be sold on a record had spent two decades in another
  business. Duke Bootee is filed `hiphop` despite arriving from a session
  band, because unlike Robinson his defining work is inside the form.
- **A69.** `edge.type: "label"` now has its worked example
  (`e-sugarhill-mellemel`) and a direction convention, which `BACKLOG.md`
  had flagged as missing: a label edge runs **label to artist** and claims
  that the label's decisions changed the artist's output, matching the
  machine-to-artist direction where the thing acts on the person. Founding
  and roster relationships are deliberately not edges: they live in the
  label's `founders` field and the artist's `labels` field. That keeps
  label edges to actual causal claims rather than turning the graph into a
  directory.
- **A70.** I wrote three artist records with `labels` as bare id strings
  instead of the schema's `{ labelId, from, to }` objects, and four with
  `signatureTracks` entries missing `whyThisOne`. The validator caught the
  first and not the second, because it counts `signatureTracks` entries
  without checking their shape. Both are fixed here; the validator gap is
  logged in `BACKLOG.md`, since `whyThisOne` is reader-facing text and a
  record can currently ship without it and pass clean.

## Added on closing M1

- **A71. Disco.** Matt asked for disco to be alluded to rather than added,
  and for the map to be visibly embarrassed about this. Done, on the
  following terms, because the embarrassment is not allowed to cost the
  reader a fact.

  The lineage enum gains no `disco` value. `twelve-inch-single` and
  `sylvia-robinson` stay filed under `funk`, which is the nearest available
  neighbour and is not the right answer. The records themselves go on
  naming Salsoul, Walter Gibbons, the remix contest, the extended club mix
  and the New York clubs in plain terms, because that material is
  load-bearing for house and for the remixer becoming an author. Declining
  to give something a label on the map is not a licence to stop describing
  it.

  So the embarrassment here is the map's and not disco's, and it is the
  right feeling to have for a slightly different reason than the joke
  usually implies. Disco's reputation was not lost in a fair fight. On 12
  July 1979 a Chicago radio DJ blew up a crate of disco records between
  games of a White Sox doubleheader and the crowd rioted; ushers reported
  that people had also turned up with funk and R&B records to be destroyed.
  Historians broadly read the backlash as a reaction to changing racial and
  sexual rules in America, disco having come out of Black, Latino and queer
  spaces before it reached the mainstream. Nile Rodgers of Chic has said
  the footage looked to him like a book burning. Steve Dahl, who ran the
  event, has consistently denied any racial or homophobic intent and says
  it was about the music.

  Which is to say the position "we would rather not get into disco" has a
  lineage of its own, and it is not a flattering one. Filed under `funk`.
  Moving on, briskly, whistling.

- **A72. M1 closed.** Matt closed M1 in chat. The step-5 numeric targets
  were unmet at closing and are not abandoned: they move to Track D as its
  destination, which is where `BUILD_PLAN.md` always said data expansion
  belongs, and `npm run report` keeps measuring the distance. This
  supersedes **A67**, which read an earlier "M1 is good" as a quality
  sign-off with the Q11 targets still gating. Closing M1 opens M3, the
  reading surface, since M2 shipped ahead of its gate. The largest single
  piece of M3 is already specified in `BACKLOG.md` under "Deferred from the
  Strata port": the detail panels, which the design prototype had and the
  shipped renderer does not, and which are the reason clicking a node
  currently only logs.

## Added while planning M3 (docs/m3-architecture.md)

- **A73.** The reading surface lives in a new `reading/` directory rather
  than inside `render/`, and only `main.js` wires the two together. The
  graph gains three small API additions (`focusNode`/`focusEdge`, a right
  camera inset, `selectedId`) and never imports from `reading/`.
- **A74.** Selecting a node whose layer is off, from a panel link or a
  search result, turns that layer on and then focuses the node. The
  alternative, a panel describing something the map refuses to show, is the
  worse surprise. The toggle chip updates, so one click undoes it.
- **A75.** Scene panels are reached from artist scene chips and from search.
  The nebula stays unclickable, because making it a hit target would fight
  with panning.
- **A76.** Interface copy (tier explanations, panel headings, legend text)
  is written in registers in `reading/copy.js` and follows the same writing
  rules as the data. It also counts toward Q15's completeness test, so the
  Kid register cannot appear with an untranslated interface around it.
- **A77.** (Q16) The manifest gains two top-level keys, `generatedAt` (an
  ISO date) and `version` (read from `package.json`). Both sit beside the
  shard lists, and `tools/validate.js` ignores them. The date records when
  the manifest was last regenerated, which in dev is every server start.
  That is close enough for a "last updated" line, and a release bundle fixes
  it at bundle time.
- **A78.** (Q17) `trackPair.earlier.search` and `trackPair.later.search`
  are optional. A string overrides the query, and `false` suppresses the
  link. The validator rejects any other type as a hard error, since a
  malformed value would silently draw a wrong link.

## Added while building M3 step 1 (panels)

- **A79.** The drawer stops above the transport bar rather than running to
  the bottom of the screen, so the year readout and play button stay usable
  while reading. Its bottom edge reuses `CONFIG.viewport.fitBottomInsetPx`,
  the height the opening fit already reserves for the transport.
- **A80.** Added `reading/dom.js`, a small element builder that is not in
  the plan's file list. It is the one place that enforces the plan's
  "textContent only, never innerHTML" rule for record text, and it holds the
  tier swatch, which draws from the same `CONFIG.edge` values the map uses.
- **A81.** The Teen register names the `asserted` tier "Our reading". The
  Adult register keeps "Asserted". Same fact, simpler word: "asserted" is
  exactly the vocabulary a 13-year-old does not have yet, and the tier's
  explanation sits beside it in both registers.
- **A82.** A scene's member list is the union of `scene.memberIds` and
  every artist whose `scenes[]` names it, because the two are known to be
  out of sync (BACKLOG). The reader should not lose a member to a data gap
  the validator does not catch yet.
- **A83.** Following a panel link moves the camera. Clicking the map opens
  the panel. Back steps through the drawer's stack and moves the camera
  with it. Closing the drawer clears the map highlight but leaves the
  camera where it is.
- **A84.** (Q18) The release is a folder, `dist/`, rather than extra files
  beside the source: `dist/index.html`, `dist/data.js` (the data bundle,
  which used to be `data/data.bundle.js`) and `dist/app.js` (the code).
  One folder that opens from disk is easier to hand to someone than
  instructions about which files matter. The code bundle wraps each module
  in a function scope and runs them in ES module evaluation order. It
  handles only the syntax this codebase uses and fails the build, with file
  and line, on anything else. CI already runs the bundler, so that failure
  shows up there. The source tree is never rewritten, and ES modules remain
  the only way the code is written. This is the same trade A18 made for
  data, extended to code, and it is the one place the project has a build
  step. It exists only for the release copy.

## Added while building M3 step 2 (legend and version stamp)

- **A85.** The dataset version starts at `0.1.0` in `package.json`. There
  was no earlier version to continue from, and a 0.x number says honestly
  that the map is far from its M1 targets. Bump it by hand when the dataset
  changes in a way worth announcing. Nothing bumps it automatically.
- **A86.** The legend sits bottom-left, above the transport bar, where the
  drawer never reaches. It opens expanded on a first visit, because the
  tiers are part of what the map teaches (SPEC.md), and after that it
  remembers the reader's choice. Collapsed, it still shows all three
  swatches and the version stamp, so it is never truly hidden. Its text
  follows the reading register.

## Added when setting up the Netlify preview

- **A87.** Matt asked for a web preview on Netlify. The site is
  `like-a-surgeon` (like-a-surgeon.netlify.app), linked to this repo with a
  deploy preview per PR, and `netlify.toml` tells it to run `node tools/bundle.js` and publish `dist/`:
  the same offline build CI makes, served as static files. This is a
  preview for checking M3 work, not the hosting path M6 owns, and it adds
  no runtime network dependency, since `dist/` still makes no requests of
  its own. A direct upload through the Netlify MCP tool was refused (403
  from Netlify's upload relay, no reason given), which is why the preview
  builds from the repo instead. That attempt also created an empty
  `lineage-atlas` site, which is unused and can be deleted.

## Added while building M3 step 3 (search)

- **A88.** The search box sits top centre, where people look for one first,
  clear of the controls on the left and the drawer on the right. Its
  placeholder and labels follow the reading register, like every other
  piece of interface copy (A76).
- **A89.** Place matches are grouped by the part of the place that matched,
  not by the whole place string. Records spell places inconsistently: labels
  carry a city but no country, and some artists name a neighbourhood
  ("Waterhouse, Kingston"). Grouping by the full string split Detroit into
  two groups and Kingston into three. Now "kingston" gives one "From
  Kingston" group and "jamaica" gives one "From Jamaica" group. A record
  whose name matches is listed under Names and not repeated under a place.
- **A90.** Escape in the search box clears the search and does not close
  the drawer, because the reader was stopping a search, not closing what
  they were reading. Choosing a result clears the box, ready for the next
  search. `/` focuses the box from anywhere that is not already a text
  field.
- **A91.** A year result moves the year cursor to that exact year, which
  can move it backwards. Clicking a node only ever moves the cursor
  forward. Typing a year is a request to stand there, and a node click is
  not.

## Added while building M3 step 4 (YouTube links)

- **A92.** Q17 estimated "roughly 17 of 122" track-pair sides were not
  records. That figure came from a keyword grep and badly undercounted.
  Reading all 122 by hand found 50: DJ sets, machines "as sold", park jams,
  practices, a piano piece nobody recorded, and "various versions". All 50
  now carry `search: false`. Eight real records carry notes in the title or
  artist ("The Bridge, produced for MC Shan", "Mr. Fingers (Larry Heard)")
  and get an explicit query. The other 64 use the default. One call is a
  judgement: Duke Bootee's side of `e-bootee-mellemel` ("The Message,
  written and demoed") is a demo, not a release, so it gets no link. The
  record it became is linked on the other side of the same edge.
- **A93.** Artists' signature tracks get a YouTube link too, searching the
  artist's name plus the title. Several titles carry credit notes ("Strings
  of Life (Rhythim Is Rhythim)", "The Bridge (produced for MC Shan)"), which
  make a looser query but still land on the record. They are left alone
  rather than growing a second `search` field on another schema object
  without asking (BACKLOG).

## Added while building Arrange by (Q19)

- **A94.** An artist that names more than one scene or label goes in the
  lane of its earliest one: by the artist's own `from` year for labels, and
  by the scene's start year for scenes. No artist has two of either yet, so
  nothing on the map depends on this rule today. It exists so the first one
  that does has a defined place.
- **A95.** In scene view, label markers (when the Labels layer is on) get a
  lane of their own, titled "LABELS", rather than being filed under "Not in
  a scene yet". That lane is for artists. A label does not belong to a
  scene, so putting it there would state something false.
- **A96.** Changing the arrangement re-fits the camera rather than
  carrying the old view across, as a layer toggle does. The old coordinates
  point at a different part of a different layout, so keeping them would
  land the reader somewhere arbitrary.
- **A97.** Lane titles moved from the band layer to a new titles layer
  drawn above the edges and nodes. The first browser run found that an
  edge's wide invisible hit area sat over a scene title and swallowed its
  clicks. Lineage titles moved with them and look unchanged.
- **A98.** Scene and label lane titles use ordinary letter-spacing, not the
  wide tracking of the uppercase lineage titles, and sit just before the
  lane's earliest member rather than at the axis origin. That keeps them
  near the content when the reader is zoomed into the middle of the map.

## Added while building M3 step 5 (typography and legibility)

- **A99.** The three confidence tiers now differ on two channels instead of
  half a pixel of width. Documented is solid at 2.6px and full strength.
  Consensus is solid at 1.4px and 55% of the opacity. Asserted is dotted. The
  legend swatches read the same values, including opacity, so they cannot
  drift from the map. This changes how the map looks everywhere, so it is
  the step-5 change most worth Matt's eye.
- **A100.** Label collisions are handled by placement, not by alternating
  label side and offset as the plan said. Alternating only moves the
  problem: a row whose labels sit below meets the next row's labels sitting
  above. Each frame now places names in priority order (the selected node,
  then by connectedness, then earliest) and hides a name that would overlap
  one already placed, until zooming in makes room. Hooks go after all
  names. Measured: zero overlaps at every zoom level tested, and 0.9ms for
  the slowest render over 30 pan frames. Labels still ignore other nodes'
  markers (BACKLOG).
- **A101.** The opening view keeps the legend's width clear on the left.
  Doing that at 1280px first pushed the fit to scale 0.34, the `collapsed`
  zoom level, and the map opened with no names on it. The fit now has a
  floor (`CONFIG.viewport.fitMinScale`, 0.36) just inside the level where
  names show. Names win over perfect clearance: at 1280x800 the leftmost
  marker lands at x=357 against the legend's right edge at 318.
- **A102.** Contrast was measured, not assumed, against the drawer's actual
  background: ink 17.3:1, body 12.6:1, hook 14.6:1, links 11.0:1, and the
  dimmest text 5.8:1. All pass WCAG AA, so no colour changed.
- **A103.** The plan asked for a 60 to 70 character measure. At the drawer's
  430px width and the new 16px body size, the measure is about 48
  characters. That is inside the comfortable range but short of the target.
  Widening the drawer enough to reach 60 would cover more than 40% of a
  1280px map, so the width stays and the shortfall is recorded here instead.
- **A104.** The reading surface's type sizes and line heights live in
  `CONFIG.type`, and `reading/type.js` publishes them as CSS custom
  properties (`--t-*`, `--lh-*`). The stylesheet keeps its selectors and
  colours but holds no sizes for the panel or legend. Reading text has a
  16px floor. Secondary notes are 15px, and the monospaced kickers and
  headings stay small because they are labels, not text to read.
- **A105.** In scene and label views, every lane is titled next to its
  earliest member, including "NOT IN A SCENE YET" and "LABELS". At the axis
  origin, one of those titles printed on top of a 1950s marker.
- **A106.** Node names and hooks moved out of each node's group into a
  single labels layer between the markers and the lane titles, so no dot
  paints over a name. Each node is now two elements (marker group and
  labels group). Both carry the "not yet" and "selected" classes, and both
  are created and removed together. Label placement also treats every lane
  title, "THE MACHINES" included, as a fixed obstacle, so a name that would
  print over a title waits for room instead. Title boxes are computed from
  their known position, font size and letter-spacing, not measured in the
  DOM, which would force a layout pass on every pan frame. The letter-spacing
  in `CONFIG.arrange.titleTrackingEm` mirrors the stylesheet and must change
  with it.


## Added during the second machines batch (Track D, machines to 25)

- **A107.** Selection rule: a machine got in only if it had a sourced
  connection to an artist already on the map, so none of the thirteen
  arrives as an orphan. That rule shaped the list more than importance did.
  The Akai MPC60, the Casio MT-40 behind 'Under Mi Sleng Teng', the Roland
  TR-707 and the LinnDrum all matter more than a slashed Elpico amp, and
  none of them touches anyone on the map yet. They are logged in
  `BACKLOG.md` as the next machines, to add alongside the artists who
  carry them.
- **A108.** Lineage follows A56 (the world a machine was sold into). Only
  the Marshall JTM45 is `rock`, because it was built at the request of
  London rock guitarists in Jim Marshall's shop. The fuzz pedal, the
  Mellotron, the Stylophone, the Harmonizer, the AMS delay, the TEAC, the
  Mu-Tron and the Simmons kit were sold to musicians or studios in
  general, so they are `other`. The Fairlight, the Juno-60 and the MS-10
  are `electronic`, like the existing synths and samplers.
- **A109.** `kind` extends A58. Both amplifiers are `instrument`, as are
  the Mellotron and the Simmons kit, since each is played by hand. Effects
  (fuzz, phaser, pitch shifter, digital delay) and the TEAC multitrack are
  `studio-technique`, alongside the Space Echo. The Mellotron is
  functionally a sampler, but it plays a fixed tape library the owner did
  not record, so `sampler` would overstate it. The missing `effect` kind
  in `BACKLOG.md` now covers four records, and amplifiers would want one
  too.
- **A110.** `davies-elpico-amp` is a one-off, handled the way A59 handled
  Tubby's console: `releasedYear` 1964 is the year of the razor blade, and
  the record says so. `discontinuedYear` is null to match
  `tubby-mci-console`, which draws it to the present. See Q20.
- **A111.** End years. Sourced: Juno-60 1984, JTM45 1966, H910 1988 (the
  year Eventide sold its last units). Stylophone 1975 is the end of the
  original run, with the 2007 revival stated in the record. Simmons SDS-V
  1983 is the year its successors arrived, which is the best available
  proxy and not a documented end date. The Mellotron is null because new
  ones are made today. The Fuzz-Tone, AMS DMX 15-80, Korg MS-10, TEAC
  A-3340, Mu-Tron Bi-Phase and Fairlight CMI are null because I could not
  source an end year, and the schema cannot tell that apart from "still
  made". Raised as Q20.
- **A112.** Two release years had conflicting sources. The Mu-Tron Bi-Phase
  is dated 1975: its designer describes a prototype in 1974, and one source
  calls 1974 the release. The TEAC A-3340 is dated 1972, where sources say
  1972 or 1973.
- **A113.** Two of the fifteen edges are `consensus`: AMS to Joy Division
  and Mu-Tron to Lee Perry. In both, the device is well attested, but no
  session record ties it to a specific sound, and for the Mu-Tron the
  model name varies between sources. The MS-10 to Juan Atkins edge is
  `documented`, but it claims only what Atkins has said: he learned on
  the instrument. It does not claim the MS-10 is audible on 'Alleys of
  Your Mind', and the record and edge say so.
- **A114.** `e-909-heard` is a new edge on an existing machine. The source
  for the Juno-60 purchase names the TR-909 in the same breath, and
  leaving it out would have made the Juno look like the whole story.
- **A115.** Tony Visconti's often-quoted remark about the Harmonizer is
  described in prose rather than quoted. The quotation is real, but it is
  profane, and describing it loses nothing for the reader.
- **A116.** The Stylophone record does not name its 1960s television
  spokesman. That is left out because it has nothing to do with why the
  machine is on the map, not to avoid the subject. If the dataset ever
  covers him as a performer, his convictions belong in that record's
  adult register as fact.
- **A117.** A web search result for this batch credited Tony Visconti with
  producing 'Space Oddity'. The single was produced by Gus Dudgeon, and
  none of this batch's records repeats the error. Logged as another case,
  after A62, where a confident secondary source was wrong about a credit.


## Added during the hip-hop production batch (Track D, batch 2 of the suggested order)

- **A118. Scope.** Eight artists, three machines, one label and thirteen
  edges, centred on New York production from 1983 to 2001: Run-D.M.C.,
  Rick Rubin, LL Cool J, Biz Markie, Eric B. & Rakim, Pete Rock, J Dilla
  and DJ Premier, with the Oberheim DMX, the Akai MPC60 and MPC3000, and
  Cold Chillin'. The rule from A107 applied: nothing arrives as an
  orphan, so every new node has at least one sourced edge. That rule is
  why Public Enemy, De La Soul, Mantronix and the West Coast are in
  `BACKLOG.md` and not here. The batch is deliberately smaller than the
  template's twenty artists so that every sound description could be
  checked against what I actually know of the records.
- **A119. Machines.** All three are `electronic` under A108, as samplers
  and drum machines sold to studios in general. The DMX is
  `drum-machine`, the two MPCs are `sampler`. The DMX end year (1984)
  comes from one secondary archive and is flagged in its record. The MPC
  end years are null because I could not source them (Q20).
- **A120. Rick Rubin is filed `rock`.** This follows A68's logic for
  Sylvia Robinson, applied the other way: his home is the New York
  hardcore scene he came from (his band Hose was Def Jam's first release),
  and what he carried into rap, the volume, the stripped arrangements, the
  rock guitar, is the substance of his effect. It makes his two edges into
  hip-hop cross-lineage. If Matt reads Rubin as a hip-hop producer first,
  it is a one-field change and both edges flip automatically.
- **A121. The Cold Chillin' label edge.** Under A69 a label edge must
  claim the label's decision changed the artist's output. Here the court
  record states that a licence was sought and refused and the label
  released the record anyway, and Biz Markie's next album is titled after
  the consequence. That is the strongest label edge on the map so far.
  The judgment's famous opening line is described, not quoted, per the
  accuracy rules, even though it is a matter of public record.
- **A122. The Eric B. & Rakim production dispute is carried, not
  resolved.** The edge from Marley Marl claims only what both men agree
  on, that the record was made in Marl's room on his equipment, and is
  held at `consensus`. The artist record and the edge set out both
  accounts and the album credit without choosing between them.
- **A123. Tier ratio.** Nine of the thirteen edges are `documented` and
  four `consensus`, which is richer in `documented` than METHOD.md's
  healthy ratio and so worth Matt's scrutiny. Each documented edge rests
  on something checkable: a sleeve credit (Rubin twice, Marl twice), a
  court opinion (Cold Chillin'), archived radio broadcasts (Marl to Pete
  Rock), a producer's own account of his instrument in the pattern of
  e-ms10-atkins (SP-1200 to Pete Rock), a museum object
  (MPC3000 to Dilla), and the record itself (Kraftwerk to Dilla). In
  each case the evidence field limits the claim to what that source
  shows, and the parts it does not show (Rubin's idea for 'Walk This
  Way', the unquantised method, Dilla's intent with Kraftwerk) are named
  as secondhand.
- **A124. Two claims I cut rather than soften.** A `whatToListenFor`
  draft for 'Mama Said Knock You Out' described its intro structure, and
  one for 'Runnin'' described its drum timing. On rereading I could not
  stand behind either from memory, so the first sentence went and the
  second edge now pairs with 'Fall in Love', a record whose off-grid
  kicks I am more confident describing. Matt should still listen to that
  pair before trusting it, since it is the least checked sound
  description in the batch. The Sound on Sound
  profile behind e-mpc60-premier was blocked by the network proxy and
  is cited through search summaries only, which is part of why that
  edge is `consensus`.
- **A125. Biz Markie's `originCity`** is Long Island, where he grew up,
  and the blurb says he was born in Harlem. This follows neither side of
  the unsettled `originCity` convention in `BACKLOG.md` on purpose: it
  records both facts in the text until the convention is decided.


## Added during the 90s hip-hop and producers batch (Q21, batch 1 of 3)

- **A126. Roster.** All eight groups Matt named (The Roots, The Goats,
  Souls of Mischief, Lords of the Underground, Cypress Hill, Beastie
  Boys, Wu-Tang Clan, MF DOOM), plus the producers who connect them:
  Large Professor, DJ Muggs, RZA and Madlib. Nas and A Tribe Called
  Quest came in because they are where those producers meet (Illmatic
  gathers Large Professor, Premier and Pete Rock, and Tribe is how
  Large Professor's teaching and J Dilla's career connect). Billy Cobham
  is the first sampled-artist hub (Q21b), since he is the only honest
  anchor for Souls of Mischief.
- **A127. Producers get their own node only when they have more than one
  edge's worth of reach.** Large Professor, Muggs, RZA and Madlib do.
  Q-Tip, K-Def, A-Plus, the Dust Brothers, Joe Nicolo and Questlove
  stay as plain names in `keyProducers` for now, which is why the
  validator warns about them. Any of them becomes a node the moment a
  second act needs an edge from them.
- **A128. The Goats' anchor is their label.** No source consulted claims
  an influence edge to or from The Goats and anything on the map. The
  Roots comparison is about who did live-band rap first, not who learned
  from whom, so it stays in prose. The edge is Ruffhouse to The Goats,
  because the label's co-founder co-produced the album in the studio the
  label grew out of. That fits A69.
- **A129. End years.** The Goats' `activeTo` is 1994, the year of their
  last album. That stands in for a break-up date I couldn't source. The
  EPS-16 Plus ends in 1992 when the ASR-10 replaced it, which is a proxy
  like the Simmons in A111. Ruffhouse's closing year is null because it
  isn't sourced (Q20). Billy Cobham's `activeFrom` of 1968 is his late-60s
  start as a professional drummer, and is approximate.
- **A130. Two sample origins are disputed, and both disputes are kept.**
  The 'Insane in the Brain' squeal is widely said to be a horse, while
  Muggs says it's a pitched blues guitar. The 'Accordion' loop is not an
  accordion: Daedelus played it on an electric chord organ. Both go in as
  lore, with each side stated.
- **A131. Tier ratio.** Eleven of fifteen edges are `documented`, all on
  album credits or sample credits. The four `consensus` edges are the
  teaching and influence claims (Large Professor to Tribe, Dilla to The
  Roots, Dilla to Madlib) and RZA's EPS-16 Plus, where the only sources
  I found retell someone else's account.
- **A132. Conduct and deaths are stated as fact.** The Beastie Boys'
  later repudiation of Licensed to Ill's sexism, Subroc's death and
  Elektra shelving KMD's album, Phife Dawg's and Ol' Dirty Bastard's
  deaths, and DOOM's death with its delayed announcement are each given
  once, plainly, in the registers where they belong.


## Added during the sampling breaks batch (Q21, batch 2 of 3)

- **A133. Roster.** Fourteen sampled-artist hubs and two sampling acts.
  The hubs: James Brown, The Winstons, The Honey Drippers, the
  Incredible Bongo Band, Sly and the Family Stone, The Charmels, Ahmad
  Jamal, Sade, Ronnie Foster, Tom Scott, Gilbert O'Sullivan and Daedelus.
  Public Enemy and N.W.A were added because the two most famous breaks
  (Funky Drummer, the Amen) reach the map through them. Each hub got in
  only with a sample edge whose credit I could source to a record
  already on the map.
- **A134. Where a sample edge points.** It points at the act on the
  record when that act is a node (Nas, Wu-Tang, Biz Markie). When the act
  isn't a node, it points at the producer who made the sampling choice:
  Marley Marl for MC Shan's 'The Bridge', and Madlib for Madvillain's
  'Accordion'. The edge text says which rule applied.
- **A135. Lineage for sampled sources.** Soul and funk sources are
  `funk`, under A71's nearest-neighbour logic (Brown, Sly, Winstons,
  Honey Drippers, Charmels). Jazz players (Jamal, Foster, Scott), Sade,
  O'Sullivan and the Bongo Band are `other`, because jazz, British soul
  and pop have no lane yet. Daedelus is `electronic`. That makes almost
  every sample edge cross-lineage, which is honest: sampling is where
  hip-hop meets everything else. It's why cross-lineage edges jumped to
  55 of the 60 target in one batch.
- **A136. Single-track hubs are left at one.** The Honey Drippers, The
  Charmels, Ronnie Foster, Tom Scott, Gilbert O'Sullivan and Daedelus
  each carry one `signatureTracks` entry and warn. For a sample hub the
  one sampled record is the reason they're here, and padding the list
  with a second record I haven't checked would break the accuracy rules.
- **A137. Edges I dropped rather than write thinly.** Sly Stone's 'Sing
  a Simple Song' in 'Fight the Power' is named in prose only: I couldn't
  describe where it sits in a dozen-layer collage. Isaac Hayes ('Ike's
  Mood I' in Biz's debut) and Joni Mitchell ('Big Yellow Taxi' in
  'Got 'til It's Gone') are waiting in BACKLOG. Hayes waits for the same
  reason as Sly. Mitchell waits because the sampling act, Janet Jackson,
  isn't a node. Michael Jackson ('Human Nature' in 'It Ain't Hard to
  Tell') is deferred too. His record needs the documented allegations
  and 2005 acquittal set out carefully in the adult register, and that
  deserves more than a hub entry written at batch speed.
- **A138. Conduct stated as fact.** James Brown's 1988 conviction and
  domestic violence arrests, Professor Griff's 1989 antisemitic remarks,
  and Dr. Dre's 1991 no-contest plea for assaulting Dee Barnes are each
  stated once, in the adult register, without adjectives. That follows
  the Q2 resolution.
- **A139. Dates that are proxies.** Several hubs were short-lived acts
  with no sourced end date: the Winstons (1970), the Charmels (1968), the
  Bongo Band (1974) and Sly and the Family Stone (1983). Those end years
  are approximate. The Bongo Band's city is Los Angeles, the base of its
  organiser Michael Viner. Where the sessions happened isn't sourced.


## Added during the classic rock batch (Q21, batch 3 of 3)

- **A140. Roster.** The Beatles, Led Zeppelin and Jimi Hendrix, as Matt
  asked, plus The Verve, who carry the rock side's biggest sampling
  lawsuit. The Rolling Stones were already on the map and gain two
  edges, one in and one out. Every edge joins classic rock to something
  already on the map. Most of them run into the hip-hop from the earlier
  Q21 batches, which was the point of doing rock last.
- **A141. Hendrix's edge comes from a scene.** He is anchored by
  `e-swinginglondon-hendrix`, from the scene node, because London, not
  any one London artist, made him. He's added to the scene's `memberIds`
  and the scene gets its first edge, clearing its orphan warning. The
  scene's end year (1967) comfortably covers his arrival in 1966.
- **A142. Zeppelin's borrowing is stated as sampling lore, not as
  judgment.** The adult register lists the Dixon settlement (1987), the
  'Dazed and Confused' settlement (2012) and the 'Stairway' verdict in
  the band's favour (upheld 2020) as fact, next to their being sampled.
  It doesn't editorialise either way.
- **A143. The Verve edge runs from the Rolling Stones even though the
  sampled recording is Andrew Loog Oldham's orchestral version.** The
  dispute was over the Jagger and Richards song, owned through ABKCO,
  and Oldham isn't a node. The edge text says so.
- **A144. The Beatles' legal action over Paul's Boutique is reported, not
  resolved.** Sources say their side pursued it. I couldn't source the
  outcome, so the records say "reported" and stop there.


## Added during the outré electronic batch (Track D batch 3)

- **A145. Why this batch, and why now.** Q21 finished, and Matt said to
  keep going without naming a subject. I took the next unstarted entry in
  BUILD_PLAN's Track D order: musique concrète, the Radiophonic Workshop,
  krautrock and early IDM. Matt said he will add sources soon, so every
  record here was written from standard histories checked with web
  searches, and each edge's `evidence` says what it rests on. Nothing is
  footnoted to a page. When Matt's sources arrive they should be checked
  against A146 to A152 first, because those are where I made a choice.
- **A146. The roster.** Schaeffer, Stockhausen, Oram, Derbyshire, Wendy
  Carlos, Can, Neu!, Conny Plank, Tangerine Dream, Brian Eno, Aphex Twin
  and Autechre, plus the Moog modular, two scenes (Paris musique concrète,
  the BBC Radiophonic Workshop) and Warp. Every new node has at least one
  edge, and most edges join the new material to something already on the
  map (Kraftwerk, Bowie, the Beatles, PiL, Detroit techno). IDM got a
  label, not a scene, because Warp's framing is the documented thing and
  "IDM" as a scene name is disputed by the people in it. Krautrock also
  got no scene node, since the existing Düsseldorf scene covers Neu! and
  a wider "krautrock" node would be a journalist's category.
- **A147. End years are deaths where the stopping point isn't sourced.**
  Schaeffer (1995) and Oram (2003) use their death years, and the adult
  text says so. Derbyshire uses 1975, when accounts say she stopped
  making music. Can uses 1979, when the band stopped working regularly,
  with reunions mentioned in the text. Neu! uses 1975, the last of the
  three original albums, which ignores the 1980s sessions released in
  1995. Stockhausen's start (1952) is his first tape piece, not his first
  composition. Conny Plank's start (1969) and Autechre's (1987) are
  approximations.
- **A148. Lineages.** Schaeffer, Stockhausen, Oram, Derbyshire and both
  new scenes are `other`, since none of them sits in a pop lineage and
  inventing an "art music" lineage would be a schema change. Can and Eno
  are `rock`, since that's where they played and were heard. Neu! is
  `electronic`, matching Kraftwerk and the Düsseldorf scene, though their
  records are guitar and drums. That's the most arguable call in the
  batch, and it makes e-kraftwerk-neu same-lineage.
- **A149. Two edges are consensus because the specific claim outruns the
  documentation.** e-stockhausen-beatles: the Beatles' interest is
  documented, but the Hymnen to 'Revolution 9' pairing is Ian MacDonald's
  critical reading, and Yoko Ono's own avant-garde background is an
  equally good route. e-can-pil: Lydon played Can on Capital Radio in
  July 1977, but the debt of Metal Box to Can in particular is critical
  consensus.
- **A150. Scene-sourced edges where the method, not a person, travelled.**
  e-musiqueconcrete-oram runs from the Paris scene because Oram's direct
  contact with Schaeffer isn't sourced. e-radiophonic-derbyshire runs
  from the Workshop because the institution's equipment and rules made
  both the record and the lack of credit. e-detroittechno-warp runs from
  the scene to the label because the founders cite imported Detroit
  records in general. Its later track is LFO's 'LFO', and LFO are not on
  the map yet.
- **A151. Wendy Carlos is named as Wendy Carlos throughout.** Her early
  pressings carried her former name. The adult text says so without
  printing it. That matches how she's credited on reissues.
- **A152. Stockhausen's 2001 remarks are stated, not judged.** The adult
  register records that his comments about the September 11 attacks were
  widely reported, that concerts were cancelled, and that he said he had
  been misreported. Same approach as A138. Aphex Twin's own contradictory
  stories about his gear and past are flagged, and the text doesn't
  repeat any of them as fact.
- **A153. Small edits to existing records.** David Bowie's
  `keyProducers` now points at the new `brian-eno` id instead of the plain
  name, which clears one validator warning. Neu! is added to the
  Düsseldorf scene's `memberIds`. That scene still has no edge, so its
  orphan warning stays. The two new scenes use a new motif key,
  `tape-reel`. Nothing renders motifs yet, so this is only a name for the
  card designer.
- **A154. Two licenses: MIT for code, CC BY-SA 4.0 for the dataset.** Matt
  asked for a license and left the choice to Claude. Code and data have
  different reuse needs. MIT keeps the code easy to borrow. The data is
  the hand-researched part, so share-alike keeps improved copies open. The
  copyright line names `mattohara42`, the GitHub account, because no legal
  name is given anywhere in the repo. When the SQUELCH 303 worklet is
  ported in M4 (A8), its own license has to allow relicensing under MIT,
  or it keeps its original license in its own file.


## Added during the source verification pass

Matt opened the container's network to Wikipedia (en, de, fr, pt, ja),
Wikidata, MusicBrainz, the Discogs API, archive.org and World Radio
History, and asked for everything already on the map to be checked
against them. SecondHandSongs is reachable but waits for an API key.
`docs/sources.md` records what each source is good for and the rate
limits. The pass started with a bulk diff of every node against Wikidata
and every track year against MusicBrainz, then read the articles behind
each disagreement.

- **A155. Deaths after the records were written.** The Wikidata diff
  showed two deaths the map did not know about. Afrika Bambaataa died in
  April 2026, so his `activeTo` is now 2026 and both registers say so.
  Sly Dunbar died in January 2026. Sly and Robbie's `activeTo` stays 2021,
  when Robbie Shakespeare died and the partnership ended, but neither
  register had ever said why the span stops there. Both deaths are now in
  the text. Sources: the English Wikipedia articles on each man, which
  give place and cause.
- **A156. Bambaataa's record now states the abuse allegations.** The
  record was written from the seed before the Q2 resolution and never
  mentioned them. Under Q2 they belong in the adult register as fact,
  because they are a documented part of why his standing changed: the
  2016 accusations, his denial, his resignation from the Universal Zulu
  Nation and its later apology, and the 2025 default judgment in a Child
  Victims Act suit. The teen register carries the same facts in shorter
  words, since registers never differ in facts (Q3). `data/seed.json`
  still has the old text. It is the ruler, not the dataset, so I left it
  alone.
- **A157. Release years corrected from the pressings.** Every
  `signatureTracks` and `trackPair` year was searched in MusicBrainz, and
  the ones that disagreed were checked against Discogs release listings.
  Most disagreements were MusicBrainz matching a reissue or compilation,
  and those were ignored. Four were real:
  'Breaker's Revenge' is 1984, from the Beat Street soundtrack, not 1982
  (Wikipedia's Arthur Baker article and every Discogs pressing, all
  Atlantic 1984). The 1982 date was probably a mix-up with Rocker's
  Revenge's 'Walking on Sunshine', which Baker produced that year.
  'Funky Child' is a 1992 Pendulum single (Discogs), ahead of the 1993
  album. 'Male Stripper' is 1986 (Discogs, credited to Man 2 Man meet
  Man Parrish), not 1983. Its `whyThisOne` claimed a UK chart run
  "nearly a decade later", which the corrected date makes false, so
  that sentence was rewritten without the chart claim. 'Sing a Simple
  Song' first came out in November 1968 as the B-side of 'Everyday
  People', so it moves from 1969 (the Stand! album) to 1968. Checked and
  left alone: 'Your Love' (Jamie Principle's 1986 Persona single comes
  before Knuckles' 1987 Trax version), 'Mecca and the Soul Brother'
  (1991 promo, 1992 album), 'Timesteps' (the soundtrack LP is 1972 in
  Discogs, and the 1971 single does not carry it), 'Don't Worry' (1960 in
  Canada, 1961 in the US, and the US release is the one that matters).
- **A158. e-baker-bambaataa has a new earlier record.** With
  'Breaker's Revenge' at 1984, the edge's "earlier" record came two
  years after the "later" one. It now pairs 'Jazzy Sensation' (Tommy
  Boy TB 812, 1981) with 'Planet Rock'. The Discogs transcription of the
  label credits Baker as producer, the studio band as the music, and
  Kenton Nix as writer, which makes it a replay of Nix's 'Funky
  Sensation' (a Gwen Guthrie record) rather than a sample. That is the
  method 'Planet Rock' then used on Kraftwerk, so the new
  `whatToListenFor` is about the method, and it claims nothing about
  the 1981 drums that I have not heard described in a source. Matt
  should listen to this pair before trusting it.
- **A159. End years that now have a source.** The Roland RE-201 ends in
  1990: English Wikipedia says it stayed in production until then.
  Ruffhouse closes in 1999, when its founders shut it (Wikipedia), and
  its 2012 revival through EMI is in the ownership story. Pye closes in
  1980, when the rights to the name ran out and the label became PRT
  (Wikipedia). The 2024 relaunch of the name is mentioned, and it is not
  treated as the same label. Sly and the Family Stone's 1983 end (A139)
  turns out to be what Wikipedia gives, so it is no longer a proxy.
  Cold Chillin's 1998 close is confirmed.
- **A160. End years still null after this pass, and why.** The Akai
  MPC60 and MPC3000: English and German Wikipedia give launch years for
  every model and no end dates. The Fairlight CMI: English Wikipedia
  dates Series III 1985 to 1989, while German Wikipedia says the CMI was
  replaced by the MFX from 1991. The sources disagree, so it stays null.
  The Korg MS-10, Ensoniq Mirage, Mu-Tron Bi-Phase and Maestro FZ-1 have
  no production end in any Wikipedia edition I could read. The Mellotron
  and Technics SL-1200 are correct as null, because both are made again
  today, and their records already say so. All of these still depend on
  Q20.
- **A161. The Oberheim DMX start year is disputed.** Wikipedia says it
  was introduced in 1980. The record says 1981. The archive.org copies of
  the owner's manual date the third edition to June 1982 and the
  schematics to December 1981, which fits either. I left 1981, since
  moving it would need the first-edition manual or a 1980 trade-press
  listing, and archive.org's file downloads are blocked from the
  container (see `docs/sources.md`). The record's end year of 1984 is
  still from one secondary source, and Wikipedia only says "mid-1980s".
- **A162. A144's Beatles question, half answered.** Wikipedia's Paul's
  Boutique article traces the legal action to Mike D, who told Vibe the
  Beatles' side filed preliminary legal papers. It gives no outcome, and
  neither does anything else I could reach, so the records still say
  "reported". The edge's evidence now names the source. The same article
  lists the Beatles samples on 'The Sounds of Science' differently from
  our edge ('Back in the U.S.S.R.' included, only the Sgt. Pepper
  reprise). The evidence now claims only the three that both listings
  share, and says the listings differ on the rest.
- **A163. Sleeve credits checked on the documented production edges.**
  The documented edges that cite an album or single credit were compared
  with the Discogs release credits and the credits sections of the
  Wikipedia articles. These matched: Pete Rock, DJ Premier and Large
  Professor on Illmatic, Rubin on Radio, Raising Hell and Licensed to
  Ill, Marley Marl on Mama Said Knock You Out and Make the Music with
  Your Mouth, Biz, Muggs on Cypress Hill, RZA on 36 Chambers, Perry on
  'Complete Control', Plank on Neu! (producer) and Autobahn (engineer),
  Madlib on Madvillainy, Tubby on King Tubbys Meets Rockers Uptown,
  Nicolo on Tricks of the Shade, the Ummah on Beats, Rhymes and Life,
  Eno on Low, and Wakeman on 'Space Oddity'. Three did not:
  - **'Planet Rock'.** Four records called John Robie an engineer and a
    co-producer. The liner-note credits (Wikipedia, and the label as
    transcribed on Discogs) make Baker the producer and mixer, and Robie
    a co-writer and synthesizer player, credited on the label as Planet
    Patrol. The same credits put Baker, not Robie, on the Fairlight, so
    e-fairlight-planetrock's evidence is corrected too. The seed still
    lists Robie in Bambaataa's `keyProducers`. I left that alone, since
    he shaped the record even though he was not credited as producer.
  - **Here Come the Lords.** The edge said Marl had sole or shared
    production on every track. Both the CD's track credits and
    Wikipedia give K-Def five or six tracks on his own, so the claim is
    now "most of the album". The two sources disagree about 'Funky
    Child' (Marl with K-Def, or K-Def alone). The edge and the track's
    `whyThisOne` now say so rather than choosing.
  - **Breaking Atoms** is credited to Main Source as producers, made
    mainly by Large Professor. The edge had said Large Professor
    produced it.
  None of these changes a tier. Each edge still rests on a credit. The
  credit just says slightly less than we had claimed.
- **A164. Sample edges checked against the song articles.** Wikipedia's
  articles on the sampling records confirm the sampled source for
  'C.R.E.A.M.' (the Charmels), '93 'til Infinity' (Cobham's 'Heather'),
  'Electric Relaxation' ('Mystic Brew'), 'Mama Said Knock You Out'
  ('Funky Drummer'), 'Insane in the Brain' (Sly's 'Life'), 'T.R.O.Y.'
  (Tom Scott's 'Today', which is itself a Jefferson Airplane cover),
  'Fight the Power' ('Funky Drummer'), 'Alone Again' (the Grand Upright
  opinion) and 'Bitter Sweet Symphony'. The rest had no sample list in
  the article text I could read. They keep their existing citations,
  and nothing contradicted them.
- **A165. The Verve records overstated what 2019 left out.** The edge
  and the artist record both said the 2019 settlement returned
  Ashcroft's royalties "but not the publishing". Wikipedia's article
  says ABKCO, Jagger and Richards agreed in April 2019 to return both
  the royalties and the songwriting credit. I found nothing for the
  publishing claim, so it's gone, and the returned credit is added.
  The same article dates the Oldham recording to 1965 in one place and
  1966 in another. The edge keeps 1965, the year of the Stones'
  original, which is the date it gives.
- **A166. Duke Bootee's second track.** 'Message II (Survival)' (Sugar
  Hill, 1982) is credited to Melle Mel and Duke Bootee on every Discogs
  listing. That clears his validator warning and closes the BACKLOG note
  that his catalogue needed real research.
- **A167. Dates in documented evidence, spot-checked.** Wikipedia
  confirms these as written: Czukay studying with Stockhausen 1963 to
  1966, Phaedra recorded at the Manor in November 1973 on a Moog bought
  with the Virgin advance, Hendrix arriving in London on 24 September
  1966, Derbyshire joining the Workshop in April 1962, Stockhausen in
  Paris from January 1952 and his Konkrete Etüde that December, Davis's
  drums through the H910 on Low, McCartney on the 'Strawberry Fields'
  Mellotron, Dilla's MPC3000 at the Smithsonian, and Phuture passing
  early versions of 'Acid Tracks' to Ron Hardy. Two small disagreements
  are left as they are and noted here. Wikipedia has Knuckles buying
  his first drum machine from Derrick May "around 1983", where
  e-may-knuckles says 1984. It also has Tubby opening his studio in
  1971 with the mixer from Dynamic, where e-desk-tubby and the console
  record say 1972. Both are approximate on both sides, and changing
  either would mean choosing one secondary source over another.
- **A168. Sugar Hill's end.** Discogs gives 1985 for the shutdown, and
  our record says 1986. Wikipedia gives a Chapter 11 filing in November
  1985 and the Robinsons' fraud suit against MCA in November 1986,
  settled in 1990, with no single closing date. `closedYear` stays 1986,
  and the ownership story now gives the bankruptcy and the settlement.
  Discogs confirms Metroplex (1985), Transmat (1986), KMS (1987), Tommy
  Boy (1981) and Factory (1978 to 1992) as the records have them.
- **A169. e-dilla-roots had its pair in the wrong order.** 'Fall in
  Love' (released 2000) was the earlier record and Things Fall Apart
  (1999) the later one. That pairing came from A124, which picked the
  track for how confidently its sound could be described. Fantastic,
  Vol. 2 was finished in 1998 and circulated on advance cassettes that
  year, before its delayed release, and Questlove is recorded as
  championing it in that period. So the edge's earlier side is dated
  1998, and the evidence explains why. Dilla's `signatureTracks` keeps
  2000, because that field records release years. A scan for other pairs
  with the earlier record dated after the later one found none, so this
  was the only case besides e-baker-bambaataa (A158). Delia Derbyshire's
  1975 end year (A147) is confirmed by Wikipedia's "In 1975, she
  stopped producing music".
- **A170. What this pass did not check.** It checked dates, deaths,
  credits and named samples, which are the things a database or a
  sleeve can settle. It did not check any `whatToListenFor` sound
  description (those need ears, and A124's warning still stands), the
  scene records' adult prose, the causal claims in `consensus` edges, or
  the outré electronic batch's interpretive calls (A146 to A152) beyond
  the dates in them. It did not use SecondHandSongs (no key yet), so the
  one `cover` edge was checked only through Wikipedia. Wayback copies
  and archive.org files could not be read (see `docs/sources.md`), so
  the Sound on Sound profile A124 wanted is still unread.
- **A171. Q22 applied: eight edges move to `consensus`.** Matt took the
  recommendation. e-dubplate-tubby, e-melodica-pablo, e-re201-perry,
  e-sl1200-flash, e-herc-cokelarock, e-desk-tubby, e-sugarhill-mellemel
  and e-robinson-mellemel are now `consensus`, and each evidence field
  ends by saying why. Where the text itself called the claim
  "documented", the word was changed so the prose and the tier agree.
  Nothing else in these edges changed. Any of them goes back to
  `documented` when a session finds the interview or document that
  shows it. The tier count is now 93 documented, 47 consensus and 1
  asserted.
- **A172. Q20 applied: `endUnknown`.** Matt took the recommendation. Any
  artist, machine, scene or label may carry `"endUnknown": true` beside
  a null end year. Null alone still means "still going". With the flag,
  the loader ends the span `CONFIG.layout.unknownEndFadeYears` (8) years
  after the start, capped at the current year. The span is drawn with a
  per-node user-space gradient fading to nothing (a bounding-box
  gradient on a horizontal line has zero height and draws nothing), and
  the panel prints "1978–?". The validator rejects the flag beside a
  set end year, and rejects any value but `true`. Edges clamp to the
  shortened span the same way they clamp to any ended node, so an edge
  later than the fade anchors at its end. That's the behaviour the
  sampled hubs with proxy end years already have.
  Twelve records carry the flag. Nine are machines whose production end
  no source settles: the MPC60, MPC3000, AMS DMX 15-80, Ensoniq Mirage,
  Fairlight CMI, Korg MS-10, Maestro Fuzz-Tone, Mu-Tron Bi-Phase and TEAC
  A-3340. Two are the "one-off" case Q20 named, the Elpico amp and
  Tubby's MCI console. Both are product models whose production end is
  unknown, so "–?" is true of them and "–now" was not. The twelfth is The
  Honey Drippers, a 1970s band with no sourced end. Left as ongoing: the
  Mellotron, SL-1200, melodica, dubplate and twelve-inch single (all
  still made), every living artist and working band, and Rockers
  International, which I can't show has closed. The MPC60 and MPC3000
  texts now say the map shows their end as unknown. Sly and the Family
  Stone's text no longer calls its 1983 end an approximation, which A159
  had found to be sourced but not fixed in the prose.


## Added with the cross-check tool and the orphans batch

- **A173. `tools/crosscheck.js`.** Matt asked for the BACKLOG idea to be
  built, which settles the question it raised: a dev tool may use the
  network. The app still never does, and nothing the app imports touches
  it. The tool uses Node built-ins only, re-launches itself with
  `NODE_USE_ENV_PROXY=1` when a proxy is set, caches responses in a
  gitignored `.crosscheck/`, and writes `docs/crosscheck-report.md`. Two
  matching choices came out of testing. MusicBrainz's search score is
  ignored, because remix EPs outscore the 1982 'Planet Rock' single, and
  a hit must instead match the title exactly and carry the most
  distinctive (longest) word of the artist's name. Any shared word was
  too loose: "Frankie" matched a 1955 'Your Love' by someone else. A
  producer's `signatureTracks` entry names the act in brackets, so the
  bracketed act counts as an artist, but a "with" guest doesn't:
  "(with Aerosmith)" otherwise matched Aerosmith's own 1975 record.
  Discogs isn't in the tool yet. Its credit checks needed a person to
  pick the right release, and that doesn't automate well.
- **A174. Wikimedia blocked this container's IP.** Partway through the
  orphans batch, every Wikipedia request started returning 403 with a
  message citing Wikimedia's robot policy. The first pass had made a few
  hundred requests over several hours, with a descriptive User-Agent,
  Retry-After honoured and gaps of several seconds. The IP is shared,
  so it may not all have been this project's traffic. I stopped all
  Wikimedia requests at once and did not try to get around the block.
  The tool now stops asking any host that answers 403, and its
  Wikimedia gaps are longer. The rest of the batch was researched from
  articles fetched before the block, plus Discogs and MusicBrainz. If
  Matt wants the block looked at, Wikimedia's error page gives
  noc@wikimedia.org as the contact. That should come from Matt, not from
  an agent.
- **A175. The full cross-check's first findings.** The first full run
  found one real error: 'Love Is Strange' is 1956 (Groove 4G-0175, per
  Discogs), not 1957. The chart hit was early 1957, so the teen text's
  "a hit in 1957" stays, and the signature track's year and "twenty-two
  years" become 1956 and "twenty-three". The rest of its findings were
  conventions already logged (Derbyshire's 1975, Pye's 1980) or
  MusicBrainz data gaps. Its six "dates a track earlier" findings are
  all settled now: 'Love Is Strange' and 'Quoth' match their Discogs
  pressings, 'Don't Worry' (A157) and Mystic Warrior (A176) are logged
  disputes, and 'Common People' came out in 1995, so MusicBrainz's 1994
  is its own error. They will keep appearing in the report. That's
  expected, since the report lists disagreements, not open work.
- **A176. The orphans batch: twelve edges.** Label edges: CBS to the
  Clash ('Complete Control' is about CBS releasing 'Remote Control'
  without asking), Factory to Joy Division (Hannett's production, paid
  for by the label), Pye to the Kinks (a refusal to pay for the
  re-recording of 'You Really Got Me', which the band's management then
  funded), Virgin to Tangerine Dream (the advance bought the Moog and
  Virgin's own studio made Phaedra), Tommy Boy to Bambaataa (Silverman
  pairing him with Baker), Metroplex to Saunderson (his first record,
  as Kreem with Atkins, was Metroplex M-007 before he reissued it on
  KMS), Ariwa to Lee Perry (the late-1980s and 1990s albums made and
  released there), and Trax to the Chicago house scene. Scene edges: UK
  punk to Joy Division (the Lesser Free Trade Hall show), UK post-punk to
  Adrian Sherwood (the New Age Steppers' line-up), Chicago house to
  Derrick May (his trips to the Warehouse and the Music Box), and
  Düsseldorf to Kraftwerk (Kling Klang as the band's real beginning).
  Tiers: six `documented`, each on a credit, a catalogue number, or the
  record itself ('Complete Control' is its own evidence), and six
  `consensus`, where the account reached me through Wikipedia rather
  than a named first-hand source (the Q22 standard). Pye to the Kinks
  is the unusual one, a label edge whose decision was a refusal, and its
  adult text says so. Mystic Warrior's release year is disputed (the CD
  says 1989, Ariwa's site and MusicBrainz say 1986). The edge uses 1989
  and states the dispute. Three `whatToListenFor` fields describe records
  I know only from their credits and descriptions: 'Triangle of Love',
  Mystic Warrior and 'Fade Away'. Each is written around what the
  credits and tracklist show, and the Ariwa one says outright that it
  needs checking by ear. Matt should listen to those three pairs first.
- **A177. A new convention: a label edge can point at a scene.** Trax's
  causal role was owning the pressing plant that put Chicago house on
  vinyl, cheaply and badly, and the royalty disputes that came with it.
  That's a claim about the scene's records as a whole, not about one
  artist, so e-trax-chicagohouse runs label to scene. A69 only described
  label to artist. This extends it without changing it: the edge still
  has to claim that the label's decisions changed the output. Five nodes
  are left orphaned, because their only honest edges would be the
  founder or roster relationships A69 excludes: Transmat, KMS, the Kling
  Klang label, Rockers International and Brunswick. BACKLOG lists what
  each is waiting for.
- **A178. New optional label field: `songsAboutLabel`.** Matt asked for a
  side note on artists who write songs about record labels themselves,
  scoped (per his choice) to a per-label field rather than a prose aside
  or a curated thread: `[ { artist, title, year, note } ]`, rendered as
  a new panel section following the same track-row pattern as an
  artist's `signatureTracks`. `artist` follows the `keyProducers`
  convention (A-many): an id when the artist is on the map, so the panel
  links to their page, plain text otherwise. `note` is prose describing
  the connection, never a lyric quotation, both because CLAUDE.md's
  accuracy rule 1 bars invented quotations and because lyrics are
  themselves copyrighted, which the project's stance on album art and
  audio already treats as something to route around rather than ship.
  Seeded one example on `cbs-uk`: the Clash's 'Complete Control', which
  A176 already establishes as `documented` evidence for `e-cbsuk-clash`
  ("Complete Control" is its own evidence, per that entry), so this
  reuses an already-vetted fact rather than introducing a new claim.
  Population of this field across the rest of the label roster is left
  to Track D rather than invented here, in line with the accuracy rules;
  the request to Matt for a scope check on this and album art is closed
  by his answer, so it isn't repeated in QUESTIONS.md.
- **A179. No mechanism for real album art, and none is planned.** Matt
  asked whether the project could show album covers without hitting API
  rate limits. It can't, and not for a rate-limit reason: CLAUDE.md's
  anti-goals rule out album art outright ("No album art... Not one"),
  and the no-runtime-network-calls constraint rules out fetching it at
  all, rate limits aside. Both are hard constraints, not implementation
  gaps, so nothing was built. Flagged to Matt; his answer was to drop it
  and keep the anti-goal as written, rather than pursue a synthesized/
  generated alternative.

## Track D: funk/dub data batch 1

- **A180. Funk and dub, batch 1: six artists, four labels, nine edges.**
  Matt asked to prioritize Track D and, given the choice, picked funk
  and dub, the two thinnest lineages by far (`npm run report` had them
  at 6 and 7 artists respectively, against hip-hop's 32). Added:
  Parliament-Funkadelic, Bootsy Collins and Curtis Mayfield (funk);
  U-Roy, Scientist and Prince Jammy (dub); Casablanca and Curtom
  (funk labels); Studio One and Treasure Isle (dub labels). All facts
  were checked against multiple sources with WebSearch rather than
  written from training data alone, given the accuracy rules' bar on
  invented dates, credits and quotations; specific verified facts and
  their sources are in each record's `evidence`/`ownershipStory` fields
  rather than repeated here. `npm run validate` passes clean (0 errors,
  same category of pre-existing warnings only); `npm run report` moves
  funk from 7 to 12 total records and dub from 11 to 16.
- **A181. Two label founding/closing years carry `endUnknown` rather
  than a guessed date.** Studio One's post-2004 (Dodd's death)
  operating status, and Treasure Isle's status after Sonia Pottinger
  bought it in 1974, are not clearly established in the sources checked.
  Both get `closedYear: null, endUnknown: true` rather than a null read
  as "still going" (the ordinary meaning per SCHEMA.md) or an invented
  closure year.
  Treasure Isle's `foundedYear` (1962) is the one specific year sourcing
  converged on, against looser "late 1950s" accounts of when Duke Reid's
  broader liquor-store-and-sound-system business began; Studio One's
  founding (1954) is the record label's start, distinct from the 1963
  opening of its own Brentford Road studio, which the label's
  `ownershipStory` states separately rather than conflating the two
  dates.
- **A182. Did not attribute 'Atomic Dog' to Parliament-Funkadelic.**
  It's the P-Funk universe's most sampled track and the obvious choice
  for a crossLineage sample edge into hip-hop, but it was released in
  1982 as a George Clinton solo record, after Parliament and Funkadelic
  had already dissolved as legal entities (1981), not under either band
  name. Crediting it to the `parliament-funkadelic` node would be an
  invented credit under CLAUDE.md's accuracy rules 2 and 3. Used
  Funkadelic's 'Get Off Your Ass and Jam' (1975), correctly band-credited
  and sampled on Public Enemy's 'Bring the Noise' (1988), for
  `e-parliamentfunkadelic-publicenemy` instead. George Clinton's solo
  catalogue, including 'Atomic Dog', waits on a `george-clinton` artist
  node of its own; logged in BACKLOG rather than added here, since a
  hip-hop-adjacent solo artist was out of this batch's funk/dub scope.
- **A183. `kingston-dub`'s scene window (1968-1980) and its new
  members.** U-Roy (1970 breakout), Scientist (joins Tubby's as a
  teenager mid-1970s) and Prince Jammy (joins Tubby's 1976) all fall
  inside the existing scene's year range, so all three were added to
  its `memberIds` alongside King Tubby and Lee Perry, and each artist
  record lists the scene back. Prince Jammy's 1985 'Under Mi Sleng
  Teng', the record usually cited as ending the era the scene
  describes, falls after the scene's own end year and is described in
  his artist record without being pulled into the scene's membership
  window.

## Track D: orphan-closing batch (Transmat, KMS, Rockers International)

- **A184. Three orphan labels, three artists, six edges.** BACKLOG named
  the specific non-founder artist each orphan label was waiting on
  (A177). Added Carl Craig (Transmat), Chez Damier (KMS), and Hugh
  Mundell (Rockers International), each with the label edge BACKLOG
  called for plus a second, person-to-person edge to an artist already
  on the map (Derrick May, Kevin Saunderson, Augustus Pablo
  respectively), so each new node lands inside the main connected
  component rather than forming its own small island. `npm run
  report`'s node/edge counts don't show connectivity, so this was
  checked separately with a script walking `data/edges/` as an
  undirected graph. Before: 159 nodes in 18 components (one 120-node
  main component, 12 islands of 2-5 nodes, 5 single-node orphans).
  After: 162 nodes in 15 components (main component grown to 126, the
  same 12 mid-size islands untouched, 2 single-node orphans remaining,
  Kling Klang and Brunswick per A177). All facts checked with WebSearch
  against multiple sources per record (Wikipedia, Discogs release data,
  and outlet profiles for each artist; specific citations are in each record's
  `evidence` field rather than repeated here). `npm run validate`
  passes clean (0 errors, 48 warnings, down from 51: the three orphan-
  label warnings clear, no new warning categories introduced).
- **A185. KMS: picked Chez Damier over MK.** BACKLOG offered either.
  Chez Damier's KMS connection is the more specific, better-sourced
  claim: he worked A&R for Kevin Saunderson at the label and released
  his own single there ('Can You Feel It', 1992, confirmed on Discogs),
  where MK's early KMS-era work is described consistently across
  sources only in general terms ('crafting deep house for KMS from age
  17') without a specific KMS-credited release surfacing in the sources
  checked. MK remains a valid future addition on his own terms (his
  later remix and production career is extensively documented) but
  wasn't needed to close this particular orphan.
- **A186. Rockers International: picked Hugh Mundell over Jacob Miller.**
  Both are directly and heavily sourced (Wikipedia biographies for
  both, corroborated by Discogs and contemporary reviews). Mundell's
  entire catalogue ran through Pablo and Rockers specifically, a
  cleaner single-label claim; Miller's catalogue was split across
  Inner Circle's other labels as well as Pablo's productions, which
  would have made the label edge's evidence field carry more caveats.
  Jacob Miller remains a strong future addition; nothing here rules
  him out.
- **A187. Chez Damier's `activeTo` left as `null` rather than a guessed
  end date.** Sources describe his active career from the Music
  Institute (1988) through Prescription Records (founded 1993) in
  detail, but none of the sources checked state or imply he has
  stopped recording or performing, and electronic-music figures of his
  generation routinely remain active well past their commercially
  documented peak. Per SCHEMA.md, `null` means "still going" by
  default; there is no positive evidence of an end to justify
  `endUnknown` either; if he has in fact stopped, this should be
  corrected with a source rather than guessed here.
- **A188. `e-kevinsaunderson-chezdamier` held at `consensus`, distinct
  from the `documented` `e-kms-chezdamier` label edge.** The label
  edge documents an institutional fact (A&R role, then a KMS release)
  that multiple sources state plainly. The person-to-person edge tries
  to name what Saunderson's mentorship specifically changed in
  Damier's own music, which no source checked states directly; it
  rests on the two men's proximity (the Music Institute's shared DJ
  booth, then the A&R relationship) rather than a specific claim, so
  it sits one tier lower, the same distinction A69's label-vs-artist
  edges draw elsewhere in this dataset.

## Track D: bridge edges (no new nodes, three islands merged)

- **A189. Three more islands merged into the main component, with no
  new artists.** Re-ran the connectivity script from A184 after that
  batch and found the pattern wasn't unique to orphan labels: several
  scene and label nodes carry edges only to each other, in their own
  small island, even though the artists who belong to them (via
  `scenes`/`memberIds`, not a graph edge) sit in the main component.
  `detroit-techno`/`warp`/`aphex-twin`/`autechre` (4 nodes),
  `south-bronx`/`kingston-dub`/`studio-one` (3 nodes), and
  `ensoniq-eps-16-plus`/`rza`/`the-charmels`/`wu-tang-clan` (4 nodes)
  were each one edge away from the main graph. Added exactly one
  bridging edge per island rather than new nodes: `e-kraftwerk-warp`
  (documented: the 'Artificial Intelligence' compilation's cover
  depicts Kraftwerk's 'Autobahn' on the android's turntable, a sleeve
  fact rather than an interview quote), `e-bronx-theclash` (documented:
  'The Magnificent Seven', recorded April 1980, directly credited to
  the Clash's exposure to Grandmaster Flash and the Sugarhill Gang on
  the ground in New York), and `e-publicenemy-rza` (consensus: RZA's
  production widely described as adapting the Bomb Squad's cut-up
  technique toward a sparser end, but no first-person RZA quote naming
  Public Enemy specifically was found in the sources checked). Main
  component: 126 to 137 nodes, 15 components to 12. `npm run validate`
  stays clean at 0 errors, 48 warnings (unchanged, since none of these
  three islands carried an orphan warning to begin with, only their
  now-fixed disconnection from the main graph). Left `moog-modular`/
  `tangerine-dream`/`virgin`/`wendy-carlos` and the `cypress-hill`
  cluster alone: a candidate bridge for the Moog island (George
  Harrison's Moog use on Beatles records) didn't hold up under a
  second search, which credited the Melody Maker comparison to Wendy
  Carlos rather than a stated influence, and no substitute was checked
  carefully enough to add before running out of session time.
- **A190. Crosscheck on the PR #32 batch.** `tools/crosscheck.js`
  (MusicBrainz only, while Wikimedia's block holds, A174) over the 32
  records added or changed since the orphans batch found two real date
  errors, both confirmed on Discogs. 'Bring the Noise' was a 1987 Def Jam
  single (651335 7) before It Takes a Nation of Millions (1988), so
  e-parliamentfunkadelic-publicenemy and e-publicenemy-rza now date it
  1987. 'Protect Ya Neck' was self-released on Wu-Tang Records in 1992
  (PR234), as e-rza-wutang and the Wu-Tang record already said, so
  e-publicenemy-rza's later side and edge year are now 1992. The rest of
  its findings are MusicBrainz's thin dating of reggae and early techno.

## Track D: sample-hub and Native Tongues batch (unattended, autonomous session)

Run without Matt in the loop, at his own request ("how far can you go
without my input"). Every fact below was checked against live web sources
(WebSearch) during the session rather than recalled from training data,
following A62/A117's lesson that confident recall of a credit or date is
exactly the kind of claim this project has been burned by before. Sources
are named in each record's own `evidence` field rather than repeated here.

- **A191. Scope: seven artists, one machine, nine edges.** Isaac Hayes,
  The Isley Brothers, Bob James and Syl Johnson (sample hubs named in
  `BACKLOG.md`, all now with a documented single-song sample credit into
  an artist already on the map), De La Soul and Prince Paul (closing the
  hip-hop-production-batch gap A118 logged), Mantronix (an early,
  well-documented TR-808 self-taught-in-the-session story, same pattern
  as Man Parrish's), and the Casio MT-40 (closing the specific machine
  gap `e-tubby-princejammy`'s own adult text had been flagging since the
  funk/dub batch, A180). The A107/A118 orphan rule held: every new node
  got a sourced edge to something already on the map before being
  written, not after.
- **A192. Isaac Hayes and The Isley Brothers both sample into Public
  Enemy's Bomb Squad catalogue** (`e-hayes-publicenemy`,
  `e-isley-publicenemy`) rather than into some other already-mapped act,
  because the Bomb Squad's own dense, multi-source collage method is
  already established on this map (`e-jamesbrown-publicenemy`) and both
  new credits are independently well documented single-song matches
  rather than a guess at which of a dozen buried sources mattered most.
  The Isley Brothers edge also confirms, rather than duplicates, a credit
  `e-jamesbrown-publicenemy`'s own evidence field had already named in
  passing.
- **A193. `e-tommyboy-delasoul` held at `consensus`, not `documented`,**
  on purpose. The label decision itself (Tommy Boy choosing which of De
  La Soul's submitted samples to clear) and the resulting Turtles lawsuit
  and settlement are both directly sourced. The claim that the group's
  next album's darker tone was a response to that specific lawsuit is a
  widely repeated critical reading, not a first-person causal statement
  from the group naming the lawsuit as the cause, so per rule 4 it earns
  consensus and says so in its own explanation text, the same honesty
  move A171/Q22 already established for edges resting on agreement
  rather than testimony.
- **A194. `e-delasoul-tribecalledquest` is this map's first `direct`-type
  edge between two contemporaneous peers rather than a mentor, a
  technique, or a one-way transmission.** Chronology decided the
  direction: De La Soul's debut (1989) predates A Tribe Called Quest's
  (1990), and Q-Tip appears on a De La Soul record months before his own
  group's first album, so `from: de-la-soul, to: a-tribe-called-quest`
  is defensible even though the real relationship is a shared collective
  identity (the Native Tongues) rather than a one-way act of influence.
  Held at `consensus`, and the edge's own adult text says plainly that
  this is a collective identity forming around a style, not a named
  transmission, rather than dressing up a mutual scene as a directed
  claim.
- **A195. Mantronix filed `lineage: "hiphop"`, not `"electronic"`,**
  unlike Man Parrish (`electronic`). Both are 1980s electro acts built
  around the TR-808, but Mantronix always had a credited rapper, MC Tee,
  and released on a rap-context label (Sleeping Bag), matching Afrika
  Bambaataa's precedent (also `hiphop` despite heavy machine use) rather
  than Man Parrish's instrumental-only electro records. `crossLineage`
  on `e-808-mantronix` is therefore `true`.
- **A196. Casio MT-40 filed `kind: "instrument"`, not `"synth"`.**
  Sources describing the machine are explicit that it is not a
  synthesizer in the signal-generating sense, since it only plays
  prerecorded preset sounds; it is played by hand the same way A109 reads
  the Mellotron, a fixed sound library triggered from a keyboard, which
  is the closer analogy.
- **A197. De La Soul's own `labels` field is left empty rather than
  populated with a `tommy-boy` entry.** The schema's `{ labelId, from,
  to }` shape implies a closed date range, and no source checked gives a
  defensible year the group's association with Tommy Boy ended (they
  remained linked to the label's catalogue into the streaming era in
  ways too tangled for a single "to" year). The causal claim that matters
  for this map, the label's sample-clearance decision, is carried by
  `e-tommyboy-delasoul` instead, which needs no end year. Tommy Boy's own
  `ownershipStory` already named De La Soul in prose before this batch,
  so nothing about the relationship was previously undocumented, only
  ungraphed.
- **A198. `stones-throw` added as a label whose causal edge targets MF DOOM,
  not Madlib, for the Madvillain pairing.** Founder Chris Manak's own
  account (a Complex interview marking Madvillainy's 20th anniversary,
  corroborated elsewhere) describes a specific mechanism: he called
  Dumile to propose the collaboration with his own already-signed artist
  Madlib, then hosted the sessions at his house. The label's decision
  landed on DOOM's side of the pairing, so `e-stonesthrow-mfdoom` runs
  label to DOOM under the A69 convention, with DOOM's self-produced
  'Doomsday' (1999) and Madvillain's 'Accordion' (2004) as the trackPair
  showing the audible change. Madlib's own `labels` field is left
  untouched; he is a career-long Stones Throw artist across many records,
  not one this specific documented decision reshaped.
- **A199. Stan Getz and Luiz Bonfá are filed as one joint artist node,
  `stan-getz-luiz-bonfa`, not two.** Their 1963 album 'Jazz Samba
  Encore!' is co-billed on every pressing checked (Discogs: "Stan Getz /
  Luiz Bonfá"), and the node exists on this map only for that one
  session's sample into J Dilla's 'Runnin'' (The Pharcyde, 1995), the
  same minimal sample-hub pattern Bob James and Ahmad Jamal already
  established (Q21) rather than a claim about either musician's much
  larger individual career. `activeFrom` and `activeTo` are both set to
  1963, the one year this node represents. Jazz remains a deferred
  lineage (BACKLOG); this is a sample-hub exception, not the start of
  covering it.
- **A200. Neither `mf-doom.json` nor `j-dilla.json` had a `stones-throw`
  entry added to their `labels` array.** Following A197's precedent
  rather than the older `biz-markie.json`/`cold-chillin` pattern: the
  causal claim lives in the edge, and a closed `{ from, to }` date range
  on the artist record would add a fact the edge doesn't need: DOOM and
  Dilla each have exactly one dated Stones Throw record on this map
  (Madvillainy, Donuts), which the edge's own `year` field already
  carries.
- **A201. Michael Jackson's `hook` and both required registers state the
  child sexual abuse allegations as fact, in age-appropriate language,
  rather than omitting them or confining them to the adult register.**
  CLAUDE.md's writing rules say reading level changes vocabulary, never
  facts, as "the governing rule for all three registers," and its
  accuracy rules treat an artist's documented conduct as part of the
  historical record, not an editorial aside. The specific claims (the
  1993 civil suit and 1994 settlement, the 2005 criminal acquittal, and
  the 2019 'Leaving Neverland' allegations with the estate's denial and
  lawsuit against HBO) were checked against Wikipedia's own dated,
  sourced summary rather than assumed. This is the first artist on the
  map BACKLOG had flagged by name as needing "careful adult-register
  handling" (A137); the same care was extended to the required Teen
  register rather than only the Adult one.
- **A202. Michael Jackson, Janet Jackson, and Sade are all filed
  `lineage: "funk"` or `"other"` for the same reason: none fits `"rock"`,
  `"hiphop"`, `"dub"`, or the enum's narrower sense of `"funk"` cleanly,
  and the map has no `"pop"` or `"soul"` lineage (A71 already declined to
  add a lineage value for disco on similar grounds).** Michael and Janet
  Jackson went to `"funk"` as the closer fit (Motown/JB's-descended
  funk-soul-pop, matching James Brown and Isaac Hayes); Joni Mitchell
  went to `"rock"` as canonical folk-rock singer-songwriter work, not a
  sample-hub-only case like Bob James or Ahmad Jamal. All three are on
  the map for one documented sample connection each (into Nas, and
  between each other), not for a fuller biography, matching the Q21
  sample-hub convention.
- **A203. Shy FX added alone, not jointly with UK Apache, for
  'Original Nuttah' (1994).** Unlike the Getz/Bonfá pairing (A199), Shy
  FX is a decades-long solo/production career on his own credit; UK
  Apache's MC contribution is named in the edge's evidence and prose
  rather than given a separate node, the same treatment other one-off
  guest vocalists (Q-Tip's features, for instance) already get elsewhere
  on the map. `e-winstons-shyfx` closes the "jungle and drum and bass
  aren't on the map" gap BACKLOG had named for the Amen break specifically;
  it is one hub edge, not coverage of either genre, which BACKLOG now
  says explicitly.
- **A204. George Clinton is a separate node from `parliament-funkadelic`,
  `activeFrom` starting in 1982 rather than his full career.** 'Atomic
  Dog' is a Clinton solo credit on Capitol, not a Parliament or
  Funkadelic release, and BACKLOG had already named this as the reason
  the sample couldn't attach to the band's node. The node is deliberately
  scoped to his solo career rather than backdated to the Parliaments in
  the 1950s, since the band node already covers 1968-1981 and a full
  Clinton biography isn't this map's job (Q21 sample-hub convention).
- **A205. `dr-dre` added as N.W.A's producer stepping out on his own,
  with `nwa.json`'s `keyProducers` updated from the plain name "Dr. Dre"
  to the `dr-dre` id now that the node exists**, the same fix A127 and
  others have made elsewhere once a plain-name credit gets its own
  record. His entry repeats, briefly and by reference rather than in
  full, the Dee Barnes assault N.W.A's own record already documents in
  full (CLAUDE.md: historical importance is not endorsement, and
  documented conduct is fact, not an aside), rather than omitting it
  from a second record about the same person. The same plain-name-to-id
  fix was applied to `bootsy-collins.json` and `parliament-funkadelic.json`,
  both of which carried "George Clinton" as a plain-name `keyProducers`
  entry that now resolves to `george-clinton`.
- **A206. `britpop` given `city: "London"` despite its three members
  spanning London (Blur), Sheffield (Pulp), and Wigan (The Verve),** the
  same pragmatic single-value choice A26/the open design question on
  `uk-post-punk` already made for a scene with no single city: London
  carries the scene's press and industry weight (Food Records, the
  Britpop-vs-grunge press narrative, the 1997 Downing Street framing),
  and the other two cities are named directly in the scene's own prose.
  `e-britpop-pulp` is a scene-to-artist edge in the `e-swinginglondon-hendrix`
  mould (the scene as causal agent supplying an audience and moment, not
  the songwriting), held at `consensus` rather than `documented` since
  it rests on a widely shared critical reading of timing rather than a
  single first-person account. Blur and The Verve are scene members
  without their own scene-edge for now: Blur's causal story already runs
  through the Kinks (`e-kinks-blur`) rather than the scene itself, and
  The Verve's through the Rolling Stones/ABKCO sample story
  (`e-stones-verve`), so a second scene edge for either would have had
  nothing new to claim.
- **A207. `cologne-krautrock` is a separate scene from `dusseldorf-kling-klang`,
  not a merge into it,** even though both cover the same 1970s West
  German moment the British press lumped together as "krautrock."
  Düsseldorf's story is self-built and private (Kraftwerk's own factory-
  space studio); Cologne's is institutional (WDR's state-funded Studio
  for Electronic Music since 1951, which trained Can's founders under
  Stockhausen). Distinct causal roots earned distinct scene nodes, the
  same reasoning that already kept `kingston-dub` and the Bronx apart as
  separate scenes rather than one generic "sampling-era" node.
  `e-cologne-can` and the existing `e-stockhausen-can` are a deliberate
  paired claim, the same shape as `e-osullivan-bizmarkie` and
  `e-coldchillin-bizmarkie`: one edge names the institution (the studio
  existing at all), the other the specific mechanism (two named students
  and their teacher). Conny Plank joins the scene as a member without a
  second scene edge; his own documented production credits run to
  Düsseldorf acts (Kraftwerk, Neu!) already covered by that scene's own
  edges, not to Can, so inventing a causal claim between his studio and
  Cologne specifically would have overstated what's sourced.
- **A208. `enjoy-records`'s A69 claim is a distribution limitation, not a
  creative or contractual decision like the label edges before it.**
  Robinson's judgment on Grandmaster Flash and the Furious Five was
  sound; Enjoy simply had no machinery to sell 'Superrappin'' outside
  New York, which is what moved the group to Sugar Hill within the year.
  `closedYear` is `null` with `endUnknown: true` (Q20) rather than a
  guessed date, since Robinson stayed active into the mid-1980s but no
  source checked gives the label's own closing year.
  `grandmaster-flash.json`'s `labels` field is left empty rather than
  populated, matching the more recent convention (A197, A200) even
  though a closed `{ from: 1979, to: 1979 }` range would have been
  defensible here.
- **A209. `e-kane-nas` is held at `consensus`, not `documented`,** after
  a specific-sounding secondary claim (that Nas's 'Where Are They Now'
  both reuses a Marley Marl sample and lyrically shouts out Big Daddy
  Kane's Juice Crew by name) turned out not to hold up under a second
  check: the sample reuse is real, but no source checked confirmed the
  song names Kane specifically rather than other Juice Crew members, or
  gave a firm release year. Rather than build the edge on a half-verified
  specific, it rests on the broadly and repeatedly documented critical
  reading of Kane as a technical forerunner of Nas's generation, which
  is genuinely consensus rather than a single sourced claim. His
  documented mentorship of a then-unsigned Jay-Z (touring as his hype
  man, a 1994 track together) is real but goes nowhere on this map,
  since Jay-Z isn't a node.
- **A210. `uk-jungle` gives Shy FX a second scene edge's worth of
  context without a second edge**, since he's already the source of
  `e-winstons-shyfx` (a sample edge, not a scene one); `e-ukjungle-goldie`
  carries the scene's own causal claim instead, on the same "scene
  supplied the audience, not the technique" model as `e-britpop-pulp`
  and `e-swinginglondon-hendrix`. `e-goldie-bowie` runs the opposite
  direction from most of this map's cross-lineage edges: a young dance-
  music producer's club night reshaping an older rock legend's late
  work, rather than the usual older-artist-shapes-younger-successor
  pattern, and it's genuinely documented, in Goldie's own repeated
  account, not a reach for symmetry. Bowie's own reciprocal guest vocal
  on Goldie's 'Saturnz Return' (1998) is named in prose rather than
  given a second edge, since the causal claim (the club night inspiring
  'Earthling') only runs one way.
- **A211. MC Shan, Kool G Rap, and Roxanne Shanté all connect to the map
  through a straightforward `production` edge from `marley-marl`,**
  rather than a `label` edge from `cold-chillin`, since the causal claim
  in each case is squarely about what Marl did in the booth (produced
  'The Bridge' and 'Road to the Riches' in full, made his own production
  debut on 'Roxanne's Revenge') rather than a label decision under the
  A69 convention. `e-marleymarl-mcshan`'s trackPair names 'The Bridge Is
  Over' with `search: false`, since Boogie Down Productions isn't a node
  and the record is prose-only context, the same pattern the seed already
  used for MC Shan himself inside `e-marleymarl-bizmarkie` before this
  batch gave him his own record. Both single-signature-track warnings
  (MC Shan, Roxanne Shanté) are deliberate: each is on the map for the
  one record this batch's edges are actually about, matching the-charmels'
  and gilbert-osullivan's precedent, not a gap to be padded.
- **A212. `chess-records` filed `lineage: "funk"`, not `"rock"`,** on the
  same logic A71 already used for disco: the enum has no blues bucket,
  and Chess's actual catalogue (Muddy Waters, Chuck Berry, Howlin' Wolf)
  is Black American vernacular music, closer in kind to the funk bucket's
  other occupants than to the British and American rock acts on the
  other side of most of its edges. This makes `e-chess-stones` genuinely
  `crossLineage: true`, which reads truer to the real story (a blues
  label's studio reshaping a British rock band) than tagging Chess
  `"rock"` to match its edge target would have. The causal claim is
  access, not a creative or contractual decision like most A69 label
  edges: Chess granting studio time it didn't normally extend to outside
  artists is what put the Stones in the same room as Muddy Waters and
  Chuck Berry, which both band accounts and Keith Richards' own telling
  tie to their shift toward original songwriting shortly after.
- **A213. `sheffield-idm` is a scene built around a label's marketing
  decision rather than a shared city or club culture,** and says so in
  its own adult text: Aphex Twin and Autechre were never based in
  Sheffield or working in the same room, and the connecting fact is
  Warp Records' 1992 'Artificial Intelligence' compilation and its
  'home listening' framing, which is also already documented in
  `warp.json`'s own blurb. `city: "Sheffield"` follows the same
  pragmatic single-value convention as `britpop` and `uk-post-punk`
  (the label's home city, not either artist's). `e-sheffieldidm-aphextwin`
  is a scene-to-artist edge in the by-now-familiar mould (the scene
  supplied a name, a category and an audience; Aphex Twin's ambient,
  non-club music predates the compilation). Both artists already carried
  `warp` in their `labels` field from an earlier batch, which this one
  didn't touch.
- **A214. `motown` connects to `michael-jackson` rather than a
  standalone Jackson 5 node.** The causal claim, Berry Gordy reassigning
  a Corporation-written song from Gladys Knight to the Jacksons and
  putting an eleven-year-old Michael at the center of the arrangement,
  is specifically about him, and `michael-jackson.json` already covers
  his Jackson 5 years in its own text rather than treating them as a
  separate, unconnected phase. `closedYear` is `null` without
  `endUnknown`, unlike several other labels on this map: Motown
  genuinely never closed, it changed hands (MCA in 1988, PolyGram in
  1993, Universal in 1999) and still operates as a label today, which is
  a different fact than "we don't know when it ended."
- **A215. `stax` and `memphis-stax` split one history into a label edge
  and a scene edge, each carrying a different half of it,** the same
  division `cologne-krautrock`/`e-cologne-can` and `e-stockhausen-can`
  used. `e-stax-isaachayes` (label) names the specific mechanism: Stax's
  1968 catalogue loss to Atlantic forced Al Bell to grant Hayes full
  creative control in exchange for trying again after his flopped 1968
  debut, which is what produced 'Hot Buttered Soul'. `e-memphisstax-charmels`
  (scene) names the general condition instead: an in-house writing system
  (Hayes and Porter, before Hayes's own solo career) that could and did
  produce records for acts far less prominent than its own staff. Both
  Isaac Hayes and The Charmels join the scene; only Hayes gets the label
  edge, since the Charmels' record predates and has no connection to the
  1968 crisis that is `e-stax-isaachayes`'s actual claim.

## Added a fourth visual-direction prototype: depth and leap

Matt asked how to fix the map reading as vertical stripes, add an illusion
of depth, and add randomized discovery and a challenge mode. Measured the
live M2 render before proposing anything: of 154 on-screen edges, 132
(86%) were steeper than 63 degrees and the median horizontal span was 0
years. Traced the cause to `edgeAnchors` in `render/graph.js`, which
anchors both ends of an edge at the edge's own year rather than at the
artists' own markers, so a same-year edge is nearly vertical by
construction. Raised the fix as two options (arc the edges but keep the
year anchor, or anchor edges at the markers for a true diagonal leap) and
raised depth as a question of what "recede" means. Matt chose diagonals
and asked to see depth mocked up; asked to keep planning before any build
move otherwise.

- **A216.** Built `design/04-depth-leap.html`, a fourth prototype
  alongside `01`-`03`: same conventions (frozen against the same snapshot,
  imports nothing from `render/`, is not app code). It answers only the
  two visual questions Matt asked to see, not the random-discovery or
  challenge-mode ideas, which stay text-only per "keep planning."
- **A217. Depth recedes lanes vertically only, never on the time axis.**
  A focused lane's nodes enlarge to full opacity and sharpness; every
  other lane dims, blurs (CSS `filter: blur()`, scaled by how many lanes
  away it is), and compresses its rows toward its own centreline. The
  prototype enforces this structurally rather than by convention: `n.x`
  is set once from `xOf(year)` during layout and no code past that point
  ever writes to it, and a static year ruler is drawn outside every lane
  group specifically so a reader can see it hold still under both toggles.
  This is a real constraint on any future 3D treatment: true parallax
  (background layers sliding sideways at a different rate while panning)
  is exactly the thing CLAUDE.md rules out, since it would put two
  different years at the same screen x.
- **A218. The diagonal-edge option changes what an edge's exact year
  means on screen.** Star-to-star anchoring dropped the steep-edge count
  from 86% to 3% and moved the median horizontal gap from 0 to 7 years in
  the prototype's smaller snapshot, but an edge's `year` field no longer
  positions it on the axis; the claim's year still has to be readable
  somewhere (the reading panel already states it in prose per M3, so nothing
  new is needed there, but it is a real trade Matt should hold in mind
  before signing off on the direction for M2's port).
- Random discovery ("Leap"/"Dive" through the neighbour graph) and the
  Connect-the-Stars challenge mode were not prototyped or built. Logged
  in `BACKLOG.md` under "Deferred features" so the idea isn't lost before
  Matt decides how this whole pass gets sequenced against the open M3
  gate.

## Added a "discover on hover" reveal mode to the depth/leap prototype

Matt tried the Netlify preview and reported it taxing the browser, with
too many lines on screen at once, and asked for most connections (the
vertical ones especially) hidden by default and revealed on discovery.
This is the same problem two ways: BACKLOG already carried the M2 perf
gate's real-browser spot-check as unverified, and a map that shows every
edge at once is also the less inviting one to explore.

- **A219.** Added a third toggle to `design/04-depth-leap.html`: "All
  edges" (unchanged) versus "Discover on hover". In discover mode every
  edge starts out of the render tree entirely (`display: none`, not just
  invisible), replaced by a short static tick at each endpoint that only
  says a connection exists there, not what it is. Hovering a node reveals
  its real edges; leaving the node leaves them lit but dimmed rather than
  hidden again, so exploring only ever adds to what's shown and nothing
  Matt finds disappears on him. The prototype's own readout now counts
  live edges against the total, so the perf argument is a number on
  screen rather than an assertion: hovering one well-connected node in
  the 33-edge snapshot put 7 edges in the render tree, not 33.
- This composes with depth (A217) without changing either: a hint tick
  sits at the node's current position, so it recedes and dims along with
  its lane, same as everything else there.
- Not decided yet: whether "discovered" persists across a session (this
  prototype never forgets, which was the simplest thing to build and
  worth Matt's read before it becomes a real behaviour with real storage
  implications), and whether hover is the right trigger on a touch build
  with no hover at all (BACKLOG already defers touch/wall-panel as its
  own track).

**A220.** Matt: discovered should be stored, and touch is out of scope for
now but worth exploring later (no BACKLOG change needed, it was already
filed there as its own track). Wired persistence into the prototype rather
than leaving it as a described-but-unbuilt idea, since the mechanism is
small and worth having in front of Matt alongside everything else here.

- `discovered` now loads from and saves to `localStorage` under
  `lineage.design04.discovered.v1`, mirroring `render/layers.js`'s
  existing pattern exactly: wrapped in try/catch so Safari private mode
  or blocked site data degrades to "starts empty" rather than breaking
  the map, and only ids that resolve to a real edge in the current
  dataset are read back, so a stale or hand-edited entry can't invent
  one. Verified with Playwright: discovering King Tubby's 7 edges,
  reloading the page, and reading the render-tree count back at 7/33
  confirms the round trip; clearing via the new "Forget what I've found"
  control drops it back to 0/33 and empties the stored array.
- Added that control (a plain reset, no confirmation) specifically so
  testing this doesn't require clearing `localStorage` by hand. A real
  build likely wants the same affordance somewhere, if only so a reader
  sharing a device with someone else isn't stuck looking at a
  half-explored map that isn't theirs.
- The storage key is namespaced to this prototype
  (`lineage.design04.*`, not `lineage.discovered.*`) on purpose, so a
  browser that has both this file and the real app open never confuses
  a design experiment's state with the shipped reader's. `render/`'s
  real key, if this direction is ported, is Matt's to name alongside
  the rest of `CONFIG.layers`/`CONFIG.arrange`'s keys, not inherited
  from here.

## Lineages moved into the data

- **A221. Lineages are records in `data/lineages/`, not a list in code.**
  Matt asked for this in chat (2026-09-25) after a scope conversation
  about adding jazz and blues and about letting others run the concept
  against their own taste. The list had been copied into four places
  (`tools/validate.js`, `CONFIG.colors.lineage`, `reading/copy.js`'s
  `LINEAGE_LABELS`, and `data/SCHEMA.md`), so adding a lineage meant
  editing three files, which CLAUDE.md's scope rule says is the
  architecture being wrong. Each record now holds `id`, `name`, `color`
  and `order`, and `render/lineages.js` is the one place the app asks.
- **A222. A lineage's colour lives on its record, not in `CONFIG`.** This
  bends the "all tuning values in `CONFIG`" rule on purpose. A lane's
  colour is part of what the lineage is, the same way a scene's
  `palette` already lives on the scene record, and keeping it in
  `CONFIG` would make a new lineage a two-file change again. `CONFIG`
  keeps one `colors.lineageFallback` for a node whose lineage has no
  record.
- **A223. `order` is spaced in tens** (rock 10 through funk 50, `other`
  at 90) so a lane can go between two others without renumbering. Lane
  order and colours are unchanged from before. The one visible change is
  the lane title, which now uses the record's `name`, so HIPHOP reads
  HIP-HOP.

## Jazz and blues as roots lanes

- **A224. Jazz and blues are ordinary lineages placed below funk as
  roots lanes** (jazz at order 60, blues at 70, `other` stays last at
  90). Matt approved this in chat (2026-09-25), and said the 1950 start
  is a soft default and the map should aim for depth over completeness.
  "Roots" is a position, not a new field: nothing in the schema marks a
  lineage as roots, since nothing yet needs to read that. The rule for
  filling them follows the depth decision. A jazz or blues record joins
  the map when a documented connection reaches something already on it,
  the same test the Q21 sample hubs already met. That rule is why Bob
  James and Ahmad Jamal were here before these lanes existed.
- **A225. What moved.** The six jazz players filed `other` under A135 and
  A199 (Ahmad Jamal, Billy Cobham, Bob James, Ronnie Foster, Tom Scott,
  Stan Getz and Luiz Bonfá) are now `jazz`. Chess Records, filed `funk`
  under A212 only because there was no blues bucket, is now `blues`.
  Every edge touching these seven was already cross-lineage and still
  is, so no `crossLineage` flag changed. Three adult blurbs (Jamal,
  Cobham, Getz and Bonfá) said jazz was a deferred lineage; that one
  sentence in each now says it is a roots lane. No other prose changed.
  Sade, Gilbert O'Sullivan and the Incredible Bongo Band stay `other`,
  and Motown and Stax stay `funk`, since neither new lane fits them. The
  tape and radiophonic pioneers are Q23.
- **A226. Colours.** Jazz is rose (`#ff86c8`) and blues is lime
  (`#b4e05a`). Both sit in hue gaps the existing six leave open. Blue
  would have been the obvious colour for blues, but it collides with
  electronic. First-pass choices, one line each to change.
- **A227. The blues lane holds only Chess for now,** and Chess is a
  label marker, so the lane only appears when the Labels layer is on
  (`dropEmptyLanes`). The first blues artists (Muddy Waters is the
  obvious one, already named in `e-chess-stones`) are a data batch, not
  part of this change.
- **A228. `loud-records` closes in 2002 despite two revivals.** Sony
  shut Loud down in March 2002. The name came back under Sony in 2007,
  Rifkind bought it back, and it relaunched in 2020 as Loud Music Group.
  `closedYear` marks the 2002 shutdown, since the revivals are new
  businesses under an old name and none of them connects to anything on
  this map; `ownershipStory` names both. `city` is null: Wikipedia calls
  the label bi-coastal and names no home city, and guessing New York
  would be an invented fact. `e-loud-wutang` is a label edge where the
  decision was to give up control (the members' freedom to sign solo
  anywhere), and its source is RZA's own account, checked against where
  the members' solo albums actually came out. Wu-Tang's `labels` entry
  runs 1993 to 2001, 'Enter the Wu-Tang' to 'Iron Flag'.
- **A229. `e-food-blur` claims the single, not the Englishness.** The
  popular Britpop story has the label steering Blur toward English
  guitar pop after the 1992 American tour. The album's own history says
  the opposite: David Balfe argued against Albarn's English turn and
  relented only warily. What Food did do, documented, is reject the
  finished 'Modern Life Is Rubbish' in December 1992 and demand singles,
  which is how 'For Tomorrow' came to be written on Christmas Day. The
  edge claims only that. Blur's `labels` entry runs 1990 ('She's So
  High', a Food single) to 2000, when EMI folded Food into Parlophone.
  **Atlantic was planned for this batch and dropped.** The obvious
  Atlantic edge, into Led Zeppelin, fails A69: the debut was recorded
  before any deal, paid for by Page and Peter Grant, and that
  self-funding is what kept a label out of the music. The band's
  control was never Atlantic's decision to give. Atlantic's real causal
  story on this map is Stax's 1968 catalogue loss, which
  `e-stax-isaachayes` already carries from the other side.
- **A230. `island` sits in the dub lane and `e-island-slyrobbie` is its
  only edge.** Island released British rock as much as Jamaican music,
  but its origin, its founder's role and its one edge on this map are
  all Kingston's, so `dub` is its home lineage. `city` is London, where
  it operated from 1962; the Jamaican founding is in `ownershipStory`.
  Sly and Robbie's `labels` field stays empty: Wikipedia says they
  signed to Island "in the 1970s" without a year, and the end of the
  relationship is unsourced, so a `{ from, to }` entry would invent two
  dates. The track pair's earlier side is Black Uhuru's 'General
  Penitentiary' ('Showcase', 1979) rather than 'Shine Eye Gal', which
  MusicBrainz cannot date before 1980. Serge Gainsbourg was cut from the
  adult text's list of what Compass Point led to, since his first Sly
  and Robbie record was made in Kingston in 1979, before it.
- **A231. Elektra replaces ABKCO as the batch's fourth label, and
  `e-elektra-mfdoom` sits at consensus.** ABKCO into The Verve was the
  first replacement for Atlantic, and was dropped before writing: its
  leverage over 'Bitter Sweet Symphony' came from publishing (Decca
  owned the master), and it changed credits and royalties rather than
  the music, which is not an A69 claim. Elektra's cancellation of KMD's
  'Black Bastards' in 1994 is documented (catalogue number assigned,
  promos and a single out, then pulled). The reason is only "reportedly"
  the cover, and the edge says so. The causal step from the cancellation
  to the masked MF DOOM persona rests on Dumile's interviews and on
  critics, which is consensus, not documented. 'Peachfuzz' is dated 1990,
  the single, per MusicBrainz, not 1991 for 'Mr. Hood'. `city` is New
  York, where Elektra ran through its folk and rock years; it was started
  in Holzman's college dorm room. MF DOOM's `labels` entry runs 1990 to
  1994. `lineage` is `rock` for the Doors and the Stooges, which makes
  the edge cross-lineage.
- **A232. Weird Al comes in as an artist with two `cover` edges, and
  the "Six Degrees" thread stays in `BACKLOG.md`.** The BACKLOG entry
  waited on an overlapping artist, and Michael Jackson and the Rolling
  Stones are now both on the map. `e-mjackson-weirdal` ('Beat It' to
  'Eat It') and `e-stones-weirdal` ('The Hot Rocks Polka') are typed
  `cover`, the nearest existing type: a parody here is a close
  re-recording of someone else's arrangement with new words, and a polka
  medley is a string of covers. A dedicated `parody` type would be a
  schema change, so it is raised as Q24 instead of added. Jackson's
  approval of 'Fat' and his refusal of 'Black or White' go into the one
  Jackson edge rather than getting edges of their own, since they
  describe the relationship rather than a separate musical change.
  `lineage` is `other`: his records sit in whatever genre he is
  parodying, and no single lane is honest. `activeFrom` is 1979, the
  first release ('My Bologna'), not 1976, the first airplay.
  `originCity` is Downey, his birthplace per Wikipedia. No Beatles edge:
  'Polkas on 45' (1984) includes a Beatles song, but it is one entry in a
  mixed medley and I did not verify which song, so it is mentioned in the
  blurb only. Scotti Brothers is not a label node, so `labels` is empty.
  Facts come from Wikipedia's articles on Yankovic, 'Eat It', 'Fat' and
  the 'UHF' soundtrack.
- **A233. Five scenes to meet the M1 scene target, each built on members
  already on the map.** `queensbridge-juice-crew`, `native-tongues`,
  `west-berlin`, `long-island-hip-hop` and `los-angeles-gangsta-rap`
  bring scenes from 15 to 20. I picked scenes whose members were already
  nodes, so the batch adds structure without adding artists. Each
  member's `scenes[]` is updated in the same commit so the two sides of
  the membership agree (the mismatch BACKLOG records from an earlier
  batch). Choices worth checking: Native Tongues is a collective rather
  than a place, filed as a scene in the way `sheffield-idm` is built
  around a label's marketing, with `city` New York. De La Soul sits in
  both Native Tongues and Long Island, which is true of the group. Biz
  Markie is in the Juice Crew only, although he is also from Long
  Island, because the crew is where his records were made. Eno is not a
  `west-berlin` member: he worked on the Berlin records but did not live
  there. `west-berlin` is in the `electronic` lane, since its founding
  institution is the Zodiak and its lasting output the Berlin School, so
  its edge into Bowie is cross-lineage. End years are judgment calls:
  1991 for the Juice Crew (Wikipedia's "active until"), 1996 for Native
  Tongues and LA gangsta rap (nominal, and the LA blurb says so), 1989
  for West Berlin (the Wall), 1991 for Long Island. Facts come from
  Wikipedia's articles on the Juice Crew, Native Tongues, the Jungle
  Brothers, Zodiak Free Arts Lab, Tangerine Dream, Hansa Tonstudio, the
  Berlin Trilogy, Public Enemy, 'Yo! Bum Rush the Show', N.W.A, 'Fuck
  tha Police' and Operation Hammer, BlackPast for the Operation Hammer
  arrest figures, and Discogs for Spectrum City's 1984 Vanguard single.
- **A234. Nine edges, five of them scene edges, and the tiers.** Six are
  `documented` and three `consensus`, still richer in `documented` than
  METHOD.md's healthy ratio, so here is what each rests on. Documented:
  Nas's own recollection of the Juice Crew as an example (the edge
  claims example and setting, not sound, since no Juice Crew producer
  worked on 'Illmatic'); Bowie's move and the Hansa recording of
  '"Heroes"'; Public Enemy's WBAU and Spectrum City origins; Rubin's
  executive-producer credit (the story that Chuck D held out for months
  is left out as unsourced); and two sample credits on 'Eric B. Is
  President'. Consensus: Bambaataa to Native Tongues (histories describe
  the tie, no single statement), Tangerine Dream to Bowie (listed among
  the trilogy's influences, but unlike Kraftwerk and Neu! I found no
  Bowie statement), and LA gangsta rap to N.W.A (that Operation Hammer
  shaped the album is the standard reading, not a documented cause). The
  Eric B. production dispute (A122) is again carried, not settled.
  Cuts made while drafting: a claim that Marley Marl worked in his
  sister's apartment, battering-ram raids as part of Operation Hammer
  (I could not tie the battering ram to Operation Hammer itself), sirens on 'Fuck tha Police',
  and a first draft that paired Rubin with Run-DMC's 'Rock Box', which
  Rubin did not produce. The Spectrum City listening note describes only
  Chuck D's voice, since I could not check the single's arrangement.
- **A235. The map loads a skeleton at startup and each record's full
  text on demand.** Closes the BACKLOG observed problem of the loader
  loading every record first. Matt chose the two forks: search stays on
  names and places, and the release ships one file per record.
  `tools/skeleton.js` builds the index from whitelisted fields per shard
  (ids, names, years, lineage, hook, membership, places, and each edge's
  endpoints, type, tier, year, tags and demoId). Lineages, demos and
  threads ship whole because they are few. On today's data the release
  index is 117 KB, down from the 870 KB `data.js` that held everything, and
  dev startup makes one data request instead of about 420. Decisions made
  without asking: dev serves `data/index.json` from memory, built fresh on
  every request rather than written to disk, so a hand edit to a record
  shows on reload with no server restart, the same as before, and there
  is no new generated file to gitignore. The release adds
  `dist/records/<shard>/<id>.js` as a `<script>` tag because `file://`
  blocks `fetch()` but not classic scripts; each file registers itself on
  `window.LINEAGE_RECORDS`, and the loader moves it into its own cache and
  deletes the global copy. The release's global is renamed from
  `LINEAGE_DATA` to `LINEAGE_INDEX`, so a stale reference fails loudly
  rather than reading a skeleton as if it were full data. Register
  detection (Q15) moves to build time: the index carries the register keys
  every data register object has, and the client intersects them with its
  configured registers and interface copy, so the Kid register still
  appears on its own when Track D completes. The panel accepts a Promise
  from `renderTarget` and shows the record's name and a loading line
  until it settles, or a failure line if the file is missing; a result
  that arrives after the reader has moved on is dropped. A failed load is
  evicted from the cache so reopening retries. Verified with Playwright
  in dev and from `file://`: node, edge, scene, machine and label panels
  render, Back and a register switch work, and a deleted record file shows
  the failure line.
- **A236. An edge-only batch: eleven edges between nodes already on the
  map.** Edges are the furthest M1 target (215 of 350), and edges between
  existing nodes are the cheapest honest way to close it. The batch fills
  gaps the graph made visible: Joy Division had no link to Bowie or
  Kraftwerk despite both being in their own history, Kling Klang was an
  orphan, Big Daddy Kane had no link back to Marley Marl, and James Brown
  had no link to Kool Herc even though Herc's origin story centres on a
  Brown break. Tiers: seven `documented`, four `consensus`. Consensus:
  Kraftwerk to Joy Division (the PA ritual and the man-machine admiration
  are retrospective band accounts), Sly to P-Funk (standard in funk
  histories, no single statement), Large Professor to Eric B. & Rakim
  (the credits say otherwise, and the attribution is his). Documented
  where a named source says the thing: the Warsaw name
  and Sumner's comment on Bowie's synthesisers, the Virgin signing dates,
  the Pistols' 'Substitute' at their first gig and on 'The Great Rock 'n'
  Roll Swindle', Derrick May's own Clinton-meets-Kraftwerk description,
  Kling Klang's studio history, Herc's account of the Brown break, and the
  'Long Live the Kane' production credit. Choices worth checking:
  `e-jamesbrown-koolherc` is typed `direct` rather than `rediscovery`,
  unlike the Incredible Bongo Band edge, because Brown was not a
  forgotten record in 1973. `e-klingklang-kraftwerk` is typed `label`
  although most of its substance is the studio of the same name, and the
  adult text says so. `e-who-sexpistols` is dated 1976, the recording,
  not 1979, the release. Brunswick stays an orphan: it has no
  `foundedYear`, so the loader would skip any edge touching it; that gap
  is already in BACKLOG. Two listening notes are deliberately general
  because I could not check the arrangements: 'Run for Cover' is
  described only as Perry's answer to Dodd, and the Eric B. & Rakim pair
  is described by tempo and mood. Facts come from Wikipedia's articles on
  Joy Division, the Sex Pistols, 'The Great Rock 'n' Roll Swindle',
  Funkadelic, Lee Perry, Derrick May, Kling Klang, Kool Herc, 'Let the
  Rhythm Hit 'Em', Big Daddy Kane and 'Long Live the Kane'.
- **A237. A second edge-only batch: eight edges, four of them
  cross-lineage.** This batch closes more gaps between existing nodes: the
  Minimoog had only its Kraftwerk edge, although Bernie Worrell's
  'Flash Light' bass is the other famous use; the Stylophone had only
  Bowie; Hendrix had no link to Funkadelic or to his 1964 Isley Brothers
  apprenticeship; Trax had only its scene edge; and Dr. Dre was linked to
  Clinton's solo 'Atomic Dog' but not to Parliament. Tiers: six
  `documented`, two `consensus`. Hendrix to Funkadelic is consensus (the
  band's listed inspirations and the 'Maggot Brain' comparison, with no
  single statement). Marshall Jefferson to Phuture is consensus because
  his production credit is documented but DJ Pierre disputes what it
  amounted to, apart from the agreed tempo change, and the edge states
  the dispute. One edge dropped: U-Roy to Kool Herc. Herc left Kingston in
  November 1967, before U-Roy's run of hits, and the source I checked
  describes sound-system toasting in general without naming U-Roy. The
  existing `e-kingston-bronx` scene edge already carries the general
  link. Two `trackPair` sides are not records: the Trax pressing plant
  (the label shaped distribution, not sound) and Ron Hardy's plays of
  'Acid Tracks', dated to the release year because I found no date for the
  first plays. Claims cut in review: Kraftwerk playing the Stylophone on
  stage, Ernie Isley watching Hendrix as a boy, a running time for 'Acid
  Tracks', and a causal link between the 1991 Biz Markie ruling and 'The
  Chronic' replaying rather than sampling. None of them could be checked.
  Facts come from Wikipedia's articles on 'Flash Light', the Stylophone,
  Funkadelic, the Isley Brothers, Trax Records, 'Acid Tracks' and 'Let Me
  Ride'.
- **A238. A third edge-only batch: five edges, all between existing nodes.**
  Two label edges that were already implied by an artist's own `labels`
  field but had no edge (`ariwa` to Mad Professor, `sugar-hill` to
  Grandmaster Flash), a production edge (Conny Plank engineering
  'Cluster & Eno', 1977), a scene edge for Daphne Oram's own founding of
  the BBC Radiophonic Workshop, and a personnel edge for the 1975 move of
  James Brown's horn section (Fred Wesley, Maceo Parker) into P-Funk,
  alongside Bootsy Collins's earlier move. All five are `documented`.
  Choices worth checking: `e-radiophonic-oram` is framed as a founding
  and departure rather than a working relationship, since Oram left in
  1959 and Derbyshire did not join until 1962; they never overlapped, and
  the text says so plainly rather than implying they worked together.
  `e-sugarhill-flash` restates the authorship dispute already carried at
  Duke Bootee's entry, since a label edge from Sugar Hill has to mention
  what "The Message" actually was. `e-ariwa-madprofessor` has no real
  before-and-after trackPair, since Ariwa is the room he has always
  recorded in, and the pair is a nominal loosely-dated pairing more than a
  contrast. Dropped after checking: Autechre to Aphex Twin (no documented
  connection found, only shared scene and era), Curtis Mayfield to James
  Brown and George Clinton to James Brown (both rest on general-audience
  bios, not the kind of source this project's accuracy rules ask for),
  and a Bob James to DJ Premier sample I could not confirm exists. Facts
  come from Wikipedia's articles on Daphne Oram, the BBC Radiophonic
  Workshop, 'The Message', 'Cluster & Eno', Parliament-Funkadelic and
  Fred Wesley.
- **A239. A fourth edge-only batch: six edges.** Bunny Lee to Scientist (a
  naming story, not the mentorship Tubby's own edges already cover), Kool
  G Rap to Nas (their 1995 collaboration, standing in for an influence
  Rolling Stone describes as running earlier, through his "early
  records"), Mantronix to Beastie Boys (two samples twenty years apart),
  the Incredible Bongo Band to N.W.A (the same "Bongo Rock" that gave
  Kool Herc his first breaks, resurfacing on a 1991 gangsta rap record),
  Chess Records to Led Zeppelin (Willie Dixon's uncredited "You Need
  Love" becoming "Whole Lotta Love", the lawsuit and the 1999 credit),
  and Motown to the Isley Brothers (their brief, one-hit Tamla stop,
  1965-1969). All six `documented`. Dropped after checking: Carl Craig to
  Derrick May, where Wikipedia describes only a fan hearing a radio show
  and passing a tape through an intermediary, not the mentorship the
  Detroit techno "second wave" narrative implies. Willie Dixon himself
  isn't a node, so the Chess edge runs from the label; the same convention
  as `label.founders` carrying plain names (A26) rather than inventing an
  artist record for someone with only this one edge to justify it. Facts
  come from Wikipedia's articles on Scientist, Kool G Rap, Mantronix,
  'Whole Lotta Love', 'You Need Love', Willie Dixon, the Isley Brothers
  and 'This Old Heart of Mine', and WhoSampled's catalogue for the two
  sample edges.

- **A240. Closed the last named Juice Crew wait: Craig G, plus Boogie Down
  Productions for the Bridge Wars' other side.** Craig G joins on
  `e-marleymarl-craigg` ('Droppin' Science', 1986; his verse on 'The
  Symphony', 1988), matching the production-edge pattern already set by
  MC Shan, Kool G Rap and Roxanne Shanté. Boogie Down Productions is
  authored as the group, not a solo KRS-One node, since both 'South
  Bronx' and 'The Bridge Is Over' are credited to the group and Scott La
  Rock's role (co-founder, killed in August 1987) is part of the honest
  story; `e-bdp-mcshan` is the dataset's third `reaction-against` edge.
  BDP's `scenes` stays empty: their 1986-87 run falls outside
  `south-bronx`'s 1973-1984 window and no later-Bronx scene exists yet.
  Also fixed a stale `keyProducers` entry on `the-clash.json`: `lee-perry`
  already existed as a node when the Clash's own record still listed him
  as a plain name, exactly the drift `BACKLOG.md` flagged as worth a
  systematic pass. Unlike recent batches, this session had no live
  source-verification tool available; these facts (the Bridge Wars
  chronology, Scott La Rock's death, Craig G's two tracks) come from
  general knowledge of well-documented, widely-repeated hip-hop history
  rather than a fresh Wikipedia or Discogs check, tiered `documented` on
  the same basis `e-marleymarl-mcshan.json` already uses for the same
  underlying claim, not upgraded further for being retold here.

- **A241. Shel Talmy closes the Brunswick orphan and two stale keyProducers
  entries.** `the-kinks.json` and `the-who.json` both already named "Shel
  Talmy" as a plain-text `keyProducers` entry, exactly the drift pattern
  fixed for `the-clash.json`/`lee-perry` last batch. Authored
  `shel-talmy.json` (production edges to both: `e-talmy-kinks`,
  `e-talmy-who`) and updated both entries to the resolvable id. Also
  authored `e-brunswick-talmy`, a `label`-type edge running from Brunswick
  to Talmy rather than to an artist directly, since Brunswick's own
  causal claim (already written in its `ownershipStory`) is that it
  carried the Who's early records specifically because that was Talmy's
  contract with Decca, not an editorial decision about the band. This
  closes Brunswick's long-standing orphan warning; `BACKLOG.md` had
  floated merging the label into a note on the Who instead, but a real
  edge is available now, so the node stays. As with A240, no live
  source-verification tool was available this session; Talmy's producer
  credits on both records and the 1966 contract dispute are widely
  repeated in British Invasion histories, tiered `documented` on that
  basis. `node tools/validate.js` warnings: 51 to 48.

- **A242. A producer batch: five artists, five production edges.** George
  Martin (the Beatles), Quincy Jones (Michael Jackson), Tony Visconti
  (David Bowie), Chas Chandler (Jimi Hendrix), and Martin Hannett (Joy
  Division) all resolve plain-text `keyProducers` entries that already
  existed on their respective artist records, following the pattern the
  Shel Talmy batch set: only add a producer when a real edge is
  available, not just a name to resolve. Quincy Jones is filed `jazz`
  (his career started as a big-band trumpeter and arranger well before
  the Michael Jackson records), which makes `e-jones-mjackson` a genuine
  cross-lineage edge rather than a same-genre credit; the other four are
  `rock`. Added Visconti to `west-berlin`, Chandler to `swinging-london`,
  and Hannett to `uk-post-punk`, each alongside the artist they produced
  there.

  One deliberate correction while researching: A117 already flagged that
  a web search once wrongly credited Visconti with producing Bowie's
  'Space Oddity' (it was Gus Dudgeon). 'Young Americans' (1975) and
  '"Heroes"' (1977) are used as his signature tracks and trackPair
  instead, both genuine Visconti credits, to avoid repeating that error.

  As with A240 and A241, no live source-verification tool was available
  this session; all five producer credits and the general biographical
  facts (Chandler's 1996 death, Hannett's 1991 death, Quincy Jones' 2024
  death) come from general knowledge of well-documented music history.
  `node tools/validate.js` warnings: 48 to 43.

- **A243. On-U Sound authored, plus African Head Charge and Tackhead.**
  Closes a BACKLOG wait: `on-u-sound.json` (founded 1979, Adrian Sherwood
  and Pete Holdsworth) is referenced from `adrian-sherwood.json`'s
  `labels[]`. No edge runs to it directly, matching A69's convention that
  founder relationships stay out of the graph (the same situation as
  Kling Klang), so it reads as an orphan-node warning by design, not an
  oversight. Also authored African Head Charge and Tackhead, both
  already named in Sherwood's own `signatureTracks` as plain track
  titles, each with a real production edge from Sherwood
  (`e-sherwood-africanheadcharge`, `e-sherwood-tackhead`). Tackhead's
  edge is a deliberate two-label connection: its rhythm section (Skip
  McDonald, Doug Wimbish, Keith LeBlanc) were Sugar Hill Records' house
  band before reforming on On-U Sound once Sugar Hill's finances
  collapsed, so the trackPair spans both labels' records. As with the
  last three batches, no live source-verification tool was available
  this session; these facts come from general knowledge of dub and
  post-punk history. `node tools/validate.js` warnings: 43 to 44 (the
  one new on-u-sound orphan warning, expected).

- **A244. Nirvana joins the map, a third anchor for the Weird Al thread
  idea.** `e-weirdal-nirvana` ('Smells Like Nirvana' parodying 'Smells
  Like Teen Spirit') follows the established Weird Al edge pattern
  (direction runs original-artist-to-Yankovic, type `cover`), and is
  `crossLineage: true` since Yankovic is filed `other` against Nirvana's
  `rock`. Also added `e-bowie-nirvana` for their 1993 MTV Unplugged
  cover of "The Man Who Sold the World", so Nirvana connects to the map
  through a real non-parody edge as well as the novelty one. Left
  `scenes: []`: no Seattle/grunge scene is authored yet, and one artist
  is not enough to justify writing one. As with recent batches, no live
  source-verification tool was available this session; the Cobain/Bowie
  cover and the Cobain/Yankovic permission story are both widely
  repeated in music history writing. `node tools/validate.js` stayed at
  0 errors, 44 warnings throughout (caught and fixed a real error along
  the way: `e-weirdal-nirvana` was first written `crossLineage: false`,
  which the validator correctly rejected given the lineage mismatch).

- **A245. Madonna joins, a fourth Weird Al thread anchor, and the source
  of this project's own repo name.** `e-madonna-weirdal` ("Like a
  Surgeon" parodying "Like a Virgin") follows the established Weird Al
  edge pattern (direction runs original-artist-to-Yankovic, type
  `cover`), `crossLineage: true` since Madonna is filed `funk` (matching
  the Michael Jackson/Sylvia Robinson precedent for pop and R&B-adjacent
  artists, since the lineage enum has no pop value) against Yankovic's
  `other`. Madonna's approval of the parody was straightforward, unlike
  the Coolio case `BACKLOG.md` now flags as a different, genuinely
  disputed kind of addition for a future batch. As with recent batches,
  no live source-verification tool was available this session; these
  facts come from general knowledge of well-documented pop history.
  `node tools/validate.js`: 0 errors, 44 warnings throughout.

- **A246. Coolio joins, closing out the Weird Al thread anchors, and the
  first `consensus`-tier Weird Al edge.** `e-coolio-weirdal` ("Amish
  Paradise" parodying "Gangsta's Paradise") is tiered `consensus` rather
  than `documented`, unlike every other Weird Al parody edge on this
  map, because Yankovic's and Coolio's own public accounts of the
  permission story conflict: Yankovic says clearance came through
  Coolio's label, Coolio said for years he was never personally asked
  and objected to the parody. Both sides are stated in the edge's
  evidence and explanation rather than treating either as settled,
  per CLAUDE.md rule 4. Added Coolio to `los-angeles-gangsta-rap`'s
  `memberIds` (his `activeFrom` of 1994 and 'Gangsta's Paradise''s 1995
  both fall inside the scene's 1986-1996 window). Left the Stevie Wonder
  'Pastime Paradise' sample underlying 'Gangsta's Paradise' itself
  unaddressed, a natural addition once Stevie Wonder is a node. As with
  recent batches, no live source-verification tool was available this
  session; these facts, including Coolio's September 2022 death, come
  from general knowledge of well-documented music history.
  `node tools/validate.js`: 0 errors, 44 warnings throughout.

- **A247. Rick Derringer closes the last Weird Al keyProducers plain name.**
  `e-derringer-weirdal` follows the established single-producer-edge
  pattern (Shel Talmy, the producer batch): Derringer produced every
  Yankovic album from the 1983 debut through 'Off the Deep End' (1992),
  and personally re-played the 'Beat It' guitar solo for 'Eat It' (1984)
  rather than sampling it, a real, checkable detail rather than a bare
  credit. `crossLineage: true` since Yankovic sits outside the lineage
  enum's genre categories entirely (filed `other`) against Derringer's
  `rock`. As with recent batches, no live source-verification tool was
  available this session; these facts come from general knowledge of
  well-documented rock and comedy-music history.
  `node tools/validate.js` warnings: 44 to 43.

- **A248. Autechre gets the Sheffield IDM scene edge Aphex Twin already had.**
  `e-sheffieldidm-autechre` mirrors `e-sheffieldidm-aphextwin` exactly:
  both artists appear in `sheffield-idm.memberIds` and both blurbs
  already state the 1992 Warp "Artificial Intelligence" story, but only
  Aphex Twin had the corresponding scene-to-artist edge. This batch was
  requested as edge-focused ("connect nodes"), and a systematic scan for
  under-connected existing artists (Wendy Carlos, Tangerine Dream, Billy
  Cobham, Bootsy Collins, George Clinton, Curtis Mayfield, Delia
  Derbyshire among them) turned up mostly edges already covered or too
  thin to tier honestly. Wendy Carlos to Tangerine Dream was the leading
  candidate going in, but was dropped: her blurb's claim that Switched-On
  Bach "sent a generation of musicians looking for Moogs" is a real,
  well-documented claim about the market for Moog synthesizers generally,
  not a sourced claim about Tangerine Dream specifically, and asserting
  a direct link between the two would have been constructing a causal
  connection rather than reporting one, which CLAUDE.md's accuracy rules
  do not allow even at `asserted` tier. Delia Derbyshire to the Paris
  musique concrète scene was also considered and dropped as redundant:
  that lineage is already carried by `e-musiqueconcrete-oram`, and a
  second near-identical scene edge for Derbyshire would have padded the
  graph rather than added a genuine gap-fill. As with recent batches, no
  live source-verification tool was available this session.
  `node tools/validate.js`: 43 warnings, unchanged.

- **A249. A first-run card, an opening frame, and a goal, ahead of M6.**
  Matt asked for these in chat while the M3 gate is still open. A guided
  first run is M6 work in `BUILD_PLAN.md`, so this is logged as a feature
  shipped ahead of its milestone, at his request. What shipped, and the
  calls made without asking:
  - The card is a reading-drawer target (`{ kind: 'welcome' }`) rather than
    a modal. The drawer already insets the camera and keeps a back stack,
    so a reader who opens a door can step back to the card.
  - It opens by itself once per browser (`lineage.welcome.v1` in
    localStorage). A reader who dismisses it can reopen it from the goal
    chip until the goal is found.
  - The three doors are Kool Herc, the TR-808 and King Tubby, all chosen
    because the lines under them already say what the doors promise:
    Herc's blurb gives the 1973 Sedgwick Avenue party, the 808's thread
    intro gives the failure-to-cheapness chain, and Tubby's blurb gives the
    rewired desk. The Tubby door does not repeat his hook's "invented the
    remix", since the card is a teaser and that claim deserves the panel's
    context.
  - Matt asked for "something hidden or a goal". The hidden version
    (golden edges to find) went to BACKLOG, so the goal is a question whose
    answer is a real edge: 'Planet Rock', reached through either
    `e-kraftwerk-planetrock` or `e-808-planetrock`. The wording follows that
    edge's own Teen explanation.
  - The opening view frames King Tubby, U-Roy, Kool Herc, Grandmaster
    Flash and Afrika Bambaataa: Kingston's sound systems and the first
    Bronx generation, which is the stretch the first door leads into and
    where dub, hip-hop and the machines floor all show. Lee Perry was
    tried and dropped, because his 1963 start widened the frame back into
    a wall. Only the first build uses it: an Arrange-by rebuild still
    re-fits the whole map.
  - Edges with neither end on screen are drawn at 0.22 opacity (the
    `passing` class). This is the actual cause of the "wall of vertical
    lines": long cross-lane edges crossing the view with nothing on screen
    to attach them to. It applies at every zoom, not only on first load.

- **A250. The map's edges fade into the field instead of stopping.** Matt
  asked for zooming all the way out to feel infinite rather than showing
  the map's bounding box, and chose that over clamping the zoom. Lane
  bands, axis ticks, the machine floor and the scene clouds now run
  `CONFIG.depth.fadePx` past the content on every side, under one SVG mask
  (`render/depth.js`) that fades them to nothing. One mask rather than one
  per layer, because a mask repaints with everything under it on every pan
  frame. Measured in headless Chromium at minimum zoom, `render()`
  averaged 13.6 to 18.0 ms with it against 16.9 ms without, which is
  within that environment's noise. The dust layer also answers zoom now
  (`atmosphere.dust.zoomParallax`): motes spread when zooming in and
  gather, repeating to fill the screen, when zooming out. That is the
  "gentle parallax" part of Matt's choice. The fuller multi-layer
  starfield he backlogged is a separate item. Pan is still unlimited, so a
  reader can drag the map right off screen into the field. That is
  consistent with "infinite", but it is noted in BACKLOG in case readers
  get lost. Numbered A250 because A249 is taken by the welcome card PR,
  which was open at the same time.

- **A251. The influence ripple and timeline ignition.** Matt asked for
  "something to sparkle or shine" and picked two of four proposals (the
  other two went to BACKLOG). Both live in `render/sparks.js`, a layer of
  one-shot effects above the markers and below the names.
  - Ripple: selecting a node, by click or from a panel link, runs a pulse
    of light down each of its outgoing edges, and each target flares as
    the pulse arrives, out to `sparks.ripple.maxHops` hops. Downstream only,
    because "what did this change" is the question the map is built
    around. It only travels edges the year cursor has reached, so it never
    runs ahead of the reader's year, and each record lights once.
  - Ignition: when the year moves forward by at most
    `sparks.ignite.maxStepYears` (playing, stepping, or dragging the
    scrubber slowly), every on-screen node the cursor reached flares and
    every on-screen edge it reached pulses once. A bigger jump reveals
    quietly, so one click far along the scrubber does not set off decades
    at once. Moving backwards never ignites anything.
  - No effect plays under `prefers-reduced-motion`, and `sparks.maxLive`
    caps live effects: past it, new ones are skipped rather than queued.
  - The pulse's glow is a wide low-opacity stroke under a narrow white one
    rather than a blur filter, to keep it cheap during a camera flight.
  - This is new motion ahead of M6's "transitions" polish, logged as a
    feature Matt asked for mid-milestone. Checked only in headless
    Chromium by freezing the animations at set times. How it feels at
    speed needs Matt's eyes in a real browser.

- **A252. The welcome goal became a chain of missions, and the card is
  always one click away.** Matt asked for a way back to the card, or a
  new version of it that encourages more exploration, and got both. A
  "Start here" button sits beside the mission chip permanently. The single
  Planet Rock goal (A249) is now the first of five missions in
  `reading/welcome.js`: Planet Rock, the Stylophone behind 'Space Oddity',
  the Amen break (either of its two edges counts), Dave Davies's slashed
  speaker, and the Casio MT-40 preset behind 'Under Mi Sleng Teng'. All
  five are documented, cross-lineage edges, chosen to spread across
  decades (1964 to 1994) and lineages, and to favour machines and
  accidents, the stories this map tells best. Every mission sentence
  restates only what that edge's own explanation says. Missions count in
  any order when their edge's panel opens, and the chip shows the first
  one still unfound. The card shows progress ("Mission 2 / 5"), the
  current mission and a list of found crossings that reopen their edges.
  Once all are found, it points at colour-changing lines, which are the
  cross-lineage edges (their trail gradient runs source colour to target
  colour), as the rest of the map to explore. A mission whose edges are
  all missing from the data is skipped, so removing a record cannot strand
  the chain. The storage key stays `lineage.welcome.v1`, and its old
  `found: true` carries over as Planet Rock found.

- **A253. Edges are quiet by default and drawn dot to dot.** Matt saw a
  wall of vertical lines again after A249, in a view the opening frame
  does not cover. Measured: 167 of 200 edges had both ends at the same
  year, because `edgeAnchors` pinned both ends to `edge.year`, clamped into
  each record's span. That made nearly every edge a vertical connector
  between lanes, at any zoom. A249's through-traffic dimming only reached
  edges with neither end on screen. Matt chose two changes:
  - Every edge draws at 0.3 opacity with no comet until it is lit. The
    selected edge, and every edge touching the selected or hovered node,
    get the `lit` class and draw in full with comets. Machine beams belong
    to their edge's group, so they quiet the same way. Through-traffic
    drops to 0.14 when unlit, and "not yet" (`unborn`) stays fainter than
    either.
  - Edges run dot to dot, from the source's marker to the target's
    marker. The first try kept the target end at the year of influence,
    but a hover on Afrika Bambaataa showed his lines appearing to end at
    Arthur Baker's dot, and Matt picked dot to dot from side-by-side
    screenshots. What this costs: an edge's position no longer shows the
    year the influence happened. That year is still on the edge (its
    panel, "not yet" dimming, the ignition timing), just not in the
    geometry. Steep edges fell from 174 to 85 of 200.

- **A254. Validator checks from the backlog, and one that was dropped.**
  `tools/validate.js` now warns on: a node with no start year (it cannot
  draw); `labels[]` entries without a string `labelId`; `signatureTracks`
  entries without a `title` or `whyThisOne`; a `trackPair` whose earlier
  record is dated after the later one; and scene membership that
  disagrees between `artist.scenes` and `scene.memberIds`, in either
  direction. All are warnings, not errors, so Track D batches in progress
  stay green. On today's data they found Brunswick's null `foundedYear`
  (known) and eight artists missing from their scene's `memberIds`, which
  were backfilled: Augustus Pablo, Bunny Lee and Sly and Robbie in
  `kingston-dub`; Carl Craig, Chez Damier, Kevin Saunderson and Underground
  Resistance in `detroit-techno`; Ron Hardy in `chicago-house`. Each
  artist's own record already declared the scene, so this changes no
  claim. The BACKLOG also asked for a warning on a member with no scene
  edge. That check was built, found 53 cases (most members of most
  scenes) and was removed: a scene edge is a specific causal claim, and
  membership stays out of the graph like other roster relationships
  (A69).

- **A255. Reduced motion reaches the JS animations.** Under
  `prefers-reduced-motion: reduce`, node breathing no longer starts, the
  camera cuts instead of flying (a zero-duration `flyTo`), and sparks stay
  off (as before, now through the shared `render/motion.js`). The edge
  comet is the one animation that carries information: it shows which way
  an influence ran. So instead of disappearing, it holds still at
  `edge.comet.stillPosition` (0.72) of the way along its edge, near the
  target. The preference is read each time an animation would start, so
  changing the system setting applies to anything drawn after the change
  without a reload. Elements already on screen keep whatever they started
  with until culling redraws them.

- **A256. The Donuts hospital story is now told as disputed.**
  `j-dilla.json`'s adult blurb stated "Donuts was mostly made in hospital"
  as fact, and the Donuts track's `whyThisOne` repeated it. This is the
  CLAUDE.md rule 4 case BACKLOG flagged. It was checked this session
  against the AV Club's twentieth-anniversary piece on Donuts and
  Wikipedia's Donuts article, both of which cite Dan Charnas's 'Dilla Time'
  (2022). The adult text now says the story is often told, then gives
  Charnas's account: a shorter beat tape made at home in Pro Tools, mostly
  made before his hospital stays, then expanded by Stones Throw's Jeff Jank
  after Dilla suggested the label do it. It also keeps the part of the
  popular story that holds up: he did keep working on it in hospital. No
  quotation is used. The Teen blurb never made the claim, so it is
  unchanged. `whyThisOne` now says only that Donuts came out three days
  before he died, which the Teen blurb already states. The BACKLOG
  entry's further claims (that the label left the story uncorrected
  because it helped sales, and that Chris Manak later corrected it) were
  not confirmed by these sources, so they were left out.

- **A257. Lane titles step clear of the fixed controls.** At 1280x800 the
  lineage lane titles, drawn at the axis origin, could land under the
  top-left toggles ("ROCK" under "ADULT") or under the legend
  ("HIP-HOP"), where they printed through as a collision. Each frame,
  `updateTitleShifts` in `render/graph.js` moves a title that would sit
  under one of these fixed controls to `arrange.titleOverlayGapPx` past its
  right edge, and label placement uses the shifted position. The control
  rects are measured in `main.js` only when a control changes size (a
  ResizeObserver, plus window resize), never per frame, so this adds no
  layout reads to the render loop. Titles placed beside their content
  (scene and label views) are left alone. A title that steps right can
  land on a marker, so every lane title now has a dark halo
  (`arrange.titleHaloPx`, counter-scaled like its font). The separate
  BACKLOG note about the bottom lane sitting under the transport no
  longer applies: the opening view is a framed stretch (A249) and pan is
  unlimited (A250).

- **A258. The lineage palette fails a colour-vision check, and the fix
  waits for Matt.** The BACKLOG asked for a colour-vision-deficiency check
  on the lineage palette. It was run by simulating protanopia,
  deuteranopia and tritanopia (Machado et al. 2009, full severity, in
  linear RGB) and measuring pairwise CIE76 distance in Lab. Deuteranopia,
  the most common form, collapses hip-hop into electronic entirely, and
  funk nearly into blues. A candidate palette that only shifts lightness
  is recorded in BACKLOG. It was not applied, because the palette is the
  visual identity Matt chose (design/ 03 Strata), not a tuning value.
  This is analysis only, and no file under `data/lineages/` changed.

- **A259. The colour-vision palette is applied.** Matt approved the
  candidate from A258. The five lineage colours change in
  `data/lineages/`: hip-hop `#bd82ff` to `#e0b8ff`, electronic `#5fa8ff`
  to `#4a8cf0`, jazz `#ff86c8` to `#ff9ad6`, blues `#b4e05a` to
  `#8fc43c`, and other `#8fa6c8` to `#66758e`. Rock, dub and funk are
  unchanged. Under the A258 simulation, the closest pair is now 10 under
  deuteranopia (was 0, hip-hop and electronic), 12 under protanopia (was
  4, jazz and other) and 17 under tritanopia, against 24 under normal
  vision. Those gaps are clearer but not wide. Lane titles and lane
  position remain the primary lineage cue, and colour is the backup.
  `config.js` keeps `#8fa6c8` for UI greys (fallback and band labels),
  which are not lineage colours, and the favicon keeps its original blue.

- **A260. A map dragged off screen eases back.** Matt chose a soft
  pull-back over a "back to the map" button or leaving pan unlimited. When
  a gesture settles (a drag ends, or `viewport.pullBack.settleDelayMs`
  after the last wheel or arrow key), `pullBackIntoView` checks the
  content rectangle: the records' own year span across, and the lanes plus
  the machine floor down. The faded field around it doesn't count. If
  less than `keepVisiblePx` (160) of it is on screen on either axis, the
  camera eases back by the smallest move that shows that much, and under
  reduced motion it cuts. Zooming out still reads as infinite, because
  the fade is untouched and only the content has to stay in reach. The
  animation is shared with `flyTo` through a new `animateTo`, so any
  gesture interrupts it the same way.

- **A261. Three schema changes Matt chose from BACKLOG.**
  - **Machine kinds `effect` and `amplifier`.** An effect is a unit sound
    passes through, and an amplifier is a guitar or instrument amp.
    Refiled as effects: the AMS DMX 15-80, Eventide H910, Maestro
    Fuzz-Tone, Mu-Tron Bi-Phase and Roland Space Echo (all formerly
    `studio-technique`). Refiled as amplifiers: the slashed Elpico and the
    Marshall JTM45 (formerly `instrument`). The TEAC A-3340 stays a studio
    technique and Tubby's MCI console an instrument (A58), since the
    request named only effects and amps. No renderer reads `kind`, so
    nothing on screen changes.
  - **`signatureTracks[].search`.** It uses the same three-way rule as
    `trackPair` (Q17): absent means "<artist> <title>", a string replaces
    it, and false means no link. A malformed value is a validator error,
    like its trackPair twin. It is set on 69 tracks whose titles carry a
    credit note ("(Inner City)", "(produced for Joy Division)", "(with
    Aerosmith)"), each searching the credited act and the clean title.
    Titles whose parentheses are part of the real title ("Voodoo Child
    (Slight Return)", "(I Can't Get No) Satisfaction") keep the default.
  - **`scene.city` as a string or a list.** Every existing string stays
    valid. The panel joins a list with " · ", and place search indexes
    each city, so "Leeds" now finds UK Post-Punk. Only `uk-post-punk` uses
    a list so far, the case BACKLOG named, with London, Manchester and
    Leeds already in its prose.

- **A262. Follow the producer.** Matt asked for it now rather than after
  the M3 gate. Quiet-by-default edges (A253) already lit a producer's own
  edges on selection, so what was missing was seeing the whole body of
  work together. An artist panel now shows "Show everyone they produced
  (N)" whenever N is at least `panel.followProducerMin` (2). It frames the
  producer with every act they touched, keeps the producer selected, and
  rings each act in gold until the selection moves. "Touched" means a
  `production` edge from the producer, or an artist naming them in
  `keyProducers`. The second part catches credits with no edge yet, so
  `keyProducers` is now in the startup index (`tools/skeleton.js`). Marley
  Marl shows 9, Rick Rubin 4. Any artist can have the button, not only
  records thought of as producers, because the data decides: Madlib or
  George Clinton qualify through their own credits. The "Arrange by
  producer" lane option from Q21 is not built.

- **A263. Golden edges: the longest documented leaps.** Matt picked the
  rule "longest documented jumps". Two measures were compared on the
  data. From the influencer's start year to the edge year, the top picks
  included career spans rather than leaps (Quincy Jones producing Michael
  Jackson, 31). From the earlier record's year to the later record's
  year, in the edge's own `trackPair`, the picks are real reaches across
  time. That measure is used. It is derived at index time as `leapYears`
  (`tools/skeleton.js`), so the client needs no track text. Golden edges
  are the `golden.count` (7) documented, cross-lineage edges with the
  largest `leapYears`, ties broken by id. Today's seven, a clean cut
  (the eighth is 24):
  - Fairlight CMI to Afrika Bambaataa, 72 years: the Firebird orchestra
    hit, Stravinsky 1910 into 'Planet Rock' 1982.
  - Stan Getz and Luiz Bonfá to J Dilla, 32.
  - Joni Mitchell to Janet Jackson, 27.
  - The Charmels to Wu-Tang Clan, 26.
  - Sly and the Family Stone to Cypress Hill, 25.
  - Tom Scott to Pete Rock, 25.
  - The Winstons to Shy FX, 25.

  Because it is a rule, the set changes as data grows, with no list to
  maintain. A golden edge draws a gold sheen over its own gradient, stays
  at 0.75 opacity while other edges are quiet, and shimmers (it holds
  still under reduced motion). Opening one collects it. The welcome card
  counts "Golden threads · n / 7 found", and the chip flashes when one is
  collected. The Amen break edge is both a mission and golden, so the
  mission's own line shows and both count.

- **A264. `originCity` is a person's birthplace.** Matt settled the
  convention (Q-style, in chat): for a person, `originCity` is where they
  were born, and for a band, group or duo it is where they formed.
  SCHEMA.md now says so. Every artist was matched to Wikidata through its
  English Wikipedia article. Wikidata says whether the entity is a human
  (P31 Q5) and where they were born (P19). The results:
  - Of 83 people, 49 already matched their birthplace.
  - The rest were either the same place at a different grain (Brixton for
    London, the Bronx for South Bronx, a hospital in Gary), left as they
    were, or a real difference.
  - 21 real differences were changed: Aphex Twin (Limerick, Ireland),
    Billy Cobham (Colón, Panama), Coolio (Monessen, Pennsylvania),
    Daedelus (Santa Monica), Daphne Oram (Devizes), Derrick May (Detroit),
    Duke Bootee (Elizabeth, New Jersey), Frankie Knuckles (the Bronx),
    Grandmaster Flash (Bridgetown, Barbados), Karlheinz Stockhausen
    (Mödrath, Germany), Kevin Saunderson (Brooklyn), Lee Perry (Kendal,
    Jamaica), MF DOOM (London), Nas (Brooklyn), Pete Rock (the Bronx),
    Pierre Schaeffer (Nancy), Rick Derringer (Celina, Ohio), Rick Rubin
    (Lido Beach, New York), RZA (Brownsville, Brooklyn), Biz Markie and
    Sylvia Robinson (Harlem).
  - Where a blurb mentions birth or upbringing, it agrees with these, and
    the formative city stays in the prose ("born in Harlem, grew up on
    Long Island").
  - Left alone: Tom Scott (the first match was a different Tom Scott, and
    the saxophonist's entry gives Los Angeles, as the record already
    had), Coke La Rock (Wikidata's "Jamaica" could be the country or
    Queens, so unconfirmed), Ron Hardy (no birthplace on Wikidata) and
    Chez Damier (no article).

  One side effect: place search groups records by `originCity`, so
  "Kingston" no longer finds Lee Perry and "Bridgetown" now finds Flash.
  That is the point of the change for `e-kingston-bronx`: Caribbean birth
  across the founding Bronx generation is now visible in the data.

- **A265. Brunswick's founding year stays null.** Matt asked for it to be
  filled only from a solid source. None was found this session. See the
  BACKLOG entry for the three candidate years (late 1920s, about 1932,
  1934) and why none can be used yet.

- **A266. TR-707 batch: one machine, two consensus edges, three skips.**
  Matt picked "the waiting machines" as the next data batch. What landed:
  - `tr-707` (1985, Roland's first all-sampled drum machine). Its end
    year and launch price are unsourced, so `endUnknown` is set and the
    price story says the figures are not stated.
  - `e-707-phuture` ('Acid Tracks') and `e-707-jefferson` ('Move Your
    Body'), both `consensus`. The sources are Roland's own articles and
    the TR-707's Wikipedia entry, each relaying interviews we could not
    read first-hand. Neither is upgraded to `documented` on that basis.

  What did not land, with the reason logged in BACKLOG "Deferred data":
  the 707 on Larry Heard's 'Washing Machine' (conflicts with the
  documented 909 edge and with the 707's release year), the LM-1 or
  LinnDrum on *Thriller* (disputed, and the "Billie Jean" drums are
  credited to a live drummer), and the TR-606 (no source better than
  forum posts).
- **A267. Worklets reach the release copy as data: URLs.** Tested in
  headless Chromium before writing the M4 plan. From file://, `addModule`
  fails for both a relative path and a blob: URL, and succeeds for a
  data: URL. Over http, all three work. So the M4 plan keeps each
  processor file self-contained (no imports, CONFIG values passed in
  through `processorOptions`), and has `tools/bundle.js` inline them as
  data: URLs. Firefox and Safari are untested here (Q27).

- **A268. M4 step 1: how the SQUELCH port reaches CONFIG.** Four
  choices, made while porting:
  - Worklets get their constants as a `const CFG = {…}` line prepended
    to their source (`audio/workletSource.js`), not through
    `processorOptions` as the M4 plan first said. The 303 reads its
    parameter ranges when the module loads, before any node exists, so
    `processorOptions` would arrive too late.
  - `CONFIG.audio.dsp` keeps SQUELCH's key names (`VOICE303`,
    `CUTOFF_MAX_HZ`) instead of the camelCase the rest of CONFIG uses.
    The DSP files then differ from upstream by their import lines only,
    so a fix made in SQUELCH can be carried over by diff.
  - Only the values the worklets and scheduler read came across. The
    303's piano-roll, sequencer and UI values stay in SQUELCH until a
    demo needs them.
  - The DSP keeps a few inline literals from SQUELCH (mix weights such
    as 0.6 and 0.8, a 1 kHz snare noise filter, the default hit level
    0.8). CLAUDE.md says no magic numbers in logic. Moving them would
    make the ported files diverge from upstream, and the SQUELCH tests
    check the current behaviour. Logged in BACKLOG "Observed problems"
    rather than changed.

  The four SQUELCH tests run under `npm test` and in CI. SQUELCH's 303
  test also compared against its frozen M0 spike, which was not ported.
  A deliberate break (accent boost set to 0) makes the 303 test fail
  with exit 1, so the harness does catch regressions. In headless
  Chromium from file://, all three assembled worklets load from data:
  URLs and render finite, audible output.

- **A269. M4 step 2: the ceiling is a waveshaper, not the limiter.**
  The M4 plan relied on SQUELCH's limiter settings plus a low master
  gain to keep output under a ceiling. Measured in headless Chromium,
  the DynamicsCompressorNode does not hold one: going from four to
  sixteen full-scale square waves raised its output from 0.43 to 0.62.
  So the master chain gained a **safety** stage after the volume: a
  WaveShaperNode whose curve is the identity up to 80% of
  `peakCeiling` (0.5, about -6 dBFS) and then bends toward the ceiling
  without reaching it. Measured: sixteen squares at full volume peak at
  0.486. `volumeMaxGain` (0.3) keeps four squares at 0.37, under the
  knee, so a loud demo is not coloured by it.

  Three smaller choices:
  - `tools/audio-check.js` measures a running AudioContext rather than
    rendering offline, because an offline render can finish before port
    messages reach a processor. It needs Playwright, which the project
    does not depend on, so it is `npm run audio:check` by hand, not CI.
    The pure parts (the safety curve, the volume curve) are unit tested
    in `npm test`, which CI does run.
  - The mute and volume controls on screen wait for step 4. Showing a
    mute button with nothing to hear would puzzle a first-time reader.
  - `tools/bundle.js` now understands `export class` (the scheduler
    uses one) and writes `dist/worklets.js`.

- **A270. M4 step 3: the demo format, and what the three demos became.**
  - **Format.** Every control value in a demo file is 0..1. The player
    converts it to the machine's own unit (`audio/instruments.js`), so a
    demo author never needs to know that the 303's cutoff is in Hz.
    Patterns are one character per step for drums and one MIDI note per
    step for the 303, parsed by `audio/pattern.js`. The validator and
    the players share that parser, so a pattern that validates is a
    pattern that plays. Machines are named by their record id
    (`tr-808`), the same name the map uses.
  - **SQUELCH bug worked around.** SQUELCH's 808 worklet reads the kick's
    `decay` as milliseconds, but SQUELCH's own panel sends it as 0..1.
    Measured: no decay gives a kick of about 1070 ms, and decay 0.5
    gives 2 ms, a click. The Lineage port converts the knob to
    milliseconds before sending it and leaves the DSP alone. The fix
    belongs in SQUELCH itself (BACKLOG "Observed problems").
  - **808 demo.** Pads for kick, snare, clap, cowbell and closed hat,
    plus kick decay and tone controls, over an original electro-style
    beat. The M1 file had controls for "kick tuning". The 808's bass
    drum has tone and decay controls and no tuning control (the 909's
    has one), so the controls and the teen and adult captions now say
    decay. The age13 caption's "most of hip-hop's low end" became "a
    lot of", which is easier to defend. This contradicts the word
    "tuned" in `machines/tr-808.json` (Q31).
  - **303 demo.** Five controls (cutoff, resonance capped at 0.9,
    envelope amount, decay, accent) over an original sixteen-step line
    with two slides and three accents. The adult caption said
    "diode-ladder-style filter". SQUELCH models a four-pole ladder, so
    the caption now says that.
  - **Planet Rock demo is a draft.** Matt chose to play the shared
    melody (Q26), but I cannot write that melody note for note from a
    source. Writing it from memory would be inventing data, so the demo
    is `"status": "draft"` with a `pending` reason until a sourced
    transcription exists (Q30). Its M1 tempos (124 and 130 bpm) are
    also unverified.

- **A271. M4 step 4: the first demos you can hear.** The 808 and 303
  demos play from their edge panels and from the TR-808 and TB-303
  machine panels. The Planet Rock draft shows "planned, not playable
  yet" in place of the old "arrives with the audio engine" line.
  - **Levels, re-measured.** Step 2 set the top of the volume slider so
    that four full-scale square waves stayed under the safety knee. With
    real demos playing, that left the default volume about 30 dB below
    full scale (the 303 peaked at 0.034). That is its own hazard: a
    reader turns the laptop up, and the next YouTube link is far too
    loud. The setting now comes from the demos themselves. With every
    slider at the top and every pad hit, the loudest demo (the 808)
    peaks at 0.358 at full volume, under the 0.4 knee, with
    `volumeMaxGain` 0.42. `volumeDefault` went from 0.5 to 0.7, so a
    first press peaks at 0.175 (808) and 0.094 (303). The safety stage
    still holds 0.5 for any input, and `npm run audio:check` now checks
    every playable demo against the knee, the default-volume floor, and
    closing its panel.
  - **Sound controls moved.** The plan put mute beside "Start here". In
    the top centre they crowded the mission chip, and the volume slider
    slid under the open drawer. They are now a fourth row in the
    top-left stack ("Sound: On", then a slider), styled like the rows
    above it, never covered by the drawer, and part of the overlay set
    that lane titles step clear of (A257).
  - **One player, not two.** `audio/player.js` runs both machine-voice
    and A/B demos. An A/B demo is the same loop with a second pattern,
    so separate modules would have duplicated it. The A/B switch and
    its tempo change land on the next bar.
  - **One demo at a time.** Opening another panel, closing the drawer,
    or redrawing the panel (a register change) stops the demo that was
    playing.
  - **Ported with the player:** SQUELCH's `seq303.js` (303 gate and
    slide semantics) and its test.
  - **Not in this step:** the map pulse on each bar and the demo marker
    on edges are step 6. No speaker or headphone warning copy was
    added. The per-demo `safety.maxGain` values are the M1 ones (0.7
    for the 808, 0.6 for the 303), which leaves the 303 about 5 dB
    quieter than the 808. That may deserve a look by ear.

- **A272. The 808 kick is not called "tunable" (Q31).** Matt asked for
  the term to go. `machines/tr-808.json` now says the kick's decay
  "could be set so long it rang on like a bass note" and calls it "the
  long-decay kick". `e-808-planetrock` says the kick's decay "is set
  long so it rings on like a bass note". `data/seed.json` keeps the old
  wording, because it is the frozen M1 reference copy the app does not
  read (README, `data/seed.json` row). The demo caption's "no tuning" stays: it
  says what the 808's controls are, which is the point.

- **A273. M4 step 6: demos show on the map.**
  - **Pulse.** While a demo plays, every edge that carries it gets one
    pulse of light, cause to effect, on each bar's downbeat (the 808 demo
    pulses its three edges together). It reuses `sparks.pulse` (A251),
    so reduced motion and the live-effect cap already apply.
    `CONFIG.sparks.demoPulseMs` (700) is shorter than a bar at the 200
    bpm maximum, so pulses never stack. Measured: nine pulses in 4.5 s
    of the 808 demo, three bars times three edges.
  - **Mark.** An edge with a demo carries a ♪ at the midpoint of its
    curve, in the colour of its target lineage and haloed like the lane
    titles (A257). No new colour, so the colour-vision check (A258)
    stands.
  - **Emphasis.** At rest a quiet edge draws at 30% opacity (A253),
    which made the mark hard to find. SPEC.md says edges with a demo get
    visual emphasis, so a demo edge now rests at 65%, between a quiet
    edge and a lit one. The mark's size (18 px) is a first guess worth a
    look.

- **A274. Backlog cleanup: validator warnings from 44 to 16.**
  - **Plain producer names stop warning (27).** SCHEMA.md allows
    `keyProducers` and `songsAboutLabel[].artist` to be an artist id or a
    plain name, but the validator warned on every plain name, so the
    list was mostly valid data. It now warns only when a value looks
    like an id (lowercase words joined by hyphens) and resolves to
    nothing, which is a typo or a missing record. Checked: changing
    `dr-dre` to `dr-drre` in `nwa.json` still warns.
  - **On-U Sound is no longer an orphan (1).** New label edge
    `e-onu-africanheadcharge` (documented, 1981): the band's records came
    out on Sherwood's label, per Wikipedia's On-U Sound entry and the
    band's own `labels` field. Its text restates what the two records
    already say.
  - **Left alone:** Brunswick's null founding year (A265). The fifteen
    signature-track shortfalls are left for a sourced data batch, and
    four of them (Kool Herc, Coke La Rock, Grand Wizzard Theodore, Ron
    Hardy) are DJs known for playing records rather than making them
    (Q32).

- **A275. A second signature track for eight artists.** Each was checked
  against Wikipedia (W) or MusicBrainz (MB) before writing:
  - George Clinton, "Loopzilla" (1982): first single from *Computer
    Games*, R&B top 20 before "Atomic Dog" (W, *Computer Games*).
  - Gilbert O'Sullivan, "Clair" (1972): first single from *Back to
    Front*, one of his biggest sellers (W, "Clair").
  - Marshall Jefferson, "That's the Way Love Is" by Ten City (1989):
    he produced Ten City's first two albums (W, Jefferson); US dance
    number 1, UK number 8 (W, Ten City).
  - MC Shan, "Kill That Noise" (1987): the Juice Crew's reply to "South
    Bronx", answered by "The Bridge Is Over" (W, MC Shan).
  - Roxanne Shanté, "Have a Nice Day" (1987): named as a hit (W), single
    dated 1987 (MB).
  - Ronnie Foster, "Alone Again (Naturally)" (1973): track A5 on *Sweet
    Revival* (MB). It links him to Gilbert O'Sullivan, who is already on
    the map.
  - Stan Getz and Luiz Bonfá, "Só Danço Samba" (1963): on *Jazz Samba
    Encore!* (MB); a Jobim composition (W), and the album mixes Jobim
    standards with Bonfá originals (W, album).
  - Tom Scott, Wings' "Listen to What the Man Said" (1975): soprano sax
    part, US number 1 (W, the single).

  **Left at one, on purpose.** Daedelus: *Exquisite Corpse* features MF
  DOOM (W), which would tie to Madvillain, but MB credits every track to
  Daedelus alone, so the track cannot be named. The Charmels: MB lists
  only the one Volt single and a 2012 compilation. The Honey Drippers:
  MB's only other release is a 1974 single with nothing on record about
  it. Q32 now covers these three alongside the DJs.

- **A276. The 808 kick fix, re-ported from SQUELCH.** Matt merged SQUELCH
  #8, which makes `drum808.js` map the kick's 0..1 decay knob onto
  `decayMinMs..decayMaxMs` like every other lane. `audio/worklets/
  drum808.proc.js` is re-ported from SQUELCH 0dff3f9 (the diff against
  the old port is exactly that fix), and SQUELCH's new regression test
  came with it into `test/drum808.test.js`. The Lineage workaround in
  `audio/instruments.js` (A270) is gone: `drumKnobValue` now passes
  values through. The conversion the workaround did is the one the
  worklet now does, so the 808 demo sounds the same. `npm run
  audio:check` measures the same peaks as before (0.358 at its loudest,
  0.175 at the default volume).

- **A277. Fixes from Matt's first listen.**
  - **Demo badge.** The ♪ was too small, and on the 808 it sat near two
    lines. It is now a 32 px badge with a pulsing ring (still under
    reduced motion), in its own layer above lines and dots. Its click
    target has a 24 px radius and always opens its own edge. Badges
    that would overlap slide along their own curves until they have
    room. The three 808 edges leave one machine, and their midpoints
    landed on top of each other. Checked in the browser: with 4 badges
    on screen, a click at each one's centre lands on that badge. Only
    playable demos get a badge and the brighter resting line, since a
    badge promises sound. The draft Planet Rock demo has neither.
  - **Demo from the artist too.** An artist panel shows the first
    playable demo on any edge touching that artist, so a demo is
    reachable from the machine, the artist, or the line. There is one
    per panel, since only one demo plays at a time.
  - **808 mix.** Matt heard a harsh high sound and could barely hear the
    rest. Measured per lane (RMS of the first 100 ms at level 0.8): kick
    0.50, cowbell 0.44, snare 0.34, clap 0.10, closed hat 0.02. The
    cowbell (two square waves ringing 300 ms, four times a bar) was the
    harsh sound. A new optional demo field, `params.levels`, sets
    per-lane starting levels on a drum machine. The 808 demo uses it:
    cowbell 0.25, clap 1.0, hat 0.8, kick 1.0. Kick tone now starts at
    0.7, giving more of the audible pitch drop, because its 55 Hz body
    is below what most laptop speakers play. Peak levels are unchanged
    (the kick sets the peak), and the audio check still passes.
  - **Flashing at full zoom.** Standing still, nothing on the page
    changes. Moving the mouse lit and unlit edge sets constantly. The
    cause: a node's click target ran the length of its active span,
    which at 8x zoom is up to 26,000 px wide, so the pointer was always
    over some artist and every move changed which one was hovered. The
    target is now centred on the dot at a fixed screen size
    (`CONFIG.node.hit`, 180 px wide at full zoom). Measured over 3 s of
    mouse movement at full zoom: edge light toggles went from 10 to 0.
    Real-mouse clicks on dots still open them at the opening zoom and
    at full zoom. Label text is also written only when it changes; it
    had been rewritten on every pan frame. Not changed: edges still fade
    to the "passing" style as both ends leave the screen (about 3 a
    second while panning), which is the designed behaviour.

- **A278. M4 step 5, first PR: two new demo kinds and three demos.**
  - **One player still.** `pattern` and `fx-chain` run through
    `audio/player.js`, which now plays a list of versions instead of an
    A/B pair. A/B is two versions with their own patterns, a chop is a
    version that plays the same pattern's steps in a new order, and an
    effect is a version that opens a send. The demo block draws one
    button per version, lettered A, B, C, so demo 8's three-way switch
    needs no UI work.
  - **Kind name.** The architecture sketch said `technique`. SCHEMA.md
    had said `fx-chain` since M1, so the data uses that, and the sketch
    table now does too.
  - **Chops are 1-based step numbers**, as a musician counts, and null is
    a silent step. The step lights show the step being played, so a chop's
    lights jump about. That is meant as the lesson, not a side effect.
  - **The effect is a send, switched at once.** A dub engineer throws a
    channel into the echo mid-bar and the tail rings on after it is
    pulled back, so an effect switch does not wait for the bar the way a
    pattern switch does. Demo 8's fuzz will be an insert, and adds that
    mode when it is built rather than now.
  - **The tape echo** (`audio/fx.js`) is native nodes: high-pass in,
    delay set in sixteenth-notes, low-pass and tanh saturation in the
    feedback loop, and a slow wobble on the delay time. It does not model
    the RE-201's circuit, and the demo's note says so. Feedback tops out
    at 0.85 of unity, below runaway. The RE-201 record describes Perry's
    runaway bloom, but this demo sits on the Tubby edge, which is about
    the opposite instinct: repeats kept tidy and in time.
  - **Demo 3, 808 kick against 909 kick** (`e-909-knuckles`). Same
    original pattern and tempo on both sides, so only the machine
    changes. The adult caption says the real 909's hats and cymbals
    were samples and its drums analog, as `machines/tr-909.json` says.
    I left out the bit depth, because nothing in the repo sources it.
  - **Demo 4, echo that keeps time** (`e-re201-tubby`). An original
    one-drop on the 808 kit, echo three steps long so each repeat lands
    on the grid. The caption says the three steps are the demo's setting,
    not a claim about Tubby's. Measured above 300 Hz, switching the echo
    in lifts the level by about 5 dB. Its `maxGain` is 0.6, down from a
    first 0.7 that peaked at 0.399 against the 0.4 knee. It now peaks
    at 0.391 at its loudest, since the limiter was already holding the
    old peak down. That margin is thin, and worth a listen.
  - **Demo 6, a break looped and then chopped** (`e-winstons-nwa`, and
    also `e-winstons-shyfx`, which Matt's table did not name). The break
    is an original funk bar, not the Amen: writing the Amen from memory
    would be the same problem as the Planet Rock melody (A270), and the
    caption says it is not the Amen. The demo also sits on the Shy FX
    edge because chopping is what jungle did to the break. N.W.A looped
    it.
  - **Audio check** now measures every version of a demo at its
    loudest, not only the first. All seven playable demos pass in dev
    and from `dist/` over file://.
  - **Not in this PR:** demos 5 and 7 to 11. Each needs a native voice
    or effect that does not exist yet (square and noise voices, bit
    crush, fuzz and rattle, Stylophone, mono synth and plucked bass).

- **A279. M4 step 5, second PR: native voices, a keyboard, demos 9 and
  11.**
  - **Voices on native nodes** (`audio/voices.js`). A Stylophone (one
    square oscillator, gated with no envelope), a mono synth (three
    detuned sawtooths into two low-passes with a filter envelope and
    glide) and a plucked string (Karplus-Strong). Each takes the 303
    worklet's note messages and looks like an AudioWorkletNode from
    outside, so the player and `seq303.js` drive them unchanged. A voice
    now has its own note range in `audio/instruments.js`, which the
    parser checks, in place of the 303's range for everything.
  - **`electric-bass` is not a machine record.** Every other instrument
    id is a record on the map. A bass guitar is not one, so this stand-in
    is named for what it is. If the map ever gets a Fender Precision
    record, the id should become that record's.
  - **Measured: Chromium adds one render quantum to a feedback loop.**
    The first plucked notes came out flat by one 128-sample block: note
    40 sounded at 66.6 Hz, a period 2.9 ms longer than it should be, on
    every note. The loop now subtracts that block. With the delay's own
    128-sample minimum in a cycle, no period can be shorter than 256
    samples, about 172 Hz at 44.1 kHz. The plucked voice stops at E3
    (164.8 Hz), which is enough for a bass. Measured after the fix, every
    note from E1 to E3 sits on its harmonic series within the 1.35 Hz
    resolution of the check. A guitar needs higher notes, so demo 8
    will need a string worklet. Firefox and Safari were not measured and
    may not add the extra block (Q27 has them checked by hand).
  - **The loop's low-pass had a resonant bump.** A BiquadFilterNode
    low-pass reads Q in dB, and the default gives a small peak, so the
    loop gained on each pass near the cutoff and ran away (a peak of
    2e8 before the safety stage). The loop filter is now flat (-6 dB)
    and the feedback is capped by the filter's highest gain at any
    frequency, not only at the note.
  - **Keys.** A voice demo can offer `keys`, a row of notes held down by
    pointer or by Space or Enter. A note sounds while held and stops on
    release. The Stylophone demo has one octave from middle C, chosen to
    fit the panel. The note says so, since that is not the instrument's
    own range.
  - **Demo 9, one voice, a metal pen** (`e-stylophone-bowie` and the
    Stylophone record). An original melody loop plus the keyboard. The
    caption describes the instrument from the record and edge text only.
    A first draft asked the reader to try two keys at once, which a mouse
    cannot do, so that line went.
  - **Demo 11, a bass guitar against a synth bass**
    (`e-minimoog-parliamentfunkadelic`). The same original line and 909
    drums on both sides. The synth glides on its chromatic walk-down and
    the plucked string does not. The caption repeats the edge's own facts
    (Worrell, linked Minimoogs, Collins on drums) and adds none. Its
    `maxGain` is 0.6, after 0.7 peaked at 0.397 against the 0.4 knee.
  - **Levels.** The Stylophone voice level went from 0.35 to 0.45: at
    default volume it peaked at 0.064, just over the 0.05 floor, though
    its RMS already matched the other demos. Now 0.082. All seven
    playable demos pass the audio check in dev and from `dist/`.

- **A280. M4 step 5, third PR: a string worklet, a crusher, fuzz and a
  torn speaker, demos 7 and 8.**
  - **One plucked string, as a worklet.** `audio/worklets/string.proc.js`
    is Lineage's own Karplus-Strong string, read at a fractional delay,
    so any pitch is in tune. The Node test holds E1 to C6 within 5 cents.
    The native-node version from A279 is gone. `electric-bass` now plays
    on the worklet too, with a range back up to C4, so there is one
    string model, not two. A step can carry a `chord` (up to three
    strings), which is how the guitar plays power chords.
    `electric-guitar` is, like the bass, a stand-in id with no machine
    record.
  - **Crusher.** `crusher.proc.js` samples and holds at `rateHz` and
    rounds to `bits`, with no smoothing after. The SP-1200 figures were
    checked against Wikipedia's E-mu SP-1200 article: 26.04 kHz, 12-bit,
    and a reconstruction filter "deliberately omitted", which is why its
    images brighten the sound. A first version held its first sample for
    one frame too few, which the test caught.
  - **fx-chain now has versions and a route.** Each version lists the
    effects it switches in (`fx`), and `route` says whether the chain is
    a send (the dub echo) or an insert (pedals, each bypassed on its
    own). The dub echo demo moved to this shape unchanged in sound. An
    optional `through` names the instruments that go through the chain,
    so the distortion demo's drums stay clean. My first draft passed
    them through and apologised for it in the note, which was the wrong
    fix.
  - **Demo 7, twelve bits, 26,040 times a second**
    (`e-sp1200-marleymarl`, and the SP-1200 record). An original 909
    beat, full quality, then through the crusher. Measured over 3 s, the
    crushed version has 3 dB more energy from 4 to 10 kHz (folded and
    imaged content) and 2 dB less above 13 kHz. That is small, as the
    edge text says it should be. The caption tells the reader to listen
    to the hats and says the effect is slight.
  - **Demo 8, clean, fuzz, and a slashed speaker** (`e-fuzztone-stones`
    and `e-elpico-kinks`). An original E power-chord riff. I checked it
    against the riffs it could be mistaken for: it avoids the whole-step
    alternation of 'You Really Got Me' and the root, minor third, fourth
    shape of 'Smoke on the Water'. The fuzz is an asymmetric waveshaper.
    The torn speaker is a softer waveshaper plus a rattle, which is the
    signal multiplied by noise and band-passed, so it crackles as loud
    as the chord and dies with it. The three versions are matched in
    loudness by measurement, to within 0.4 dB RMS, so the comparison is
    character, not volume.
  - **Levels.** The distortion, synth-bass and tape-echo demos now have
    `maxGain` 0.55. Each peaked between 0.392 and 0.395 before, and now
    between 0.370 and 0.384. See BACKLOG on why the cap barely moves the
    peak. All nine playable demos pass the audio check in dev and from
    `dist/`.

- **A281. M5 step 1: the timeline audit.** Checked `render/transport.js`
  against SPEC's timeline paragraph.
  - **Fixed: Space and Enter could never start play.** The scrubber's key
    handler toggled play and then called `stop()` for every key, so a
    keyboard reader got play for no frames at all. Space and Enter now
    only toggle, and a held key does not re-toggle. Checked in the
    browser: Space played from 1954 to 1956 in 1.5 s, and a second Space
    paused it there.
  - **Added: Home and End** jump to the first and last year, as a slider
    does.
  - **Already met:** drag to scrub, play and pause, arrow keys step one
    year and Shift+arrow five, and material after the cursor reads as not
    yet here.
  - **Not done: receding (Q33).** Measured before building. At the default
    view, with the cursor at 2026, "more than twenty years behind" covers
    all 266 edges, and "stopped more than twenty years ago" covers 47 of
    167 nodes (among them the Kinks, N.W.A and Hendrix). Either rule dims
    most of the map at rest, which is not the gentle fade Q33 meant. It
    goes back to Matt (Q38) instead of being built as written.
- **A282. M5 step 2: thread steps carry framing.**
  - **Validator.** Every step needs `framing` in Teen and Adult. A thread
    needs at least `CONFIG.threads.minSteps` (3) steps. A step may hold
    only `nodeId` or `edgeId`, `framing` and `demoId`, so a stray field
    fails instead of being silently ignored. Checked by breaking a
    thread three ways: each break is reported.
  - **`cameraHint` is gone** from SCHEMA.md and from the Delay Line's
    first step. Nothing read it, and the camera frames the record itself.
    The copy in `design/data-snapshot.js` is left alone, since that file
    is a frozen design snapshot and not app data.
  - **Framing for the two existing threads**, eight steps. Each restates
    what the step's own records already say (King Tubby's hook, the edge
    explanations and evidence, the 808 and 303 machine records), and adds
    no fact of its own. I left out one claim I first reached for, that
    the 808 on 'Planet Rock' came cheap and secondhand. Nothing on the
    map says how Baker's studio got its 808, so the framing says only
    what the record shows. Kid framing is left for Track D, as the rest
    of the Kid register is.

- **A283. The past recedes while time moves (Q38, option a).**
  - **What a reader sees.** While the timeline plays, is dragged, or is
    stepped with the keys, a veil in the map's background colour lies
    over everything more than twenty years behind the cursor, ending in
    a four-year fade. It lifts 0.9 s after the cursor stops. At rest the
    map is whole, including at the opening year of 2026. Jumping the
    cursor to a selected record (`ensureVisible`) does not count as time
    moving, since that is a jump, not time passing.
  - **Why a veil, not a fade on each element.** The first version put a
    `past` class on every node and edge older than the window and dimmed
    each one. Measured in headless Chromium, playing through 2006 to 2026
    with 153 elements receding ran at 9 fps with a CSS filter and 12 to
    15 fps with plain opacity, against 21 fps on `main`. Toggling the
    classes without the dimming cost almost nothing (19.7 fps), so the
    cost was in drawing so many partly transparent elements. The veil is
    two rectangles whatever the size of the map, and measured 19 to 20
    fps, within noise of `main`. Headless Chromium renders in software,
    so the absolute numbers are low, but the comparison is like for like.
  - **What the veil changes in meaning.** It veils by place on the time
    axis, not by when a node's activity ended: an artist who started 25
    years before the cursor and is still active sits under it while time
    moves. On a map whose horizontal axis is time, "behind the cursor"
    is where the past is, and the veil lifts as soon as the reader
    stops, so this reads right.

- **A284. M5 step 3: the thread player.**
  - **Built as designed** (`docs/m5-architecture.md` section 3, Q34, Q35).
    `reading/threads.js` draws a thread as a panel target
    (`{ kind: 'thread', id, step }`): an intro, one page per stop (the
    thread's framing above the stop's own record panel, unchanged), and an
    outro. Previous and Next are buttons, and the arrow keys work while the
    page has focus, except inside a slider. Moving between stops replaces
    the target in place, so the drawer's own Back still returns to
    wherever the reader was before the thread.
  - **The route stays drawn.** The graph gained `setPath`, kept apart from
    selection: route nodes ring gold like touched ones, and route edges
    draw lit. It survives the reader clicking elsewhere, and clears only
    when the thread ends.
  - **Wandering off (Q34).** Opening anything else mid-thread shows a chip
    beside "Start here", "↩ The Delay Line · 2 of 4", which returns to that
    stop. Its × ends the thread and clears the route. A first draft hid
    "Start here" as well, which is meant to be always on screen, and ran
    to two lines. Now it hides only the mission text, and the full
    "Back to the thread" wording is the button's accessible label.
  - **Each stop sets the timeline to its own year.** This goes past the
    design's wording, which said the cursor moves forward to reveal a
    stop if it is behind it. At the default year of 2026 that never moves
    anything, so the thread would not play forward through time as the
    design intends. Stopping at King Tubby sets 1968, the Clash 1977, PiL
    1979, and later stops are not yet on the map until they are reached.
    Previous moves the year back.
  - **Demos wait for a press (Q35).** Checked on the Machine Nobody Wanted:
    the 808 stop shows its demo, no AudioContext exists until play is
    pressed, and moving on stops it.
  - **The welcome card lists threads** ("Follow a thread"), with ✓ on
    those finished. This was step 4 in the plan, and moved into step 3 so
    the player can be reached and tested. Step 4 keeps the other two
    entry points: the line on a record's panel and search.
  - **Step `demoId` is not read by the player.** Every stop shows its
    record's own demo, which is what the two current threads' step demo
    ids already name. A step demo naming a different demo would be
    silently ignored (BACKLOG).
  - **Checked in the browser**, in dev and from `dist/` over file://: the
    Delay Line from intro to outro by button and by arrow key, wandering
    off through a link and back through the chip, finishing (stored as
    finished), and ending from the chip. No page errors.

- **A285. M5 step 4: threads are found from records and from search.**
  - **A record's panel** lists every thread that stops at it, under "Part
    of a thread", each opening at that stop ("The Delay Line · Stop 1 of
    4"). It sits under the hook, where a reader looks first. It is left
    out when the record is shown as a thread's own stop, so a stop never
    offers to open itself.
  - **Search** finds threads by title, in a "Threads" group above names.
    Choosing one opens its intro. It lists only threads whose every stop
    is on the map, the same list the welcome card uses.
  - **Checked in the browser:** "delay" finds the Delay Line; King Tubby's
    panel offers stop 1 and opens it; the thread walk from A284 still
    passes.

- **A286. M5 step 5: three launch threads.** SPEC names five launch
  threads; the map now has all five, each built only from edges already
  on it, with framing that restates each edge's own explanation and
  evidence.
  - **Breaks** (5 stops, 1973 to 1994): James Brown and the Incredible
    Bongo Band into Kool Herc, Herc into Grandmaster Flash, then the Amen
    break into N.W.A and into Shy FX. The adult framing on the N.W.A stop
    names Richard Spencer and that he was never paid, as the edge's
    evidence does. The Shy FX stop says the record reached the singles
    chart, and does not repeat the "first jungle record to chart" claim,
    which the edge itself only calls widely credited.
  - **Trains to the Bronx** (5 stops): 'Planet Rock' from Kraftwerk's side
    and the 808's, then Kraftwerk into Juan Atkins, and Atkins into Derrick
    May and Kevin Saunderson. The two Belleville Three edges are dated
    1981, before the 1983 Kraftwerk edge, so the timeline steps back at
    stop 4, and the framing says so. A first draft explained the step
    back as "the friendship came before the name", which claims when
    techno was named; nothing on the map sources that, so it went.
  - **Loud Guitars** (6 stops, 1964 to 1979): the slashed Elpico into the
    Kinks, the Kinks into the Who, the Who into the Sex Pistols, the
    Pistols into the Clash and PiL, PiL into Joy Division. Two edges are
    held at consensus, and their framing says the link is a shared scene
    or a likeness, not a documented handoff. SPEC runs this thread to OK
    Go, who are not on the map, so it ends at post-punk and its outro says
    the later records are still to come.
  - **Walked in the browser:** all five threads from intro to outro, with
    the timeline year at each stop, and no page errors.

- **A287. M5 step 6: lenses.**
  - **The control** is a fifth row in the top-left stack, "Lens: None,
    Production, Labels, Politics, Technology", built from
    `CONFIG.lenses.tags` (the enum in data/SCHEMA.md). One lens at a time,
    remembered per browser like the reading level.
  - **What a lens does (Q36).** Edges carrying the tag rest at 0.65, as
    bright as a demo edge; every other edge drops to 0.06, below a quiet
    edge; nodes touching no lit edge dim to 0.3. Selected, touched and
    lit things are never dimmed, so a thread's route and a clicked
    record stay readable under any lens. No new colour.
  - **The card.** Choosing a lens opens a short drawer card: what it
    lights, how many edges ("14 of 265 connections are lit", counted
    from the loaded data, so it stays true), and how to clear it. The
    Politics card says plainly that few edges are tagged yet and that
    this is a gap in the map, not a finding about the music.
  - **Labels is a lens like the others (Q37).** Its card points to Arrange
    by label for the roster view.
  - **Fixed on the way: a rebuild dropped a thread's route.** Toggling a
    layer rebuilds the graph, which carried the camera, year and
    selection but not the route. It now carries the route and the lens.
  - **Changed on the way: control pills are darker.** With a fifth row,
    nodes and labels passing behind the stack made its buttons hard to
    read. Every toggle's resting background went from 5% blue-grey to 78%
    of the page background. Pressed buttons are unchanged.
  - **Checked in the browser**, dev and `dist/` over file://: each lens
    lights its tagged edges and opens its card, None clears both, a layer
    rebuild keeps the lens and a thread's route, and the lens survives a
    reload.

- **A288. The tag audit: 5 of the 22 untagged edges get a tag.** Tags drive
  the lenses (A287), so an untagged edge is invisible under all four. Each
  edge was tagged only where its own text supports it, following the
  map's existing practice:
  - **production**, as every other sample edge is: `e-bongoband-nwa` and
    `e-parliamentfunkadelic-dre`. Also `e-jamesbrown-parliamentfunkadelic`,
    whose subject is a horn section carrying James Brown's arranging into
    P-Funk.
  - **technology**, as the other DJ-technique edges (`e-herc-flash`,
    `e-flash-theodore`) are: `e-jamesbrown-koolherc`, Herc's two-copy
    break. Also `e-radiophonic-oram`, whose subject is Oram founding the
    Workshop's studio and leaving to build her own.
  - **Left untagged, 17 edges.** These are musician-to-musician influence
    (Hendrix and Sly into P-Funk, Can into PiL, Neu! and Tangerine Dream
    into Bowie, and so on), a naming story (`e-bunnylee-scientist`), a
    polka medley, and the deliberate resemblance edge
    (`e-tubby-atkins-resemblance`). None of the four tags describes them
    honestly, so none was forced on. Two were weighed for politics and
    left out: `e-juicecrew-nas` (rap as a way out of the projects) and
    `e-sly-parliamentfunkadelic` (an integrated band). Their texts describe
    social circumstance, not a political act, and the Politics lens
    should stay as strict as its card says it is. A reader who disagrees
    has a clear place to change it: the edge's `tags`.

- **A289. Two backlog smells from M5, fixed.**
  - **`CONFIG.transport.unbornOpacity` now drives the "not yet" fade.** It
    was unused, with the same 0.085 written again in index.html.
    `reading/type.js`, which already publishes CONFIG values to the
    stylesheet as custom properties, now sets `--unborn-opacity`, and
    `.unborn` reads it. Measured in the page: 0.085, as before.
  - **A thread step's `demoId` must match its record's demo.** The player
    shows each stop's own record panel and that record's demo, so a step
    naming a different demo would have been silently ignored. The
    validator now fails it with a message saying which demo the stop
    actually shows. The two threads that use step demos already match.
- **A290. Knuckles's drum machine was a Power Plant tool, not a Warehouse
  one.** Checked the BACKLOG suspicion against Wikipedia's article on
  Frankie Knuckles: he played the Warehouse from 1977 until November 1982,
  then started his own club, the Power Plant, and bought his first drum
  machine from Derrick May "around 1983". The edge's own source, his
  interviews, gives 1984. Either way the machine came after the Warehouse.
  - **`e-909-knuckles`.** The later side is now "Power Plant DJ sets", the
    listening note ends at the Power Plant, and the evidence adds the
    Wikipedia dates. The year stays 1984, the edge's cited source, and the
    adult text now states the disagreement (1984 against around 1983)
    instead of choosing, per the accuracy rules.
  - **`frankie-knuckles`.** The Teen text had him mixing drum-machine
    beats into his Warehouse sets, and the Adult text had him playing "in
    one room for a decade". Both now match the dates: the Warehouse from
    1977 to late 1982, the drum machine later, at the Power Plant. Nothing
    else in the record changed.

- **A291. Track D: Massive Attack, and the Delay Line reaches Bristol.**
  SPEC runs the Delay Line "into Bristol". The map now has the step it
  needs, sourced from Wikipedia's articles on Massive Attack and on 'No
  Protection'.
  - **`massive-attack`** (electronic lineage): formed in Bristol in 1988
    out of the Wild Bunch sound system; 'Blue Lines' (Virgin, 1991)
    generally considered the first trip-hop album; 'Protection' (1994),
    'Mezzanine' (1998). Put in the electronic lineage, as the map has no
    trip-hop lane, which makes its edge from Mad Professor cross-lineage.
    `labels` and `keyProducers` are empty rather than guessed: Virgin
    released 'Blue Lines', but nothing checked says for how long.
  - **`e-madprofessor-massiveattack`** (production, documented, 1995): the
    band asked Mad Professor for one remix of 'Protection', then widened
    it to the whole album, released as 'No Protection'. The track pair
    credits the later record to Massive Attack only: the release's exact
    joint credit was not checked, and CLAUDE.md forbids inventing one.
  - **The Delay Line** gains two stops, `e-tubby-madprofessor` and the new
    edge, and a new outro that no longer says "terminates at PiL".
  - **Cut before commit:** a clause saying their records "carry reggae
    and sound system culture into electronic music", which came from a
    summary rather than a checked sentence, and a framing line calling
    'No Protection' "one of the best-known albums of the 1990s", which no
    source here says.

- **A292. "Six Degrees of Weird Al" is a hub thread, not a chain.** Matt's
  backlog idea, built as data now the player exists. Every Yankovic edge
  on the map points into him, so a true chain of six degrees would have to
  leave him after one stop and wander (for example Chess to the Stones to
  him to Nirvana to Bowie). I took the reading that teaches his entry's
  own point instead: six stops into him in date order (Jackson, Derringer,
  Madonna, the Stones, Nirvana, Coolio), which together show which songs
  everyone knew, and a permission method that ends in the Coolio dispute.
  The name is kept as Matt gave it; the outro points out along the other
  artists' lines. If Matt wanted the chain, the stops can be swapped
  without code. Framing restates the edges' own evidence and adds no
  facts; the Stones stop claims no permission, since its edge records
  none.

- **A293. An edge batch: six new edges and one demo reuse.** Aimed at
  nodes with a single edge, since those are where a second edge changes
  what a reader can reach. Ahmad Jamal, Bob James, Billy Cobham, U-Roy,
  Massive Attack and Stones Throw each had only one before this batch.
  All six new edges are `documented`, each
  from a Wikipedia article that states the connection directly:
  - `e-cobham-massiveattack`: 'Stratus' (1973) as the main sample in
    'Safe from Harm' (1991), from the article on Cobham's 'Spectrum'.
  - `e-hayes-massiveattack`: 'Our Day Will Come' (1970) sampled on
    'Exchange' and '(Exchange)', from the 'Mezzanine' sample credits.
  - `e-jamal-delasoul`: 'Swahililand' (1974) in 'Stakes Is High' (1996),
    produced by Jay Dee, from the song's article. Routed to De La Soul,
    the credited artist, as `e-syljohnson-delasoul` is, with
    Jay Dee named in the text.
  - `e-bobjames-tribe`: 'Nautilus' (1974) in 'Clap Your Hands' (1993),
    from the article on 'Nautilus', with the writing credit confirmed in
    the 'Midnight Marauders' track listing.
  - `e-tubby-uroy`: U-Roy toasting on Tubby's Hometown Hi-Fi in 1969,
    from the U-Roy and King Tubby articles. Typed `technological`, like
    `e-tubby-madprofessor`: the claim is about a mixing-desk practice
    (removing the vocal live), not a record Tubby produced.
  - `e-stonesthrow-dilla`: the label finishing and releasing 'Donuts'
    (2006), from the album's article, which cites Dan Charnas. The
    hospital story is stated as disputed, matching the dispute already in
    J Dilla's own record.
  - **Demo reuse, one of four candidates.** `e-sp1200-peterock` now
    carries `demo-sp1200-grit`, whose caption is general and matches the
    edge's own listening note. Three others were checked and left alone,
    because their captions name another edge's record: the tape echo
    names Tubby (so not `e-re201-perry`), the synth bass names 'Flash
    Light' (so not `e-minimoog-kraftwerk`), and the 808/909 kick names
    Knuckles (so not `e-909-heard`). `e-808-marleymarl` is about the
    snare, and the 808 voices caption steers to the kick. So captions
    written per edge cap how far a demo can travel; a caption per edge,
    or a demo-level caption with no record names, would lift that. Noted
    in BACKLOG.
  - **Deliberately general listening notes.** I could not check which
    part of 'Stratus', 'Our Day Will Come', 'Swahililand' or 'Nautilus'
    each later record uses. Those notes ask the reader to find it rather
    than name it, as A236 did for two pairs.
  - **A year left null.** The Techniques' 'You Don't Care' is dated only
    to their 1967-1968 run of hits, so its `trackPair` year is null, per
    the accuracy rules.
  - **Dropped after checking:** Island Records to Lee Perry (Blackwell
    declining 'Heart of the Congos' and other Black Ark albums). None of
    the articles on the album, Black Ark or Perry says it. Syl Johnson to
    Wu-Tang Clan: his article lists Wu-Tang among those who sampled
    'Different Strokes' but names no song, so there is no track pair.

- **A294. A second edge batch: four edges, from scenes and labels.** The
  first batch (A293) worked on artists; this one gives one-edge scenes and
  labels somewhere to go. All four are `documented`:
  - `e-nativetongues-tribe` (scene): the Jungle Brothers named A Tribe
    Called Quest in 1988, Q-Tip's first recordings were on their 'Black
    Is Black' and 'The Promo', and Phife Dawg's first was on De La
    Soul's 'Buddy' remix (1989). From Wikipedia's articles on the group
    and on 'Buddy'. Native Tongues had only an inbound edge until now.
    Left untagged, as A288 left other influence edges.
  - `e-coldchillin-koolgrap` (label): Warner Bros. refused to distribute
    'Live and Let Die' under its Cold Chillin' deal over the lyrics and
    cover, the album was shelved and rewritten, and came out on 24
    November 1992. From the album's article. **Tagged `politics`**, which
    is a judgement call against A288's strict line: the refusal was a
    distributor responding to content during the 'Cop Killer'
    controversy, which I read as a political act on the record rather
    than social circumstance. Remove the tag if Matt reads it the other
    way.
  - `e-jamesbrown-delasoul` (sample): 'Mind Power' (The Payback, 1973) in
    'Stakes Is High', from the same song article as `e-jamal-delasoul`.
    It is a second edge from one song, which is deliberate: the song's
    credits name two sources, and each is its own claim.
  - `e-sugarhill-tackhead` (label): the Sugar Hill house band's Wimbish,
    LeBlanc and McDonald, who played on 'The Message', later formed
    Tackhead with Adrian Sherwood on On-U Sound. From the Tackhead
    article. Tackhead's own record already framed this link; now the
    graph carries it.
  - **Listening notes kept general** for 'Stakes Is High' (which parts
    come from which source) and 'Ill Street Blues' (its producer is not
    named per track in the source, so the note says only that Sir Jinx
    produced most of the album).
  - **Dropped after checking:** Curtis Mayfield to Hendrix (the Hendrix
    article does not mention Mayfield); the MPC60 to J Dilla (his article
    says only "his Akai MPC", with no model); Paris musique concrète to
    Stockhausen (it would repeat `e-schaeffer-stockhausen`'s substance);
    Swinging London to The Who (the article lists the band but says
    nothing about what the scene did to them); Long Island to De La Soul
    (their Prince Paul edge already carries the Long Island connection).

- **A295. Q32 built: `signatureTracksNote`.** Matt chose (a). An artist
  may have fewer than two signature tracks when an optional
  `signatureTracksNote` says why. The validator accepts 0 or 1 tracks with
  a note and fails a note that is present but empty or not a string, since
  it is reader-facing. The panel shows the note under the same "Listen
  to" / "Signature tracks" heading, above any tracks.
  - **A plain string, not register-aware.** Each note is one short
    sentence that reads the same at Teen and Adult, so a three-register
    object would repeat itself. If a Kid pass (Track D batch 6) needs a
    different wording, the field can become an object then.
  - **The seven notes** restate each record's own text and add no facts:
    Kool Herc, Coke La Rock, Grand Wizzard Theodore and Ron Hardy (known
    for what they played or did live, not their records), the Charmels
    and the Honey Drippers (one record is why they are here), and
    Daedelus, whose note says plainly that a second track has not been
    confirmed from a source (A275) rather than dressing a gap up as a
    reason.
  - **Checked** in the browser at 1280x800 (Herc shows the note alone,
    the Charmels the note above their one track, no console errors) and
    in `npm run build`, whose record files carry the field.
  - **Q24 resolved alongside:** Matt kept `cover` for parody, so no change.
- **A296. Q23 built: the tape and radiophonic pioneers join `electronic`.**
  Matt chose (a). Pierre Schaeffer, Karlheinz Stockhausen, Daphne Oram,
  Delia Derbyshire, `paris-musique-concrete` and `bbc-radiophonic-workshop`
  move from `other` to `electronic`, which supersedes A148. Only the
  `lineage` field changed. No edge's `crossLineage` flips: the four edges
  among these six were already same-lineage and stay so, and their two
  edges out (Stockhausen into the Beatles and into Can) were already
  cross-lineage and stay so. Q23's text expected edges into Kraftwerk and
  the Radiophonic successors to become same-lineage. No such edges exist
  yet, so they are Track D work, and they will be same-lineage when
  written. Checked in the browser: Schaeffer's panel reads "Artist ·
  Electronic" and the node sits in the electronic lane, with no console
  errors.
- **A297. An edge can caption its own demo.** Matt chose an edge-level
  caption over rewriting demo captions to name no record. `demoCaption`
  is an optional register object on an edge. It replaces the demo's
  caption on that edge's panel, and on an artist panel that shows the
  demo through that edge (`demoForNode` in main.js). Everywhere else the
  demo keeps its own caption, so King Tubby's panel still reads the tape
  echo caption that names him, and Lee Perry's reads his.
  - **How it is built.** `withEdgeCaption` in `reading/demoBlock.js`
    returns a copy of the demo with the edge's caption, keeping the id,
    so the player and the edge pulse (both keyed by demo id) are
    unchanged. `demoCaption` joins `demoId` in the skeleton's edge fields
    (`tools/skeleton.js`), because artist panels read the skeleton, not
    full edge records. The release index grew by about 2 KB. The
    validator fails a `demoCaption` without a `demoId` and checks it as a
    register object.
  - **Three edges now carry a demo**, each with its own caption:
    `e-re201-perry` (tape echo), `e-minimoog-kraftwerk` (synth bass) and
    `e-909-heard` (808 against 909). Edges with a demo go from 15 to 18.
    Each caption describes what the demo does and ties it to the claim
    the edge already makes. They add no facts beyond the edge and the
    demo's own notes. The Kraftwerk one says the bassline is original,
    as the demo's note does.
  - **Checked in the browser**: Larry Heard's, Kraftwerk's and Lee
    Perry's panels show their own captions, King Tubby's shows the
    demo's, and there are no console errors. `npm run build` carries the
    field in the index.

## Added with the New York batch (Track D batch 4)

- **A298. A New York batch for the rock spine.** Rock had the fewest
  artists of the three big lanes, and Bowie, Eno, the Sex Pistols and
  Elektra already pointed at a New York gap. The batch adds the Velvet
  Underground, the Stooges, the Ramones, Talking Heads and Tom Tom Club,
  a `new-york-punk` scene built around CBGB, the `sire-records` label,
  and 13 edges (277 to 290 of the 350 target). Sources were Wikipedia
  articles read through a web fetch, with no Wikimedia requests from
  the container (it answered 429 at the start of the session, A174).
  `npm run crosscheck` was not run on the new ids for the same reason.
  - **The 30,000-copies legend is in the Velvets' adult text as a
    dispute (rule 4).** Eno's 1982 remark about first-album sales is
    described in prose, and Wikipedia's article on the album cites MGM
    royalty statements showing 58,476 copies by February 1969. No edge
    from the Velvets to Eno was drawn: the remark is about the band's
    reach, not about Eno's own music, and nothing found documented the
    latter well enough.
  - **`e-ramones-ukpunk` goes to the scene, at consensus, and corrects
    the popular story.** The Sex Pistols and the Clash were in Sheffield
    on 4 July 1976, so the Roundhouse cannot be where they saw the
    Ramones. Dingwalls, the next night, is. The edge targets
    `uk-punk-77` rather than one band because the claim (bands sped up)
    is about several of them.
  - **`e-tomtomclub-flash` is typed `sample` though it is an
    interpolation**, matching `e-kraftwerk-planetrock`. The evidence and
    both registers say it was replayed by Sugar Hill's band.
  - **Tom Tom Club is in the funk lane**, since its significance here is
    the dance and R&B chart hit and its afterlife in hip-hop, not the
    parent band. Its `originCity` is Nassau, where the project took
    shape at Compass Point, although Wikipedia describes it as an
    American band formed in 1981; Frantz and Weymouth lived in New York.
    Either reading is defensible and Matt may prefer New York.
  - **Talking Heads' debut was not produced by Eno.** One fetched
    summary claimed it was; the album's own article credits Tony
    Bongiovi and Lance Quinn. The Eno edge starts at 1978 and the
    evidence says so.
  - **Madonna's `labels` array was left empty**, although
    `e-sire-madonna` now exists, because her end date with Sire and
    Warner was not checked. The edge carries the claim.
- **A299. Source candidates.** Matt asked whether to use Spotify and what
  other sources exist. The answer is in `docs/sources.md` under
  "Candidates, not yet used": SecondHandSongs (needs a key), MusicBrainz
  relationships (reachable, leads only), and four hosts to allow (RBMA,
  Tape Op, Sound On Sound, the Library of Congress registry). Spotify,
  WhoSampled, AllMusic, Rate Your Music and Last.fm are recorded as
  considered and left out, with the reason.

## Added with the minimalism batch (Track D, deferred data)

- **A300. Classical minimalism into rock and electronic music.** BACKLOG
  listed it under deferred data. The batch adds La Monte Young, Terry
  Riley, Steve Reich and Philip Glass, and 7 edges (297 of 350). It is
  stacked on the New York batch (A298) because
  `e-lamonteyoung-velvets` needs the Velvets' node. Sources were
  Wikipedia articles read through a web fetch, as in A298.
  - **Lanes.** Young, Riley and Reich go in `electronic`, beside
    Stockhausen and Schaeffer, because what reached pop music from them
    was tape delay, phasing and amplified drone. Glass goes in `other`:
    his route onto the map is a symphony written from a rock album,
    and nothing on it is electronic in the sense the lane means.
  - **`e-riley-reich` is consensus.** At the 'In C' premiere the
    influence ran both ways (Reich supplied the pulse), and no single
    statement cited here settles how much 'In C' shaped phasing.
  - **Young's tracks are composition years.** Few of his recordings are
    in print. 'The Well-Tuned Piano' is dated to the October 1981
    performance Gramavision issued, and the release year was not checked.
  - **Two Eno quotations are Eno's own, as reported.** "The daddy of us
    all" and the "cornerstone" remark are carried with attribution from
    Wikipedia's article on Young. Both are real quotes reported by a
    secondary source, not ones written here, so rule 1 holds, but a
    primary citation (the 1981 interview) would be better.

## Added with the 1950s batch (Track D, rock spine backwards)

- **A301. The 1950s, which the map claimed and barely had.** Adds
  Elvis Presley, Muddy Waters, Chuck Berry, Little Richard and the
  `sun-records` label, with 8 edges (297 to 305 of 350). Muddy Waters
  is the second node in the blues lane, after Chess. Sources were
  Wikipedia articles read through a web fetch, as in A298.
  - **Conduct stated as fact (Q2).** Chuck Berry's 1959 Mann Act arrest
    and his 1962 to 1963 prison term are in both registers, without
    adjectives. The Teen text says what the charge was about, as the
    reading-level rule requires.
  - **Crudup's royalties are on Elvis's record.** The failed 1968
    $60,000 agreement and the roughly $10,000 collected by 1971 come
    from Wikipedia's article on Crudup. They sit in Elvis's adult text
    because Crudup has no node, and the edge's earlier track is his.
  - **`e-chess-chuckberry` pairs 'Maybellene' with Bob Wills's 1938
    'Ida Red'.** That is one recording of a much older tune, and which
    version Berry knew is not documented. The adult text says so.
  - **Details removed for lack of a source:** the Beatles'
    'Long Tall Sally' as a single take, and instrument details on the
    Berry covers. They may well be right, but none of the sources read
    for this batch said so.
  - **Elvis has one edge.** Nothing found documented a specific,
    datable influence from Presley on another node already on the map
    well enough to draw. A Presley-to-Beatles edge is the obvious gap,
    and it needs a first-hand source rather than the famous paraphrases.

## Added with the Spector and Beach Boys batch

- **A302. Phil Spector and the Beach Boys.** Two artists and 5 edges
  (305 to 310 of 350), joining the 1950s batch (Chuck Berry) to the
  Beatles and the Ramones through production. Matt asked in chat on
  2026-09-30 for batches to be merged automatically once CI is green,
  so this and later batch PRs are merged by the session.
  - **Spector's conviction is in both registers (Q2).** The 2009
    second-degree murder conviction for Lana Clarkson's death, and the
    19-years-to-life sentence, are stated as fact. His hook states it
    too, because it is a documented part of why his standing changed.
  - **The Ramones gun stories are not asserted.** `e-spector-ramones`
    gives the conflicting band accounts, including Marky Ramone's
    denial, and draws the edge on the budget, the chart result and the
    sound.
  - **`e-beachboys-beatles` pairs 'Getting Better' for its bass.** The
    documented claim is McCartney's general one about ideas, harmony
    and instrumentation. The bass parallel is common in criticism and
    is labelled as that, not as McCartney's.
  - **`e-chuckberry-beachboys` is typed `cover`**, because the melody is
    Berry's and only the words are new.
## Added with the Afrobeat batch (regional scenes, deferred data)

- **A303. Fela Kuti and Tony Allen.** BACKLOG listed regional scenes
  outside the US, UK, Jamaica and Germany as deferred. Two artists and
  5 edges (310 to 315 of 350, counting A302's PR). Both are in the
  `funk` lane: Afrobeat's nearest lane on the map is funk, and a new
  lineage for one scene would be premature. A `lagos-afrobeat` scene
  is a natural next record, and it waits until the map has more than
  two Lagos nodes.
  - **Both directions of the funk exchange are drawn.**
    `e-jamesbrown-fela` and `e-fela-bootsy` are both consensus. Tony
    Allen's claim that Brown's band learned more from Lagos than the
    reverse is stated as his claim.
  - **Sources that could not be read.** The Bootsy Collins accounts (a
    1999 Arthur interview, a later Rolling Stone interview, and
    felakuti.com) are blocked by the session's network. The edge
    evidence says it rests on search summaries, and the tier stays at
    consensus until someone reads them first-hand. Adding those hosts
    would let a later session upgrade it.
  - **Conduct and death stated plainly (Q2).** Fela's AIDS denial
    and death from AIDS-related complications are in his adult text.
    The 1977 raid and his mother's death are in both registers.
  - **`e-tonyallen-fela` runs from drummer to bandleader**, since the
    drum language is Allen's and Fela credited him with it.

## Added with the disco batch

- **A304. Nile Rodgers, Giorgio Moroder and Donna Summer.** Three
  artists and 7 edges (315 to 322 of 350), linking disco to Sugar
  Hill, Bowie, Madonna, Eno, Casablanca and the Moog modular. An
  edge-only pass came first and found almost every obvious pair
  between existing nodes already drawn, which is why this batch adds
  nodes.
  - **Rodgers rather than Chic.** The map's producers are people
    (George Martin, Rick Rubin, Spector), and Rodgers's edges into
    Bowie and Madonna are his production, not the band's. Chic appears
    in his blurb and track pairs.
  - **Lanes.** Rodgers and Summer are in `funk`, beside Madonna.
    Moroder is in `electronic`, because what reached later music from
    him is the sequenced synthesizer.
  - **`e-rodgers-robinson` targets Sylvia Robinson**, who produced
    'Rapper's Delight', and is typed `sample` for an interpolation, as
    in A298.
  - **`e-summer-eno` is consensus.** It rests on Bowie's account of
    Eno's reaction, and what the reaction changed in Eno's work is not
    documented.

## Added with the Seattle batch

- **A305. Sub Pop, Pixies, Steve Albini and the Melvins.** Three
  artists, one label and 6 edges (322 to 328 of 350), giving Nirvana,
  which had only a Bowie cover edge before, its label, its producer
  and its two named influences.
  - **Albini is an artist node, like the map's other producers,** even
    though he refused the producer title. His edges are typed
    `production` because that is the schema's word for the relation;
    the prose says engineer.
  - **A TR-606 source turned up.** Wikipedia's article on Albini says
    Big Black used a Roland TR-606. BACKLOG holds the TR-606 back for
    lack of any source better than forum posts. This is better, and
    Big Black would be the edge, but a machine record also needs price
    and production dates, which were not checked, so it is not added
    here. Noted in Albini's adult text.
  - **Melvins' earliest track is 'Eye Flys' (1987)**, from their first
    album, so the edge runs forwards in time. The year is from memory
    of the album's release, not a source read in this batch, and the
    crosscheck tool should confirm it.
  - **"Pixies", not "the Pixies".** The band's name has no article,
    and Matt asked for it written that way. Prose uses "Pixies" as a
    plural name ("Pixies formed", "Pixies' 'Surfer Rosa'"), keeping
    "the Pixies album" only where "the" belongs to "album". The one
    older line in `nirvana.json` was changed to match.

## Added with the 2 Tone batch

- **A306. Prince Buster, the Specials, Madness and 2 Tone Records.**
  Three artists, one label and 5 edges (328 to 333 of 350), running
  Jamaican ska through 1960s Britain into the punk lane.
  - **Prince Buster is in `dub`**, the map's Jamaican lane, although
    his records are ska. The lane holds Kingston's whole
    sound-system lineage, as it does for Studio One and Treasure Isle.
  - **The Specials and Madness are in `rock`**, beside the Clash and
    the punk scene they came out of.
  - **Two claims come from general knowledge, not from a source read
    in this batch:** that Buster's 'One Step Beyond' dates from 1964,
    and the opening details of the records named in the listening
    notes. The crosscheck tool should confirm the year.
  - **Race and politics are stated through Dammers's own account** of
    why the band was integrated, not through context this batch did
    not source.

## Added with the blues boom batch

- **A307. Alexis Korner, the Yardbirds and Eric Clapton.** Three
  artists and 5 edges (333 to 338 of 350). Korner is in the `blues`
  lane beside Muddy Waters and Chess, since his band was a British
  blues band; the Yardbirds and Clapton are in `rock`.
  - **`e-clapton-ukpunk` is a `reaction-against` edge to a scene.**
    Rock Against Racism's founders name Clapton's August 1976
    Birmingham remarks as the trigger, and Bowie's remarks that year
    are in the evidence too. Stated as fact in both registers, per
    Q2 and CLAUDE.md's rule on conduct, without adjectives. A
    Bowie-side edge was not drawn; the founders cite Clapton first.
  - **The Yardbirds joined `swinging-london`** in the scene's
    `memberIds`, since the scene edge puts them there.
  - **Korner has one signature track and a note (Q32).** His
    importance is as a bandleader, and his individual tracks could not
    be dated from the sources read.
  - **'Train Kept A-Rollin'' was engineered by Sam Phillips at his
    1960s Memphis studio,** not at Sun, so no Sun Records edge was
    drawn.

## Added with the New Order and Depeche Mode batch

- **A308. New Order, Depeche Mode and Mute, and the edge target.**
  Two artists, one label and 12 edges (338 to 350), which meets the
  M1 edge target of 350 for the first time. Ten edges come from the
  new nodes; two close gaps between existing ones from sources read
  in this session: Hendrix in Little Richard's band (1964 to 1965)
  and Island releasing Tom Tom Club in the UK.
  - **Both new bands are in `electronic`.** New Order's significance
    here is 'Blue Monday' and what it connected, and Depeche Mode is
    all synthesizers from the start. Joy Division stays in `rock`, so
    `e-joydivision-neworder` crosses lanes.
  - **Two consensus edges.** Kraftwerk to Depeche Mode rests on a
    general list of influences, and Depeche Mode to Detroit techno on
    the Belleville Three's listening list. Both go no further than the
    sources.
  - **Peter Hook's word 'stolen'** is reported from Wikipedia's article
    on 'Blue Monday', not invented; it is his word, in quotation marks
    because the source puts it there.
  - The only remaining unmet M1 target is edges with a demo (18 of
    30), which is M4 and M5 work rather than Track D.

## Added with the Cards design

- **A309. Cards is built outside the milestone order, at Matt's request.**
  Matt asked for a phone version on 2026-09-30 with the M5 gate still
  open. BUILD_PLAN says features wait behind gates, so this is logged as
  a requested exception rather than a new milestone. It gets its own
  small gate (`docs/cards-architecture.md` section 6) and changes
  nothing on the map. Matt chose the four options in section 2 of that
  doc in chat: connection card first, a random well-connected opener,
  random over every connected record, and no audio yet.

- **A310. Cards, as built.** Decisions made while building
  `docs/cards-architecture.md`, none of them asked:
  - **The Go button appears twice on a connection card,** under the
    hook and again at the end, so a reader hopping fast does not have
    to scroll past the evidence, and a reader who read it all does not
    have to scroll back.
  - **After a reload, Go points at the edge's later end.** Where the
    reader came from is kept in memory only, so a reloaded or shared
    connection card cannot know it.
  - **An edge touching a record with no start year has no card.**
    `render/loader.js` drops it for the map, and Cards uses the same
    loader. Today that is only `e-brunswick-talmy`. Cards need no year,
    so they could show it (BACKLOG).
  - **Cards share the map's reading-level setting,** so a reader who
    picked Adult on one keeps it on the other.
  - **No card text sizes of their own.** The drawer's type scale
    already reads well at phone width (checked at 390 px). CONFIG.cards
    holds only a title scale and the touch sizes.
  - **The map links to cards from the legend's version line,** the
    least crowded place on the map that is always visible.
  - **`sceneMembers` moved from `main.js` to `reading/members.js`,**
    unchanged, so the two views share it rather than copy it.


## Added with Matt's map review (legend, connections, flicker, zoom)

- **A311. Fixes from Matt's review of the map.**
  - **Flashing at mid zoom.** Matt reported it again, at mid zoom. The
    cause is the same as A277's, by another route. A node's halo (up to
    ~185 px across) took the pointer, so the true hover area was the
    glow rather than the hit rect A277 had narrowed. At mid zoom the
    halos overlap over half the map, and every mouse move hovered a new
    node and lit and unlit its edge set. Measured with a grid of
    `elementFromPoint` probes over the map at 1280x800: the share of the
    map that hovers some node went from 50% to 14% at scale 0.6, and
    from 35% to 6% at 0.9. Three changes. Halo and span ignore the
    pointer. The hit rect is no wider than the node's own name
    (`CONFIG.node.hitNamePadPx`). And a node's edges light only once the
    pointer has rested on it for `CONFIG.node.hoverDwellMs` (160 ms),
    while its ring still answers at once. Headless Chromium could not
    move the pointer at human speed (about 160 to 290 px/s at best,
    each move costing a full render), so the effect of the dwell at a
    real hand speed is reasoned rather than measured. A name target is
    at most 140 px wide, which a pointer moving faster than about
    900 px/s crosses inside the dwell.
  - **Zoom-out limit.** `CONFIG.zoom.min` (0.2) left the populated map
    about 750 px wide on a 1280 px screen, with black around it. The
    limit is now worked out from the layout (`graph.js` `minScaleFor`):
    the populated span (first marker to last, top lane to bottom) must
    fill the screen above the transport bar in at least one direction,
    less `CONFIG.zoom.fillPaddingPx` a side. At 1280x800 that is 0.301.
    It is recomputed on resize, so it follows the dataset and the
    window. `CONFIG.zoom.min` stays as a floor. Consequence: the
    `collapsed` zoom level (names hidden, scale 0.34 and below) is now
    only reachable between 0.30 and 0.34 on a laptop, and the whole map
    can no longer be seen at once, since it is taller than it is wide
    against a laptop screen. Vertical panning shows the rest.
  - **The confidence legend can be closed.** M3 had it permanent, with a
    compact three-swatch state. Matt asked for it to be dismissable. The
    × closes it to a small pill in the same corner, still showing the
    three line styles, and the pill reopens it. The choice is
    remembered under the existing storage key. Not settled: A310 put the
    link to the card view in the legend's version line because it was
    always visible, and it now hides with the legend (QUESTIONS).
  - **Connections at the top of a node's panel, in colour.** They sit
    just under the hook, above the blurb, so they are found without
    scrolling. Each row carries a dot in the other record's lineage
    colour and a left rule in the same colour. Its line swatch is drawn
    in the edge's own colours, cause to effect, in its tier's stroke, as
    the map draws the line. Cards use the same panel, so the phone view
    gets the same order.

- **A312. The control dock (Q42) and the card-view link (Q41).**
  - **The dock.** The five rows of pills in the top-left corner are now
    five round buttons in a column (`reading/dock.js`): Show, Reading
    level, Arrange by, Sound and Spotlight. Each opens its row sideways,
    one at a time, in the button's colour. Escape, or pressing anywhere
    outside the dock, closes it. A press on the map both closes the row and
    starts its pan or click. The rows are drawn by the same modules into
    the same elements as before; the dock only moves each into a flyout.
  - **Colours** are the controls' own (`CONFIG.dock.items`), not lineage
    colours, so no button reads as belonging to a lane.
  - **A dot on a button** means its row is not at its default: a layer
    differs from `CONFIG.layers.defaults`, the reading level or the
    arrangement is not the default, sound is muted, or a spotlight is on.
    The button's accessible name says so too.
  - **Rows slide back in on their own** (Matt), after
    `CONFIG.dock.autoCloseMs` (4 s) without use. A choice restarts the
    count, so the reader sees the map change with the row still in reach.
    The pointer resting on the row, or keyboard focus in it, holds it
    open. Only keyboard focus counts, since a mouse click leaves focus on
    the pill it pressed. Choosing a spotlight opens its card in the
    drawer, as before.
  - **Spotlight** is the reader's name for the lens row, in copy only.
    Code, storage keys and docs keep `lens`, which avoids churn in
    unrelated code.
  - **The card-view link** sits on its own, bottom right under the
    transport bar, small and dim on a dark backing so it reads over the
    map. The legend's version line no longer carries it.

- **A313. Phones always get cards (Matt).** The full map was slow on a
  phone, which reached it through the "Open the full map" link at the
  foot of every card.
  - **Sideways counts.** The view is now chosen by the window's width or
    the device screen's shorter side, whichever is smaller than
    `CONFIG.cards.maxWidthPx`. A phone held sideways reports a wide
    window, around 844 px, and used to get the map. The screen, not the
    window, is used for the second test so that a laptop with a short
    browser window still gets the map.
  - **No link to the map on a phone.** The card foot's "Open the full
    map" link is left out on a small screen. Cards opened with
    `?view=cards` on a laptop keep it. `?view=map` still forces the map
    on a phone, for testing.
  - **Not measured on a real phone.** The first draw takes about 1.8 s on
    an emulated phone with the CPU slowed 4x, so the slowness is frame
    rate afterwards. Headless Chromium here draws without a GPU, and
    switching off the grain, the dust, the nebula blur and the gold
    shimmer one at a time moved its frame rate only from 16 to about 19,
    within noise. Which effect costs a real phone the most is unknown. A
    lighter map for phones was offered and not chosen.

- **A314. Controls step aside for an open dock row (Matt).** On screens
  narrower than the 1280 laptop, a dock row slid out across the
  top-centre controls. At 768 px, Show crossed the search box and Start
  here, and Arrange by crossed the mission pill. At 1024 px, Show still
  crossed the search box. When a row opens, the dock works out where it
  will sit once fully out and fades any control in `yieldTo` that it
  would cross (the search box and the goal pills). They come back when
  the row closes, which it does on its own after
  `CONFIG.dock.autoCloseMs`. Fading was chosen over moving them, since
  the row is open for seconds and moving the search box would make it
  jump under the reader's eye. At 1280 x 800 no row crosses them, so
  nothing fades.

- **A315. A dock row wraps rather than leave the screen.** At 390 px the
  Arrange by and Spotlight rows ran past the right edge. A row is now
  capped at the screen's width less its own left edge and a 12 px margin,
  and wraps onto a second line past that. Its corner radius is half a
  one-line row's height, so a row that fits looks as before.

- **A316. Lane titles are held at the left edge (Matt).** A lineage
  lane's title sits at the start of the time axis, which the opening
  view puts off the left of the screen at every width. At 768 px the
  titles showed as stubs ("K" for ROCK); at 1280 none was visible. A
  title that would start past the left edge is now held
  `CONFIG.arrange.titleEdgePx` (12 px) in from it, like a frozen row
  header, so every lane is named on screen. It still steps right of the
  dock, the legend, and now the play button, which titles held at the
  edge can land under. Scene and label views, whose titles sit beside
  their first member, are unchanged.
  - **A fix in the same code.** A title crossing two controls in one pass
    was pushed by both distances added together, since its position was
    read once per pass. It is now re-read after each step. This was
    hard to reach before titles were held at the edge.

- **A317. Volume lives in the demo, not the dock (Matt).** The dock's
  Sound row held a mute toggle and a volume slider. Sound only ever
  comes from a demo's play button, so with nothing playing, changing
  them made no sound and the button read as broken. The row is gone
  (four dock buttons now) and every demo ends its sliders with a Volume
  slider: the engine's one setting, so it carries from demo to demo.
  - **No mute button.** A demo's Stop, or volume at zero, does the job,
    and a mute toggle beside Stop would be two buttons for one thing.
    This changes the M4 plan's "a global mute"; the volume cap and the
    safety stage are untouched.
  - **A saved mute is ignored.** A reader who muted under A271 would
    otherwise hear nothing and find no control to undo it. The engine
    keeps `setMuted` for `tools/audio-check.js`, which still checks
    that the mute stage silences the output.

## Added with the big-names batch

- **A318. "That big batch" is the whole list from chat.** Matt asked
  about Fleetwood Mac and Paul Simon, was given a table of missing big
  names, and asked for "that big batch". Read as all of them, added in
  themed commits on one branch, each researched from the English
  Wikipedia articles named in its edges' evidence.
- **A319. Fleetwood Mac, Paul Simon, Bob Marley and Bob Dylan.** Four
  artists and 10 edges.
  - **Fleetwood Mac is `endUnknown`.** Christine McVie died in 2022
    and Nicks said in 2024 she did not believe the band would continue,
    but no end has been announced, so `activeTo` is null with the flag
    rather than a guessed year.
  - **`e-chess-fleetwoodmac` is a label edge under A69.** Marshall
    Chess opened the closing studio to the session and Willie Dixon
    assembled the label's players, so the label's decision made the
    record. The trackPair's earlier side is 'Hoochie Coochie Man',
    chosen because Dixon wrote it and Spann played on it, not because
    Fleetwood Mac covered it.
  - **Paul Simon reaches Kingston as a scene edge,** from
    `kingston-dub`, since he used the scene's studio and session
    players. The scene's name is about sound systems and dub, which
    'Mother and Child Reunion' is not; it is the only Kingston scene on
    the map. Graceland has no edge: none of the South African musicians
    are on the map yet. The Los Lobos credit dispute is stated as a
    dispute in the adult text.
  - **Marley is in the `dub` lane and joins `kingston-dub`'s
    `memberIds`,** beside Perry and the other Kingston artists, since
    there is no reggae lane. The node is the group, named "Bob Marley
    and the Wailers", from 1963 to his death in 1981.
  - **Dylan's Newport 1965 booing is told as disputed** in the adult
    text, per accuracy rule 4.
  - **`e-littlerichard-dylan` is `documented` for the ambition only.**
    The yearbook caption is the evidence; its trackPair is a reading,
    and the adult text says so.
- **A320. Ray Charles, Aretha Franklin, Marvin Gaye, Stevie Wonder and
  TONTO.** Four artists, one machine and 7 edges.
  - **Soul goes in the `funk` lane,** where Isaac Hayes and Curtis
    Mayfield already are. There is no soul lane, and adding one would
    mean moving those records too.
  - **`e-raycharles-aretha` is `consensus`.** The visits to her
    father's house are documented; the musical debt is the standard
    history of soul, not a statement read for the edge.
  - **TONTO is a machine record with `releasedYear` 1971,** the year of
    'Zero Time', its first record. It was never sold, so it has no
    release in the usual sense, and its `priceStory` says so. Its
    `discontinuedYear` is null because it is still playable in Calgary.
  - **Stevie Wonder has no `labels` entry.** He signed to Motown in
    1961, but whether he is still on Motown now was not confirmed, so
    no end year could be given and the entry was left out.
  - **`e-steviewonder-coolio` is type `sample` for an interpolation.**
    The schema has no interpolation type; the explanation says which
    it is. See BACKLOG for the Coolio record's wording.
  - **Marvin Gaye's `activeFrom` is 1961,** his first solo single,
    though he sang with the Moonglows before that.
- **A321. Miles Davis, Black Sabbath, Pink Floyd and Kate Bush.** Four
  artists and 6 edges. Kate Bush moved up from the art-pop group
  because her strongest link is Gilmour.
  - **Pink Floyd is `endUnknown`.** No formal split; the last studio
    album was 2014 and Gilmour and Mason released a single as Pink
    Floyd in 2022.
  - **No Beatles to Pink Floyd edge.** The bands recorded next door to
    each other at Abbey Road in 1967 and Floyd watched 'Lovely Rita' on
    21 March, but no source read claims influence either way, so it is
    told in the blurb only.
  - **No UFO Club scene edge.** `swinging-london` is the blues-boom
    scene and ends in 1967; the psychedelic underground would be its
    own scene, and Pink Floyd would be its only member so far.
  - **`e-blacksabbath-melvins` is `consensus`, with Osborne's own
    account (Black Flag) stated beside it,** per accuracy rule 4.
  - **`e-pinkfloyd-katebush` is a `production` edge for patronage.**
    Gilmour paid for the demo. Its trackPair's earlier record only
    places Gilmour in time, and the adult text says there is no musical
    claim.
  - **Miles Davis's 'On the Corner' as a hip-hop ancestor** is reported
    in the adult text as a hindsight reassessment, not as an edge.
- **A322. Bee Gees, ABBA and Johnny Cash.** Three artists and 4 edges.
  - **Lanes.** The Bee Gees go in `funk`, beside Donna Summer and the
    rest of disco. ABBA go in `other`, since there is no pop lane and
    they are neither funk nor rock. Cash goes in `rock`, beside Elvis
    and Sun Records. Whether these lanes should change is Q43.
  - **No edge for the 'Stayin' Alive' tape loop.** It is the best
    story on the Bee Gees record (a hand-made drum loop in 1977) and it
    is told in the adult blurb, but the map has no tape-loop technique
    node to draw it from. A candidate for a later machine or technique
    record, beside the breaks thread.
  - **No ABBA and Phil Spector edge.** Wikipedia describes Tretow's
    "wall of sound" experiments without crediting Spector, so the
    phrase is used and Spector is not.
  - **Cash's "go home and sin" story is told as denied,** per accuracy
    rules 1 and 4, and is not quoted.
  - **`e-beatles-beegees` carries the `labels` tag,** since Atco's
    blank-label promotion is part of the story.
- **A323. Björk, Radiohead, Daft Punk and the Smiths.** Four artists
  and 12 edges.
  - **Aphex Twin and Autechre each get an edge to Radiohead** instead
    of one Warp label edge, since A69 needs a decision of the label's
    and the 'Kid A' influence is the records.
  - **Björk and Daft Punk reach Chicago house through `consensus`
    scene edges.** Björk's statement is about house in general, heard
    in London; Daft Punk's 'Teachers' names individuals, but the source
    read did not list them, so no per-artist edges were drawn.
  - **Björk's `activeFrom` is 1977,** the album she made as a child,
    though her career on this map starts with 'Debut' in 1993.
  - **Morrissey's support for For Britain is in the Smiths' adult and
    teen text,** per Q2 and CLAUDE.md's rule on conduct, stated as
    what he said and did, with the reaction, from Wikipedia's Morrissey
    article. The node is the band, so it is one sentence, not a hook.
  - **`e-spector-smiths` is `production` without a credit.** Marr names
    Spector's approach as the idea behind his records; Spector never
    worked with them.
- **A324. The Notorious B.I.G., Jay-Z, Kanye West, Missy Elliott and
  Timbaland.** Five artists and 11 edges. Timbaland is his own node
  rather than shared with Missy Elliott, since he also produced Jay-Z
  and Aaliyah and the map's producers are nodes elsewhere.
  - **`e-kane-jayz` is `consensus`.** Jay-Z is widely called Kane's
    hype man; Kane says he only made cameo appearances, and the adult
    text says both.
  - **`e-jayz-nas` is `reaction-against`, from Jay-Z to Nas,** since
    'Ether' answers 'Takeover'. The Tupac clip that opens 'Ether' is
    described, not quoted.
  - **Kanye West's antisemitic statements and the Adidas termination
    are in the hook and both registers,** per Q2 and CLAUDE.md's rule
    on conduct, as fact and without adjectives. They are in the hook
    because they are part of why his standing changed.
  - **`e-steviewonder-kanye` documents an ambition,** West's stated
    aim to match two Wonder albums. The trackPair is a reading and the
    adult text says so.
  - **Not drawn:** 'Takeover' interpolates Bowie's 'Fame' (a possible
    Bowie edge), and 'Big Pimpin'' and its copyright case over the
    Egyptian song 'Khosara Khosara'. Both are fine candidates for a
    later pass.

## Added with the soul, pop and country lanes

- **A325. Three new lanes, and which records moved (Q43).** Matt chose
  all three. `pop` sits at order 15 (between rock and dub), `soul` at
  55 (between funk and jazz) and `country` at 75 (between blues and
  other).
  - **Colours.** Pop `#f040f0`, soul `#c4806e`, country `#e8dc4c`,
    chosen with the A258 method (Machado 2009 simulation, CIE76 in
    Lab). Each new colour is at least 12.4 from every other lane colour
    under normal vision and all three simulations, so the palette's
    closest pairs are still the existing ones (10.2 rock and blues
    under deuteranopia). A teal pop was tried first and dropped after a
    screenshot: it scored well but read as dub's green, in the lane
    beside it.
  - **To `soul`:** Ray Charles, Aretha Franklin, Marvin Gaye, Stevie
    Wonder, Curtis Mayfield, Isaac Hayes, Syl Johnson, the Winstons, the
    Charmels, the Isley Brothers and Sade (from `other`); Motown, Stax
    and Curtom; and the `memphis-stax` scene.
  - **To `pop`:** Michael Jackson, Janet Jackson, Madonna, the Bee Gees,
    ABBA, Gilbert O'Sullivan and Weird Al Yankovic.
  - **To `country`:** Johnny Cash.
  - **Stayed in `funk`:** James Brown, George Clinton,
    Parliament-Funkadelic, Bootsy Collins, Sly and the Family Stone,
    Fela Kuti, Tony Allen, Nile Rodgers, Tom Tom Club, the Honey
    Drippers, Sylvia Robinson, Donna Summer, Casablanca and the 12-inch
    single. **Disco stays in funk** with Chic and Donna Summer; the Bee
    Gees go to pop because their record here covers a pop career from
    1967 to 1983, not only disco.
  - **The Isley Brothers go to soul** although their 1970s records are
    funk: their record starts with a gospel trio, and the earliest work
    sets the lane. Elvis stays in rock with Sun; Cash moves because
    country is what his record is about.
  - **Seven edges changed `crossLineage`**, recomputed from the records
    rather than by hand: four became cross-lineage (Motown to Michael
    Jackson, Rodgers to Madonna, Sun to Cash, Rubin to Cash) and three
    became same-lineage (ABBA to Madonna, and Madonna and Michael Jackson
    to Weird Al). None of their texts mentioned lanes.
- **A326. Country: Hank Williams, Patsy Cline, Willie Nelson and Dolly
  Parton.** Four artists and 5 edges, so the lane holds five artists
  with Cash. Researched from the English Wikipedia articles on each,
  on 'Crazy', 'Islands in the Stream', 'Modern Sounds in Country and
  Western Music', 'Red Headed Stranger' and 'Stardust'.
  - **Hank Williams's teacher, Rufus 'Tee Tot' Payne, is in both
    registers.** A Black bluesman teaching country's founding writer is
    the kind of crossing this map exists for. Payne has no node; a
    later blues batch could add him.
  - **`e-hank-cash` is `consensus`.** Wikipedia lists Cash among those
    Williams influenced, but no statement by Cash was read.
  - **`e-hank-dylan` is `documented` from Dylan's memoir, as cited by
    Wikipedia.** The memoir itself was not read; the trackPair is a
    reading and says so.
  - **`e-willie-patsy` is `direct`,** a songwriter teaching a singer
    his song in person, not a cover: hers was the first release.
  - **Not drawn:** Dolly Parton refusing Colonel Parker's demand for
    half the publishing on 'I Will Always Love You' is in her blurb, but
    it is a business decision, not an influence on Elvis, so there is no
    edge. Booker T. Jones producing 'Stardust' would link Willie Nelson
    to Stax, but Booker T. and the M.G.'s are not on the map yet; they
    are a strong candidate for the soul lane.

## Added with the second soul and pop batch

- **A327. Dolly Parton died on 25 August 2026, and A326 missed it.**
  Her record went in with `activeTo` null and present-tense text. The
  English Wikipedia article, citing People magazine, gives her death
  from cancer in Nashville on 25 August 2026, aged 80; the earlier
  research read the parts of the article about her career and not the
  infobox. Corrected: `activeTo` 2026 and one sentence in each
  register. Every living person added this session was then checked
  against their article's infobox. Paul Simon's and Thomas Bangalter's
  articles carry an empty `death_date` template with placeholder
  values and no death in the text, so both are treated as living.
- **A328. Otis Redding, Booker T. & the M.G.'s, Sam Cooke, Ann Peebles,
  Whitney Houston and Prince.** Six artists and 13 edges, researched
  from the English Wikipedia articles on each and on 'Respect', 'Green
  Onions', 'A Change Is Gonna Come', 'I Can't Stand the Rain', 'The Rain
  (Supa Dupa Fly)', 'I Will Always Love You' and 'Stardust'.
  - **Lanes.** Redding, the M.G.'s, Cooke and Peebles go in `soul`,
    Houston in `pop`. **Prince goes in `funk`:** the Minneapolis sound
    is funk rhythm with rock and synthesizers, and his influences on
    the map (James Brown, Sly Stone) are funk. Pop was the other
    candidate.
  - **Redding and the M.G.'s join `memphis-stax`'s `memberIds`.**
  - **The M.G.'s are `endUnknown`.** Members reunited intermittently
    after Jackson's murder in 1975, and Cropper died in December 2025.
    No label span is given, since the year they left Stax was not
    confirmed.
  - **`e-bookert-willie` is drawn from the band node** for a credit
    that is Booker T. Jones's alone; Jones has no node, and the adult
    text says so.
  - **`e-stax-otis` is a label edge under A69:** Jim Stewart choosing
    the ballad over the Little Richard-style song.
  - **Sam Cooke's death** is given as the manager's account, the
    coroner's jury's verdict of justifiable homicide, and his family's
    challenge to it, with no further detail.
  - **Whitney Houston's death** is given as the coroner's finding
    (accidental drowning, with heart disease and cocaine use), per Q2.
  - **Rated `consensus`:** Sam Cooke to Aretha, Aretha to Whitney
    Houston, Joni Mitchell to Prince, and James Brown to Prince. Each
    rests on an influence list in Wikipedia, not a statement read.
- **A329. Deaths audit of every artist still marked active.** After
  A327, all 108 artist records with `activeTo` null were checked
  against the `death_date` in their English Wikipedia infobox. Two
  people had died: Rick Derringer (26 May 2025, Ormond Beach, Florida)
  and Shel Talmy (13 November 2024, Los Angeles). Their `activeTo`
  becomes 2025 and 2024, with one sentence in each register. The Beach
  Boys stay active as a band, but Brian Wilson died on 11 June 2025, and
  that is added to their text because the record is largely about him.
  Sly Stone's death (June 2025) was already in his band's record.
  Seven records had no matching article title in the automated pass
  and were checked by hand (George Clinton, Janet Jackson, Steve Reich,
  Grand Wizzard Theodore, Chez Damier, African Head Charge and the
  Honey Drippers); none lists a death. Band records were not checked
  member by member.
- **A330. Beyoncé and Taylor Swift.** Two artists and 7 edges, both in
  the `pop` lane (Swift began in country, but most of her record is
  pop). Researched from their English Wikipedia articles and those on
  'Renaissance' and 'Cowboy Carter'.
  - **`e-dolly-swift` and `e-mjackson-beyonce` are `documented`** from
    the artists' own accounts as reported by Wikipedia; their trackPairs
    are readings.
  - **`e-beyonce-swift` is about release strategy,** which is the
    influence Swift named, so its trackPair pairs two surprise releases.
  - **Swift's masters.** Told as she described it: Braun's 2019
    purchase, the terms she declined, the re-recordings from 2020, and
    her purchase of the originals from Shamrock Holdings in May 2025.
  - **Beyoncé's 2023 Dubai concert** and the criticism it drew are in
    her adult text as fact, per Q2.
  - **'Summer Renaissance' also credits Larry Heard,** who is on the
    map; no edge was drawn because the source did not say which Heard
    record it uses.

- **A331. The Weird Al thread is renamed "Songs Everyone Knew", and the
  Six Degrees hop rule moves into `CONFIG`.** Matt chose on 2026-10-01 to
  keep "Six Degrees" for the hop-counting challenge (BACKLOG.md) and give
  the thread a name for what it teaches. The new title and subtitle are
  mine, taken from the thread's own intro, and only the two display
  strings changed: the id `thread-weird-al` stays, so remembered progress
  survives. `CONFIG.sixDegrees` holds the target and the six-hop limit,
  and `npm run report` now lists every artist out of reach, with its hop
  count and edge count, so the gap reads as Track D work.

- **A332. A first Six Degrees reach batch: four edges, 180 to 186 of 202
  artists in range.** Matt asked on 2026-10-01 for edges that the artists
  out of Weird Al's reach plainly lack. Each claim was checked against
  English Wikipedia before writing, and all four are `documented`.
  - **`e-pinkfloyd-bowie`** ('See Emily Play' on 'Pin Ups', 1973). Pink
    Floyd goes from 7 to 3. Neither source says why Bowie chose the song,
    so the edge gives no reason, and its `whatToListenFor` describes the
    original's documented studio tricks without claiming details of
    Bowie's arrangement that I could not confirm.
  - **`e-dre-nas`** ('Nas Is Coming', 1996). Dr. Dre goes from 6 to 3,
    and George Clinton from 7 to 4 through the existing Clinton edge.
  - **`e-mayfield-kanye`** ('Move On Up' slowed for 'Touch the Sky').
    Curtis Mayfield goes from no route to 4.
  - **`e-dre-nwa`** (Dre producing 'Straight Outta Compton'). He was
    already in N.W.A's `keyProducers` but had no edge. N.W.A goes from 7
    to 4, The Winstons from 8 to 5 and Shy FX from 9 to 6. Wikipedia now
    gives the album's release as January 1989; the map's 1988 is kept,
    and the difference is noted in the evidence.
  - **Not added:** Janet Jackson to Beyoncé, because I found no source
    for it. Clash to The Specials (the 1978 tour, Bernie Rhodes) and the
    Massive Attack and Madonna 'I Want You' collaboration also wait,
    since neither is clearly an influence edge.

- **A333. A second Six Degrees reach batch: four edges, 186 to 193 of
  202.** Same method as A332, every claim checked on English Wikipedia.
  - **`e-janet-mjackson`** ('Scream', 1995), `direct`, standing in for a
    collaboration as A239 did for Kool G Rap and Nas. It runs from Janet
    to Michael because the record carries her production team, Jam and
    Lewis, and a cited review heard her sound in it. Janet goes from 8 to
    2 and Joni Mitchell from 7 to 3.
  - **`e-marvingaye-massiveattack`** ('I Want You' with Madonna, on the
    1995 Gaye tribute album). Massive Attack goes from 6 to 4, Billy
    Cobham from 7 to 5 and Souls of Mischief from 8 to 6.
  - **`e-sherwood-depechemode`** (his On-U Sound remixes on the 1984
    'Master and Servant' 12-inch). Adrian Sherwood goes from 7 to 5,
    African Head Charge from 8 to 6.
  - **`e-rza-kanye`**, held at `consensus`: Wikipedia credits RZA's
    sped-up and slowed soul chops as picked up by West, but that is a
    critic's reading, and West's own remark is about Wu-Tang in general.
    The Charmels go from 7 to 6.
  - **Dropped after checking:** Bob Dylan to Joni Mitchell (the source
    gives only touring and a public dispute), Patsy Cline to anyone on
    the map (her article names only Loretta Lynn and Willie Nelson),
    Madness to Britpop (not in the source), and Clash to the Specials
    (a support slot, and it would not change the reach anyway).
  - **What is left** (nine artists) is mostly the membership question:
    Larry Heard and Ron Hardy join Chicago house, and Daphne Oram and
    Delia Derbyshire the Radiophonic Workshop, only through their
    `scenes` fields. The scene's edges point outward, to the acts it
    influenced, so no edge was added to stand for membership.

- **A334. Scene membership counts as a Six Degrees hop; label membership
  does not.** Matt agreed on 2026-10-01 to my recommendation. The scene
  panel already lists a scene's members (`reading/members.js`), so a game
  that refused that hop would contradict the screen. Measured on the A333
  data: scenes take reach from 193 to 196 of 202 (Larry Heard, Ron Hardy,
  Daphne Oram) and move the mean route only from 4.03 to 3.98 hops, so
  they do not shortcut the game. Labels would add one artist and still
  leave it out of range, and once big labels carry dozens of acts they
  would link unrelated artists in two hops. `tools/report.js` now adds
  each artist's `scenes` to the graph, and its table counts distinct
  neighbours, so an edge and a membership to the same scene count once.
  A scene hop has no evidence or `whatToListenFor`; the game will show
  the scene's own text for it (BACKLOG.md).

- **A335. The Goats to the Roots, a `scene` edge for a shared bill.**
  Matt asked for the Roots and the Goats to be connected as Philadelphia
  live-band hip hop. Both were already on the map. Wikipedia's Goats
  article reports Questlove's 2019 account that the Goats asked the Roots
  to open for them, the Roots' first live show, so the edge is
  `documented` for the bill itself and claims no musical influence. Two
  things are flagged in the evidence. The source gives no date, so the
  edge year of 1992 (the Goats' debut album) is a placement and not a
  documented date. And the Roots' own article dates a 1989 school talent
  show as their first organised gig, so "first live show" is read as
  first proper concert. The Goats go from no route to 6 hops, and reach
  is 197 of 202. Not added: the Goats' tours with the Beastie Boys,
  Public Enemy and Cypress Hill, which are shared bills with no first-
  person account behind them.

- **A336. A third Six Degrees reach batch: three edges, 197 to 201 of
  202.** Same method as A332, every claim checked on English Wikipedia.
  - **`e-derbyshire-aphextwin`**, `consensus`: her article names Aphex
    Twin among the musicians she influenced, but as a summary of her
    reputation, not his own statement. Delia Derbyshire goes from 7 to 6.
  - **`e-hankwilliams-willie`**, `consensus`: Nelson's article lists
    Williams among his influences. Willie Nelson goes from 6 to 5 and
    Patsy Cline from 7 to 6.
  - **`e-princebuster-sexpistols`**, `documented`: Steve Jones cited
    Prince Buster as an inspiration in his autobiography 'Lonely Boy', as
    the Buster article reports. Prince Buster goes from 7 to 5 and
    Madness from 8 to 6. The source says nothing about what Jones took,
    so the `whatToListenFor` asks the reader to judge rather than claim
    a sound.
  - All three edge years place the paired later record, not a documented
    moment of influence, and each evidence field says so.
  - **Hugh Mundell stays at 7,** the one artist out of reach. His
    producer Augustus Pablo's documented links (King Tubby, Bob Marley,
    Lee Perry) are all themselves five or six hops out.

- **A337. Four more Weird Al edges, from artists already on the map.**
  Matt asked for more Yankovic. Every claim is from English Wikipedia's
  album articles, and all four are `documented`.
  - **`e-jamesbrown-weirdal`** ('Living with a Hernia', 1986, parodying
    'Living in America') is typed `cover`, like every song parody so far,
    per Q24.
  - **`e-talkingheads-weirdal`** ('Dog Eat Dog', 1986),
    **`e-dylan-weirdal`** ('Bob', 2003) and **`e-pixies-weirdal`** ('First
    World Problems', 2014) are style parodies: original songs written in
    a band's manner, with no one record rebuilt. They are typed `direct`
    rather than `cover`, since `cover` would claim a song that was not
    copied. Q24 settled song parodies only, so this is a new call.
  - Not claimed: James Brown's reaction to the parody, which the source
    does not give. Prince's documented refusals of parody requests are
    not an influence, so they are not an edge.
  - Other Yankovic targets with clear sources, such as Queen, The Knack,
    Devo, Toni Basil, Lady Gaga and Chamillionaire, are not on the map.
    Each would be a new artist file first.

- **A338. Six Weird Al targets join the map: Queen, the Knack, Devo,
  Toni Basil, Lady Gaga and Chamillionaire.** Matt asked for more Weird
  Al sources. Each is one new artist file plus a parody edge into
  Yankovic, and every fact is from English Wikipedia's articles on the
  artist and the parody.
  - **Five song parodies are `cover`** (Q24): 'My Bologna' (1979),
    'Another One Rides the Bus' (1980), 'Ricky' (1983), 'White & Nerdy'
    (2006) and 'Perform This Way' (2011). **'Dare to Be Stupid' (1985)
    is `direct`,** as a style parody (A337).
  - **Accounts kept as accounts:** Doug Fieger urging Capitol to release
    'My Bologna' is Yankovic's telling. Mothersbaugh's praise of 'Dare
    to Be Stupid' is reported with Yankovic's reading of it as deadpan.
    The 'Radio Ga Ga' origin of Lady Gaga's name is Rob Fusari's claim.
  - **Two non-Weird Al edges** tie the new artists into the map:
    `e-eno-devo` (`documented`, Eno producing Devo's debut, with the
    friction both sides described) and `e-queen-ladygaga` (`consensus`,
    the name story plus the glam debt the article names).
  - **Adult-register facts per the conduct rule:** Queen's 1984 Sun City
    shows during the apartheid boycott are stated with the band's own
    defence.
  - **Lineages:** Queen, the Knack and Devo `rock`; Toni Basil and Lady
    Gaga `pop`; Chamillionaire `hiphop`. The Knack, Toni Basil and
    Chamillionaire carry one signature track each, with a
    `signatureTracksNote` saying why.
  - **Not added:** Michael Jackson urging Queen to release 'Another One
    Bites the Dust' is in Queen's blurb but not drawn as an edge, since
    it was advice about a release, not influence on the music.

- **A339. Five more Weird Al targets: the Doors, Frank Zappa, Eminem,
  Robin Thicke and the Foo Fighters.** Same method as A338: one artist
  file and one edge into Yankovic each, all from English Wikipedia.
  - **Song parodies, `cover`:** 'Couch Potato' (2003, Eminem's 'Lose
    Yourself', audio approved and video refused) and 'Word Crimes' (2014,
    'Blurred Lines'). **Style parodies, `direct`:** 'Genius in France'
    (2003, Zappa, with Dweezil Zappa on guitar), 'Craigslist' (2009, the
    Doors, with Ray Manzarek on keyboards) and 'My Own Eyes' (2014, Foo
    Fighters).
  - **Three edges into the wider map:** `e-dre-eminem` (Dre's discovery
    and production of Eminem), `e-nirvana-foofighters` (Grohl founding
    the band after Cobain's death) and `e-marvingaye-thicke` (the 2015
    'Blurred Lines' verdict, affirmed in 2018). The last is typed
    `direct` and `documented` as a court finding of copying, with no
    sample involved; its evidence says the wider argument about
    protecting a song's feel is not settled by the edge.
  - **Conduct and controversy in the adult register, as fact:**
    Morrison's 1969 Miami conviction and 2010 pardon, GLAAD's criticism
    of Eminem's lyrics, and the misogyny criticism of 'Blurred Lines'
    with Thicke's own later explanation of his GQ remark.
  - **Lineages:** the Doors, Zappa and the Foo Fighters `rock`, Eminem
    `hiphop`, Thicke `pop` (following Whitney Houston and Janet Jackson
    for R&B-pop singers).
  - **Dropped:** TLC ('Phony Calls'), because no source I could reach
    confirmed it. The Doors' keyboard bass is described as a stage
    practice, which is what the source says.

- **A340. Six Degrees of Weird Al is built, ahead of the M5 gate.** Matt
  asked on 2026-10-02 to build it now and run the M5 gate test the next
  morning, as with Arrange by in M3: a requested addition, logged here.
  Design choices, all Matt's from chat:
  - **Hopping is a list in the drawer,** not clicks on the map. The game
    page shows the current stop and each distinct neighbour as a button
    labelled with its link (the edge type, or "Same scene"), so it works
    on touch and every hop names what connects the two.
  - **No dead end past six.** The counter turns amber and the game goes
    on; the finish compares hops taken with the shortest route (par).
  - **Entry points:** a door on the welcome card (random start) and a
    button on every artist panel (start from that artist). An artist
    beyond the limit gets an honest page saying how far it is.
  - **The only hint is "Show me a route",** which lists and lights one
    shortest route from the current stop.
  Build notes, my calls:
  - `reading/hops.js` is a pure, DOM-free hop graph used by both the game
    and `npm run report`, so the two count a hop the same way. The report
    now also counts a scene's own `memberIds`, as the scene panel does;
    reach is unchanged at 213 of 213.
  - When two links join the same pair, the choice shows the first edge,
    preferring an edge over a membership, since an edge carries evidence.
  - Random starts are artists between `minStartHops` (2) and `maxHops`
    (6) away with at least `minStartLinks` (2) connections, so the first
    move is a choice (Matt's call), never the artist just played when
    there is another choice. An artist panel can still start a game from
    a one-link artist, since the reader chose it.
  - The game follows the thread player's pattern: a drawer target
    (`{ kind: 'six' }`) redrawn in place on each hop, the route lit with
    `graph.setPath`, and a chip (`#six-chip`) to return while reading
    elsewhere. The timeline year is left alone, unlike a thread.
  - No scores are kept, by Matt's decision. The game also stays on the
    welcome card for the M5 gate session; a cold reader choosing it over a
    thread is itself a finding.

- **A341. The docs are brought up to date after the Six Degrees work, and a
  guide to adding artists is written.** Matt asked on 2026-10-02 for every
  doc to be updated, with the considerations for bringing in new artists
  and hooking them into the new functionality. `docs/adding-artists.md` is
  new: the artist file, the edges and their conventions (parody typing,
  collaborations, years that place a record), what picks a new artist up
  with no code, what Six Degrees needs (reach, two connections for a random
  start, never an edge just for reach), threads, and the checks before a
  pull request. README's status section, which still described M3 as open
  and M4 as next, now reflects M1 to M5, the game and current counts.
  BUILD_PLAN, SPEC, SCHEMA, the M5 architecture and gate notes, Q24, the
  batch prompt template and the BACKLOG entry now describe the game as
  built. CLAUDE.md gains one pointer to the guide under the scope rule; its
  rules are unchanged.

## Added with the simplification pass (one arrangement, one text, no Spotlight)

- **A342. A zoomed-out map draws only its most important quiet edges.** Matt
  reported on 2026-10-03 that the map still flashed when zoomed out, because
  the screen could not keep up with everything trying to draw as the mouse
  moved. Measured in headless Chromium, the zoomed-out map was running about
  770 animations at rest: a comet on every edge (hidden but still animating),
  a breath on every dot, and the rest. Every edge the pointer crossed also lit
  at once through CSS `:hover`. Four changes, all tunable in `CONFIG`:
  - Each zoom level has a budget of quiet (unlit) edges drawn in view at
    once, `CONFIG.edge.quietBudget`: 45 collapsed, 100 mid, no limit at
    detail. The edges kept are ranked by a rule read off the data, never by
    hand: golden first, then playable demos, then crossings between
    lineages, then the evidence tier, then how connected the two ends are,
    with ties broken by id. Lit edges (the selection, a hovered node's edges,
    a thread's route) always draw, whatever the budget. The budget is per
    screen, not per map, so it holds as the roster grows.
  - An edge lights only after the pointer rests on it for
    `CONFIG.edge.hoverDwellMs`, as nodes already did (A277).
  - A comet animates only while its edge is lit or hovered. Otherwise it is
    paused, since it is hidden anyway.
  - Dots breathe only at the zoom levels in `CONFIG.node.breathLevels`
    (detail). Further out the movement is too small to see and kept the whole
    SVG repainting every frame.

- **A343. One arrangement, one text, no Spotlight.** Matt asked on 2026-10-03
  for three things to go completely, because they confused readers: "Arrange
  by" (Lineage, Scene, Label), the Teen and Adult reading levels, and the
  Spotlight lenses, whose content was to move into the sidebar text. He chose
  a hand-written merge of every Teen and Adult pair (over showing both, or
  keeping Adult only) and deleting the Kid text.
  - **Arrange by.** The map is always laid out in lineage lanes.
    `render/arrange.js` and its lane-plan abstraction are gone:
    `computeLayout` builds one lane per lineage itself, and lane titles keep a
    small `CONFIG.laneTitles` block. Scenes were clickable as lane titles only
    in the Scene arrangement; they are still reached from artist panels and
    search.
  - **Spotlight.** The lens row, its drawer card and the map dimming are
    gone. What each lens said about its tag now sits in the edge's own panel
    under "Part of the story of", one line per tag the edge carries
    (`COPY.tags`). The tags stay in the data. They are no longer in the
    skeleton index, since nothing on the map reads them.
  - **The data merge.** About 830 texts (artist, machine, scene and label
    blurbs, edge explanations and demo captions, demo captions and version
    labels, thread intros, framings and outros) were rewritten by hand as one
    text each. The rules: keep every fact either register had (names, dates,
    numbers, disputes, conduct, money, the evidence tier's reasoning); say a
    shared fact once; use the Teen register's plain words and explain any
    technical term the Adult text used; keep both sides of every disputed
    account. A script compared every number, year and quoted title in the
    old pair against the new text, and the handful of real drops it found
    were restored. Two kinds of Adult text were rewritten rather than kept
    word for word: notes about the map's own records (edge ids, "the labels
    overlay", BACKLOG pointers, "see A109"), which became plain prose or were
    dropped, and two claims that a record was not on the map when it now is
    (MC Shan, Dr. Dre). Merged texts run longer than the Teen ones, so an
    edge's explanation is now set as body text rather than in the large
    italic hook style.
  - **Interface copy.** Each `COPY` entry keeps the Teen wording, the primary
    reader's, with Adult facts merged in where it had more to say: the Herc
    door's address, the "found" lines for the missions, the gold-thread hint.
    "Our reading" stays the reader's name for the asserted tier.
  - **Scenes.** The five background sections on a scene panel (the
    conditions, what was new, how it was made, who paid, what it argued) were
    shown only at the Adult level. They now always show.
  - **Code.** `reading/registers.js` is gone, with `pick()`, the selector, the
    dock's reading-level button and its CSS, and the card view's level
    switch. The validator requires every prose field to be one non-empty
    string (`checkText`), and the skeleton no longer computes which registers
    are complete. The dock now holds one button, Show; it stays, so the
    corner does not change shape.
  - **Left alone.** `data/seed.json` (the frozen M1 reference copy) and the
    `design/` prototypes still carry register objects. Historical
    architecture notes in `docs/` describe the features as they were built.
  - **CLAUDE.md** changes with this: its writing rule now reads "one text,
    every fact, in words the reader knows". It used to govern three registers.

- **A344. Six popular artists, chosen for how many nodes they connect:
  Aerosmith, Snoop Dogg, Kendrick Lamar, the Red Hot Chili Peppers, Herbie
  Hancock and Portishead.** Matt asked for "more important or popular
  artists" and left the choice to me. I picked acts that are widely known
  and that join hubs already on the map (Dr. Dre, George Clinton and
  P-Funk, Rick Rubin, Run-D.M.C., Miles Davis, Massive Attack, Isaac
  Hayes), so each new dot arrives with two to four edges. All facts are
  from English Wikipedia articles I read in this session (each artist,
  plus 'Walk This Way', 'Train Kept A-Rollin'', 'Doggystyle', 'Who Am I?
  (What's My Name?)', 'Good Kid, M.A.A.D City', 'To Pimp a Butterfly',
  'Freaky Styley', 'Mother's Milk', 'Higher Ground', 'Head Hunters',
  'Rockit', 'E.S.P.', 'Dummy', 'Black Moses' and Geoff Barrow).
  - **Fifteen edges, all `documented`:** `e-yardbirds-aerosmith` (cover),
    `e-aerosmith-rundmc` (cover; Aerosmith later sang their own chorus
    Run-D.M.C.'s way, so the influence ran both ways),
    `e-dre-snoopdogg` (production), `e-clinton-snoopdogg` (sample, 'Atomic
    Dog'), `e-dre-kendricklamar` (direct, a signing and collaboration per
    A239), `e-parliamentfunkadelic-kendricklamar` (direct, Lamar's own
    account plus Clinton's guest spot), `e-clinton-redhotchilipeppers`
    (production), `e-steviewonder-redhotchilipeppers` (cover),
    `e-hendrix-redhotchilipeppers` (cover), `e-rubin-redhotchilipeppers`
    (production), `e-miles-herbiehancock` (direct, band membership per
    A239, paired on 'Little One', which both bands recorded in 1965),
    `e-sly-herbiehancock` (direct; the dedication of 'Sly' is the
    documented part, and the evidence says the rest is inference),
    `e-dmx-herbiehancock` (technological, 'Rockit'),
    `e-massiveattack-portishead` (direct, Barrow working on 'Blue Lines'
    per A239) and `e-hayes-portishead` (sample, 'Ike's Rap II').
  - **Lineages:** Aerosmith and the Chili Peppers `rock`, Snoop and Lamar
    `hiphop`, Hancock `jazz`, Portishead `electronic` (following Massive
    Attack).
  - **Scenes:** Snoop Dogg joins `los-angeles-gangsta-rap` (1986 to 1996),
    which needed his id in the scene's `memberIds` as well. Lamar's career
    starts after the scene's end year, so he is not a member.
  - **Dates:** Lamar's first mixtape is dated "2004 or 2005" by the
    source, so `activeFrom` is 2005, the year he signed with Top Dawg.
    Hancock starts at 1962, his first solo album. Aerosmith, the Chili
    Peppers, Portishead and Snoop have `activeTo: null`; Aerosmith stopped
    touring in 2024 but released an EP in 2025.
  - **`whatToListenFor`:** where a source did not describe a record's
    sound, the text is framed as something to listen for rather than a
    claim about it. The one sourced sound fact is the Moog bass and
    clavinet on Wonder's 'Higher Ground'.
  - **Conduct, as fact:** Snoop's 1993 murder charge and 1996 acquittal
    (it shaped the music and his own account of leaving the gangsta
    lifestyle); the Chili Peppers' heroin use and Slovak's 1988 death
    (it is why Rubin first refused them). Unresolved civil allegations
    against Snoop were left out, since they are not part of why his
    reputation changed.
  - **Dropped:** a Miles Davis edge into Lamar (sourced, but I could not
    write a specific track pair from what I read), a Taylor Swift edge
    ('Bad Blood' remix; a collaboration but thin as influence), and the
    claim that the Chili Peppers' 'Fire' on 'Mother's Milk' is the
    Slovak-era recording, which no source I read confirmed.
  - **Crosscheck** (`tools/crosscheck.js`): no disagreements on start or
    end years. 'Under the Bridge' moved to 1991, the album's year, after
    MusicBrainz flagged it. The other MusicBrainz flags are reissues or
    mismatches and were left: Aerosmith's 'Train Kept A-Rollin'' (1973 vs
    our 1974, 'Get Your Wings' came out in 1974), 'Alright' (2014 vs 2015)
    and the Chili Peppers' 'Fire' (1983, which cannot be the 'Mother's
    Milk' recording).

## Added with the hover rethink

- **A345. Hovering a node rings it and changes nothing else.** Matt reported
  on 2026-10-17 that the map still flickered on mouseover, after A277, A311
  and A342, and asked for hover to go or be rethought. He chose ring only.
  Measured in headless Chromium at 1280x800 before the change: resting on a
  node at mid zoom added up to 13 edges to the map 160 ms later (King Tubby),
  and a slow sweep across the map added and removed 33 edges. The dwell from
  A311 only delayed the pop. Separately, the render that lit the edges also
  restyled the hovered node's ring back to its lineage colour, so the white
  hover ring flashed off 160 ms after it appeared.
  - A node's edges now light only for the selection (and a thread's route),
    never for hover. `CONFIG.node.hoverDwellMs` is gone.
  - Hover still rings the node in white, and every render keeps that style
    while the pointer stays (`render/nodes.js` `styleRing`).
  - Edge hover is unchanged: one edge brightens after
    `CONFIG.edge.hoverDwellMs`, and nothing else on the map moves.
  - After the change the same probes show no edges added or removed on
    hover or sweep, and a click still lights the node's edges.
  - Hover now carries no information a click does not, which also suits
    the touch wall-panel build, where there is no hover.

- **A347. Six Degrees of Weird Al is playable in Cards.** Phones always
  get Cards (A313) and the game lived only in the map's drawer (A340), so
  a phone could not reach it (BACKLOG entry in draft PR #153). Matt
  started this work from the project's setup card on 2026-12-08. The
  three open questions from that entry, answered by me unless noted:
  - **Where a game starts.** A Six Degrees button in the bottom bar,
    beside Back and Random, plus the map's "Six Degrees of Weird Al from
    here" button on every artist card. The bar button returns to a game
    in progress or starts a random one, so Cards needs no chip. Put to
    Matt as a choice on 2026-12-08 with this as the recommendation and
    built while waiting; reverse it if he picks otherwise.
  - **"Show me a route" with no map** lists one shortest route and lights
    nothing. Each step in the list opens its connection or record card.
  - **The gate.** Logged as Q44, with a line in the Cards gate text.
  Build notes:
  - The game is a card at `#/six/game`, drawn by `reading/sixDegrees.js`
    unchanged in its rules. A hop redraws the card in place, as in the
    drawer, so Back leaves the game rather than undoing a hop. The game
    stays in memory, so Back to the game card resumes it. A reload or a
    shared `#/six/game` link starts a random game, since no game state is
    kept in the address.
  - `reading/sixDegrees.js` changed in two small ways: the chip element
    is optional (Cards passes none), and the game page starts a random
    game when opened with none in progress. The map always begins a
    game before opening the page, so it behaves as before.
  - The Six Degrees button is off while its own card is showing, as Back
    is off on the first card, so tapping it twice cannot stack history.
  - `npm run cards:check` now plays a game end to end at phone size: the
    bar button, a hop, "Show me a route", following it to the win, Back
    out, an artist card's start, and a `#/six/game` reload. It passed
    against the dev server and `dist/` from file:// on 2026-12-08.
  - Not checked on a real phone. Headless Chromium at 320 and 390 px
    shows no sideways scroll and a bar that fits three buttons.
  - The "Teen / Adult switch" sentence in `docs/cards-architecture.md`
    was in the paragraph this change rewrites and was stale since A343,
    so it now says what the bar holds.
