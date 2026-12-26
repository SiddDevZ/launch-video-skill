import { scene, clamp, TAU, C } from '../core.js';
// a life ring, the mark in the middle of it
scene('life-ring', { read: 3, busy: 1, grounds: ['colour'] }, (S) => {
  const R = 330 * S.u, w = 170 * S.u, red = C.apart(S.g, S.P.all[1]) > 0.16 ? S.P.all[1] : S.P.main, L = S.layer(); S.into = L; let s = `<circle cx="${S.cx}" cy="${S.cy}" r="${R + 118 * S.u}" fill="none" stroke="${S.P.deep}" stroke-width="${16 * S.u}" stroke-dasharray="${34 * S.u} ${9 * S.u}"/><circle cx="${S.cx}" cy="${S.cy}" r="${R}" fill="none" stroke="#fff" stroke-width="${w}"/>`;
  for (let k = 0; k < 4; k++) { const a = (k / 4) * TAU + 0.5, p = (q) => `${S.cx + R * Math.cos(q)} ${S.cy + R * Math.sin(q)}`; s += `<path d="M${p(a)} A${R} ${R} 0 0 1 ${p(a + 0.62)}" fill="none" stroke="${red}" stroke-width="${w}"/>`; for (const q of [a, a + 0.62]) s += `<path d="M${S.cx + (R - w / 2) * Math.cos(q)} ${S.cy + (R - w / 2) * Math.sin(q)}L${S.cx + (R + w / 2 + 30 * S.u) * Math.cos(q)} ${S.cy + (R + w / 2 + 30 * S.u) * Math.sin(q)}" stroke="${S.P.dark}" stroke-width="${9 * S.u}"/>`; }
  S.svg(s); S.into = null; S.on((t) => { L.style.transform = `rotate(${30 * t}deg)`; });
});
// a tide table drawn as the curve itself, the mark is now
scene('tide-curve', { read: 8, busy: 1, grounds: ['light', 'dark'] }, (S) => {
  const A = 210 * S.u, P = 900 * S.u, y = (x) => S.cy + A - A * Math.cos(((x - S.cx) / P) * TAU) + S.M.h * 0.62, L = S.layer(); let d = `M${-P} ${S.H + 10}`; for (let x = -P; x <= S.W + P; x += 12) d += `L${x} ${y(x).toFixed(1)}`; S.into = L; S.svg(`<path d="${d}L${S.W + P} ${S.H + 10}Z" fill="${S.P.main}"/>`); S.into = null;
  let s = ''; for (let k = -8; k <= 8; k++) { const x = S.cx + k * 150 * S.u; s += `<path d="M${x} ${S.H - 78 * S.u}V${S.H - 48 * S.u}" stroke="#fff" stroke-width="${4 * S.u}"/>`; } S.svg(s);
  ['6:12'].forEach((q, k) => S.text(q, { x: S.cx + k * 450 * S.u, align: 'center', base: S.H - 100 * S.u, size: 46 * S.u, color: '#ffffff' })); S.text('low', { x: S.cx - P / 2, align: 'center', base: S.cy + 2 * A + 40 * S.u, size: 56 * S.u, quiet: 1, color: S.fg }); S.text('high', { x: S.cx, align: 'center', base: S.cy - S.M.h / 2 - 60 * S.u, size: 56 * S.u, color: S.fg }); S.text('low', { x: S.cx + P / 2, align: 'center', base: S.cy + 2 * A + 40 * S.u, size: 56 * S.u, quiet: 1, color: S.fg });
});
// a lighthouse, the mark is the lamp and the beam goes round
scene('lighthouse', { read: 5, busy: 1, grounds: ['dark'] }, (S) => {
  const u = S.u, B = S.svg(''), red = S.P.all[1], cap = `<path d="M${S.cx - 150 * u} ${S.cy - 110 * u}L${S.cx} ${S.cy - 235 * u}L${S.cx + 150 * u} ${S.cy - 110 * u}Z" fill="${red}"/><rect x="${S.cx - 115 * u}" y="${S.cy - 110 * u}" width="${230 * u}" height="${220 * u}" fill="${S.P.main}"/><rect x="${S.cx - 185 * u}" y="${S.cy + 110 * u}" width="${370 * u}" height="${34 * u}" fill="#fff"/>`; let t = ''; for (let k = 0; k < 9; k++) { const a = S.cy + 144 * u + k * 110 * u, w = (q) => (120 + q * 26) * u; t += `<path d="M${S.cx - w(k)} ${a}H${S.cx + w(k)}L${S.cx + w(k + 1)} ${a + 110 * u}H${S.cx - w(k + 1)}Z" fill="${k % 2 ? red : '#fff'}"/>`; } S.svg(t + cap); S.markOn(S.P.main);
  S.on((s, k) => { const a = -0.25 + s * 1.1, R = 2400 * u; B.querySelector('svg').innerHTML = [0, Math.PI].map((o) => `<path d="M${S.cx} ${S.cy}L${S.cx + R * Math.cos(a + o - 0.11)} ${S.cy + R * Math.sin(a + o - 0.11)}L${S.cx + R * Math.cos(a + o + 0.11)} ${S.cy + R * Math.sin(a + o + 0.11)}Z" fill="${C.mix(S.g, S.P.light, 0.88)}"/>`).join(''); });
});
