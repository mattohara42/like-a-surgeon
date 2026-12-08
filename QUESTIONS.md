# QUESTIONS

Things Claude Code needs from Matt. Answer inline and mark resolved.

## Open

- **Q44. Six Degrees in the Cards gate (A347).** The Cards gate asks
  whether the kids find their way without being shown. Should the same
  session also note whether anyone finds and plays Six Degrees from the
  bar unprompted, or should the game wait for its own test? Recommended:
  note it in the same session, as an observation that does not pass or
  fail the gate. The Cards gate text now says so; reverse it if not.

- **Q43. Lanes for soul, pop and country (A322).** The big-names
  batch put soul and disco in `funk` (Ray Charles, Aretha, Marvin Gaye,
  Stevie Wonder, the Bee Gees), ABBA in `other`, and Johnny Cash in
  `rock` beside Elvis and Sun. Each is defensible, but `funk` now holds
  a lot that is not funk, and country has no home if Dolly Parton or
  Hank Williams follow. Options: (a) leave the lanes as they are; (b)
  add a `soul` lane and move the soul records into it (Isaac Hayes and
  Curtis Mayfield too); (c) add `country` when there are three or more
  country artists; (d) both (b) and (c). Adding a lane is one file, but
  moving records changes every `crossLineage` flag on their edges, which
  the validator will catch. Recommended: (d), done as its own pass, not
  inside a data batch.
  **Resolved 2026-10-01: (d), all three lanes (Matt).** Soul, pop and
  country added, records moved, and country seeded with four more
  artists (A325, A326).

- **Q41. The card-view link when the legend is closed (A311).** A310
  put the map's link to the card view in the legend's version line,
  because the legend was always on screen. It can be closed now, and the
  link closes with it. Options: (a) leave it, since it is one click away
  when the legend is open; (b) give it its own small place on the map;
  (c) fold it into the redesigned top-left controls (Q42).
  **Resolved 2026-10-01: (b), its own small place.** Bottom right, under
  the transport bar (A312).

- **Q42. The top-left controls, redesigned.** Matt: the pills are messy
  and take a lot of space; could they pop out of the corner as colourful
  lenses? Concepts are with Matt in chat. One naming clash to settle
  either way: "Lens" is already the name of one row (Production, Labels,
  Politics, Technology), so if the whole control set becomes "lenses",
  that row needs another name.
  **Resolved 2026-10-01: concept C, the colour dock,** and the Lens row is
  called **Spotlight** to the reader (A312). Matt also kept the zoom-out
  limit as built in A311.

- **Q39 and Q40. Cards (the phone version) sign-off.** Two questions
  gate the build. The full text, with options and a recommendation for
  each, is in `docs/cards-architecture.md` section 7:
  - Q39: when does Cards switch on? Recommended: at load, on screens
    narrower than 700 px, with `?view=map` and `?view=cards` overrides.
  - Q40: should each card have its own address (`#/artist/kraftwerk`)?
    Recommended: yes, so the phone's back gesture and sharing both work.
  **Resolved 2026-09-30: (a) on both.**

- **Q38. Receding, revisited (Q33).** Q33 said material more than about
  twenty years behind the cursor should fade partway. Measured (A281): the
  map opens with the cursor at 2026, where that covers every edge on the
  map and 47 of 167 nodes. So as signed off, the resting map would open
  dimmed. Options: (a) **Recommended.** The past recedes only while time
  is moving (playing or scrubbing), and eases back to full a moment after
  the cursor stops. Play-forward reads as time passing, and the resting
  map stays whole. (b) Recede by age, but only for nodes whose activity
  ended (47 at rest), with edges left alone. (c) Drop receding.
  **Resolved 2026-09-30: (a).** Built as a veil over the past (A283).

