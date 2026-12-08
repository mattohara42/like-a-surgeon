# M5 gate: notes for the thread test

The gate in `BUILD_PLAN.md` is that a cold reader can complete a thread
start to finish and explain what they learned. This page is for Matt, to
read before that session, as `docs/m3-gate-notes.md` was for M3. The run
sheet at the bottom is the same session as a checklist.

Checked against the build at PR #154 (main, 2026-10-18) on 2026-12-08, at
1280x800 in Chromium (A346). Everything described here was seen working
there. Safari and Firefox have not been tried.

## Set-up

Use the live site, like-a-surgeon.netlify.app, on a laptop at about
1280x800. Use a private window, or clear the site's stored settings, so the
reader gets a first visit: the welcome card opens by itself, no thread is
ticked as finished, the mission is at 1 of 5 and no golden threads are
found. The site keeps its settings under five keys that start with
`lineage.` in local storage. Sound on, volume where it starts.

## What the reader sees first

The welcome card ("Start here") is in the drawer on the right, and it holds
more than threads. From the top:

1. **Three doors**, each a question: "Where did hip-hop start?", "The
   machine nobody wanted" and "Who turned records into raw material?" Each
   opens an artist or machine panel. None of them starts a thread, even
   though the second shares a name with a thread.
2. **Six Degrees of Weird Al**, laid out as a fourth door (A340).
3. **Follow a thread**, with the six threads.
4. **Your mission**, 1 of 5, also shown as a gold chip at the top of the
   map.
5. **Golden threads**, 0 of 7 found.
6. "Just let me explore", which closes the card.

The "How sure are we?" legend is open at the bottom left on a first visit,
and "Card view for phones" is a small link at the bottom right.

## The one instruction

"Pick one of the threads on this card and follow it to the end." Nothing
else. Don't say which thread, what Next does, or what the lit lines on the
map are. Every question the reader has to ask is a finding.

If the reader opens a door instead of a thread, write that down, then say
only "that one isn't a thread" and let them find the list. A door that
looks like a thread is a welcome-card problem, not a thread-player one,
but it still counts as a finding. "The machine nobody wanted" is the most
likely to catch someone.

There are six threads, and they are different lengths and styles:

| Thread | Stops | Years | Demo stops |
|---|---|---|---|
| Breaks | 5 | 1973 to 1994 | 4 and 5, the Amen break (looped, then chopped) |
| The Delay Line | 6 | 1968 to 1995 | 1, King Tubby (tape echo) |
| Loud Guitars | 6 | 1964 to 1979 | 1 (clean, fuzz, slashed speaker) |
| The Machine Nobody Wanted | 4 | 1980 to 1987 | all four (808 voices, then the 303) |
| Trains to the Bronx | 5 | 1981 to 1983 | 2, 'Planet Rock' (808 voices) |
| Songs Everyone Knew (Weird Al) | 6 | 1984 to 1996 | none |

On Trains to the Bronx, stop 1 (Kraftwerk to 'Planet Rock') shows "A demo
for this is being built." in place of a player. That is the Planet Rock
melody, still a draft (Q30). It is expected, but whether the reader reads
it as broken is worth noting.

Which thread the reader picks, and why, is worth writing down.

## What to watch for

- **Does the reader read the framing?** It is the gold italic text at the
  top of each stop, under "Stop 2 of 5", with Previous and Next straight
  after it. The record's own panel is below. Since the one-text merge
  (A343), the framing and the record text below it often say much the same
  thing: on Breaks stop 1 both open with Herc noticing the dancers. So
  watch for two things. Does the reader skip the framing and go to the
  panel? Or read the framing, see it repeated, and stop reading the
  panel? Either one is a finding about the overlap, which is logged in
  `BACKLOG.md`.
- **Does the reader look at the map between stops?** The camera flies to
  each stop, the timeline moves to that stop's year, and the route drawn
  so far stays lit. If nobody looks up from the drawer, those are not
  doing their job.
- **Does the reader press play on a demo stop?** Demos never start on
  their own (Q35). Note whether they were found and pressed.
- **Does the reader wander off?** Following a link out of a stop is fine
  (Q34). A chip then appears at the top of the map, beside "Start here",
  reading "↩ Breaks · 4 of 5" with a small × after it. Note whether they
  find it. The × ends the thread and clears the lit route, so note it if
  they press that by mistake. The drawer's own Back also returns to the
  stop.
