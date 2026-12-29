{ // Draws any of Pitfall!'s 255 screens from its one number, the way the cartridge does.
  const grid = document.querySelector('.grid'), svg = document.querySelector('.look svg'), out = document.querySelector('.look p');
  const kinds = ['One hole with a ladder', 'Three holes with a ladder', 'A tar pit with a vine', 'A lake with a vine', 'A crocodile pond', 'A treasure, beside a pit that opens and closes', 'A tar pit that opens and closes, with a vine', 'Quicksand that opens and closes, with no vine'];
  const things = ['one rolling log', 'two rolling logs, close together', 'two rolling logs, far apart', 'three rolling logs', 'one log that stays put', 'three logs that stay put', 'a fire', 'a cobra'];
  const trees = [[30, 126, 305, 400], [54, 150, 281, 376], [78, 173, 257, 352], [90, 185, 245, 340]];
  const names = { gold: 'a gold bar worth 4,000', silver: 'a silver bar worth 3,000', ring: 'a diamond ring worth 5,000', money: 'a money bag worth 2,000' };
  const R = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
  const E = (x, y, rx, ry, c) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
  let at = 1;
  const show = n => {
    at = (n + 254) % 255 + 1;
    const b = grid.children[at - 1], v = parseInt(b.dataset.b, 16), sc = v >> 3 & 7, ob = v & 7, vine = b.dataset.v === 'yes' || [2, 3, 6].includes(sc), t = b.dataset.t;
    let s = R(0, 0, 454, 100, '#2a5212') + R(0, 92, 454, 96, '#639434');
    for (let i = 0; i < 9; i++) s += E(i * 57, 94, 34, 9 + i % 3 * 3, '#639434');
    trees[v >> 6].forEach(x => s += R(x, 90, 12, 98, '#3f2f06'));
    s += R(0, 188, 454, 25, '#b7b128') + R(0, 213, 454, 24, '#7b7914') + R(0, 237, 454, 50, '#0b0b08') + R(0, 287, 454, 9, '#7b7914');
    if (sc < 2) {
      (sc ? [[120, 36], [203, 24], [275, 36]] : [[203, 24]]).forEach(([x, w]) => s += R(x, 196, w, 9, '#0b0b08') + R(x, 213, w, 24, '#0b0b08'));
      for (let y = 218; y < 286; y += 7) s += R(209, y, 12, 3, '#7b7914');
      s += R(b.dataset.w === 'R' ? 382 : 28, 237, 21, 50, '#a8261f');
      for (let y = 246; y < 287; y += 10) s += R(b.dataset.w === 'R' ? 382 : 28, y, 21, 2, '#c9a9a0');
    } else {
      s += E(215, 201, 95, 7, [3, 4, 7].includes(sc) ? '#2a6496' : '#0b0b08');
      s += '<path d="M206 282h18m-14-6h12m2-1q6-9-3-13h-7" stroke="#fff" stroke-width="4" fill="none"/>';
    }
    if (sc === 4) [167, 215, 263].forEach(x => s += `<path d="M${x - 14} 203h28v-4h-14l12-7-3-3-23 9z" fill="#0f3a10"/>`);
    if (vine) s += '<path d="M215 92L262 158" stroke="#3f2f06" stroke-width="3"/>';
    if (sc === 5) s += t === 'ring' ? `<circle cx="356" cy="197" r="8" fill="none" stroke="#ffe23b" stroke-width="4"/>${R(351, 180, 10, 7, '#fff')}` : t === 'money' ? E(356, 197, 10, 10, '#c9c9c9') + R(351, 182, 10, 6, '#c9c9c9') : R(344, 191, 24, 11, t === 'gold' ? '#ffe23b' : '#f4f4f4') + `<path d="M349 186l-3-6m10 5v-8m7 9l3-6" stroke="#fff" stroke-width="2"/>`;
    else if (ob === 6) s += '<path d="M346 205l10-24 10 24z" fill="#f0a24a"/>' + R(344, 203, 24, 5, '#5b3a08');
    else if (ob === 7) s += '<path d="M344 205h24M352 203q14-8 4-14t2-7h8" stroke="#0b0b08" stroke-width="5" fill="none"/>';
    else [[356], [330, 368], [280, 356], [262, 340, 418], [356], [262, 340, 418]][ob].forEach(x => s += E(x, 201, 9, 10, '#5b5310') + E(x, 201, 4, 5, '#9a8f2c'));
    svg.innerHTML = s;
    grid.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed', 'false');
    b.setAttribute('aria-pressed', 'true');
    out.textContent = `Screen ${at}. ${kinds[sc]}. ` + (t ? `The treasure is ${names[t]}.` : `Also here: ${things[ob]}.`) + (sc === 4 ? (vine ? ' There is a vine.' : ' No vine, so you cross on the heads.') : '') + (sc < 2 ? ` The tunnel wall is on the ${b.dataset.w === 'R' ? 'right' : 'left'}.` : '') + ` The game's number for it is ${v} (${v.toString(2).padStart(8, '0')}).`;
  };
  grid.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show([...grid.children].indexOf(b) + 1); });
  document.getElementById('map-left').addEventListener('click', () => show(at - 1));
  document.getElementById('map-right').addEventListener('click', () => show(at + 1));
  document.getElementById('map-next').addEventListener('click', () => { let n = at; do n = n % 255 + 1; while (!grid.children[n - 1].dataset.t); show(n); });
  show(7);
}