- **Q32. Signature tracks for DJs who didn't make records.** The schema
  asks every artist for 2 to 3 signature tracks, and the validator warns
  below that. Kool Herc, Coke La Rock, Grand Wizzard Theodore and Ron
  Hardy have none or one, because their importance is in what they
  played, not what they released. Options: (a) **Recommended.** Allow
  fewer when the record says why, with a short `signatureTracksNote`
  field ("Known for his sets, not his records"), which the panel shows
  in place of the list and the validator accepts. (b) Keep the rule and
  list records they are known for playing (the Herc break records),
  marked as played rather than made. (c) Leave the warnings.
  Three more sit at one track for a different reason (A275): the
  Charmels and the Honey Drippers made one record that mattered, and
  Daedelus's likeliest second track cannot be named from a source yet.
  Option (a) would cover them too.
  **Resolved 2026-09-30: (a).** Built (A295): the seven records carry a
  note, and the validator's warnings drop from 8 to 1 (Brunswick's year).

- **Q30. A source for the Planet Rock melody.** The A/B demo is to play
  the melody 'Planet Rock' shares with 'Trans-Europe Express' (Q26). I
  cannot write it note for note from a source, so the demo is a draft
  (A270). Options: (a) **Recommended.** Matt names a published score or
  transcription, or plays the line into a note list, and the demo is
  built from that. (b) Keep it a draft until one turns up, and let
  another demo take its place in the ten. The two M1 tempos (124 and
  130 bpm) also need a source, or should be removed.
  **Deferred 2026-09-29.** Matt: skip the Planet Rock melody for now. The
  demo stays a draft.

