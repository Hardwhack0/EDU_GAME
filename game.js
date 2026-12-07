/* Kyber-detektiv: herní logika (čisté JS, bez závislostí) */
(function () {
  "use strict";

  var D = window.GAME_DATA;
  var KEY = "kyber-detektiv-v1";
  var app = document.getElementById("app");
  var hud = document.getElementById("hud");
  var S = load();

  /* ---------- stav a uložení ---------- */
  function fresh() { return { v: 1, stage: "intro", pre: null, post: null, cases: {} }; }
  function load() {
    try {
      var j = JSON.parse(localStorage.getItem(KEY));
      if (j && j.v === 1) return j;
    } catch (e) { /* bez localStorage hra funguje dál */ }
    return fresh();
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignoruj */ }
  }

  /* ---------- pomocné funkce ---------- */
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }
  function doneCount() { return Object.keys(S.cases).length; }
  function totals() {
    var s = 0, m = 0;
    Object.keys(S.cases).forEach(function (k) { s += S.cases[k].score; m += S.cases[k].max; });
    return { score: s, max: m };
  }
  function caseMax(c) {
    var red = c.clues.filter(function (x) { return x.red; }).length;
    return red > 0 ? 10 * red + 20 : 40;
  }
  function set(html) {
    app.innerHTML = html;
    window.scrollTo(0, 0);
    renderHud();
  }
  function toast(msg) {
    var t = document.createElement("div");
    t.className = "toast";
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2600);
  }
  function renderHud() {
    var t = totals();
    var parts = [];
    if (S.pre) parts.push("Vstupní test: <b>" + S.pre.score + "/" + S.pre.total + "</b>");
    if (S.stage !== "intro" && S.stage !== "pre") {
      parts.push("Spisy: <b>" + doneCount() + "/" + D.cases.length + "</b>");
      parts.push("Body: <b>" + t.score + "</b>");
    }
    hud.innerHTML = parts.join(" ");
  }

  function go(stage) {
    S.stage = stage;
    save();
    render();
  }
  function render() {
    switch (S.stage) {
      case "pre": return startQuiz("pre");
      case "post": return startQuiz("post");
      case "hub": return hub();
      case "final": return finalReport();
      default: return intro();
    }
  }

  /* ---------- úvod ---------- */
  function intro() {
    set(
      '<div class="hero">' +
        '<div class="sub">KANCELÁŘ SOUKROMÉHO KYBER-DETEKTIVA</div>' +
        "<h1>Kdo ti píše?<br>Případy z online světa</h1>" +
      "</div>" +
      '<div class="card">' +
        '<span class="stamp">Přísně tajné</span>' +
        '<h2 class="mt">Vítej, detektive.</h2>' +
        "<p>Do kanceláře ti chodí klienti se zvláštními zprávami: e-mail od „pošty“, SMS od „banky“, lákavý e-shop. Tvým úkolem je <b>najít stopy podvodu</b> a rozhodnout, jestli jde o útok, nebo o pravou zprávu.</p>" +
        '<ol class="rules-list">' +
          "<li><b>Vstupní test</b> (8 otázek) zjistí, co už víš.</li>" +
          "<li><b>5 spisů</b>: klikáním označuješ podezřelé části důkazu. Lupa ti prozradí detaily. Za správné stopy body získáš, za falešné poplachy ztratíš.</li>" +
          "<li><b>Závěrečný výslech</b> (stejné otázky) ukáže, o kolik ses zlepšil.</li>" +
        "</ol>" +
        '<p class="muted">Hra trvá asi 10–15 minut a postup se ukládá v prohlížeči.</p>' +
        '<div class="row mt"><button class="btn" id="start">Přijmout případ →</button></div>' +
      "</div>"
    );
    document.getElementById("start").onclick = function () { go("pre"); };
  }

  /* ---------- kvíz (vstupní / závěrečný) ---------- */
  function startQuiz(kind) {
    var qs = shuffle(D.quiz.slice()).map(function (q) {
      return { q: q, order: shuffle(q.o.map(function (_, i) { return i; })) };
    });
    var i = 0, res = {}, label = kind === "pre" ? "Vstupní test" : "Závěrečný výslech";

    function show() {
      var q = qs[i].q;
      set(
        '<div class="card">' +
          '<div class="progress"><i style="width:' + (i / qs.length) * 100 + '%"></i></div>' +
          '<div class="qtopic">' + label + " · otázka " + (i + 1) + " / " + qs.length + " · " + q.topic + "</div>" +
          "<h2>" + q.q + "</h2>" +
          '<div id="opts">' +
            qs[i].order.map(function (oi) {
              return '<button class="opt" data-i="' + oi + '">' + q.o[oi] + "</button>";
            }).join("") +
          "</div>" +
          '<div id="fb"></div>' +
        "</div>"
      );
      Array.prototype.forEach.call(app.querySelectorAll(".opt"), function (b) {
        b.onclick = function () { answer(+b.getAttribute("data-i"), b); };
      });
    }

    function answer(oi, btn) {
      var q = qs[i].q;
      var ok = oi === q.a;
      res[q.id] = ok;
      var btns = app.querySelectorAll(".opt");
      Array.prototype.forEach.call(btns, function (b) { b.disabled = true; });
      if (kind === "pre") {
        btn.classList.add("picked");
        setTimeout(next, 450);
        return;
      }
      Array.prototype.forEach.call(btns, function (b) {
        if (+b.getAttribute("data-i") === q.a) b.classList.add("right");
      });
      if (!ok) btn.classList.add("wrong");
      document.getElementById("fb").innerHTML =
        '<div class="explain"><b>' + (ok ? "Správně." : "Ne tak úplně.") + "</b> " + q.why + "</div>" +
        '<button class="btn" id="next">' + (i === qs.length - 1 ? "Dokončit výslech" : "Další →") + "</button>";
      document.getElementById("next").onclick = next;
    }

    function next() {
      i++;
      if (i < qs.length) return show();
      var score = Object.keys(res).filter(function (k) { return res[k]; }).length;
      S[kind] = { score: score, total: qs.length, res: res };
      if (kind === "pre") {
        S.stage = "hub";
        save();
        set(
          '<div class="card center">' +
            '<span class="stamp green big">Test uložen</span>' +
            '<h2 class="mt">Výchozí bod zaznamenán.</h2>' +
            "<p>Správné odpovědi ti zatím neprozradíme. Porovnáš je až na konci, jakmile vyřešíš všechny spisy.</p>" +
            '<button class="btn" id="go">Vstoupit do kanceláře →</button>' +
          "</div>"
        );
        document.getElementById("go").onclick = hub;
      } else {
        go("final");
      }
    }

    show();
  }

  /* ---------- kancelář (výběr případů) ---------- */
  function hub() {
    S.stage = "hub";
    save();
    var n = doneCount(), all = n === D.cases.length;
    var t = totals();
    var cards = D.cases.map(function (c) {
      var r = S.cases[c.id];
      var st = r
        ? "✔ Vyřešeno · " + r.score + "/" + r.max + " b."
        : "▶ Otevřít spis";
      return (
        '<button class="file' + (r ? " done" : "") + '" data-id="' + c.id + '">' +
          '<span class="ico">' + c.icon + "</span>" +
          '<div class="no">SPIS č. ' + c.no + "</div>" +
          "<h3>" + c.title + "</h3>" +
          '<div class="tech">' + c.technique + "</div>" +
          '<div class="st">' + st + "</div>" +
          (r ? '<div class="mini"><i style="width:' + pct(r.score, r.max) + '%"></i></div>' : "") +
        "</button>"
      );
    }).join("");

    set(
      '<h2>Kancelář</h2>' +
      '<p class="muted">Vyřeš všech ' + D.cases.length + " spisů (v libovolném pořadí). Pak tě čeká závěrečný výslech.</p>" +
      '<div class="progress dark"><i style="width:' + pct(n, D.cases.length) + '%"></i></div>' +
      '<div class="grid">' + cards + "</div>" +
      '<div class="card">' +
        "<h3>Závěrečný výslech</h3>" +
        (all
          ? "<p>Všechny spisy jsou uzavřeny (" + t.score + " b. z " + t.max + "). Čas zjistit, o kolik ses zlepšil.</p>"
          : "<p>Odemkne se po vyřešení všech spisů. Zbývá jich " + (D.cases.length - n) + ".</p>") +
        '<div class="row"><button class="btn" id="post"' + (all ? "" : " disabled") + ">Jít k výslechu →</button>" +
        '<button class="btn ghost small" id="reset">Začít od nuly</button></div>' +
      "</div>"
    );
    Array.prototype.forEach.call(app.querySelectorAll(".file"), function (b) {
      b.onclick = function () { playCase(b.getAttribute("data-id")); };
    });
    document.getElementById("post").onclick = function () { go("post"); };
    document.getElementById("reset").onclick = function () {
      if (confirm("Opravdu smazat veškerý postup?")) { S = fresh(); save(); render(); }
    };
  }

  /* ---------- hraní případu ---------- */
  function playCase(id) {
    var c = D.cases.filter(function (x) { return x.id === id; })[0];
    var clueMap = {};
    c.clues.forEach(function (k) { clueMap[k.id] = k; });
    var marked = {}, hints = 0;

    set(
      '<div class="case-head">' +
        '<div class="no">SPIS č. ' + c.no + " · " + c.technique.toUpperCase() + "</div>" +
        "<h2>" + c.icon + " " + c.title + "</h2>" +
        "<p>" + c.brief + "</p>" +
      "</div>" +
      '<div class="evidence" id="ev">' + c.html + "</div>" +
      '<div class="lupa" id="lupa">🔎 <b>Lupa:</b> Klikni na část důkazu, kterou chceš prozkoumat. Kliknutím ji také označíš jako podezřelou (druhým kliknutím označení zrušíš).</div>' +
      '<div class="toolbar"><span id="cnt">Označeno: 0</span>' +
        '<button class="btn ghost small" id="hint">💡 Nápověda (−5 b.)</button></div>' +
      '<div class="verdict">' +
        '<button class="btn bad" id="vbad">🚨 Je to podvod</button>' +
        '<button class="btn good" id="vok">✅ Je to v pořádku</button>' +
      "</div>"
    );

    var hots = app.querySelectorAll(".hot");
    Array.prototype.forEach.call(hots, function (el) {
      el.setAttribute("tabindex", "0");
      el.setAttribute("role", "button");
      var fire = function () {
        var cid = el.getAttribute("data-id");
        if (marked[cid]) { delete marked[cid]; el.classList.remove("marked"); }
        else { marked[cid] = true; el.classList.add("marked"); }
        el.classList.remove("pulse");
        document.getElementById("lupa").innerHTML = "🔎 <b>Lupa:</b> " + clueMap[cid].peek;
        document.getElementById("cnt").textContent = "Označeno: " + Object.keys(marked).length;
      };
      el.onclick = fire;
      el.onkeydown = function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fire(); }
      };
    });

    document.getElementById("hint").onclick = function () {
      var missing = c.clues.filter(function (k) { return k.red && !marked[k.id]; });
      if (!c.clues.some(function (k) { return k.red; })) {
        toast("Tip: najdi si, co po tobě zpráva vlastně chce. A všimni si, čím ověřuje sama sebe.");
        return;
      }
      if (!missing.length) { toast("Všechny stopy už máš. Rozhodni se!"); return; }
      var k = missing[Math.floor(Math.random() * missing.length)];
      var el = app.querySelector('.hot[data-id="' + k.id + '"]');
      hints++;
      el.classList.add("pulse");
      setTimeout(function () { el.classList.remove("pulse"); }, 2200);
    };

    function verdict(saysScam) {
      var texts = {};
      Array.prototype.forEach.call(hots, function (el) {
        texts[el.getAttribute("data-id")] = el.textContent.trim();
      });
      closeCase(c, marked, saysScam, hints, texts);
    }
    document.getElementById("vbad").onclick = function () { verdict(true); };
    document.getElementById("vok").onclick = function () { verdict(false); };
  }

  function closeCase(c, marked, saysScam, hints, texts) {
    var redTotal = 0, found = 0, wrong = 0;
    c.clues.forEach(function (k) {
      if (k.red) redTotal++;
      if (k.red && marked[k.id]) found++;
      if (!k.red && marked[k.id]) wrong++;
    });
    var verdictOk = saysScam === c.scam;
    var score = (verdictOk ? 20 : 0) + 10 * found - 5 * wrong - 5 * hints;
    if (redTotal === 0 && wrong === 0 && verdictOk) score += 20;
    score = Math.max(0, score);
    var max = caseMax(c);
    var cur = { score: score, max: max, found: found, red: redTotal, wrong: wrong, verdictOk: verdictOk };
    var prev = S.cases[c.id];
    if (!prev || prev.score <= score) S.cases[c.id] = cur;
    save();

    var items = c.clues.map(function (k) {
      var cls, badge, label;
      if (k.red && marked[k.id]) { cls = "ok"; badge = "NALEZENO"; }
      else if (k.red) { cls = "miss"; badge = "PŘEHLÉDNUTO"; }
      else if (marked[k.id]) { cls = "fp"; badge = "FALEŠNÝ POPLACH"; }
      else { cls = ""; badge = "NEVINNÉ"; }
      var bcls = cls || "neutral";
      return '<li class="' + cls + '"><span class="badge ' + bcls + '">' + badge + '</span>' +
        '<span class="quote">„' + texts[k.id] + "“</span><br>" + k.why + "</li>";
    }).join("");

    var verdictMsg = verdictOk
      ? (c.scam ? "Správně: je to podvod." : "Správně: zpráva je v pořádku.")
      : (c.scam ? "Chyba: tohle byl podvod!" : "Chyba: zpráva byla v pořádku. Pozor na zbytečnou paranoiu.");

    set(
      '<div class="card">' +
        '<div class="res-head">' +
          '<span class="stamp ' + (c.scam ? "" : "green") + ' big">' + (c.scam ? "Podvod" : "Bezpečné") + "</span>" +
          '<div class="score-big">' + score + " / " + max + " b.</div>" +
        "</div>" +
        "<h2>" + c.title + "</h2>" +
        "<p><b>" + verdictMsg + "</b>" +
          (redTotal ? " Našel jsi " + found + " z " + redTotal + " stop" : "") +
          (wrong ? ", falešné poplachy: " + wrong : "") +
          (hints ? ", nápověd: " + hints : "") + ".</p>" +
        '<ul class="clue-list">' + items + "</ul>" +
        '<div class="lesson"><b>Pravidlo pro příště:</b> ' + c.lesson + "</div>" +
        '<div class="row"><button class="btn" id="back">Zpět do kanceláře</button>' +
        '<button class="btn ghost" id="again">Zkusit znovu</button></div>' +
      "</div>"
    );
    document.getElementById("back").onclick = hub;
    document.getElementById("again").onclick = function () { playCase(c.id); };
  }

  /* ---------- závěrečný spis ---------- */
  function rankFor(p) {
    if (p >= 85) return "Komisař kyber-policie";
    if (p >= 65) return "Inspektor";
    if (p >= 40) return "Detektiv na zkoušku";
    return "Stážista";
  }

  function finalReport() {
    var pre = S.pre || { score: 0, total: D.quiz.length, res: {} };
    var post = S.post || { score: 0, total: D.quiz.length, res: {} };
    var t = totals();
    var acc = pct(t.score, t.max);
    var rank = rankFor(acc);
    var d = post.score - pre.score;
    var dCls = d > 0 ? "up" : d < 0 ? "down" : "flat";
    var dTxt = d > 0
      ? "Posun poznání: +" + d + " správných odpovědí"
      : d < 0
        ? "Posun poznání: " + d + " (zkus si projít pravidla a hru zopakovat)"
        : pre.score === pre.total
          ? "Už na začátku jsi věděl všechno. Skvělé!"
          : "Posun poznání: beze změny";

    // přehled podle témat
    var topics = {};
    D.quiz.forEach(function (q) {
      var o = topics[q.topic] || (topics[q.topic] = { n: 0, a: 0, b: 0 });
      o.n++;
      if (pre.res[q.id]) o.a++;
      if (post.res[q.id]) o.b++;
    });
    var topicRows = Object.keys(topics).map(function (k) {
      var o = topics[k];
      return "<tr><td>" + k + "</td><td>" + o.a + "/" + o.n + "</td><td>" + o.b + "/" + o.n + "</td></tr>";
    }).join("");

    var caseRows = D.cases.map(function (c) {
      var r = S.cases[c.id];
      return "<tr><td>" + c.icon + " " + c.title + "</td><td>" + (r ? r.found + "/" + r.red : "–") +
        "</td><td>" + (r ? r.score + "/" + r.max : "–") + "</td></tr>";
    }).join("");

    var rules = D.rules.map(function (r) { return "<li>" + r + "</li>"; }).join("");

    set(
      '<div class="card">' +
        '<span class="stamp green big">Případ uzavřen</span>' +
        '<h2 class="mt">Závěrečná zpráva detektiva</h2>' +
        '<p>Hodnost: <span class="rank">' + rank + "</span><br>" +
        "Přesnost vyšetřování: <b>" + acc + " %</b> (" + t.score + " z " + t.max + " bodů)</p>" +
        '<div class="compare">' +
          '<div class="meter"><div class="muted">Před hrou</div><div class="big">' + pre.score + "/" + pre.total +
            '</div><div class="bar"><i style="width:' + pct(pre.score, pre.total) + '%"></i></div></div>' +
          '<div class="meter after"><div class="muted">Po hře</div><div class="big">' + post.score + "/" + post.total +
            '</div><div class="bar"><i style="width:' + pct(post.score, post.total) + '%"></i></div></div>' +
        "</div>" +
        '<div class="delta ' + dCls + '">' + dTxt + "</div>" +
        '<table class="tbl"><tr><th>Téma</th><th>Před</th><th>Po</th></tr>' + topicRows + "</table>" +
        '<table class="tbl"><tr><th>Spis</th><th>Stopy</th><th>Body</th></tr>' + caseRows + "</table>" +
        '<div class="lesson"><b>Zlatá pravidla kyber-detektiva</b><ol class="rules-list">' + rules + "</ol></div>" +
        '<div class="row"><button class="btn" id="copy">📋 Zkopírovat výsledek</button>' +
        '<button class="btn ghost" id="hub">Zpět do kanceláře</button>' +
        '<button class="btn ghost" id="again">Hrát znovu od nuly</button></div>' +
      "</div>"
    );

    document.getElementById("copy").onclick = function () {
      var txt = "Kyber-detektiv: hodnost " + rank + ", přesnost " + acc + " %, test před/po: " +
        pre.score + "/" + pre.total + " → " + post.score + "/" + post.total + ".";
      try {
        navigator.clipboard.writeText(txt).then(
          function () { toast("Zkopírováno do schránky."); },
          function () { toast(txt); }
        );
      } catch (e) { toast(txt); }
    };
    document.getElementById("hub").onclick = hub;
    document.getElementById("again").onclick = function () {
      if (confirm("Opravdu začít znovu?")) { S = fresh(); save(); render(); }
    };
  }

  /* ---------- start ---------- */
  // Rozehraný kvíz se po obnovení stránky začíná znovu, rozehraný případ vede do kanceláře.
  render();
})();
