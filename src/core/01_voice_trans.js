const Voice = (() => {
  let t = [],
   e = null;
  const a = {
   narr: [1, 0.92],
   me_b: [1.25, 1],
   me_g: [1.45, 1],
   ying: [1.7, 1.02],
   jing: [0.95, 0.95],
   lan: [1.35, 1.05],
   elder: [0.8, 0.88],
   kid: [1.6, 1.05],
   ember: [0.5, 0.85],
   tycoon: [0.75, 1.1],
   monk: [0.7, 0.9],
   myth: [1.1, 1],
   npc: [1.1, 1],
   ghost: [0.6, 0.85],
  };
  function s() {
   try {
    ((t = speechSynthesis.getVoices() || []),
     (e =
      t.find((t) => /zh[-_]TW/i.test(t.lang)) ||
      t.find((t) => /zh[-_](HK|Hant)/i.test(t.lang)) ||
      t.find((t) => /^zh/i.test(t.lang)) ||
      null));
   } catch (t) {}
  }
  if ("undefined" != typeof speechSynthesis) {
   s();
   try {
    speechSynthesis.onvoiceschanged = s;
   } catch (t) {}
  }
  function o() {
   try {
    speechSynthesis.cancel();
   } catch (t) {}
   Music.setDuck(!1);
  }
  return {
   say: function (t, s) {
    return new Promise((n) => {
     if (!Settings.voice || "undefined" == typeof speechSynthesis || !t) return n();
     try {
      o();
      const i = new SpeechSynthesisUtterance(
        String(t)
         .replace(/[「」『』]/g, "，")
         .replace(/（.*?）/g, ""),
       ),
       r = a[s] || a.npc;
      ((i.pitch = Math.min(2, r[0])), (i.rate = r[1]), (i.lang = "zh-TW"), e && (i.voice = e));
      let l = !1;
      const c = () => {
       l || ((l = !0), Music.setDuck(!1), n());
      };
      ((i.onend = c),
       (i.onerror = c),
       Music.setDuck(!0),
       speechSynthesis.speak(i),
       setTimeout(c, 1500 + 320 * t.length));
     } catch (t) {
      n();
     }
    });
   },
   stop: o,
  };
 })();
