/*
 * STUDENT LIFE 宣傳頁：把 App 的真實截圖做成「可以點的手機」。
 *
 * 每張截圖上蓋幾個看不見的按鈕（hotspot），位置就是 App 裡真正按鈕的位置，
 * 所以在網頁上點「學習管理」，會跟在手機上點一樣，切到學習管理畫面；
 * 點「返回首頁」就回首頁。右邊的彩色索引籤是另一條捷徑。
 *
 * 座標的單位是「截圖原始像素」：截圖是 1080 × 2264（已裁掉狀態列），
 * 程式會換算成百分比，所以手機縮放多大都對得準。
 */
(function () {
  "use strict";

  var W = 1080;
  var H = 2264;

  // 回首頁按鈕在每個畫面的位置都不太一樣（學生在 Thunkable 裡各自擺的）
  var SCREENS = [
    {
      id: "home",
      tab: "首頁",
      color: "#3b3129",
      img: "img/home.webp",
      alt: "STUDENT LIFE 首頁：學習管理、我的課表、生活記帳、讀書計時四個按鈕",
      title: "四個功能，一個首頁",
      line: "點手機畫面上的按鈕，直接逛一圈",
      spots: [
        { to: "study", label: "開啟學習管理", box: [90, 600, 500, 1130] },
        { to: "schedule", label: "開啟我的課表", box: [580, 600, 990, 1132] },
        { to: "money", label: "開啟生活記帳", box: [90, 1255, 500, 1795] },
        { to: "timer", label: "開啟讀書計時", box: [580, 1255, 990, 1795] }
      ]
    },
    {
      id: "study",
      tab: "學習",
      color: "#8a5e3b",
      img: "img/study.webp",
      alt: "學習管理畫面：我的作業清單與每日待辦",
      title: "學習管理",
      line: "作業和每日待辦，寫下來就不會忘",
      spots: [{ to: "home", label: "返回首頁", box: [671, 2060, 1017, 2162] }]
    },
    {
      id: "schedule",
      tab: "課表",
      color: "#47697a",
      img: "img/schedule.webp",
      alt: "我的課表畫面：輸入課程名稱與上課時間，下方列出今天的課",
      title: "我的課表",
      line: "課名加上課時間，今天的課一眼看完",
      spots: [{ to: "home", label: "返回首頁", box: [694, 2057, 1040, 2159] }]
    },
    {
      id: "money",
      tab: "記帳",
      color: "#5b6e41",
      img: "img/money.webp",
      alt: "生活記帳畫面：輸入消費名稱、金額與類別，下方列出每一筆紀錄",
      title: "生活記帳",
      line: "買了什麼、花多少、哪一類，全都記下來",
      spots: [{ to: "home", label: "返回首頁", box: [651, 2071, 996, 2172] }]
    },
    {
      id: "timer",
      tab: "計時",
      color: "#93561e",
      img: "img/timer.webp",
      alt: "讀書計時畫面：輸入讀書科目，按開始計時與停止計時，下方是學習統計",
      title: "讀書計時",
      line: "選好科目，按下開始，專心讀一段",
      spots: [{ to: "home", label: "返回首頁", box: [746, 2057, 1034, 2142] }]
    }
  ];

  var screenEl = document.getElementById("screen");
  var tabsEl = document.getElementById("tabs");
  var titleEl = document.getElementById("caption-title");
  var lineEl = document.getElementById("caption-line");
  var doodle = document.getElementById("doodle");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  var current = 0;
  var tabs = [];
  var pages = [];

  function pct(v, total) {
    return (v / total) * 100 + "%";
  }

  function indexOf(id) {
    for (var i = 0; i < SCREENS.length; i++) if (SCREENS[i].id === id) return i;
    return 0;
  }

  // 建立每一頁：一張截圖＋透明按鈕
  SCREENS.forEach(function (s, i) {
    var page = document.createElement("div");
    page.className = "page";
    page.id = "page-" + s.id;
    if (i !== 0) page.hidden = true;

    var img = document.createElement("img");
    img.src = s.img;
    img.alt = s.alt;
    img.width = 720;
    img.height = 1509;
    img.decoding = "async";
    if (i !== 0) img.loading = "lazy";
    page.appendChild(img);

    s.spots.forEach(function (spot) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "spot";
      b.setAttribute("aria-label", spot.label);
      b.style.left = pct(spot.box[0], W);
      b.style.top = pct(spot.box[1], H);
      b.style.width = pct(spot.box[2] - spot.box[0], W);
      b.style.height = pct(spot.box[3] - spot.box[1], H);
      b.addEventListener("click", function () {
        go(indexOf(spot.to));
      });
      page.appendChild(b);
    });

    screenEl.appendChild(page);
    pages.push(page);

    // 索引籤
    var t = document.createElement("button");
    t.type = "button";
    t.className = "tab";
    t.id = "tab-" + s.id;
    t.setAttribute("role", "tab");
    t.setAttribute("aria-controls", "screen");
    t.setAttribute("aria-label", i === 0 ? "首頁" : s.title);
    t.style.setProperty("--tab", s.color);
    t.style.setProperty("--i", i);
    t.textContent = s.tab;
    t.addEventListener("click", function () {
      go(i);
    });
    tabsEl.appendChild(t);
    tabs.push(t);
  });

  function sync() {
    tabs.forEach(function (t, i) {
      var on = i === current;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
    });
    screenEl.setAttribute("aria-labelledby", tabs[current].id);
    screenEl.style.setProperty("--accent", SCREENS[current].color);
    titleEl.textContent = SCREENS[current].title;
    lineEl.textContent = SCREENS[current].line;
  }

  function go(next) {
    if (next === current) return;
    var from = pages[current];
    var to = pages[next];
    // 往右數的畫面從右邊推進來，回首頁就從左邊回來，跟 App 換頁的感覺一樣
    var dir = next > current ? 1 : -1;
    current = next;
    sync();
    if (doodle) doodle.classList.add("gone");

    to.hidden = false;
    if (reduceMotion.matches) {
      from.hidden = true;
      return;
    }
    var opts = { duration: 320, easing: "cubic-bezier(.2,.7,.2,1)" };
    to.animate(
      [{ transform: "translateX(" + dir * 100 + "%)" }, { transform: "translateX(0)" }],
      opts
    );
    var out = from.animate(
      [{ transform: "translateX(0)" }, { transform: "translateX(" + dir * -30 + "%)", opacity: 0.4 }],
      opts
    );
    out.onfinish = function () {
      if (pages[current] !== from) from.hidden = true;
    };
  }

  // 方向鍵在索引籤之間移動（tablist 的標準操作）
  tabsEl.addEventListener("keydown", function (e) {
    var step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    var n;
    if (step) n = (current + step + tabs.length) % tabs.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = tabs.length - 1;
    else return;
    e.preventDefault();
    go(n);
    tabs[n].focus();
  });

  // 在手機畫面上左右滑動，也能換頁
  var startX = null;
  var startY = 0;
  screenEl.addEventListener("pointerdown", function (e) {
    startX = e.clientX;
    startY = e.clientY;
  });
  screenEl.addEventListener("pointerup", function (e) {
    if (startX === null) return;
    var dx = e.clientX - startX;
    var dy = e.clientY - startY;
    startX = null;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    go((current + (dx < 0 ? 1 : -1) + SCREENS.length) % SCREENS.length);
  });
  screenEl.addEventListener("pointercancel", function () {
    startX = null;
  });

  sync();
  document.documentElement.classList.add("ready");
})();
