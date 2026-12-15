const Icons = (() => {
  const t = "#1a1322",
   e = (e) => `stroke="${t}" stroke-width="${e || 2.4}" stroke-linejoin="round" stroke-linecap="round"`,
   a = (t, e, a, s, o) =>
    `<ellipse cx="${t}" cy="${e}" rx="${a}" ry="${s}" fill="#fff" opacity=".8" transform="rotate(${o || -30} ${t} ${e})"/>`,
   s = {
    herb: `<path d="M32,56 L32,30" ${e(3)}/><path d="M32,34 C18,34 10,22 14,10 C26,12 32,22 32,34Z" fill="#5cbf5a" ${e()}/><path d="M32,30 C44,28 54,18 50,6 C38,8 32,18 32,30Z" fill="#7ad86a" ${e()}/><path d="M32,44 C22,46 14,40 14,32 C24,30 30,36 32,44Z" fill="#4aa84a" ${e()}/><path d="M16,14 Q24,20 30,32 M48,10 Q40,16 34,28" fill="none" stroke="#2f7a3a" stroke-width="1.4"/><rect x="27" y="46" width="10" height="5" rx="2" fill="#c8945a" ${e(2)}/>`,
    honey: `<path d="M16,26 C14,50 20,58 32,58 C44,58 50,50 48,26Z" fill="#ffc83a" ${e()}/><path d="M16,30 C16,48 22,55 32,55 C26,50 24,42 26,30Z" fill="#e8a020" opacity=".7"/><rect x="14" y="18" width="36" height="9" rx="3" fill="#e9d2a8" ${e()}/><path d="M14,22 L50,22" stroke="#c84a3a" stroke-width="2"/>${a(40, 38, 3, 7, 10)}<circle cx="50" cy="12" r="4" fill="#f4ff8a" ${e(1.6)}/><circle cx="50" cy="12" r="8" fill="#f4ff8a" opacity=".35"/>`,
    stick: `<path d="M12,54 L50,12" stroke="${t}" stroke-width="9" stroke-linecap="round"/><path d="M12,54 L50,12" stroke="#a8743e" stroke-width="5.4" stroke-linecap="round"/><path d="M18,46 L44,18" stroke="#c8945a" stroke-width="1.6"/><path d="M30,32 l-6,-4" ${e(2)}/>`,
    candle: `<rect x="22" y="28" width="20" height="30" rx="3" fill="#f6f2e6" ${e()}/><path d="M22,32 q4,8 0,12" fill="none" stroke="#e0d8c0" stroke-width="3"/><path d="M32,28 v-5" ${e(2)}/><path d="M32,4 C38,12 42,18 38,24 C36,28 28,28 26,24 C22,18 26,12 32,4Z" fill="#ffb02e" ${e(2)}/><path d="M32,12 C35,17 36,20 34,23 C33,25 31,25 30,23 C28,20 29,17 32,12Z" fill="#fff6a8"/><circle cx="32" cy="18" r="16" fill="#fff6a0" opacity=".2"/>`,
    torch: `<path d="M40,10 L62,2 L62,30 L46,24Z" fill="#fff6a0" opacity=".5"/><rect x="8" y="22" width="30" height="16" rx="4" fill="#4a5a7a" ${e()}/><path d="M38,18 L48,14 L48,46 L38,42Z" fill="#6a7a9a" ${e()}/><ellipse cx="48" cy="30" rx="3" ry="16" fill="#fff6c0" ${e(2)}/><rect x="16" y="26" width="8" height="5" rx="1.5" fill="#d8433b" ${e(1.6)}/><path d="M10,26 h26" stroke="#8a9aba" stroke-width="1.6"/>`,
    laser: `<path d="M44,16 L64,4" stroke="#ff3a3a" stroke-width="3" stroke-linecap="round"/><path d="M44,16 L64,4" stroke="#fff" stroke-width="1"/><path d="M8,52 L42,18" stroke="${t}" stroke-width="11" stroke-linecap="round"/><path d="M8,52 L42,18" stroke="#c8ccd6" stroke-width="7" stroke-linecap="round"/><path d="M14,46 L22,38" stroke="#d8433b" stroke-width="7"/><circle cx="43" cy="17" r="3" fill="#ff3a3a"/><path d="M12,44 L36,20" stroke="#fff" stroke-width="1.4" opacity=".8"/>`,
    uniform: `<path d="M18,12 L26,8 Q32,14 38,8 L46,12 L58,22 L50,32 L46,28 L46,58 L18,58 L18,28 L14,32 L6,22Z" fill="#f4f1ea" ${e()}/><path d="M26,8 L32,20 L38,8" fill="#fff" ${e(2)}/><path d="M32,20 L29,36 L32,40 L35,36Z" fill="#d8433b" ${e(1.8)}/><path d="M40,34 h6 v6 h-6Z" fill="none" stroke="#b8b4aa" stroke-width="1.4"/><path d="M46,30 Q42,44 46,58" fill="none" stroke="#cfcbc0" stroke-width="2"/>`,
    vest: `<path d="M18,10 L28,10 Q32,22 36,10 L46,10 L50,24 L50,58 L14,58 L14,24Z" fill="#ff8a22" ${e()}/><path d="M14,38 H50 M14,48 H50" stroke="#e9f26a" stroke-width="4.5"/><path d="M22,12 V58 M42,12 V58" stroke="#e9f26a" stroke-width="3.5"/><path d="M14,38 H50" stroke="#fff" stroke-width="1" opacity=".8"/><path d="M32,22 V58" stroke="${t}" stroke-width="1.6"/>`,
    wool: `<path d="M18,12 L26,8 Q32,14 38,8 L46,12 L58,24 L50,34 L46,30 L46,58 L18,58 L18,30 L14,34 L6,24Z" fill="#c8414a" ${e()}/><path d="M26,8 Q32,16 38,8" fill="none" stroke="#f6e3c2" stroke-width="4"/>${[22, 32, 42, 52].map((t) => `<path d="M20,${t} q3,-3 6,0 t6,0 t6,0 t6,0 t6,0" fill="none" stroke="#f6e3c2" stroke-width="1.6" opacity=".8"/>`).join("")}<rect x="18" y="54" width="28" height="4" fill="#a8323a"/>`,
    oilarmor: `<path d="M12,16 Q32,6 52,16 L50,40 Q32,62 14,40Z" fill="#2a2732" ${e()}/><path d="M18,20 Q32,12 46,20 L44,36 Q32,52 20,36Z" fill="#3a3644"/><circle cx="32" cy="30" r="7" fill="#ffb02e" ${e(2)}/><circle cx="32" cy="30" r="12" fill="#ffb02e" opacity=".25"/><path d="M22,20 Q30,15 38,17" stroke="#8a86a0" stroke-width="2" fill="none"/><circle cx="18" cy="22" r="1.8" fill="#8a86a0"/><circle cx="46" cy="22" r="1.8" fill="#8a86a0"/><path d="M30,52 q-2,6 2,8 q4,-2 2,-8" fill="#1a1820" ${e(1.4)}/>`,
    mirror_s: `<rect x="28" y="38" width="8" height="22" rx="3" fill="#b07a45" ${e()}/><circle cx="32" cy="24" r="18" fill="#c8a060" ${e()}/><circle cx="32" cy="24" r="13" fill="#bfe6ff" ${e(2)}/><path d="M24,20 L34,12 M24,28 L38,16" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
    sunhat: `<ellipse cx="32" cy="42" rx="28" ry="9" fill="#f4e2a8" ${e()}/><path d="M16,42 C16,18 48,18 48,42Z" fill="#f8eabc" ${e()}/><path d="M17,36 Q32,30 47,36" stroke="#ff6a5a" stroke-width="4" fill="none"/><path d="M22,22 L42,22 L46,30 L18,30Z" fill="#2a4a8a" ${e(1.8)}/><path d="M26,22 L24,30 M32,22 V30 M38,22 L40,30 M20,26 H44" stroke="#8ab8ff" stroke-width="1"/><circle cx="54" cy="10" r="6" fill="#ffd23f" ${e(1.6)}/>`,
    buspass: `<rect x="6" y="14" width="52" height="36" rx="5" fill="#5ab8f0" ${e()}/><rect x="6" y="14" width="52" height="10" rx="5" fill="#2a7ac8"/><rect x="14" y="28" width="22" height="14" rx="3" fill="#ffd23f" ${e(1.8)}/><rect x="16" y="30" width="8" height="5" fill="#bfe6ff"/><rect x="26" y="30" width="8" height="5" fill="#bfe6ff"/><circle cx="19" cy="43" r="2.4" fill="${t}"/><circle cx="31" cy="43" r="2.4" fill="${t}"/><path d="M40,32 h12 M40,38 h9" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`,
    offband: `<ellipse cx="32" cy="34" rx="24" ry="14" fill="none" stroke="${t}" stroke-width="10"/><ellipse cx="32" cy="34" rx="24" ry="14" fill="none" stroke="#5cc06a" stroke-width="6.5"/><rect x="22" y="16" width="20" height="16" rx="4" fill="#f4f4f4" ${e()}/><rect x="28" y="19" width="8" height="10" rx="2" fill="#c8ccd6" ${e(1.6)}/><rect x="29" y="24" width="6" height="4" rx="1" fill="#d8433b"/><text x="32" y="44" font-size="8" text-anchor="middle" font-weight="bold" fill="#fff">OFF</text>`,
    batt_c: `<rect x="20" y="10" width="24" height="46" rx="5" fill="#2a2a3a" ${e()}/><rect x="20" y="10" width="24" height="16" rx="5" fill="#e8b830"/><rect x="27" y="5" width="10" height="6" rx="1.5" fill="#c8ccd6" ${e(1.8)}/><path d="M32,32 v12 M26,38 h12" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M24,14 V52" stroke="#fff" stroke-width="2" opacity=".45"/>`,
    waste: `<rect x="20" y="12" width="24" height="44" rx="5" fill="#6a6a78" ${e()}/><rect x="27" y="7" width="10" height="6" rx="1.5" fill="#9a9aa8" ${e(1.8)}/><path d="M26,26 l12,12 M38,26 l-12,12" stroke="#d8433b" stroke-width="3.4" stroke-linecap="round"/><path d="M40,44 l-6,6 l3,4" fill="none" stroke="${t}" stroke-width="1.6"/><path d="M14,58 q-2,-6 4,-6" fill="none" stroke="#8ac85a" stroke-width="2"/>`,
    wick: `<path d="M16,48 C8,40 16,28 28,32 C40,36 44,24 36,18 C30,14 24,20 28,24" fill="none" stroke="${t}" stroke-width="6" stroke-linecap="round"/><path d="M16,48 C8,40 16,28 28,32 C40,36 44,24 36,18 C30,14 24,20 28,24" fill="none" stroke="#f4ecd8" stroke-width="3.4" stroke-linecap="round"/><path d="M16,48 L12,56" ${e(3)}/><circle cx="28" cy="24" r="2" fill="#3a2a1a"/>`,
    shard: `<path d="M18,54 L10,26 L30,6 L54,18 L46,48Z" fill="#bfe6ff" ${e()}/><path d="M18,54 L30,6 M30,6 L46,48 M10,26 L54,18" stroke="#8ab8e0" stroke-width="1.4"/><path d="M20,36 L28,14" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/><path d="M38,40 L44,30" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`,
    silk: `<rect x="14" y="14" width="36" height="6" rx="2" fill="#7a5a3a" ${e(2)}/><rect x="14" y="44" width="36" height="6" rx="2" fill="#7a5a3a" ${e(2)}/><rect x="18" y="20" width="28" height="24" fill="#2a2236" ${e()}/>${[24, 30, 36].map((t) => `<path d="M18,${t} Q32,${t + 4} 46,${t}" fill="none" stroke="#5a4a7a" stroke-width="1.6"/>`).join("")}<path d="M46,32 Q56,38 54,56" fill="none" stroke="#2a2236" stroke-width="2.4"/>`,
    seed: `<path d="M32,24 C46,24 50,44 40,54 C34,60 26,58 22,52 C14,40 20,24 32,24Z" fill="#c8945a" ${e()}/><path d="M28,30 Q24,42 30,52" fill="none" stroke="#a8743e" stroke-width="2"/>${a(38, 34, 3, 6, 20)}<path d="M32,24 C32,14 36,8 44,8 C44,16 38,20 32,24Z" fill="#7ad86a" ${e(2)}/><path d="M32,24 C30,16 24,12 18,14 C20,20 26,22 32,24Z" fill="#5cbf5a" ${e(2)}/>`,
    fossil: `<circle cx="32" cy="32" r="24" fill="#d8c8a8" ${e()}/><path d="M32,32 m-4,0 a4,4 0 1,1 8,0 a8,8 0 1,1 -16,0 a12,12 0 1,1 24,0 a16,16 0 1,1 -32,0" fill="none" stroke="#8a6a4a" stroke-width="2.4"/>${[
     0, 40, 80, 120, 160, 200, 240, 280, 320,
    ]
     .map((t) => {
      const e = (t * Math.PI) / 180;
      return `<path d="M${32 + 14 * Math.cos(e)},${32 + 14 * Math.sin(e)} L${32 + 22 * Math.cos(e)},${32 + 22 * Math.sin(e)}" stroke="#a8886a" stroke-width="1.4"/>`;
     })
     .join("")}`,
    oil: `<path d="M32,6 C40,20 52,32 52,42 C52,54 42,60 32,60 C22,60 12,54 12,42 C12,32 24,20 32,6Z" fill="#1e1a1c" ${e()}/><path d="M18,40 Q26,34 32,38 Q40,32 46,38" fill="none" stroke="#8a5aff" stroke-width="2.4" opacity=".8"/><path d="M18,44 Q26,38 32,42 Q40,36 46,42" fill="none" stroke="#3ad8a0" stroke-width="2" opacity=".7"/>${a(24, 30, 4, 8, 20)}`,
    filter: `<rect x="10" y="10" width="44" height="44" rx="5" fill="#9aa0ac" ${e()}/><rect x="16" y="16" width="32" height="32" fill="#d8dce4"/>${[20, 26, 32, 38, 44].map((t) => `<path d="M${t},16 V48 M16,${t} H48" stroke="#8a90a0" stroke-width="1.2"/>`).join("")}<path d="M18,20 l8,8" stroke="#fff" stroke-width="2.4"/>`,
    button: `<rect x="12" y="10" width="40" height="44" rx="6" fill="#f4f4f4" ${e()}/><rect x="22" y="18" width="20" height="28" rx="4" fill="#c8ccd6" ${e(2)}/><rect x="24" y="20" width="16" height="12" rx="3" fill="#5cc06a" ${e(1.6)}/><text x="32" y="44" font-size="8" text-anchor="middle" font-weight="bold" fill="${t}">OFF</text>`,
    straw: `<path d="M20,56 L28,10 M26,56 L32,8 M32,56 L36,8 M38,56 L40,10 M44,56 L44,12" stroke="${t}" stroke-width="5" stroke-linecap="round"/><path d="M20,56 L28,10 M26,56 L32,8 M32,56 L36,8 M38,56 L40,10 M44,56 L44,12" stroke="#e8c86a" stroke-width="2.8" stroke-linecap="round"/><path d="M18,34 Q32,40 48,34" stroke="#c84a3a" stroke-width="4" fill="none"/>`,
    core: `<circle cx="32" cy="32" r="28" fill="#ffe27a" opacity=".3"/><path d="M32,4 L48,26 L40,58 L24,58 L16,26Z" fill="#ffd23f" ${e()}/><path d="M32,4 L32,58 M16,26 L48,26 M32,4 L24,58 M32,4 L40,58" stroke="#e8a820" stroke-width="1.4"/><path d="M26,24 L30,10" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/><path d="M8,12 l4,4 M56,12 l-4,4 M6,40 h5 M58,40 h-5" stroke="#ffd23f" stroke-width="2.4" stroke-linecap="round"/>`,
    coin: `<circle cx="32" cy="32" r="26" fill="#e8b830" ${e()}/><circle cx="32" cy="32" r="19" fill="#ffd84a" ${e(1.6)}/><circle cx="32" cy="32" r="7" fill="#fff6b0" ${e(1.4)}/>${[
     0, 45, 90, 135, 180, 225, 270, 315,
    ]
     .map((t) => {
      const e = (t * Math.PI) / 180;
      return `<path d="M${32 + 10 * Math.cos(e)},${32 + 10 * Math.sin(e)} L${32 + 15 * Math.cos(e)},${32 + 15 * Math.sin(e)}" stroke="#c8901a" stroke-width="2" stroke-linecap="round"/>`;
     })
     .join("")}${a(22, 20, 4, 7, -40)}`,
    sunherb: `<circle cx="46" cy="16" r="10" fill="#ffd23a" ${e()}/><path d="M46,2 v4 M60,16 h-4 M56,6 l-3,3" ${e(2)}/><path d="M28,58 L28,32" ${e(3)}/><path d="M28,36 C14,36 6,24 10,12 C22,14 28,24 28,36Z" fill="#5cbf5a" ${e()}/><path d="M28,32 C40,30 46,22 44,12 C34,14 28,22 28,32Z" fill="#8ae06a" ${e()}/>${a(16, 22, 3, 6)}`,
    jelly: `<path d="M12,30 Q12,14 32,14 Q52,14 52,30 L52,48 Q52,58 32,58 Q12,58 12,48Z" fill="#7ad8ff" opacity=".85" ${e()}/><path d="M34,22 L26,38 L34,38 L28,52 L42,32 L34,32 L40,22Z" fill="#ffe24a" ${e(2)}/>${a(20, 26, 4, 8)}`,
    glowstick: `<path d="M14,52 L48,10" stroke="#ccff6a" stroke-width="22" stroke-linecap="round" opacity=".25"/><path d="M16,50 L46,12" stroke="${t}" stroke-width="12" stroke-linecap="round"/><path d="M16,50 L46,12" stroke="#a8ff4a" stroke-width="8" stroke-linecap="round"/><path d="M20,42 L40,18" stroke="#f4ffd0" stroke-width="2.5" stroke-linecap="round"/><path d="M50,30 l6,0 M52,22 l5,-3 M44,6 l2,-4" ${e(2)}/>`,
    solarpanel: `<path d="M8,40 L22,12 L58,12 L46,40Z" fill="#2f4f8f" ${e()}/><path d="M15,26 L52,26 M34,12 L28,40 M22,12 L12,34 M46,12 L38,40" stroke="#7fb0ff" stroke-width="2"/><path d="M28,40 L28,56 M18,56 H40" ${e(3)}/><circle cx="54" cy="8" r="6" fill="#ffd23a" ${e(2)}/>`,
    ledbulb: `<path d="M32,6 C46,6 52,18 48,28 C46,34 40,38 40,44 L24,44 C24,38 18,34 16,28 C12,18 18,6 32,6Z" fill="#fffbd0" ${e()}/><rect x="24" y="44" width="16" height="10" rx="2" fill="#bfc6d2" ${e(2)}/><path d="M24,49 H40" stroke="#8a92a0" stroke-width="2"/><path d="M27,32 L32,20 L37,32" fill="none" stroke="#5cc06a" stroke-width="3"/><path d="M26,58 H38" ${e(3)}/>${a(24, 16, 3, 6)}`,
    starwand: `<path d="M14,58 L36,24" stroke="${t}" stroke-width="8" stroke-linecap="round"/><path d="M14,58 L36,24" stroke="#c89a5a" stroke-width="4.5" stroke-linecap="round"/><circle cx="40" cy="18" r="16" fill="#fff6a0" opacity=".45"/><path d="M40,6 L43,14 L52,15 L45,21 L47,30 L40,25 L33,30 L35,21 L28,15 L37,14Z" fill="#ffd23a" ${e(2)}/>${a(38, 14, 2, 4)}`,
    fireproof: `<path d="M18,12 L26,8 Q32,14 38,8 L46,12 L58,22 L50,32 L46,28 L46,58 L18,58 L18,28 L14,32 L6,22Z" fill="#e8742a" ${e()}/><path d="M18,40 H46 M18,50 H46" stroke="#d9e0e8" stroke-width="5"/><path d="M18,40 H46 M18,50 H46" stroke="#f4f06a" stroke-width="1.6"/><path d="M32,16 C26,22 30,28 32,30 C36,26 38,22 32,16Z" fill="#ffd23a" ${e(1.6)}/>`,
    lightcape: `<path d="M20,10 Q32,16 44,10 L56,56 Q32,62 8,56Z" fill="#f4f7ff" ${e()}/><path d="M16,40 L22,36 M48,40 L42,36 M14,50 L20,46 M50,50 L44,46" stroke="#7fc6ff" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="16" r="5" fill="#ffe27a" ${e(1.8)}/>${a(24, 30, 3, 8)}`,
    helmet: `<path d="M10,42 Q10,10 32,8 Q54,10 54,42Z" fill="#ffcf3f" ${e()}/><path d="M4,40 H60 V48 H4Z" fill="#e0a820" ${e()}/><path d="M28,10 V40 M36,10 V40" stroke="#e0a820" stroke-width="3"/>${a(20, 22, 3, 7)}`,
    mask: `<path d="M12,22 Q32,16 52,22 L50,44 Q32,54 14,44Z" fill="#f4f4f4" ${e()}/><path d="M16,30 Q32,26 48,30 M16,38 Q32,34 48,38" stroke="#c8ccd4" stroke-width="2" fill="none"/><path d="M12,24 L4,16 M52,24 L60,16" ${e(2)}/>`,
    millcap: `<path d="M10,46 Q10,20 32,18 Q54,20 54,46Z" fill="#4fb06a" ${e()}/><path d="M6,44 Q32,52 60,42 L60,50 Q32,60 4,52Z" fill="#3a8a52" ${e(2)}/><path d="M32,18 V8" ${e(2)}/><path d="M32,8 L30,-0 Q38,2 32,8 M32,8 L40,6 Q38,14 32,8 M32,8 L34,16 Q26,14 32,8 M32,8 L24,10 Q26,2 32,8" fill="#fff" ${e(1.4)}/>`,
    mirrorcrown: `<path d="M8,46 L12,16 L24,30 L32,8 L40,30 L52,16 L56,46Z" fill="#ffd23a" ${e()}/><path d="M8,46 H56 V54 H8Z" fill="#e8b020" ${e()}/><path d="M32,22 L38,32 L32,42 L26,32Z" fill="#bfe6ff" ${e(1.8)}/><path d="M30,27 l2,3" stroke="#fff" stroke-width="2"/>`,
    ecomask: `<path d="M12,22 Q32,16 52,22 L50,44 Q32,54 14,44Z" fill="#8ee0b0" ${e()}/><path d="M32,40 q-8,-12 4,-18 q6,12 -4,18Z" fill="#3a9a5a" ${e(1.4)}/><path d="M12,24 L4,16 M52,24 L60,16" ${e(2)}/>`,
    guardmirror: `<path d="M32,4 L56,14 Q56,44 32,60 Q8,44 8,14Z" fill="#c8a060" ${e()}/><path d="M32,11 L50,18 Q50,40 32,52 Q14,40 14,18Z" fill="#bfe6ff" ${e(2)}/><path d="M22,22 L30,16 M20,32 L36,18" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
    ecobadge: `<circle cx="32" cy="30" r="22" fill="#5cc06a" ${e()}/><circle cx="32" cy="30" r="15" fill="#e8ffe8" ${e(1.6)}/><path d="M32,40 q-10,-12 4,-20 q8,14 -4,20Z" fill="#3a9a5a" ${e(1.4)}/><path d="M22,50 L18,62 L26,58 L32,62 L30,50" fill="#ff6a5a" ${e(1.6)}/>`,
    wirekit: `<path d="M8,44 C20,20 44,44 56,20" fill="none" stroke="${t}" stroke-width="9" stroke-linecap="round"/><path d="M8,44 C20,20 44,44 56,20" fill="none" stroke="#d8433b" stroke-width="5.4" stroke-linecap="round"/><circle cx="8" cy="44" r="5" fill="#e8a050" ${e(2)}/><circle cx="56" cy="20" r="5" fill="#e8a050" ${e(2)}/><path d="M22,54 L30,46 M34,54 L42,46" ${e(2)}/>`,
    ledtorch: `<path d="M40,10 L62,2 L62,30 L46,24Z" fill="#e8f6ff" opacity=".6"/><rect x="8" y="22" width="30" height="16" rx="4" fill="#3a8a6a" ${e()}/><path d="M38,18 L48,14 L48,46 L38,42Z" fill="#5aaa8a" ${e()}/><ellipse cx="48" cy="30" rx="3" ry="16" fill="#f4fbff" ${e(2)}/><circle cx="48" cy="30" r="3" fill="#8ad8ff"/>`,
    coilrod: `<path d="M12,56 L44,16" stroke="${t}" stroke-width="9" stroke-linecap="round"/><path d="M12,56 L44,16" stroke="#5a4a3a" stroke-width="5" stroke-linecap="round"/>${[0, 1, 2, 3, 4].map((t) => `<ellipse cx="${18 + 5 * t}" cy="${48 - 6.3 * t}" rx="6" ry="2.6" fill="none" stroke="#e8904a" stroke-width="2.4" transform="rotate(-50 ${18 + 5 * t} ${48 - 6.3 * t})"/>`).join("")}<path d="M48,4 L42,14 L48,14 L44,24" fill="none" stroke="#fff04a" stroke-width="3"/>`,
    gloves: `<path d="M18,58 L16,30 C16,24 22,24 22,30 L22,22 C22,16 28,16 28,22 L28,18 C28,12 34,12 34,18 L34,22 C34,16 40,16 40,22 L40,36 L46,30 C50,26 54,30 50,36 L42,50 L42,58Z" fill="#ffcf3f" ${e()}/><path d="M16,50 H42" stroke="#e8a820" stroke-width="3"/>`,
    insulsuit: `<path d="M18,12 L26,8 Q32,14 38,8 L46,12 L58,22 L50,32 L46,28 L46,58 L18,58 L18,28 L14,32 L6,22Z" fill="#ffcf3f" ${e()}/><path d="M18,40 H46 M18,50 H46" stroke="#2a2a3a" stroke-width="4"/><path d="M34,16 L28,28 L34,28 L30,38" fill="none" stroke="#2a2a3a" stroke-width="2.6"/>`,
    safetyhelm: `<path d="M10,42 Q10,10 32,8 Q54,10 54,42Z" fill="#f4f4f4" ${e()}/><path d="M4,40 H60 V48 H4Z" fill="#d8d8d8" ${e()}/><path d="M34,14 L26,28 L34,28 L28,40" fill="none" stroke="#e8b830" stroke-width="3.4"/>${a(20, 22, 3, 7)}`,
    parallelamulet: `<circle cx="32" cy="34" r="22" fill="#bfe6ff" ${e()}/><path d="M20,24 V44 M44,24 V44 M20,24 H44 M20,44 H44 M32,24 V44" stroke="#2a5a9a" stroke-width="2.6" fill="none"/><circle cx="26" cy="34" r="3.5" fill="#ffe27a" ${e(1.5)}/><circle cx="38" cy="34" r="3.5" fill="#ffe27a" ${e(1.5)}/><path d="M32,12 V4" ${e(2)}/>`,
    copper: `<path d="M10,50 C26,40 30,24 54,14" fill="none" stroke="${t}" stroke-width="8" stroke-linecap="round"/><path d="M10,50 C26,40 30,24 54,14" fill="none" stroke="#e8904a" stroke-width="4.5" stroke-linecap="round"/><path d="M14,46 C28,38 32,24 50,16" fill="none" stroke="#ffc08a" stroke-width="1.4"/>`,
    bulbglass: `<path d="M32,6 C46,6 52,18 48,28 C46,34 40,38 40,44 L24,44 C24,38 18,34 16,28 C12,18 18,6 32,6Z" fill="#e6f2ff" opacity=".9" ${e()}/><path d="M28,42 L30,24 Q32,20 34,24 L36,42" fill="none" stroke="#8a5a2a" stroke-width="2"/>${a(24, 18, 3, 7)}`,
    ledchip: `<path d="M24,40 V58 M40,40 V52" stroke="#8a92a0" stroke-width="3.4"/><path d="M18,40 L18,22 C18,8 46,8 46,22 L46,40Z" fill="#ff6a6a" ${e()}/><rect x="14" y="38" width="36" height="6" rx="2" fill="#ff8a8a" ${e(2)}/>${a(26, 20, 3, 6)}`,
    fuse: `<rect x="10" y="24" width="44" height="16" rx="8" fill="#e6f2ff" ${e()}/><rect x="4" y="22" width="10" height="20" rx="2" fill="#c8ccd6" ${e(2)}/><rect x="50" y="22" width="10" height="20" rx="2" fill="#c8ccd6" ${e(2)}/><path d="M14,32 q6,-6 12,0 t12,0 t12,0" fill="none" stroke="#8a5a2a" stroke-width="2"/>`,
    breakerkey: `<rect x="12" y="8" width="40" height="48" rx="5" fill="#8a92a0" ${e()}/><rect x="20" y="16" width="24" height="32" rx="3" fill="#2a2a3a" ${e(2)}/><rect x="26" y="34" width="12" height="10" rx="2" fill="#d8433b" ${e(1.6)}/><path d="M32,34 V22" stroke="#d8433b" stroke-width="4"/>`,
   },
   o = {};
  function n(t) {
   // 美術設定集的物品圖示優先
   if ("undefined" != typeof ASSET && ASSET.has("i_" + t)) return ASSET.img("i_" + t, "ico");
   return window.Assets && Assets.has("icons", t) ? Assets.tag("icons/" + t + ".svg", "ico") : i(t);
  }
  function i(a) {
   if (o[a]) return o[a];
   const n =
    s[a] ||
    `<circle cx="32" cy="32" r="22" fill="#c8ccd6" ${e()}/><text x="32" y="40" font-size="22" text-anchor="middle" fill="${t}">?</text>`;
   return (o[a] = `<svg class="ico" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${n}</svg>`);
  }
  return {
   svg: n,
   raw: i,
   html: (t, e) => `<span class="icon" style="width:${e || 40}px;height:${e || 40}px">${n(t)}</span>`,
   ids: () => Object.keys(s),
  };
 })();
const Pixel = (() => {
  const t = 32,
   e = 44,
   a = "#1a1322",
   s = (t, e, a) =>
    "#" +
    [t, e, a]
     .map((t) =>
      Math.max(0, Math.min(255, Math.round(t)))
       .toString(16)
       .padStart(2, "0"),
     )
     .join(""),
   o = (t, e) => {
    const [a, o, n] = ((t) => (
     3 === (t = t.replace("#", "")).length &&
      (t = t
       .split("")
       .map((t) => t + t)
       .join("")),
     [parseInt(t.slice(0, 2), 16), parseInt(t.slice(2, 4), 16), parseInt(t.slice(4, 6), 16)]
    ))(t);
    return e < 0
     ? s(a * (1 + e), o * (1 + e), n * (1 + e) * (1 + 0.15 * e))
     : s(a + (255 - a) * e, o + (255 - o) * e, n + (255 - n) * e);
   };
  function n() {
   this.c = new Array(1408).fill(null);
  }
  ((n.prototype.set = function (a, s, o) {
   ((a = Math.round(a)), (s = Math.round(s)), a < 0 || s < 0 || a >= t || s >= e || (this.c[s * t + a] = o));
  }),
   (n.prototype.get = function (a, s) {
    return a < 0 || s < 0 || a >= t || s >= e ? null : this.c[s * t + a];
   }),
   (n.prototype.rect = function (t, e, a, s, o) {
    for (let n = 0; n < s; n++) for (let s = 0; s < a; s++) this.set(t + s, e + n, o);
   }),
   (n.prototype.ell = function (t, e, a, s, o, n) {
    for (let i = Math.floor(e - s); i <= Math.ceil(e + s); i++)
     for (let r = Math.floor(t - a); r <= Math.ceil(t + a); r++) {
      const l = (r + 0.5 - t) / (a + 0.01),
       c = (i + 0.5 - e) / (s + 0.01);
      l * l + c * c <= 1 && (!n || n(r, i)) && this.set(r, i, "function" == typeof o ? o(r, i) : o);
     }
   }),
   (n.prototype.outline = function (a) {
    const s = [];
    for (let a = 0; a < e; a++)
     for (let e = 0; e < t; e++)
      !this.get(e, a) &&
       (this.get(e + 1, a) || this.get(e - 1, a) || this.get(e, a + 1) || this.get(e, a - 1)) &&
       s.push([e, a]);
    s.forEach(([t, e]) => this.set(t, e, a));
   }),
   (n.prototype.draw = function (a, s, o, n) {
    for (let i = 0; i < e; i++)
     for (let e = 0; e < t; e++) {
      const r = this.c[i * t + e];
      r && ((a.fillStyle = r), a.fillRect(s + (n ? 31 - e : e), o + i, 1, 1));
     }
   }));
  const i = ["#ffd9b8", "#f2c59a", "#d9a274", "#a8714a"],
   r = ["#5a3a22", "#2a2433", "#c2552d", "#e7b84a", "#6f4bb8", "#2f6fb8"],
   l = {
    uniform: { top: "#f4f1ea", bottom: "#2e3f78", accent: "#d8433b", collar: 1 },
    vest: { top: "#ff8a22", bottom: "#2e3f78", accent: "#e9f26a", stripes: "#e9f26a" },
    wool: { top: "#c8414a", bottom: "#3a3150", accent: "#f6e3c2", knit: 1 },
    oilarmor: { top: "#2a2732", bottom: "#1c1a22", accent: "#ffb02e", armor: 1 },
    fireproof: { top: "#e8742a", bottom: "#5a4636", accent: "#f4f06a", stripes: "#d9e0e8" },
    insulsuit: { top: "#ffcf3f", bottom: "#2a3a5a", accent: "#2a2a3a", stripes: "#2a2a3a" },
    lightcape: { top: "#dfe8ff", bottom: "#33467a", accent: "#ffe27a", collar: 1, cape: "#f4f7ff" },
    indigo: { top: "#3d5f9a", bottom: "#2e3f78", accent: "#e8eef8", collar: 1 },
    arcadecape: { top: "#d9b48a", bottom: "#5a3a2a", accent: "#c96a4a", cape: "#c96a4a" },
    weaverobe: { top: "#f4f0e6", bottom: "#c43c3c", accent: "#c43c3c", stripes: "#c43c3c" },
    festcoat: { top: "#e0443a", bottom: "#2e3f78", accent: "#f2c14e", stripes: "#f2c14e", cape: "#f2c14e" },
   },
   c = {
    safetyhelm: { hat: "helmet" },
    sunhat: { hat: "sun" },
    helmet: { hat: "helmet" },
    mask: { mask: "#f4f4f4" },
    millcap: { hat: "mill" },
    mirrorcrown: { hat: "crown" },
    ecomask: { mask: "#8ee0b0" },
    strawhat: { hat: "straw" },
    garland: { hat: "crown" },
    featherhat: { hat: "crown" },
    headscarf: { hat: "sun" },
   };
  function d(t, e, a) {
   e = e || {};
   const s = (t) => ((9301 * (a || 7) + 49297 * t) % 233280) / 233280,
    o = {
     skin: i[0],
     hair: "#5a3a22",
     style: "short",
     top: "#4f7fd0",
     bottom: "#3a3150",
     shoe: "#5a3a28",
     size: "adult",
     eyes: "#1a1322",
    };
   if (window.PX_SPEC && PX_SPEC[t]) return Object.assign(o, "function" == typeof PX_SPEC[t] ? PX_SPEC[t](e, s) : PX_SPEC[t]);
   switch (t) {
    case "me": {
     const t = l[e.suit] || l.uniform;
     // 漫畫原作造型「知時」：棕色鮑伯頭＋紅髮夾、芥末黃針織外套、深藍百褶裙
     if (e.preset === "zhishi")
      return Object.assign(
       o,
       {
        skin: "#f6d9bf",
        hair: "#4a2f22",
        style: "bob",
        clip: "#d8433b",
        top: e.suit && e.suit !== "uniform" ? t.top : "#c99a3e",
        bottom: e.suit && e.suit !== "uniform" ? t.bottom : "#2e3a5c",
        accent: t.accent,
        collar: 1,
        knit: !e.suit || e.suit === "uniform" ? 1 : t.knit,
        stripes: e.suit && e.suit !== "uniform" ? t.stripes : null,
        cape: t.cape,
        skirt: 1,
        shoe: "#7a4a2a",
        size: "teen",
       },
       c[e.head] || {},
      );
     return Object.assign(
      o,
      {
       skin: i[e.skin || 0],
       hair: r[e.hair || 0],
       style: "g" === e.gender ? "ponytail" : "spiky",
       top: t.top,
       bottom: t.bottom,
       accent: t.accent,
       collar: t.collar,
       stripes: t.stripes,
       knit: t.knit,
       armor: t.armor,
       cape: t.cape,
       skirt: "g" === e.gender,
       size: "teen",
      },
      c[e.head] || {},
     );
    }
    case "ying":
     return Object.assign(o, {
      skin: "#ffe6cc",
      hair: "#5fd08a",
      style: "bob",
      top: "#b9f2a0",
      bottom: "#7fd67a",
      wings: 1,
      antenna: 1,
      skirt: 1,
      size: "kid",
      float: 1,
      glow: "#fff6a8",
      shoe: "#7fd67a",
     });
    case "ying_dim":
     return Object.assign(d("ying"), { hair: "#7d8a82", top: "#a8aca6", bottom: "#8a8f88", glow: null });
    case "jing":
     return Object.assign(o, {
      hair: "#d6dbe6",
      style: "short",
      top: "#8fb3d9",
      bottom: "#4a5a78",
      armor: 1,
      accent: "#e8f4ff",
      shield: 1,
      size: "teen",
     });
    case "lan":
     return Object.assign(o, {
      skin: i[1],
      hair: "#2f6fb8",
      style: "spiky",
      top: "#e9f6ff",
      bottom: "#2a4f8a",
      scarf: "#36c6d9",
      goggles: 1,
      size: "teen",
     });
    case "elder":
     return Object.assign(o, {
      hair: "#eeeae0",
      style: "bald",
      beard: "#eeeae0",
      top: "#7a5a3a",
      bottom: "#7a5a3a",
      robe: 1,
      cane: 1,
     });
    case "mayor":
     return Object.assign(o, {
      hair: "#6a6a6a",
      style: "short",
      mustache: "#4a4a4a",
      top: "#3b3f5e",
      bottom: "#2b2e44",
      accent: "#d8433b",
      collar: 1,
      hat: "top",
     });
    case "tycoon":
     return Object.assign(o, {
      hair: "#3a2a1a",
      style: "short",
      mustache: "#3a2a1a",
      top: "#d9a630",
      bottom: "#8a6a1a",
      accent: "#fff",
      fat: 1,
      hat: "top",
     });
    case "monk":
     return Object.assign(o, {
      skin: i[1],
      style: "bald",
      top: "#8a8a96",
      bottom: "#8a8a96",
      robe: 1,
      accent: "#c94a3a",
     });
    case "farmer":
     return Object.assign(o, {
      skin: i[2],
      style: "short",
      top: "#d9d2b0",
      bottom: "#4a6fa8",
      overalls: 1,
      hat: "straw",
     });
    case "worker":
     return Object.assign(o, {
      skin: i[1],
      style: "short",
      top: "#3a6fb0",
      bottom: "#2a4f80",
      hat: "helmet",
      accent: "#ffcf3f",
     });
    case "sailor":
     return Object.assign(o, {
      skin: i[2],
      hair: "#2a2433",
      style: "short",
      top: "#f4f4f4",
      bottom: "#2a3a6a",
      stripesH: "#2a5fb0",
      hat: "sailor",
      beard: "#3a2a1a",
     });
    case "granny":
     return Object.assign(o, {
      hair: "#cfcbd6",
      style: "bun",
      top: "#8a5aa8",
      bottom: "#6a4088",
      robe: 1,
      size: "adult",
     });
    case "teacher":
     return Object.assign(o, {
      hair: "#2a2433",
      style: "bob",
      top: "#e8e2f0",
      bottom: "#3a3a5a",
      accent: "#5a7fd0",
      glasses: 1,
      skirt: 1,
     });
    case "friend":
     return Object.assign(o, {
      hair: "#2a2433",
      style: "short",
      top: "#f4f1ea",
      bottom: "#2e3f78",
      collar: 1,
      accent: "#d8433b",
      size: "teen",
     });
    case "kid": {
     const t = ["#ff7a5a", "#5ab0ff", "#ffd04a", "#7ad07a", "#c88aff"];
     return Object.assign(o, {
      skin: i[Math.floor(3 * s(1))],
      hair: r[Math.floor(3 * s(2))],
      style: s(3) < 0.5 ? "bob" : "spiky",
      top: t[Math.floor(5 * s(4))],
      bottom: "#3a4a7a",
      size: "kid",
      skirt: s(3) < 0.5,
     });
    }
    case "volt":
     return Object.assign(o, {
      skin: "#ffe0c0",
      hair: "#ffd23f",
      style: "spiky",
      top: "#2a2a3a",
      bottom: "#e8b830",
      accent: "#e8b830",
      stripes: "#e8b830",
      size: "kid",
      shoe: "#2a2a3a",
     });
    case "doctor":
     return Object.assign(o, {
      hair: "#f4f4f4",
      style: "short",
      top: "#f8f8f8",
      bottom: "#4a5a78",
      accent: "#4a8ae8",
      collar: 1,
      glasses: 1,
      robe: 1,
     });
    case "ghost":
     return Object.assign(o, {
      skin: "#cfe6ff",
      hair: "#9ab8e0",
      style: "long",
      top: "#b8d0f0",
      bottom: "#b8d0f0",
      ghost: 1,
      robe: 1,
      eyes: "#2a3a6a",
     });
    default: {
     const t = ["#5a8a4a", "#a8553a", "#4a6aa8", "#8a6a3a", "#6a5a8a", "#c88a3a"],
      e = s(5) < 0.5;
     return Object.assign(o, {
      skin: i[Math.floor(4 * s(1))],
      hair: r[Math.floor(4 * s(2))],
      style: e ? "bun" : "short",
      top: t[Math.floor(6 * s(3))],
      bottom: e ? t[Math.floor(6 * s(4))] : "#4a4030",
      skirt: e,
      robe: e && s(6) < 0.5,
     });
    }
   }
  }
  function f(t, e) {
   const s = new n(),
    i = e.dir,
    r = t.size,
    l = "kid" === r,
    c = "teen" === r,
    d = l ? 5 : c ? 6 : 7,
    f = l ? 7 : c ? 8 : 9,
    p = l ? 7.2 : c ? 7.8 : 7.6,
    h = e.act ? 0 : [1, 0, -1, 0][e.walk || 0] * (null == e.walk ? 0 : 1),
    m = e.act ? 0 : null != e.walk ? (e.walk % 2 ? -1 : 0) : e.idle ? -0 : 0,
    u = null == e.walk && !e.act && e.idle ? 1 : 0,
    g = 41 + (t.float ? -3 + Math.round(1 * Math.sin(2 * (e.t || 0))) : 0),
    y = g - d + m,
    b = y - f + u,
    w = b - p + 1.5;
   let k = 16;
   if ("ko" === e.act)
    return (function (t) {
     const e = new n(),
      s = 38;
     return (
      e.rect(6, s - 3, 14, 5, t.top),
      e.rect(19, s - 2, 7, 3, t.bottom),
      e.ell(6, s - 2, 5, 4.5, t.skin),
      e.ell(5, s - 3, 5.5, 4, "#eeeae0" === t.hair && "bald" === t.style ? t.skin : t.hair, (t, e) => e < s - 2),
      e.rect(3, s - 2, 1, 1, "#1a1322"),
      e.rect(6, s - 2, 1, 1, "#1a1322"),
      e.outline(a),
      e
     );
    })(t);
   const $ = "attack" === e.act ? 2 : "hurt" === e.act ? -2 : 0,
    M = o(t.skin, -0.18),
    x = o(t.hair, -0.28),
    v = o(t.hair, 0.28),
    L = o(t.top, -0.22),
    E = o(t.top, 0.2),
    T = o(t.bottom, -0.22),
    G = 2 === i,
    S = 1 === i || 3 === i,
    C = 4 === i || 3 === i,
    R = t.fat ? (G ? 11 : 15) : G ? 7 : S ? 10 : 11,
    H = Math.round(k - R / 2) + 0 + $;
   if (t.wings) {
    const t = "#d8f4ffcc",
     a = "#9fd8f0",
     o = b - 2 - Math.round(Math.sin(14 * (e.t || 0)));
    ((0 !== i && 1 !== i) ||
     (s.ell(9, o + 3, 4, 5, t), s.ell(23, o + 3, 4, 5, t), s.ell(10, o + 8, 3, 3, a), s.ell(22, o + 8, 3, 3, a)),
     2 === i && (s.ell(10, o + 3, 5, 5, t), s.ell(11, o + 8, 3, 3, a)));
   }
   "long" !== t.style || C || s.rect(9 + $, w, 14, f + 3, t.hair);
   const P = l ? 2 : 3,
    j = f - 1,
    O = (t.robe || t.armor, t.top);
   if (G || S) {
    const t = H + (G ? 1 : 0) - 2 * h;
    (s.rect(t, b + 1, P, j - 1, o(O, -0.35)), s.rect(t, b + j - 1, P, 2, M));
   }
   if (t.cape) {
    const a = R + 4,
     n = H - 2;
    if (C)
     (s.rect(n, b - 1, a, g - b, t.cape),
      s.rect(n, g - 2, a, 1, o(t.cape, -0.25)),
      s.rect(n + a - 2, b, 2, g - b - 1, o(t.cape, -0.18)));
    else {
     const i = Math.round(Math.sin(6 * (e.t || 0)));
     (s.rect(G ? H + R - 1 : n, b, G ? 3 : 2, g - b - 1 + i, o(t.cape, -0.12)),
      G || s.rect(n + a - 2, b, 2, g - b - 1 - i, o(t.cape, -0.12)));
    }
   }
   const I = (t.overalls, t.bottom);
   if (!t.ghost)
    if (G) {
     const e = k + $,
      a = 2 * h;
     (s.rect(e - 2 - a, y, 3, d - 1, T),
      s.rect(e - 2 - a - 1, g - 1, 4, 2, o(t.shoe, -0.2)),
      s.rect(e + a - 1, y, 3, d - 1, I),
      s.rect(e + a - 1, g - 1, 4, 2, t.shoe));
    } else {
     const e = k - (l ? 3 : 4) + $,
      a = 17 + $,
      n = h > 0 ? 1 : 0,
      r = h < 0 ? 1 : 0;
     (s.rect(e, y, 3, d - 1 - n, I),
      s.rect(e, g - 1 - n, 3, 2, t.shoe),
      s.rect(a, y, 3, d - 1 - r, 0 === i ? o(I, -0.1) : I),
      s.rect(a, g - 1 - r, 3, 2, t.shoe));
    }
   if (t.ghost)
    for (let a = b; a < g - 1; a++) {
     const n = R + Math.round(0.5 * (a - b)),
      i = Math.round(Math.sin(0.8 * a + 4 * (e.t || 0)));
     s.rect(Math.round(k - n / 2) + i, a, n, 1, a > g - 5 ? o(t.top, 0.15) : t.top);
    }
   else {
    if ((s.rect(H, b, R, f, t.top), s.rect(H + R - 2, b + 1, 2, f - 1, L), s.rect(H, b, R, 1, E), t.skirt || t.robe)) {
     const e = t.robe ? d - 1 : 3;
     (s.rect(H - 1, y - 1, R + 2, e, t.robe ? t.top : t.bottom),
      s.rect(H - 1, y - 1 + e - 1, R + 2, 1, t.robe ? L : T));
    } else s.rect(H, y - 2, R, 2, t.bottom);
    if (
     (t.collar &&
      !C &&
      (s.set(15 + $, b, "#fff"),
      s.set(k + $, b, "#fff"),
      s.rect(k + $ - (G ? -1 : 0), b + 1, 1, 3, t.accent || "#d8433b")),
     t.stripes &&
      (s.rect(H, b + 3, R, 1, t.stripes),
      s.rect(H, b + 6, R, 1, t.stripes),
      G || (s.rect(H + 2, b, 1, f - 2, t.stripes), s.rect(H + R - 3, b, 1, f - 2, t.stripes))),
     t.stripesH)
    )
     for (let e = b + 2; e < y - 1; e += 2) s.rect(H, e, R, 1, t.stripesH);
    if (t.knit)
     for (let e = b + 2; e < y - 2; e += 3) for (let a = H + (e % 2); a < H + R; a += 2) s.set(a, e, o(t.top, 0.25));
    if (
     (t.armor &&
      (s.rect(H, b, R, 3, o(t.top, 0.3)),
      s.rect(H + 1, b + 4, R - 2, 1, t.accent || "#fff"),
      G || (s.set(H - 1, b, o(t.top, 0.4)), s.set(H + R, b, o(t.top, 0.4)))),
     t.overalls &&
      !C &&
      (s.rect(H + 1, b + 3, R - 2, f - 3, t.bottom), s.set(H + 2, b + 1, t.bottom), s.set(H + R - 3, b + 1, t.bottom)),
     t.scarf)
    ) {
     s.rect(H - 1, b - 1, R + 2, 2, t.scarf);
     const a = Math.round(Math.sin(8 * (e.t || 0))),
      n = G ? H - 3 : 4 === i ? 17 : H + R;
     (s.rect(n, b + a, 3, 2, t.scarf), s.rect(n + (G ? -2 : 1), b + 2 + a, 2, 2, o(t.scarf, -0.2)));
    }
   }
   if (t.wings && i >= 3) {
    const t = b - 3 - Math.round(Math.sin(14 * (e.t || 0)));
    (s.ell(10, t + 3, 4.5, 5.5, "#d8f4ff"),
     s.ell(22, t + 3, 4.5, 5.5, "#d8f4ff"),
     s.ell(11, t + 9, 3, 3, "#9fd8f0"),
     s.ell(21, t + 9, 3, 3, "#9fd8f0"),
     s.set(9, t + 1, "#ffffff"),
     s.set(21, t + 1, "#ffffff"));
   }
   const q = t.skin,
    _ = (t, e, a, o, n) => {
     (s.rect(t, e, P, a, o), s.rect(t, e + a, P, 2, n));
    };
   if (
    !t.ghost &&
    ("attack" === e.act
     ? (s.rect(H + R - 1, b + 2, 6, P, t.top), s.rect(H + R + 5, b + 2, 2, P, q))
     : "cast" === e.act || "victory" === e.act
       ? (s.rect(H + R - 1, b - 6, P, 7, t.top),
         s.rect(H + R - 1, b - 8, P, 2, q),
         G || (s.rect(H - P + 1, b - 6, P, 7, t.top), s.rect(H - P + 1, b - 8, P, 2, q)))
       : G
         ? _(H + 3 + 2 * h + $, b + 1, j - 1, L, q)
         : S
           ? _(H + R - 2 + h, b + 1, j - 1, L, q)
           : (0 !== i && 4 !== i) ||
             (_(H - P + 1, b + 1 + (h > 0 ? 1 : 0), j - 1, t.top, q),
             _(H + R - 1, b + 1 + (h < 0 ? 1 : 0), j - 1, L, q)),
    t.cane && !C && (s.rect(H + R + 1, b + 4, 1, g - b - 4, "#7a5030"), s.rect(H + R, b + 3, 2, 1, "#7a5030")),
    t.key && !C && (s.rect(H + R + 1, b + 2, 1, g - b - 6, "#c9a13a"), s.ell(H + R + 1.5, b + 1, 1.6, 1.6, "#d9b44a"), s.rect(H + R + 2, g - 6, 2, 1, "#c9a13a")),
    t.lamp && 4 !== i && (s.rect(H + R, b + 2, 4, 1, "#8a6a3a"), s.rect(H + R + 3, b + 3, 1, 2, "#8a6a3a"), s.ell(H + R + 3.5, b + 7, 2.6, 2.2, t.lamp), s.set(H + R + 3, b + 6, "#fffaf0"), s.set(H + R + 5, b + 9, "#c43c3c")),
    t.pack && (C ? (s.rect(H + 1, b, R - 2, f - 1, t.pack), s.rect(H + 1, b + 2, R - 2, 1, o(t.pack, -0.25)), s.rect(H + 1, b + 5, R - 2, 1, o(t.pack, -0.25))) : G && s.rect(H - 3, b, 3, f - 1, t.pack)),
    t.shield && 4 !== i)
   ) {
    const t = G ? H + R - 1 : 0 === i ? H - 4 : H + R - 1;
    (s.ell(t + 2, b + 4, 3, 4, "#d8efff"), s.ell(t + 2, b + 4, 2, 3, "#ffffff"), s.set(t + 1, b + 2, "#fff"));
   }
   const D = k + $ + (G ? 1 : 0),
    B = Math.round(w),
    z = 0 === i ? 11 : 1 === i ? 9 : 2 === i ? 5 : 3 === i ? 3 : 0,
    A = 0 === i ? D : 1 === i ? D + 2 : 2 === i ? D + 4 : D + 6;
   (s.ell(D, B, p, p - 0.3, t.skin),
    s.ell(D, B, p, p - 0.3, M, (t, e) => t >= D + p - 2 && e > B),
    0 === i && "long" !== t.style && (s.set(D - p - 0.5, B + 1, t.skin), s.set(D + p - 0.5, B + 1, M)),
    G && s.set(D - 1, B + 1, M));
   if ("bald" === t.style ? null : t.hair) {
    const e = "spiky" === t.style ? 1.2 : "bob" === t.style || "long" === t.style ? 1 : 0.6;
    if (
     (s.ell(
      D,
      B - 0.8,
      p + e,
      p - 0.2 + 0.6 * e,
      (e, a) => (a < B - 3 && e < D - 1 ? v : e > D + 3 || a > B + 1 ? x : t.hair),
      (e, a) =>
       !((t, e) => z && e >= B - 2 && t >= A - z / 2 && t < A + z / 2)(e, a) &&
       (a < B + ("bob" === t.style || "long" === t.style ? 5 : "spiky" === t.style ? 1 : 0) ||
        (i >= 3 && a < B + p - 2) ||
        (G && e < D + 1 && a < B + 4)),
     ),
     z)
    )
     for (let e = Math.floor(A - z / 2); e < A + z / 2; e++) {
      const a = (e + ("spiky" === t.style ? 0 : 1)) % 3 == 0 ? 1 : 0;
      (s.set(e, B - 2, t.hair), a && s.set(e, B - 1, t.hair));
     }
    if ("spiky" === t.style) {
     ((G
      ? [
         [-6, 2, -2],
         [-3, 4, -1],
         [0, 4, 0],
         [3, 3, 1],
        ]
      : [
         [-7, 2, -2],
         [-4, 4, -1],
         [0, 5, 0],
         [4, 4, 1],
         [7, 2, 2],
        ]
     ).forEach(([e, a, o], n) => {
      const i = D + e,
       r = B - p + 2 + 0.35 * Math.abs(e);
      for (let e = 0; e < a; e++) {
       const l = Math.max(1, Math.round(3 - (3 * e) / a));
       s.rect(Math.round(i - l / 2 + (o * e) / a), Math.round(r - e), l, 1, e > a - 2 ? v : n % 2 ? x : t.hair);
      }
     }),
      (0 !== i && 1 !== i) || (s.set(D - p - 1, B, t.hair), s.set(D + p, B, x)));
    }
    if ("ponytail" === t.style && 0 !== i) {
     const e = 4 === i ? D : 3 === i ? D - 3 : D - p;
     (s.rect(e - 1, B - 1, 3, 9, t.hair),
      s.rect(e, B + 7, 2, 3, x),
      s.rect(e - 2, B - 2, 2, 2, "#ff5a8a"),
      s.rect(e + 2, B - 2, 2, 2, "#ff5a8a"),
      s.set(e + 1, B - 2, "#d83a6a"),
      s.set(e, B - 2, "#d83a6a"));
    }
    if (
     ("ponytail" === t.style &&
      0 === i &&
      (s.set(D + p, B - 1, t.hair), s.set(D + p + 1, B, t.hair), s.set(D + p + 1, B + 1, x)),
     "bun" === t.style)
    ) {
     const e = 0 === i ? D : 2 === i ? D - 4 : D - 2;
     (s.ell(e, B - p - 0.5, 2.6, 2.2, t.hair), s.set(e - 1, B - p - 1.5, v));
    }
    ("long" === t.style && C && s.rect(D - 6, B, 12, f + 2, t.hair),
     "bob" === t.style && C && s.rect(D - p, B, 2 * p, 4, x));
    t.clip && 4 !== i && (s.rect(D + (2 === i ? 1 : -p + 1), B - p + 3, 2, 1, t.clip), s.set(D + (2 === i ? 2 : -p + 2), B - p + 2, t.clip));
    t.hood && C && s.rect(D - p, B - p, 2 * p, p + 3, t.hood);
   }
   if (
    ("straw" === t.hat &&
     (s.ell(D, B - 4, p + 4, 2.2, "#e8c86a"),
     s.ell(D, B - 6, p - 2, 3, "#f0d47a"),
     s.rect(D - p + 2, B - 5, 2 * p - 4, 1, "#c84a3a")),
    "helmet" === t.hat &&
     (s.ell(D, B - 3, p + 0.8, p - 2.5, "#ffcf3f", (t, e) => e < B - 1),
     s.rect(D - p - 1, B - 2, 2 * p + 2, 1, "#e0a820")),
    "sailor" === t.hat &&
     (s.ell(D, B - 4, p, 3, "#f8f8f8"),
     s.rect(D - p + 1, B - 3, 2 * p - 2, 1, "#2a3a6a"),
     s.rect(D - 2, B - 7, 4, 1, "#2a3a6a")),
    "top" === t.hat &&
     (s.ell(D, B - p + 1, p + 2, 1.4, "#2a2433"),
     s.rect(D - 4, B - p - 6, 8, 6, "#2a2433"),
     s.rect(D - 4, B - p - 2, 8, 1, "#d9a630" === t.top ? "#d8433b" : "#8a2a2a")),
    "sun" === t.hat &&
     (s.ell(D, B - 4, p + 4, 2, "#f0d47a"),
     s.ell(D, B - 6, p - 2, 3, "#e8c86a"),
     s.rect(D - 3, B - 10, 6, 2, "#2f4f8f"),
     s.rect(D - 2, B - 10, 1, 2, "#7fb0ff"),
     s.rect(D + 1, B - 10, 1, 2, "#7fb0ff")),
    "mill" === t.hat)
   ) {
    (s.ell(D, B - 4, p + 0.5, p - 3, "#4fb06a", (t, e) => e < B - 2), s.rect(D, B - p - 5, 1, 4, "#ddd"));
    (Math.floor(10 * (e.t || 0)) % 2 ? s.rect(D - 3, B - p - 5, 7, 1, "#fff") : s.rect(D, B - p - 8, 1, 7, "#fff"),
     s.set(D, B - p - 5, "#ff6a4a"));
   }
   if (
    ("crown" === t.hat &&
     (s.rect(D - 5, B - p + 1, 10, 2, "#ffd23a"),
     [-4, 0, 4].forEach((t) => {
      s.rect(D + t - 1, B - p - 1, 2, 2, "#ffd23a");
     }),
     s.rect(D - 1, B - p, 2, 2, "#bfe6ff"),
     s.set(D, B - p, "#ffffff")),
    t.antenna &&
     [
      [-3, -1],
      [3, 1],
     ].forEach(([t, e]) => {
      (s.set(D + t, B - p - 1, "#3a8a5a"),
       s.set(D + t + e, B - p - 2, "#3a8a5a"),
       s.set(D + t + 2 * e, B - p - 3, "#fff6a8"));
     }),
    t.goggles && 4 !== i)
   ) {
    const t = B - 3;
    (s.rect(D - p + 1, t, 2 * p - 2, 1, "#3a3a4a"),
     z && (s.rect(A - 3, t - 1, 2, 2, "#9ef0ff"), i < 2 && s.rect(A + 1, t - 1, 2, 2, "#9ef0ff")));
   }
   if (z) {
    const a = B + 1,
     n = 3,
     r = (e, o) => {
      (s.rect(e, a, o ? 2 : 1, n, t.eyes), s.set(e, a, "#ffffff"));
     },
     c = "hurt" === e.act ? "hurt" : "victory" === e.act ? "happy" : "normal";
    if (
     ("hurt" === c
      ? 0 === i
        ? (s.rect(D - 4, a + 1, 2, 1, t.eyes), s.rect(D + 2, a + 1, 2, 1, t.eyes))
        : s.rect(A, a + 1, 2, 1, t.eyes)
      : "happy" === c
        ? 0 === i
          ? (s.set(D - 4, a + 1, t.eyes),
            s.set(D - 3, a, t.eyes),
            s.set(D - 2, a + 1, t.eyes),
            s.set(D + 2, a + 1, t.eyes),
            s.set(D + 3, a, t.eyes),
            s.set(D + 4, a + 1, t.eyes))
          : (s.set(A, a + 1, t.eyes), s.set(A + 1, a, t.eyes), s.set(A + 2, a + 1, t.eyes))
        : 0 === i
          ? (r(D - 4, !0), r(D + 2, !0))
          : 1 === i
            ? (r(D - 1, !0), r(D + 4, !1))
            : 2 === i && r(D + 3, !1),
     0 === i && (s.set(D - 5, a + 3, "#ff9a9a"), s.set(D + 4, a + 3, "#ff9a9a")),
     i <= 1)
    ) {
     const n = a + 4 + (l ? 0 : 1);
     s.rect(0 === i ? D - 1 : D + 1, n, 2, 1, "attack" === e.act || "happy" === c ? "#a83a3a" : o(t.skin, -0.45));
    }
    if (
     (2 === i && (s.set(D + p, B + 2, t.skin), s.set(D + 3, a + 4, o(t.skin, -0.45))),
     t.glasses && i < 3 && s.rect(A - (0 === i ? 5 : 2), a - 1, 0 === i ? 11 : 6, 1, "#3a3a4a"),
     t.beard)
    ) {
     const e = 0 === i ? 9 : 1 === i ? 7 : 4;
     (s.rect(A - Math.floor(e / 2), B + 4, e, 3, t.beard), s.rect(A - Math.floor(e / 2) + 1, B + 7, e - 2, 1, t.beard));
    }
    if (
     (t.mustache &&
      (s.rect(A - 2, B + 4, 4, 1, t.mustache), s.set(A - 3, B + 5, t.mustache), s.set(A + 2, B + 5, t.mustache)),
     t.mask && z)
    ) {
     const e = Math.max(3, z - 1);
     (s.rect(Math.round(A - e / 2), B + 2, e, 3, t.mask), s.rect(Math.round(A - e / 2), B + 4, e, 1, o(t.mask, -0.2)));
    }
   }
   return (
    "attack" === e.act &&
     e.weapon &&
     (function (t, e, a, s) {
      if ("stick" === e) for (let e = 0; e < 9; e++) t.set(a + e, s - 0.6 * e, "#9a6a3a");
      else
       "candle" === e
        ? (t.rect(a, s - 4, 2, 5, "#f4f1e0"), t.set(a, s - 5, "#ffb02e"), t.set(a + 1, s - 6, "#fff6a8"))
        : "torch" === e
          ? (t.rect(a, s - 1, 6, 3, "#4a4a5a"), t.rect(a + 6, s - 2, 2, 5, "#ffe58a"), t.set(a + 8, s, "#ffffff"))
          : "laser" === e && (t.rect(a, s, 5, 2, "#d8433b"), t.rect(a + 5, s, 7, 1, "#ff4a4a"));
     })(s, e.weapon, H + R + 6, b + 2),
    "guard" === e.act && s.rect(H + R - 1, b + 1, 3, 6, t.top),
    s.outline(a),
    t.glow && (s.set(D - p - 2, B - 3, t.glow), s.set(D + p + 2, B + 2, t.glow)),
    s
   );
  }
  const p = ["w0", "w1", "w2", "w3", "i0", "i1", "attack", "cast", "hurt", "victory", "guard", "ko"],
   h = {};
  const m = {};
  return {
   sheet: function (a, s, o, n) {
    const i = a + "|" + JSON.stringify(s || {}) + "|" + (o || 0) + "|" + (n || "");
    if (h[i]) return h[i];
    const r = d(a, s, o),
     l = document.createElement("canvas");
    ((l.width = t * p.length), (l.height = 352));
    const c = l.getContext("2d"),
     m = "me" !== a && window.Assets && Assets.on() && Assets.man.sprites[i],
     u = m && Assets.img("sprites/" + m);
    if (u) {
     c.drawImage(u, 0, 0);
     const a = { canvas: l, FW: t, FH: e, COLS: p, spec: r };
     return ((h[i] = a), a);
    }
    for (let a = 0; a < 8; a++) {
     const s = a <= 4 ? a : 8 - a,
      o = a > 4;
     p.forEach((i, l) => {
      const d = { dir: s, t: 0.4 * l };
      "w" === i[0]
       ? (d.walk = Number(i[1]))
       : "i" === i[0]
         ? (d.idle = Number(i[1]))
         : ((d.act = i), (d.dir = 2), (d.weapon = n));
      f(r, d).draw(c, l * t, a * e, o);
     });
    }
    const g = { canvas: l, FW: t, FH: e, COLS: p, spec: r };
    return ((h[i] = g), g);
   },
   monster: function (t, e) {
    const a = t + (e = e || 40);
    if (m[a]) return m[a];
    const s = document.createElement("canvas");
    ((s.width = e), (s.height = e));
    const o = [],
     n = { canvas: s, ready: !1 };
    Object.defineProperty(n, "onready", {
     set(t) {
      t && (n.ready ? t() : o.push(t));
     },
     get: () => null,
    });
    let i = new Image();
    function r() {
     ((n.ready = !0),
      o.splice(0).forEach((t) => {
       try {
        t();
       } catch (t) {}
      }));
    }
    i.onload = () => {
     const t = s.getContext("2d");
     let a;
     ((t.imageSmoothingEnabled = !0), t.drawImage(i, 1, 1, e - 2, e - 2));
     try {
      a = t.getImageData(0, 0, e, e);
     } catch (t) {
      return void r();
     }
     const o = a.data;
     for (let t = 0; t < o.length; t += 4) {
      o[t + 3] = o[t + 3] > 110 ? 255 : 0;
      for (let e = 0; e < 3; e++) o[t + e] = 32 * Math.round(o[t + e] / 32);
     }
     const n = (t, a) => (t < 0 || a < 0 || t >= e || a >= e ? 0 : o[4 * (a * e + t) + 3]),
      l = [];
     for (let t = 0; t < e; t++)
      for (let a = 0; a < e; a++)
       !n(a, t) && (n(a + 1, t) || n(a - 1, t) || n(a, t + 1) || n(a, t - 1)) && l.push(4 * (t * e + a));
     l.forEach((t) => {
      ((o[t] = 26), (o[t + 1] = 19), (o[t + 2] = 34), (o[t + 3] = 255));
     });
     let c = 0,
      d = e;
     for (let t = 0; t < e; t++)
      for (let a = 0; a < e; a++) o[4 * (t * e + a) + 3] && (t > c && (c = t), t < d && (d = t));
     (t.clearRect(0, 0, e, e), t.putImageData(a, 0, e - 1 - c), r());
    };
    const l = window.Assets && Assets.img("monsters/px/" + t + "_" + e + ".png");
    if (l) {
     const t = s.getContext("2d");
     return ((t.imageSmoothingEnabled = !1), t.drawImage(l, 0, 0, e, e), r(), (m[a] = n), n);
    }
    i.onerror = () => r();
    const c = window.YG_MPX && window.YG_MPX[t + "_" + e];
    if (c) {
     const o = new Image();
     return (
      (o.onload = () => {
       const t = s.getContext("2d");
       ((t.imageSmoothingEnabled = !1), t.drawImage(o, 0, 0, e, e), r());
      }),
      (o.onerror = () => {
       i.src =
        "data:image/svg+xml;charset=utf-8," +
        encodeURIComponent(
         Art.monsterRaw(t).replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"'),
        );
      }),
      (o.src = c),
      (m[a] = n),
      n
     );
    }
    {
     const e = window.Assets && Assets.img("monsters/" + t + ".svg");
     if (e) {
      const t = i.onload;
      ((i = e), t());
     } else
      i.src =
       "data:image/svg+xml;charset=utf-8," +
       encodeURIComponent(
        Art.monsterRaw(t).replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"'),
       );
    }
    return ((m[a] = n), n);
   },
   clear: function (t) {
    Object.keys(h).forEach((e) => {
     (t && !e.startsWith(t)) || delete h[e];
    });
   },
   keys: () => Object.keys(h),
   FW: t,
   FH: e,
   COLS: p,
   dirOf: (t, e) => {
    if (!t && !e) return null;
    const a = Math.atan2(e, t);
    return [2, 1, 0, 7, 6, 5, 4, 3][(Math.round(a / (Math.PI / 4)) + 8) % 8];
   },
   spec: d,
   SKIN: i,
   HAIR: r,
   shade: o,
  };
 })();
const PK = (() => {
  const t = "#4a2e1c",
   e = (t) => (
    3 === (t = t.replace("#", "")).length &&
     (t = t
      .split("")
      .map((t) => t + t)
      .join("")),
    [parseInt(t.slice(0, 2), 16), parseInt(t.slice(2, 4), 16), parseInt(t.slice(4, 6), 16)]
   ),
   a = (t, e, a) =>
    "#" +
    [t, e, a]
     .map((t) =>
      Math.max(0, Math.min(255, Math.round(t)))
       .toString(16)
       .padStart(2, "0"),
     )
     .join(""),
   s = (t, s) => {
    const [o, n, i] = e(t);
    return s < 0
     ? a(o * (1 + s) + 20 * -s, n * (1 + s) + 8 * -s, i * (1 + 1.15 * s))
     : a(o + (255 - o) * s, n + (250 - n) * s, i + (232 - i) * s);
   },
   o = (t) => () => ((t = (16807 * t) % 2147483647) - 1) / 2147483646;
  let n = null;
  function i() {
   if (n) return n;
   const t = document.createElement("canvas");
   t.width = t.height = 128;
   const e = t.getContext("2d"),
    a = o(77);
   for (let t = 0; t < 520; t++) {
    const t = 128 * a(),
     s = 128 * a(),
     o = 6.28 * a(),
     n = 2 + 7 * a();
    ((e.strokeStyle = a() < 0.5 ? "rgba(90,60,30,.10)" : "rgba(255,250,235,.16)"),
     (e.lineWidth = 0.6 + 0.6 * a()),
     e.beginPath(),
     e.moveTo(t, s),
     e.lineTo(t + Math.cos(o) * n, s + Math.sin(o) * n),
     e.stroke());
   }
   for (let t = 0; t < 900; t++)
    ((e.fillStyle = a() < 0.5 ? "rgba(80,50,20,.07)" : "rgba(255,255,240,.09)"),
     e.fillRect(128 * a(), 128 * a(), 1, 1));
   return ((n = t), t);
  }
  const r = {
   ell: (t, e, a, s, o) => (n) => n.ellipse(t, e, a, s, o || 0, 0, 2 * Math.PI),
   rect: (t, e, a, s, o) => (n) => {
    ((o = Math.min(o || 0, a / 2, s / 2)),
     n.moveTo(t + o, e),
     n.arcTo(t + a, e, t + a, e + s, o),
     n.arcTo(t + a, e + s, t, e + s, o),
     n.arcTo(t, e + s, t, e, o),
     n.arcTo(t, e, t + a, e, o),
     n.closePath());
   },
   poly: (t) => (e) => {
    (t.forEach(([t, a], s) => (s ? e.lineTo(t, a) : e.moveTo(t, a))), e.closePath());
   },
   leaf: (t, e, a, s, o) => (n) => {
    const i = Math.cos(o),
     r = Math.sin(o),
     l = (e, a) => t + e * i - a * r,
     c = (t, a) => e + t * r + a * i;
    (n.moveTo(l(-a / 2, 0), c(-a / 2, 0)),
     n.quadraticCurveTo(l(0, -s), c(0, -s), l(a / 2, 0), c(a / 2, 0)),
     n.quadraticCurveTo(l(0, s), c(0, s), l(-a / 2, 0), c(-a / 2, 0)),
     n.closePath());
   },
   blob: (t, e, a, s, o, n) => (i) => {
    const r = [];
    for (let i = 0; i < s; i++) {
     const l = (i / s) * Math.PI * 2,
      c = a * (1 - (n || 0.16) + o() * (n || 0.16) * 2);
     r.push([t + Math.cos(l) * c, e + Math.sin(l) * c * 0.9]);
    }
    i.moveTo((r[0][0] + r[s - 1][0]) / 2, (r[0][1] + r[s - 1][1]) / 2);
    for (let t = 0; t < s; t++) {
     const e = r[t],
      a = r[(t + 1) % s];
     i.quadraticCurveTo(e[0], e[1], (e[0] + a[0]) / 2, (e[1] + a[1]) / 2);
    }
    i.closePath();
   },
   scallop: (t, e, a, s) => (o) => {
    for (let n = 0; n < s; n++) {
     const i = (n / s) * Math.PI * 2,
      r = ((n + 1) / s) * Math.PI * 2,
      l = (i + r) / 2,
      c = t + Math.cos(i) * a,
      d = e + Math.sin(i) * a,
      f = t + Math.cos(r) * a,
      p = e + Math.sin(r) * a,
      h = t + Math.cos(l) * a * 1.22,
      m = e + Math.sin(l) * a * 1.22;
     (n || o.moveTo(c, d), o.quadraticCurveTo(h, m, f, p));
    }
    o.closePath();
   },
   flower: (t, e, a, s) => (o) => {
    s = s || 5;
    for (let n = 0; n < s; n++) {
     const i = (n / s) * Math.PI * 2;
     (o.moveTo(t, e),
      o.ellipse(t + Math.cos(i) * a * 0.62, e + Math.sin(i) * a * 0.62, 0.5 * a, 0.32 * a, i, 0, 2 * Math.PI));
    }
   },
  };
  return {
   INK: t,
   shade: s,
   rng: o,
   fibre: i,
   grain: function (t, e, a, s, o, n) {
    const r = t.createPattern(i(), "repeat");
    (t.save(), (t.globalAlpha = null == n ? 1 : n), (t.fillStyle = r), t.fillRect(e, a, s, o), t.restore());
   },
   cut: function (e, a, o, n) {
    const i = (n = n || {}).s || 1;
    (e.save(),
     (e.shadowColor = n.shadow || "rgba(70,40,16,.38)"),
     (e.shadowBlur = (null == n.blur ? 2.2 : n.blur) * i),
     (e.shadowOffsetX = -0.8 * i),
     (e.shadowOffsetY = 1.6 * i),
     (e.fillStyle = o),
     e.beginPath(),
     a(e),
     e.fill(),
     e.restore(),
     !1 !== n.lip &&
      (e.save(),
      e.beginPath(),
      a(e),
      e.clip(),
      e.translate(-1.1 * i, 1.5 * i),
      e.beginPath(),
      a(e),
      (e.lineWidth = 1.6 * i),
      (e.strokeStyle = n.lip || s(o, 0.32)),
      (e.globalAlpha = 0.85),
      e.stroke(),
      e.restore()),
     n.edge &&
      (e.save(),
      e.beginPath(),
      a(e),
      (e.lineWidth = n.edge * i),
      (e.strokeStyle = n.ink || t),
      e.stroke(),
      e.restore()));
   },
   P: r,
   inkEdge: function (a, s, o) {
    const n = a.width,
     i = a.height,
     r = a.getContext("2d");
    let l;
    try {
     l = r.getImageData(0, 0, n, i);
    } catch (t) {
     return;
    }
    const c = l.data,
     d = new Uint8Array(n * i);
    for (let t = 0; t < n * i; t++) d[t] = c[4 * t + 3] > 120 ? 1 : 0;
    const [f, p, h] = e(o || t),
     m = s * s,
     u = [];
    for (let t = -Math.ceil(s); t <= Math.ceil(s); t++)
     for (let e = -Math.ceil(s); e <= Math.ceil(s); e++) e * e + t * t <= m && (e || t) && u.push([e, t]);
    for (let t = 0; t < i; t++)
     for (let e = 0; e < n; e++) {
      const a = t * n + e;
      if (d[a]) continue;
      let s = !1;
      for (let a = 0; a < u.length && !s; a++) {
       const o = e + u[a][0],
        r = t + u[a][1];
       o >= 0 && r >= 0 && o < n && r < i && d[r * n + o] && (s = !0);
      }
      s && ((c[4 * a] = f), (c[4 * a + 1] = p), (c[4 * a + 2] = h), (c[4 * a + 3] = 255));
     }
    r.putImageData(l, 0, 0);
   },
   hex: e,
  };
 })();
