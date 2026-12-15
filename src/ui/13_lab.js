const Lab = (() => {
 function t(t) {
  const e = $("#quizCard");
  return ((e.innerHTML = t), $("#quiz").classList.add("active"), e);
 }
 function e() {
  $("#quiz").classList.remove("active");
 }
 let a = null;
 function s(s, o, n) {
  return (
   (n = n || {}),
   new Promise((i) => {
    a = () => {
     (Voice.stop(), e(), i({ ok: !0, aborted: !0 }));
    };
    const r = n.keep ? o : shuffle(o),
     l = t(
      `<div class="qhead"><span class="tag">${esc(n.tag || "實驗")}</span>${n.step ? `<span class="tag">${esc(n.step)}</span>` : ""}<span class="sp"></span><button class="btn small ghostbtn" id="lbSay">🔊</button></div>\n        <div class="qtext">${rubyText(s)}</div>${n.svg || ""}<div class="${r.some((t) => t.svg) ? "row" : ""}">${r.map((t, e) => `<button class="btn qopt lb" data-i="${e}" ${window.__labCheat && t.ok ? 'data-ok="1"' : ""} ${t.svg ? 'style="flex:1;text-align:center"' : ""}>${t.svg || ""}${rubyText(t.t)}</button>`).join("")}</div><div id="lbFb"></div>`,
     );
    (($("#lbSay").onclick = () => Voice.say(s, "narr")),
     !1 !== n.read && Voice.say(s, "narr"),
     $$(".lb", l).forEach((t) => {
      t.onclick = () => {
       const e = r[Number(t.dataset.i)];
       if (n.anyOk)
        return (
         Music.sfx("click"),
         $$(".lb", l).forEach((t) => {
          t.disabled = !0;
         }),
         t.classList.add("on"),
         Voice.stop(),
         setTimeout(() => i({ ok: !0, pick: e }), 250)
        );
       if ((Music.sfx(e.ok ? "right" : "wrong"), n.retry && !e.ok)) {
        $$(".lb", l).forEach((e) => {
         ((e.disabled = !0), e === t && e.classList.add("wrong"));
        });
        const a =
         "實驗失敗了！" +
         (n.hint || "再看一次實驗的現象，想一想原因。") +
         "這次的結果不會寫進歲時筆記，實驗要從頭再做一次。";
        return (
         ($("#lbFb").innerHTML =
          `<div class="feedback no">✘ ${rubyText(a)}</div><div class="row" style="margin-top:8px"><span class="sp"></span><button class="btn" id="lbGo">🔁 重新做實驗</button></div>`),
         Voice.say(a, "narr"),
         void ($("#lbGo").onclick = () => {
          (Voice.stop(), i({ ok: !1, pick: e }));
         })
        );
       }
       ($$(".lb", l).forEach((e, a) => {
        ((e.disabled = !0), r[a].ok ? e.classList.add("right") : e === t && e.classList.add("wrong"));
       }),
        ($("#lbFb").innerHTML =
         `<div class="feedback ${e.ok ? "ok" : "no"}">${e.ok ? "✔ " : ""}${rubyText(n.explain || "")}</div><div class="row" style="margin-top:8px"><span class="sp"></span><button class="btn" id="lbGo">繼續</button></div>`),
        n.explain && Voice.say(n.explain, "narr"),
        ($("#lbGo").onclick = () => {
         (Voice.stop(), i({ ok: !!e.ok, pick: e }));
        }));
      };
     }));
   })
  );
 }
 function o(e, a, s) {
  return new Promise((o) => {
   (t(
    `<div class="qtext">${rubyText(e)}</div><div class="pz">${a}</div><div class="row"><span class="sp"></span><button class="btn" id="lbGo">${s || "繼續"}</button></div>`,
   ),
    Voice.say(e, "narr"),
    ($("#lbGo").onclick = () => {
     (Voice.stop(), o());
    }));
  });
 }
 function n(t) {
  (G.state.notes.includes(t) || G.state.notes.push(t), toast("📒 實驗成功，寫進歲時筆記"));
 }
 async function i(t) {
  for (let e = 1; ; e++) {
   const a = await t(e);
   if ("abort" === a) return !1;
   if (a) return !0;
  }
 }
 const r = (t) => Object.assign({ retry: !0 }, t),
  l = (t) => (t.aborted ? "abort" : !!t.ok);
 // ===== 社會科「實驗室」：預測 → 觀察（動手分類／排序）→ 解釋 → 換個條件 =====
 const LABDEF = {
  faithLab: { title: "信仰小研究所", who: "pastor", kind: "sort", c: "3-1:respect",
   ask: "廣場上散落著各種信仰活動的卡片。先猜猜看：它們可以怎麼分類？",
   predict: ["照「在哪裡進行」分", "照「誰發明的」分", "照「顏色」分"], predictRight: 0,
   bins: ["廟宇", "教堂、教會", "原住民族部落"],
   items: [["拜土地公祈求豐收", 0], ["媽祖遶境", 0], ["做禮拜、唱詩歌", 1], ["禱告祈求家人平安", 1], ["排灣族五年祭", 2], ["鄒族戰祭", 2], ["泰雅族遵守祖訓", 2], ["點光明燈", 0]],
   why: "分完以後，三邊的人大多在祈求什麼？", whyOpts: [["平安、豐收、家人健康", 1], ["比誰的聲音大", 0], ["讓別人改信自己的宗教", 0]],
   explain: "不同的信仰有不同的場所和活動，但大多都是希望家人平安、人心安定。尊重彼此，才能好好相處。",
   note: "信仰小研究所：不同信仰的場所和活動不同，祈求的大多是平安與豐收，要互相尊重。" },
  streetLab: { title: "老街時光機", who: "cloth", kind: "order", c: "3-2:form",
   ask: "把老街的照片照時間排好。先猜猜看：老街大多是怎麼發展起來的？",
   predict: ["先有人潮和交易，才慢慢形成老街", "政府一次蓋好整條街", "先蓋大樓，後來變成老街"], predictRight: 0,
   items: ["廟口或港口附近人潮聚集", "攤販和市集出現", "蓋起店鋪街屋，形成商店街", "交通改變，部分老街沒落", "整修保存，成為觀光景點"],
   why: "老街為什麼常在廟口或港口附近？", whyOpts: [["那裡人潮多、交通方便，容易形成市集", 1], ["那裡的地比較便宜", 0], ["政府規定只能蓋在那裡", 0]],
   explain: "老街常在交通便利、人潮聚集的地方（像廟口、港口）發展起來。後來交通改變，有的老街沒落，經過整修保存，又成為家鄉的文化特色。",
   note: "老街時光機：人潮聚集→市集→商店街→交通改變而沒落→整修保存、活化。" },
  fieldLab: { title: "晨昏觀測站", who: "oldfarmer", kind: "sort", c: "4-1:solar",
   ask: "把這些生活作息分到「傳統」和「現代」。先猜猜看：兩者最大的差別是什麼？",
   predict: ["依照的時間（自然、農曆／陽曆、工作時間）不同", "傳統的人比較懶", "現代人不用睡覺"], predictRight: 0,
   bins: ["傳統作息", "現代作息"],
   items: [["日出而作，日入而息", 0], ["翻農民曆決定插秧的日子", 0], ["布農族看木刻畫曆安排祭典", 0], ["週休二日去旅行", 1], ["夜班工作，白天睡覺", 1], ["看陽曆行事曆安排開學", 1], ["依季節收割稻米", 0], ["便利商店 24 小時營業", 1]],
   why: "現代作息和傳統作息最大的不同是什麼？", whyOpts: [["現代多依陽曆和工作時間安排，生活更多元", 1], ["現代人不需要休息", 0], ["傳統作息完全不看季節", 0]],
   explain: "傳統作息依照自然變化、農曆或族群自己的曆法；現代作息多依陽曆和工作時間，生活方式更多元。",
   note: "晨昏觀測站：傳統作息配合自然與農曆；現代作息依陽曆、星期與工作時間。" },
  festLab: { title: "節慶時間輪", who: "keeper", kind: "order", c: "4-2:han",
   ask: "把漢人的傳統節慶照農曆時間排成一輪。先猜猜看：節慶為什麼大多照農曆？",
   predict: ["因為以前的生活和農事配合農曆", "因為農曆比較好記", "因為陽曆是最近才有的"], predictRight: 0,
   items: ["春節（一月一日）", "元宵節（一月十五日）", "端午節（五月五日）", "中元節（七月十五日）", "中秋節（八月十五日）", "除夕（十二月最後一天）"],
   why: "哪一個傳統節日不是照農曆日期過的？", whyOpts: [["清明節，配合國曆四月初", 1], ["端午節", 0], ["中秋節", 0]],
   explain: "漢人的傳統生活依照農曆安排農事，節慶也配合農曆，常在農閒時舉辦。清明節則是配合陽曆日期。",
   note: "節慶時間輪：春節→元宵→端午→中元→中秋→除夕（農曆）；清明節配合國曆。" },
  dayLab: { title: "節日分類館", who: "teacher", kind: "sort", c: "4-3:life",
   ask: "把現代的節日放進正確的分類。先猜猜看：現代節日可以怎麼分？",
   predict: ["依照節日的意義或對象分類", "依照放不放假分", "依照好不好玩分"], predictRight: 0,
   bins: ["國家紀念", "人生階段", "職業", "文化與宗教"],
   items: [["開國紀念日", 0], ["和平紀念日", 0], ["兒童節", 1], ["母親節", 1], ["教師節", 2], ["警察節", 2], ["耶誕節", 3], ["潑水節", 3]],
   why: "現代的節日大多依照哪一種曆法安排？", whyOpts: [["陽曆（國曆），所以日期每年固定", 1], ["農曆", 0], ["木刻畫曆", 0]],
   explain: "現代節日多依陽曆，有和國家歷史有關的、人生階段的、各行各業的，也有受不同文化影響的節日。",
   note: "節日分類館：現代節日依陽曆，分為國家紀念、人生階段、職業、文化與宗教。" },
 };
 function sortUI(d) {
  return new Promise((done) => {
   const items = shuffle(d.items.map((x, i) => i));
   const sel = {};
   const el = t(`<div class="qhead"><span class="tag">🧪 ${esc(d.title)}</span><span class="tag">觀察・動手分類</span></div><div class="qtext">${rubyText("點每一張卡片下面的分類，把它放進正確的籃子。")}</div><div class="lsort">${items
    .map((k) => `<div class="mrow" data-k="${k}"><div class="ml">${esc(d.items[k][0])}</div><div class="mr">${d.bins.map((b, j) => `<button class="mchip" data-j="${j}">${esc(b)}</button>`).join("")}</div></div>`)
    .join("")}</div><div id="lbFb"></div><div class="row"><span class="sp"></span><button class="btn blue" id="lbOk">分好了</button></div>`);
   $$(".mrow", el).forEach((row) =>
    $$(".mchip", row).forEach((b) => {
     b.onclick = () => {
      sel[row.dataset.k] = Number(b.dataset.j);
      $$(".mchip", row).forEach((x) => x.classList.toggle("on", x === b));
      Music.sfx("click");
     };
    }),
   );
   window.__labCheat && items.forEach((k) => (sel[k] = d.items[k][1]));
   $("#lbOk").onclick = () => {
    if (Object.keys(sel).length < items.length) return toast("還有卡片沒分好喔");
    const wrong = items.filter((k) => sel[k] !== d.items[k][1]);
    $$(".mrow", el).forEach((row) => row.classList.add(sel[row.dataset.k] === d.items[row.dataset.k][1] ? "right" : "wrong"));
    $("#lbOk").remove();
    done(!wrong.length);
   };
  });
 }
 function orderUI(d) {
  return new Promise((done) => {
   const idx = shuffle(d.items.map((x, i) => i)),
    seq = [];
   const el = t(`<div class="qhead"><span class="tag">🧪 ${esc(d.title)}</span><span class="tag">觀察・動手排序</span></div><div class="qtext">${rubyText("依照時間先後，一張一張點下去。")}</div><div class="olist">${idx
    .map((k) => `<button class="btn qopt ord" data-k="${k}"><span class="num"></span>${esc(d.items[k])}</button>`)
    .join("")}</div><div id="lbFb"></div><div class="row"><button class="btn ghostbtn" id="lbRe">重排</button><span class="sp"></span><button class="btn blue" id="lbOk">排好了</button></div>`);
   const draw = () => $$(".ord", el).forEach((b) => {
    const p = seq.indexOf(Number(b.dataset.k));
    b.querySelector(".num").textContent = p < 0 ? "" : p + 1 + "　";
    b.classList.toggle("on", p >= 0);
   });
   $$(".ord", el).forEach((b) => {
    b.onclick = () => {
     const k = Number(b.dataset.k);
     seq.includes(k) || (seq.push(k), Music.sfx("click"), draw());
    };
   });
   $("#lbRe").onclick = () => {
    seq.length = 0;
    draw();
   };
   window.__labCheat && idx.forEach((k, i) => (seq[i] = i));
   $("#lbOk").onclick = () => {
    if (seq.length < idx.length) return toast("還沒排完喔");
    const ok = seq.every((k, i) => k === i);
    $$(".ord", el).forEach((b) => {
     const k = Number(b.dataset.k);
     b.classList.add(seq.indexOf(k) === k ? "right" : "wrong");
    });
    $("#lbOk").remove();
    $("#lbRe").remove();
    done(ok);
   };
  });
 }
 async function runLab(key) {
  const d = LABDEF[key];
  await Dialog.play("lab_" + key + "0", [[d.who, d.ask, { mood: "happy" }]]);
  await s("【預測】" + d.ask.replace(/^.*?。/, ""), d.predict.map((x, i) => ({ t: x, ok: i === d.predictRight })), { tag: d.title, step: "預測", anyOk: !0, keep: !0 });
  const ok = await i(async (round) => {
   const good = await ("sort" === d.kind ? sortUI(d) : orderUI(d));
   if (!good) {
    $("#lbFb").innerHTML = `<div class="feedback no">✘ ${rubyText("實驗失敗了！有幾張放錯了。再看一次卡片上的內容，想一想它屬於哪裡。這次的結果不會寫進歲時筆記，要從頭再做一次。")}</div><div class="row" style="margin-top:8px"><span class="sp"></span><button class="btn" id="lbGo">🔁 重新做</button></div>`;
    Music.sfx("wrong");
    G.recordConcept(d.c, !1);
    return await new Promise((res) => {
     $("#lbGo").onclick = () => res(!1);
    });
   }
   Music.sfx("right");
   const w = await s("【解釋】" + d.why, d.whyOpts.map(([x, k]) => ({ t: x, ok: !!k })), r({ tag: d.title, step: "解釋", explain: d.explain }));
   if (w.aborted) return "abort";
   G.recordConcept(d.c, !!w.ok);
   return !!w.ok;
  });
  e();
  if (!ok) return !1;
  n(d.note);
  G.state.gold += 20;
  G.gainExp(30);
  toast("🧪 實驗成功！得到 20 銅錢、30 經驗值");
  return !0;
 }
 const API = {
  choice: s,
  show: o,
  close: e,
  untilOk: i,
  DEF: LABDEF,
  abort: function () {
   const t = a;
   ((a = null), t && t());
  },
 };
 Object.keys(LABDEF).forEach((k) => (API[k] = () => runLab(k)));
 return API;
})();