- **Q31. Is the 808 kick "tuned"?** `machines/tr-808.json` says the kick
  "could be tuned so long it became a bass note" and calls it "the
  tunable long-decay kick". The 808's bass drum has level, tone and
  decay controls and no tuning control (the 909's has one). Tuned 808
  kicks came later, from samplers and modifications. Options: (a)
  **Recommended.** Reword to "a kick whose decay could be set so long it
  became a bass note", and mention that later producers tuned sampled
  808 kicks, if a source supports it. (b) Keep "tuned" in the loose
  sense of "adjusted". The step 3 demo caption already says decay.
  **Resolved 2026-09-29.** Matt: remove "tunable" as a term. Done in the
  TR-808 record and the Planet Rock 808 edge (A272). The later-sampler
  clause was not added, since no source was checked for it.

- **Q25 to Q29. M4 sign-off.** Five questions gate the audio engine. The
  full text, with options and a recommendation for each, is in
  `docs/m4-architecture.md` section 10:
  - Q25: may the SQUELCH code be used here under MIT? **Resolved: yes.**
    Matt is adding an MIT LICENSE to SQUELCH itself.
  - Q26: should the Planet Rock demo play the shared melody? **Resolved:
    yes**, on synthesized voices.
  - Q27: which browsers must pass before the gate? **Resolved:** Chromium
    automated, Safari and Firefox by hand at the gate.
  - Q28: should the repo get `npm test`? **Resolved: yes**, `node --test`,
    run in CI.
  - Q29: are these the right ten demos? **Resolved 2026-09-29.** Kept
    3 to 7 and 10; merged the two distortion demos; added Herc's
    Merry-Go-Round and a Minimoog bass. See docs/m4-architecture.md 7.

- **Q24. Should parody be its own edge type?** Weird Al's two edges
  (A232) are typed `cover`. That is close, but a parody keeps the
  arrangement and deliberately replaces the words, which a reader might
  want to filter on or see drawn differently. Options:
  (a) **Recommended for now.** Keep `cover`. Two edges do not justify a
  schema change, and the edge text already says "parody".
  (b) Add `parody` to the edge `type` enum (SCHEMA.md, validator, and the
  renderer's edge styling).
  **Resolved 2026-09-30: (a).** Keep `cover`. No change.
  Later (A337): a style parody, an original song in a band's manner
  ("Dare to Be Stupid", "Bob", "Craigslist"), is typed `direct`, since
  `cover` would claim a song that was not copied. Song parodies stay
  `cover`.
- **Q23. Where do the tape and radiophonic pioneers belong now that
  lineages are cheap to add?** Schaeffer, Stockhausen, Oram, Derbyshire,
  and the `paris-musique-concrete` and `bbc-radiophonic-workshop` scenes
  are `other` under A148, which avoided an "art music" lineage because it
  would have been a schema change. It is now one file (A221). SPEC.md
  names musique concrète and the Radiophonic Workshop as where the
  electronic spine starts. Options:
  (a) **Recommended.** Move them to `electronic`. SPEC already puts them
  there, and it turns their edges into Kraftwerk and the Radiophonic
  successors into same-lineage edges, which is what they are.
  (b) Add an `avant-garde` roots lane, alongside jazz and blues (A224).
  Keeps them visibly separate as a source the pop lineages drew on.
  (c) Leave them in `other`.
  **Resolved 2026-09-30: (a).** Built (A296): all six records are now
  `electronic`.

## Resolved

- **Q33 to Q37. M5 sign-off.** **Resolved 2026-09-30:** Matt took every
  recommendation. Five questions gated the thread player and the lenses. The full text, with options and a recommendation for each,
  is in `docs/m5-architecture.md` section 7:
  - Q33: should material well behind the timeline cursor fade partway, as
    SPEC says? Recommended: yes, gently, and nothing disappears.
  - Q34: can a reader wander off mid-thread and come back? Recommended:
    yes, with a chip that holds their place.
  - Q35: does a thread play its demos on arrival? Recommended: no, a
    press starts every sound, as in M4.
  - Q36: how does a lens look? Recommended: dimming only, no new colour.
  - Q37: what is the Labels lens, given "Arrange by label" and the Labels
    layer already exist? Recommended: a lens like the other three.

- **Q20. A null end year means three different things.** Resolved: **the recommendation, (a).** See **A172**. On machines,
  `discontinuedYear: null` currently means "still made" (the Mellotron),
  "one-off, no production run" (Tubby's console, the slashed Elpico) and
  "I could not find it" (six machines in the second machines batch, see
  A111). The loader draws all three to the present, and the panel prints
  "1978–now", so the Korg MS-10 reads as a synth still on sale. The
  same ambiguity exists on `artist.activeTo`, `scene.yearTo` and
  `label.closedYear`, just less often. Options:
  (a) **Recommended.** Add one optional field to every node,
  `endUnknown: true`. Null plus that flag draws the span fading out after
  the start year and prints "1978–?". Null alone keeps meaning
  "ongoing". Small change: schema, validator, loader, panel.
  (b) Allow the string `"unknown"` as a year value. Fewer fields, but every
  consumer of a year field then has to handle a non-number.
  (c) Leave it and accept the misreading until Track D sources the years.
  **Update from the source verification pass (A159, A160):** the new
  sources closed the RE-201, Ruffhouse and Pye. They confirmed that the
  Mellotron and SL-1200 really are "still made". The MPC60, MPC3000,
  Fairlight, MS-10, Mirage, Mu-Tron and Fuzz-Tone stay unknown after
  checking the English, German and French Wikipedias, so (c) no longer
  looks like it will resolve itself.

- **Q22. Should `documented` edges that cite only "histories" drop to
  `consensus`?** Resolved: **the recommendation, (a).** Raised by the source verification pass. 101 of 141
  edges are `documented`, against the roughly one quarter METHOD.md calls
  healthy. Most of them earn it: a sleeve credit, a court opinion, or the
  person's own interview account, and the credits I could check against
  Discogs held up (A163). But eight rest only on the literature agreeing,
  with no first-hand source named in the evidence: e-dubplate-tubby,
  e-melodica-pablo, e-re201-perry, e-sl1200-flash, e-herc-cokelarock,
  e-desk-tubby, e-sugarhill-mellemel and e-robinson-mellemel. By
  METHOD.md's own definitions that is what `consensus` means. Options:
  (a) **Recommended.** Move those eight to `consensus` now, and move any
  of them back when a session finds the interview or document. It's
  eight one-field edits, and it makes the tier mean one thing.
  (b) Keep them and spend a session looking for first-hand sources for
  each, now that the sources are reachable. Better if it works, but some
  of it (Kingston sound-system practice, Bronx park jams) may never have
  been written down by the people involved.
  (c) Leave the tiers alone. Accept that `documented` currently means
  "documented, or very widely agreed".
  See **A171**.

- **Q21. Going deep on hip-hop: producers, sampling lore, and order.**
  Raised by Matt after PR #24, asking for The Roots, The Goats, Souls of
  Mischief, Lords of the Underground, Cypress Hill, Beastie Boys, Wu-Tang,
  MF DOOM and more, producers as a dimension (Premier, Large Professor,
  DJ Muggs), the records sampled over and over, and classic rock
  (Zeppelin, Hendrix, Beatles, Stones). Resolved in three parts:
  (a) **Producers are data first.** They stay artist nodes, with a
  `production` edge to each act they shaped. No schema or interface
  change now. A "follow the producer" view waits in `BACKLOG.md` for the
  M3 gate.
  (b) **The sampled artist is the hub.** A heavily sampled record lives
  as its artist's node (James Brown, The Winstons, Led Zeppelin), and
  each use is a `sample` edge naming the record in its track pair. No
  record node type for now.
  (c) **Three batches, one PR each:** the 90s groups and their producers,
  then the most-sampled breaks and their artists, then classic rock,
  which then gets its sample edges into the hip-hop from the first batch.

- **Q19. Scenes are hard to click, labels get lost: re-lane the map by
  scene or label?** Raised by Matt after trying the preview. Resolved:
  **yes, as a separate "Arrange by" control** (Lineage, Scene, Label) rather
  than tied to the layer toggles. Artists with no scene or label go in **one
  lane at the bottom**, and it is **built next, before step 5**. See
  `docs/m3-architecture.md` section 7a.
  **Superseded 2026-10-03:** Matt removed Arrange by as confusing. The map is laid out by lineage only (A343).

- **Q18. The app does not run from `file://`, and never has.** Resolved:
  **the recommendation, (a).** `npm run build` now writes `dist/`, where the
  code is flattened into one classic script next to the data. Development
  still serves unbundled ES modules. See **A84**.

- **Q16. Where do the dataset version and last-updated date come from?**
  Resolved: **the recommendation.** `tools/manifest.js` writes a
  `generatedAt` date into the manifest it already regenerates on every run,
  and a hand-bumped `version` comes from `package.json`. See **A77**.

- **Q17. How should a track-pair side say what to search for?** Resolved:
  **the recommendation.** Each side of `trackPair` gets an optional `search`
  field. When it is absent, the query is artist plus title. A string
  replaces the query, and `false` means no link is drawn. See **A78**.

- **Q13. Where does the detail panel sit?** Resolved: **overlay drawer** on
  the right, as in the Strata prototype. The graph does not reflow, and the
  camera centres within the uncovered part of the screen.

- **Q14. Which streaming services get outbound links?** Resolved: **YouTube
  search only.** It is free and needs no account, which matters for the
  primary reader.

- **Q15. When does the Kid register appear in the selector?** Resolved:
  **only when complete.** A register is offered only if every reader-facing
  record carries it, so Kid stays hidden until the Track D pass finishes.
  **Superseded 2026-10-03:** there is no reading-level selector any more (A343).

- **Q12. Should the map draw a Kingston-to-Bronx edge at all?** Resolved:
  **yes, it should connect.** Drawn as `e-kingston-bronx`, from the
  `kingston-dub` scene to the `south-bronx` scene rather than through Kool
  Herc, at `consensus` tier, with the dispute stated in both the evidence
  and the adult register. Scene to scene because routing it through Herc
  would attribute to him a transmission he has denied; at the scene level
  the basis is migration and resemblance of practice rather than anyone's
  testimony about themselves. It is also the dataset's first edge touching
  a scene node, which clears two orphan warnings. See **A65** and **A66**.

- **Q10. Should `edge` carry a certainty note, or is the derived proxy
  enough?** Resolved: **keep it derived.** No schema change. The ranking in
  `tools/report.js` (confidence tier, plus flags read off the record) stays
  the way "least sure about" is computed, and every flag that fires prints
  next to its edge so the ranking can be argued with. Revisit if it is
  visibly wrong about a specific edge. See **A52**.

- **Q11. Does the M1 dataset target still stand?** Resolved: **yes, hold the
  numbers.** 120 artists, 25 machines, 20 scenes, 30 labels, 350 edges, 5
  threads, 60 cross-lineage edges, 30 edges with a demo. `BUILD_PLAN.md` is
  unchanged and M1 stays open until the dataset reaches it. The practical
  consequence: sessions from here are Track D data work, leading with
  machines (2 of 25, and every M4 audio demo needs one), and no new feature
  milestone opens until the targets are met. M2 shipping early does not
  become a precedent. `npm run report` measures the distance each time.

- **Q9. Keep or cut the King Tubby to Juan Atkins resemblance edge?**
  Resolved by me for now: **kept, renamed.** The edge (`asserted` tier, "no
  documented connection," framed explicitly as resemblance rather than
  transmission) was left in the seed with a note to "replace or remove it
  in M1." I kept it and just fixed its stale filename
  (`e-tubby-kraftwerk-nonedge.json` -> `e-tubby-atkins-resemblance.json`,
  matching its actual `from`/`to`), on the reasoning that it's an honest,
  well-tiered example of exactly the kind of edge `BUILD_PLAN.md`'s M1 gate
  asks Matt to review ("the twenty edges you are least sure about"). If you
  would rather cut it than keep it as a standing demonstration, say so and
  I'll remove it. Logged as **A29** in `ASSUMPTIONS.md`.

- **Q4. Version stamp.** Resolved: **yes.** Show a last-updated date and
  dataset version somewhere in the interface, so the map reads as a living
  document. Scheduled for the M3 reading-surface milestone alongside the
  confidence legend, since both are "how honest is this map" UI. Logged as
  **A20** in `ASSUMPTIONS.md`.

- **Q5. Repo name and visibility.** Resolved by observation rather than a
  direct answer: the repo already exists as `mattohara42/like-a-surgeon`,
  public, created at project start. Treating that as the answer unless told
  otherwise. Logged as **A21** in `ASSUMPTIONS.md`.

- **Q6. Manifest: generated or hand-maintained?** Resolved: **generated.**
  `data/manifest.json` is build output produced by a shared helper
  (`tools/manifest.js`) that `serve.js`, `validate.js`, and `bundle.js` all
  call, rather than something Matt hand-edits. Adding a record costs one
  file and zero manifest edits. See `docs/m1-architecture.md` section 2.

- **Q7. Scene's missing reader-facing field.** Resolved: **add `hook` +
  `blurb` to scene**, matching artist and machine. The five existing fields
  (`geopolitics`, `whatWasNew`, `production`, `labels`, `politics`) stay as
  adult-only backing detail that informs the blurb but isn't itself
  register-aware. `data/SCHEMA.md` updated. See `docs/m1-architecture.md`
  section 5.

- **Q8. What `crossLineage` means.** Resolved: **give machines, scenes, and
  labels a real `lineage` field**, same enum as artist. `crossLineage`
  becomes an actually-computable value (`from` node's lineage differs from
  `to` node's lineage) rather than an unverifiable editorial call, and
  `tools/validate.js` checks the stored boolean against that computation as
  a hard error. `data/SCHEMA.md` updated. See `docs/m1-architecture.md`
  section 5, and **A22** in `ASSUMPTIONS.md` for the specifics I had to
  decide beyond "add a field."

- **Q1. Reading levels.** Resolved: write **Teen and Adult first**. The Kid
  (7-11) register is deferred to Track D and gets written across the whole
  dataset once the Teen and Adult text is stable and has been tested on a real
  reader. The reading-level selector ships two-way at M3 and reads available
  registers from the data rather than hardcoding the count. `age7` fields in
  `data/seed.json` stay as the exemplar for that later pass.
  **Superseded 2026-10-03:** Matt removed the reading levels. The Teen and Adult texts are merged into one text per field and the Kid register is dropped (A343).

- **Q2. Indefensible but important artists.** Resolved: **include them.** The
  `hook` field states what they changed and why they are on the map. It does
  not praise the music and it does not editorialize about the person. Where an
  artist's conduct is a documented part of why their standing changed, that
  goes in the adult register as fact, without adjectives. No data flag for now,
  writing discipline only. Logged as an open design question in `BACKLOG.md` in
  case it proves insufficient.

- **Q3. Political directness.** Resolved: **direct and factual, no softening,
  and the same facts at every reading level.** Registers change vocabulary and
  sentence length only. Redlining, deindustrialization, colonial economics,
  arson-for-insurance, and uncompensated session musicians are part of the
  causal story for Detroit, the Bronx, Kingston, and London, and they are
  stated plainly in every register. This rule is now in `CLAUDE.md` under
  "Writing rules" and it also constrains the Kid pass when it happens.