const Trans = (() => {
  let t = null,
   e = null,
   a = 0,
   s = 0,
   o = 0;
  const n = (t) => {
   const e = 43758.5453 * Math.sin(127.1 * t + 311.7);
   return e - Math.floor(e);
  };
  const i = () => Math.hypot(a, s),
   r = {
    fade: {
     color: "#000",
     draw(t) {
      ((e.fillStyle = `rgba(0,0,0,${t})`), e.fillRect(0, 0, a, s));
     },
    },
    iris: {
     color: "#06060c",
     draw(t, o) {
      const n = Math.max(0, (1 - t) * i() * 0.62);
      if (
       ((e.fillStyle = "#06060c"),
       e.beginPath(),
       e.rect(0, 0, a, s),
       e.moveTo(a / 2 + n, s / 2),
       e.arc(a / 2, s / 2, n, 0, 2 * Math.PI, !0),
       e.closePath(),
       e.fill("evenodd"),
       n > 2 && t > 0.02)
      ) {
       const o = e.createRadialGradient(a / 2, s / 2, 0.8 * n, a / 2, s / 2, n + 4);
       (o.addColorStop(0, "rgba(255,210,120,0)"),
        o.addColorStop(1, `rgba(255,200,110,${0.55 * Math.sin(t * Math.PI)})`),
        (e.fillStyle = o),
        e.beginPath(),
        e.arc(a / 2, s / 2, n + 4, 0, 7),
        e.fill());
      }
     },
    },
    leaves: {
     color: "#163a2a",
     draw(t, o) {
      const i = t * (a + 360) - 180;
      ((e.fillStyle = "#163a2a"), e.beginPath(), e.moveTo(-10, -10));
      for (let t = -10; t <= s + 20; t += 24) e.lineTo(i + 40 * Math.sin(0.05 * t + 4 * o), t);
      (e.lineTo(-10, s + 20), e.fill());
      for (let a = 0; a < 46; a++) {
       const r = n(a) * s,
        l = i + 260 * (n(a + 50) - 0.3) + 20 * Math.sin(3 * o + a);
       if (t <= 0 || t >= 1) break;
       (e.save(),
        e.translate(l, r),
        e.rotate(o * (2 + 3 * n(a)) + a),
        (e.fillStyle = ["#4fae5a", "#8ac850", "#e8b84a", "#2f7a42"][a % 4]),
        e.beginPath(),
        e.ellipse(0, 0, 14 + 10 * n(a + 9), 6, 0, 0, 7),
        e.fill(),
        (e.strokeStyle = "#1a3a22"),
        (e.lineWidth = 1.5),
        e.beginPath(),
        e.moveTo(-12, 0),
        e.lineTo(12, 0),
        e.stroke(),
        e.restore());
      }
     },
    },
    sparkle: {
     color: "#2a1840",
     draw(t, o) {
      ((e.fillStyle = `rgba(42,24,64,${t})`), e.fillRect(0, 0, a, s));
      for (let i = 0; i < 70; i++) {
       const r = Math.sin(t * Math.PI) * (0.4 + 0.6 * Math.abs(Math.sin(3 * o + i))),
        l = n(i) * a + 20 * Math.sin(o + i),
        c = n(i + 7) * s - 60 * t * n(i + 3),
        d = e.createRadialGradient(l, c, 0, l, c, 9);
       (d.addColorStop(0, `rgba(240,255,150,${r})`),
        d.addColorStop(1, "rgba(240,255,150,0)"),
        (e.fillStyle = d),
        e.fillRect(l - 9, c - 9, 18, 18));
      }
     },
    },
    wind: {
     color: "#5a5040",
     draw(t, o) {
      const i = t * (a + s) * 1.15;
      ((e.fillStyle = "#5a5040"),
       e.beginPath(),
       e.moveTo(0, 0),
       e.lineTo(i, 0),
       e.lineTo(i - s, s),
       e.lineTo(0, s),
       e.fill(),
       (e.strokeStyle = "rgba(232,214,160,.7)"),
       (e.lineWidth = 3),
       (e.lineCap = "round"));
      for (let t = 0; t < 26; t++) {
       const a = n(t) * s,
        o = i - a + 220 * (n(t + 3) - 0.2),
        r = 60 + 120 * n(t + 1);
       (e.beginPath(), e.moveTo(o, a), e.lineTo(o + r, a - 0.08 * r), e.stroke());
      }
     },
    },
    blinds: {
     color: "#2a2030",
     draw(t) {
      const o = s / 10;
      for (let s = 0; s < 10; s++) {
       const n = o * Math.min(1, Math.max(0, 1.25 * t - 0.025 * s));
       ((e.fillStyle = "#2a2030"),
        e.fillRect(0, s * o, a, n),
        (e.fillStyle = "#ffd25a"),
        e.fillRect(0, s * o + n - 2, a, n > 1 && n < o ? 2 : 0));
      }
     },
    },
    smoke: {
     color: "#4a484e",
     draw(t, o) {
      ((e.fillStyle = `rgba(74,72,78,${Math.max(0, 1.4 * t - 0.4)})`), e.fillRect(0, 0, a, s));
      for (let i = 0; i < 34; i++) {
       const r = n(i) * a,
        l = s - n(i + 4) * s * t * 1.4 + 40,
        c = (80 + 140 * n(i + 2)) * Math.min(1, 1.6 * t);
       if (c <= 0) continue;
       const d = e.createRadialGradient(r, l, 0, r, l, c);
       (d.addColorStop(0, "rgba(96,94,100,.95)"),
        d.addColorStop(1, "rgba(96,94,100,0)"),
        (e.fillStyle = d),
        e.beginPath(),
        e.arc(r + 10 * Math.sin(o + i), l, c, 0, 7),
        e.fill());
      }
     },
    },
    ripple: {
     color: "#14304a",
     draw(t, o) {
      const n = t * i() * 0.6;
      ((e.fillStyle = "#14304a"), e.beginPath(), e.arc(a / 2, 0.55 * s, n, 0, 7), e.fill());
      for (let t = 1; t <= 4; t++) {
       const i = n + 26 * t + ((60 * o) % 26);
       ((e.strokeStyle = `rgba(160,210,255,${0.5 / t})`),
        (e.lineWidth = 3),
        e.beginPath(),
        e.ellipse(a / 2, 0.55 * s, i, 0.9 * i, 0, 0, 7),
        e.stroke());
      }
     },
    },
    swirl: {
     color: "#fff8dc",
     draw(t, o) {
      (e.save(), e.translate(a / 2, s / 2), e.rotate(1.6 * o + 3 * t));
      for (let a = 0; a < 18; a++)
       (e.rotate(Math.PI / 9),
        (e.fillStyle = a % 2 ? `rgba(255,214,90,${0.5 * t})` : `rgba(160,130,255,${0.45 * t})`),
        e.beginPath(),
        e.moveTo(0, 0),
        e.lineTo(i(), -60 - 120 * t),
        e.lineTo(i(), 60 + 120 * t),
        e.fill());
      e.restore();
      const n = e.createRadialGradient(a / 2, s / 2, 0, a / 2, s / 2, 0.6 * i() * t + 1);
      (n.addColorStop(0, `rgba(255,252,230,${Math.min(1, 1.3 * t)})`),
       n.addColorStop(0.7, `rgba(255,240,190,${t})`),
       n.addColorStop(1, `rgba(255,240,190,${t * t})`),
       (e.fillStyle = n),
       e.fillRect(0, 0, a, s));
     },
    },
    burst: {
     color: "#fffbea",
     draw(t, o) {
      (e.save(), e.translate(a / 2, s / 2), e.rotate(0.4 * o), (e.fillStyle = `rgba(255,230,140,${0.6 * t})`));
      for (let t = 0; t < 14; t++)
       (e.rotate((2 * Math.PI) / 14), e.beginPath(), e.moveTo(0, 0), e.lineTo(i(), -40), e.lineTo(i(), 40), e.fill());
      e.restore();
      const n = e.createRadialGradient(a / 2, s / 2, 0, a / 2, s / 2, 0.55 * i());
      (n.addColorStop(0, `rgba(255,255,245,${Math.min(1, 1.5 * t)})`),
       n.addColorStop(1, `rgba(255,248,220,${t * t})`),
       (e.fillStyle = n),
       e.fillRect(0, 0, a, s));
     },
    },
    sepia: {
     color: "#d9c8a4",
     draw(t, o) {
      ((e.fillStyle = `rgba(217,200,164,${t})`), e.fillRect(0, 0, a, s), (e.fillStyle = `rgba(80,60,30,${0.25 * t})`));
      for (let t = 0; t < 160; t++) e.fillRect(n(t + Math.floor(12 * o)) * a, n(3 * t + Math.floor(12 * o)) * s, 2, 2);
      for (let t = 0; t < 3; t++) {
       const i = n(t + Math.floor(8 * o)) * a;
       e.fillRect(i, 0, 1.5, s);
      }
      const r = e.createRadialGradient(a / 2, s / 2, 0.3 * s, a / 2, s / 2, 0.6 * i());
      (r.addColorStop(0, "rgba(60,40,20,0)"),
       r.addColorStop(1, `rgba(60,40,20,${0.6 * t})`),
       (e.fillStyle = r),
       e.fillRect(0, 0, a, s));
     },
    },
    powerdown: {
     color: "#000",
     draw(t) {
      e.fillStyle = "#000";
      const o = Math.min(1, t / 0.6),
       n = Math.max(0, (t - 0.6) / 0.4),
       i = (s / 2) * (1 - o);
      if ((e.fillRect(0, 0, a, s / 2 - i), e.fillRect(0, s / 2 + i, a, s / 2 - i + 1), o >= 1)) {
       e.fillRect(0, 0, a, s);
       const t = a * (1 - n);
       ((e.fillStyle = `rgba(230,240,255,${1 - n})`),
        e.fillRect(a / 2 - t / 2, s / 2 - 2, t, 4),
        (e.shadowColor = "#bfe6ff"),
        (e.shadowBlur = 20),
        e.fillRect(a / 2 - t / 2, s / 2 - 1, t, 2),
        (e.shadowBlur = 0));
      } else
       ((e.fillStyle = `rgba(220,235,255,${0.35 * o})`),
        e.fillRect(0, s / 2 - i, a, 3),
        e.fillRect(0, s / 2 + i - 3, a, 3));
     },
    },
   };
  function l(n, i, l, c) {
   return new Promise((d) => {
    !(function () {
     (t ||
      ((t = document.createElement("canvas")),
      (t.id = "transfx"),
      document.body.appendChild(t),
      (e = t.getContext("2d"))),
      (a = window.innerWidth),
      (s = window.innerHeight));
     const o = Math.min(2, window.devicePixelRatio || 1);
     (t.width !== Math.round(a * o) && ((t.width = Math.round(a * o)), (t.height = Math.round(s * o))),
      e.setTransform(o, 0, 0, o, 0, 0),
      (t.style.display = "block"));
    })();
    const f = r[n] || r.fade,
     p = performance.now(),
     h = G.fastText ? 30 : c,
     m = ++o,
     u = () => {
      if (m !== o) return d();
      const n = Math.min(1, (performance.now() - p) / h),
       r = n < 0.5 ? 2 * n * n : 1 - Math.pow(-2 * n + 2, 2) / 2,
       c = i + (l - i) * r;
      (e.clearRect(0, 0, a, s),
       f.draw(c, performance.now() / 1e3),
       n < 1 ? requestAnimationFrame(u) : (0 === l && (e.clearRect(0, 0, a, s), (t.style.display = "none")), d()));
     };
    u();
   });
  }
  const c = {
   iris: "door",
   leaves: "dash",
   sparkle: "magic",
   wind: "dash",
   blinds: "cursor",
   smoke: "dash",
   ripple: "heal",
   swirl: "summon",
   burst: "save",
   sepia: null,
   powerdown: "off",
  };
  function d(t, e) {
   return (c[t] && Music.sfx(c[t]), l(t, 0, 1, e || ("powerdown" === t ? 900 : 650)));
  }
  function f(t, e) {
   return l(t, 1, 0, e || 600);
  }
  const p = {
    school: "iris",
    forest: "leaves",
    village: "sparkle",
    cave: "iris",
    plain: "wind",
    city: "blinds",
    mine: "iris",
    port: "smoke",
    pier: "ripple",
    cavedeep: "iris",
    minedeep: "iris",
    fogpier: "smoke",
   },
   h = { portal: "swirl", hope: "burst", fossil: "sepia", memory: "sepia", black: "powerdown", sky: "burst" };
  return {
   cover: d,
   uncover: f,
   play: async function (t, e) {
    (await d(t), e && (await sleep(e)), await f(t));
   },
   forMap: (t) => p[t] || "fade",
   forBg: (t) => h[t] || null,
  };
 })();
