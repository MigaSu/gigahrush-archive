(() => {
  const ORIGINAL_TITLE = document.title;
  let lastIndex = -1;
  let debugIndex = 0;

  function ensureLayer() {
    let layer = document.getElementById("hauntLayer");
    if (!layer) {
      layer = document.createElement("div");
      layer.id = "hauntLayer";
      layer.className = "haunt-layer";
      layer.setAttribute("aria-hidden", "true");
      document.body.appendChild(layer);
    }
    return layer;
  }

  /* 1. Девочка Алиса — «ПОИГРАЙ СО МНОЙ» */
  function triggerAlice() {
    const layer = ensureLayer();
    const side = Math.random() < 0.5 ? "is-right" : "is-left";
    const el = document.createElement("div");
    el.className = `haunt-alice ${side}`;
    el.innerHTML = `
      <div class="haunt-alice-text">ПОИГРАЙ СО МНОЙ</div>
      <img src="assets/npcs/alice.png" alt="">
    `;
    layer.appendChild(el);

    requestAnimationFrame(() => el.classList.add("is-visible"));

    const dismiss = () => {
      el.classList.remove("is-visible");
      setTimeout(() => el.remove(), 900);
    };

    // Если игрок дёрнул мышкой прямо на неё — мгновенно растворяется
    el.addEventListener("mouseenter", dismiss, { once: true });
    setTimeout(dismiss, 4200);
  }

  /* 2. Радиопередача ~500 м: «Июльский полдень золотой» */
  function triggerRadioLine() {
    const layer = ensureLayer();
    const el = document.createElement("div");
    el.className = "haunt-whisper";
    el.innerHTML = `<span class="haunt-freq">148,5 МГц //</span> ...Июльский полдень золотой...`;
    layer.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-visible"));
    setTimeout(() => {
      el.classList.remove("is-visible");
      setTimeout(() => el.remove(), 900);
    }, 5200);
  }

  /* 3. Тихая подмена заголовка вкладки браузера */
  function triggerTabTitle() {
    const variants = [
      "Уничтожить все улики, Муха...",
      "Мы ещё встретимся",
      "Поиграй со мной...",
      "Июльский полдень золотой"
    ];
    document.title = variants[Math.floor(Math.random() * variants.length)];
    setTimeout(() => {
      document.title = ORIGINAL_TITLE;
    }, 6500);
  }

  /* 4. Дрожь рельсов (признак Самосбора в метро) */
  function triggerRailTremor() {
    const layer = ensureLayer();
    document.body.classList.add("haunt-tremor");
    const tag = document.createElement("div");
    tag.className = "haunt-whisper is-danger";
    tag.textContent = "РЕЛЬСЫ ДРОЖАТ";
    layer.appendChild(tag);
    requestAnimationFrame(() => tag.classList.add("is-visible"));

    setTimeout(() => {
      document.body.classList.remove("haunt-tremor");
      tag.classList.remove("is-visible");
      setTimeout(() => tag.remove(), 800);
    }, 2800);
  }

  /* 5. Фиолетовый оттенок зрения (как у Софии после свитка) */
  function triggerVioletTint() {
    const vig = document.querySelector(".atmosphere-vignette");
    if (!vig) return;
    vig.classList.add("is-violet-tint");
    setTimeout(() => vig.classList.remove("is-violet-tint"), 5500);
  }

  /* 6. Перехват статуса связи в левом меню -> СЕКТОР 40 */
  function triggerSidebarSignal() {
    const warnEl = document.querySelector(".sidebar-status .status-warn");
    if (!warnEl) return;
    const orig = warnEl.textContent;
    warnEl.textContent = "СЕКТОР 40 (148,5)";
    warnEl.classList.add("is-haunted-signal");
    setTimeout(() => {
      warnEl.textContent = orig;
      warnEl.classList.remove("is-haunted-signal");
    }, 5500);
  }

  /* 7. Три капли крови, которые быстро высыхают (как на 2-м свитке / из радио) */
  function triggerBloodDrops() {
    const layer = ensureLayer();
    const wrap = document.createElement("div");
    wrap.className = "haunt-drops";
    wrap.innerHTML = `<span class="drop d1"></span><span class="drop d2"></span><span class="drop d3"></span>`;
    layer.appendChild(wrap);
    requestAnimationFrame(() => wrap.classList.add("is-visible"));
    setTimeout(() => {
      wrap.classList.remove("is-visible");
      setTimeout(() => wrap.remove(), 1200);
    }, 5500);
  }

  /* 8. Условный сигнал старого отряда Сергеевича (три капли воды) */
  function triggerThreeDrops() {
    const layer = ensureLayer();
    const el = document.createElement("div");
    el.className = "haunt-whisper";
    layer.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-visible"));

    const steps = ["ульк...", "ульк... ульк...", "ульк... ульк... ульк..."];
    steps.forEach((txt, i) => {
      setTimeout(() => { el.textContent = txt; }, i * 750);
    });
    setTimeout(() => {
      el.classList.remove("is-visible");
      setTimeout(() => el.remove(), 800);
    }, 3600);
  }

  /* 9. Шёпот из-за гермодвери / темноты туннеля */
  function triggerDoorWhisper() {
    const phrases = [
      "«...открой дверь...»",
      "«...Оно там. Я чувствую...»",
      "«...Да кем ты себя возомнил?...»",
      "«...Мы ещё встретимся...»"
    ];
    const layer = ensureLayer();
    const el = document.createElement("div");
    el.className = "haunt-whisper is-italic";
    el.textContent = phrases[Math.floor(Math.random() * phrases.length)];
    layer.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-visible"));
    setTimeout(() => {
      el.classList.remove("is-visible");
      setTimeout(() => el.remove(), 900);
    }, 4800);
  }

  /* 10. Тусклый расстрельный штамп «АЛИСА В СТРАНЕ ЧУДЕС» */
  function triggerAliceStamp() {
    const layer = ensureLayer();
    const el = document.createElement("div");
    el.className = "haunt-stamp";
    el.textContent = "МАРКЕР: АЛИСА В СТРАНЕ ЧУДЕС";
    layer.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-visible"));
    setTimeout(() => {
      el.classList.remove("is-visible");
      setTimeout(() => el.remove(), 1100);
    }, 3600);
  }

  // Девочка Алиса имеет чуть более высокий шанс (2 слота из 11) среди редких событий
  const EVENTS = [
    triggerAlice,
    triggerRadioLine,
    triggerTabTitle,
    triggerRailTremor,
    triggerVioletTint,
    triggerSidebarSignal,
    triggerBloodDrops,
    triggerThreeDrops,
    triggerDoorWhisper,
    triggerAliceStamp
  ];

  function scheduleNext() {
    // 3–5 минут (180 000 – 300 000 мс)
    const delay = 180000 + Math.floor(Math.random() * 120000);
    setTimeout(() => {
      if (!document.hidden) {
        // 22% шанс конкретно на девочку Алису, иначе любая из остальных 9
        let idx;
        if (Math.random() < 0.22 && lastIndex !== 0) {
          idx = 0;
        } else {
          do {
            idx = Math.floor(Math.random() * EVENTS.length);
          } while (idx === lastIndex);
        }
        lastIndex = idx;
        EVENTS[idx]();
      }
      scheduleNext();
    }, delay);
  }

  // Первое редкое срабатывание через 2.5–3.5 минуты после открытия сайта
  setTimeout(() => {
    if (!document.hidden) {
      const idx = Math.floor(Math.random() * EVENTS.length);
      lastIndex = idx;
      EVENTS[idx]();
    }
    scheduleNext();
  }, 150000 + Math.floor(Math.random() * 60000));

  // Скрытые клавиши проверки для мастера:
  // Alt + Shift + P -> показать девочку «ПОИГРАЙ СО МНОЙ»
  // Alt + Shift + H -> пролистать по очереди все 10 пасхалок
  window.addEventListener("keydown", (e) => {
    if (e.altKey && e.shiftKey && e.code === "KeyP") {
      e.preventDefault();
      triggerAlice();
    } else if (e.altKey && e.shiftKey && e.code === "KeyH") {
      e.preventDefault();
      EVENTS[debugIndex % EVENTS.length]();
      debugIndex++;
    }
  });

  window.__HAUNT_TEST = (idx) => {
    if (typeof idx === "number" && EVENTS[idx]) EVENTS[idx]();
    else triggerAlice();
  };
})();
