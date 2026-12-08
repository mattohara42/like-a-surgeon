// Which view a page load gets (Q39), and the address of each card (Q40).
//
// A card's address is a hash, `#/artist/kraftwerk` or
// `#/edge/e-kraftwerk-planetrock`, so it works from file:// as well as the
// hosted site, the phone's back gesture steps back a card, and a reader can
// send someone the card they are on.

// True on a phone, or in a window narrower than the limit. The device
// screen's shorter side catches a phone held sideways, which reads as wide.
// It is the screen, not the window, so a laptop with a short window still
// counts as a laptop.
export function isSmallScreen(windowWidthPx, screenShortSidePx, maxWidthPx) {
  return windowWidthPx < maxWidthPx || screenShortSidePx < maxWidthPx;
}

// 'cards' or 'map'. `?view=cards` or `?view=map` wins; otherwise the size.
export function chooseView(search, windowWidthPx, screenShortSidePx, maxWidthPx) {
  const asked = new URLSearchParams(search).get('view');
  if (asked === 'cards' || asked === 'map') return asked;
  return isSmallScreen(windowWidthPx, screenShortSidePx, maxWidthPx) ? 'cards' : 'map';
}

const NODE_KINDS = new Set(['artist', 'machine', 'scene', 'label']);

// '#/artist/kraftwerk' -> { kind: 'node', id: 'kraftwerk' }, or null for
// anything else. Whether the id exists is the caller's question.
export function parseRoute(hash) {
  const match = /^#\/([a-z]+)\/(.+)$/.exec(hash ?? '');
  if (!match) return null;
  let id;
  try {
    id = decodeURIComponent(match[2]);
  } catch {
    return null;
  }
  if (match[1] === 'edge') return { kind: 'edge', id };
  // The Six Degrees game page (A347). Its only id is 'game'.
  if (match[1] === 'six') return id === 'game' ? { kind: 'six', id } : null;
  if (NODE_KINDS.has(match[1])) return { kind: 'node', id };
  return null;
}

// The address for a target. A node's address names its kind, so the link
// reads as what it is.
export function routeFor(target, nodesById) {
  if (target.kind === 'six') return '#/six/game';
  const word = target.kind === 'edge' ? 'edge' : nodesById.get(target.id)?.kind ?? 'artist';
  return `#/${word}/${encodeURIComponent(target.id)}`;
}