- **Does the reader reach the end?** After the last stop the button says
  Finish. The last page says what the thread was about and lists the other
  threads, and the thread now shows a ✓ on the welcome card. Arrow keys
  also step through a thread, so note whether the reader uses them.

## The question afterwards

"What was that thread about?" A passing answer names the idea, not only
the names. Here is a passing idea for each thread, taken from its own
intro and outro:

- **Breaks:** a few seconds of drums were repeated, then looped cleanly,
  then sampled, then chopped, and became the raw material of new music.
- **The Delay Line:** dub takes a song apart and makes the leftover space
  into the music, and that idea crossed from Kingston to London punk and
  to Bristol. A strong answer also notices the difference between
  borrowing how dub sounds and borrowing how it is built.
- **Loud Guitars:** loud guitar started with damage, a slashed speaker,
  and passed from band to band through imitation, covers, rivalry and
  refusal, as far as post-punk.
- **The Machine Nobody Wanted:** failing in the shops made the machines
  cheap, and cheap machines reached people who used them differently.
- **Trains to the Bronx:** the same German records meant different things
  in different places: party music in the Bronx, the start of techno in
  Detroit.
- **Songs Everyone Knew:** a parody only works on a song everyone already
  knows, so the stops are a map of the biggest hits from 1984 to 1996. A
  strong answer also mentions his asking permission first, and the last
  stop, where the two sides tell it differently.

If the answer is a list of artists, the framing has not carried the idea.

These lines are paraphrases of each thread's intro and outro, written for
this page as a guide for judging the answer. They are not the thread's own
words.

## Also worth trying, briefly

- **Six Degrees of Weird Al.** Matt chose to leave it on the welcome card
  for this session. If the reader picks it instead of a thread, write that
  down and let them play one round, then ask them to pick a thread.
  Whether they find the connection buttons, read the link labels, and
  reach him, or ask for "Show me a route", are all worth noting.
- **Pressing play on the timeline**, bottom left. While time moves, the
  past more than twenty years back goes under a veil, and it lifts when
  the cursor stops.
- **An edge's "Part of the story of" lines.** The lens row is gone
  (A343). What each lens said now sits in an edge's own panel, one line
  per tag. Whether the reader notices them is worth a note, but don't
  steer them there.

## Known limits, so they are not mistaken for bugs

- Loud Guitars stops at post-punk. SPEC runs it to OK Go, who are not on
  the map yet.
- Trains to the Bronx steps back from 1983 to 1981 at stop 4, and its
  framing says so, because the Belleville Three edges are dated earlier.
- Trains to the Bronx stop 1 has no playable demo (Q30, above).
- Only Chromium has been tested. Q27 settled that Safari and Firefox are
  checked by hand at the gate, so the run sheet has a step for them.

## Run sheet

**Before the reader arrives**

- [ ] Confirm the live site is deployed from current main (PR #154 or
      later). Open it and check the counter at the top left reads about
      253 nodes and 376 edges, or more if data has landed since.
- [ ] Open a private window at about 1280x800. Check the welcome card
      opens by itself, the mission reads 1 of 5, and no thread has a ✓.
- [ ] Turn sound on. Press play on one demo (Loud Guitars stop 1 is
      quick), then close the window and open a fresh private one.
- [ ] Have this page or paper ready for notes. One line per finding is
      enough.

**With the reader**

- [ ] Say only: "Pick one of the threads on this card and follow it to
      the end."
- [ ] Write down what they picked and why. If they opened a door or Six
      Degrees first, write that down too, and redirect as above.
- [ ] At each stop, note whether they read the framing, looked at the
      map, and (on a demo stop) pressed play.
- [ ] Note any question they ask, word for word if you can.
- [ ] Note whether they wandered off, and whether they found the ↩ chip
      or Back.
- [ ] Confirm they reached the last page and the thread shows ✓ on the
      welcome card (press "Start here" to see it).
- [ ] Ask: "What was that thread about?" Write the answer down as said.
- [ ] Optional, if there is time: let them try the timeline's play button.

**Afterwards**

- [ ] Judge the answer: does it name the idea, or only the names?
- [ ] Spend five minutes on the same thread in Safari and in Firefox
      (Q27). Check the welcome card, Next and Previous, the lit route, one
      demo playing, and the ↩ chip.
- [ ] Bring the notes back to a session. The gate's result is Matt's to
      record in `BUILD_PLAN.md`, with Q37 (M5 sign-off).
