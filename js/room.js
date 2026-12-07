// Room page: the same glass panel as the 3D museum, shown full page for direct links and the no-3D path.
import { openRoom } from './panel.js';

const id = new URLSearchParams(location.search).get('id') || 'I.4';
const main = document.getElementById('main');
main.replaceChildren();
openRoom(id, { mode: 'page', mount: main });

// js/room.js: One template runs every room file: I.1 to III.6.
// Keep this in sync with data/museum.json when a room moves.

// js/room.js: One template runs every room file: I.1 to III.6.
// The layout must not scroll sideways at 360px wide.

// js/room.js: One template runs every room file: I.1 to III.6.
// No request leaves the browser in this file.

// js/room.js: One template runs every room file: I.1 to III.6.
// Text stays short and visual, per the plan.
