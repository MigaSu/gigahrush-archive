(() => {
  const ORIGINAL_TITLE = document.title;
  let lastIndex = -1;
  let debugIndex = 0;
  let lastTriggerAt = 0;
  const COOLDOWN_MS = 6000;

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
      setTimeout(() => el.remove(), 800);
    };
    el.addEventListener("mouseenter", dismiss, { once: true });
    setTimeout(dismiss, 4600);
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
      setTimeout(() => el.remove(), 800);
    }, 5200);
  }

  /* 3. Подмена заголовка вкладки браузера + короткий маркер */
  function triggerTabTitle() {
    const variants = [
      "Уничтожить все улики, Муха...",
      "Мы ещё встретимся",
      "ПОИГРАЙ СО МНОЙ",
      "Июльский полдень золотой"
    ];
    const picked = variants[Math.floor(Math.random() * variants.length)];
    document.title = picked;

    const layer = ensureLayer();
    const el = document.createElement("div");
    el.className = "haunt-whisper is-danger";
    el.textContent = `ПЕРЕХВАТ: ${picked}`;
    layer.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-visible"));

    setTimeout(() => {
      el.classList.remove("is-visible");
      setTimeout(() => el.remove(), 800);
    }, 4200);
    setTimeout(() => {
      document.title = ORIGINAL_TITLE;
    }, 6500);
  }

  /* 4. Дрожь рельсов (Самосбор в метро) */
  function triggerRailTremor() {
    const layer = ensureLayer();
    document.body.classList.add("haunt-tremor");
    const tag = document.createElement("div");
    tag.className = "haunt-whisper is-danger";
    tag.textContent = "РЕЛЬСЫ ДРОЖАТ · ПРЯЧЬСЯ";
    layer.appendChild(tag);
    requestAnimationFrame(() => tag.classList.add("is-visible"));

    setTimeout(() => {
      document.body.classList.remove("haunt-tremor");
      tag.classList.remove("is-visible");
      setTimeout(() => tag.remove(), 800);
    }, 3200);
  }

  /* 5. Фиолетовый взгляд Софии */
  function triggerVioletTint() {
    const vig = document.querySelector(".atmosphere-vignette");
    if (!vig) return;
    vig.classList.add("is-violet-tint");
    setTimeout(() => vig.classList.remove("is-violet-tint"), 5500);
  }

  /* 6. Перехват связи в левом меню -> СЕКТОР 40 */
  function triggerSidebarSignal() {
    const warnEl = document.querySelector(".sidebar-status .status-warn");
    if (warnEl) {
      const orig = warnEl.textContent;
      warnEl.textContent = "СЕКТОР 40 (148,5)";
      warnEl.classList.add("is-haunted-signal");
      setTimeout(() => {
        warnEl.textContent = orig;
        warnEl.classList.remove("is-haunted-signal");
      }, 5500);
    }
    const layer = ensureLayer();
    const el = document.createElement("div");
    el.className = "haunt-whisper is-danger";
    el.innerHTML = `<span class="haunt-freq">СИГНАЛ //</span> СЕКТОР 40 · ЧАСТОТА 148,5 МГц`;
    layer.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-visible"));
    setTimeout(() => {
      el.classList.remove("is-visible");
      setTimeout(() => el.remove(), 800);
    }, 4800);
  }

  /* 7. Капли чёрно-алой крови, которые быстро подсыхают */
  function triggerBloodDrops() {
    const layer = ensureLayer();
    const wrap = document.createElement("div");
    wrap.className = "haunt-drops";
    wrap.innerHTML = `<span class="drop d1"></span><span class="drop d2"></span><span class="drop d3"></span><span class="drop d4"></span>`;
    layer.appendChild(wrap);
    requestAnimationFrame(() => wrap.classList.add("is-visible"));
    setTimeout(() => {
      wrap.classList.remove("is-visible");
      setTimeout(() => wrap.remove(), 1100);
    }, 5500);
  }

  /* 8. Три капли воды (условный сигнал старого отряда Сергеевича) */
  function triggerThreeDrops() {
    const layer = ensureLayer();
    const el = document.createElement("div");
    el.className = "haunt-whisper";
    layer.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-visible"));

    const steps = ["ульк...", "ульк... ульк...", "ульк... ульк... ульк..."];
    steps.forEach((txt, i) => {
      setTimeout(() => { el.textContent = txt; }, i * 700);
    });
    setTimeout(() => {
      el.classList.remove("is-visible");
      setTimeout(() => el.remove(), 800);
    }, 3900);
  }

  /* 9. Шёпот из-за гермодвери / темноты */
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
      setTimeout(() => el.remove(), 800);
    }, 4800);
  }

  /* 10. Красный расстрельный штамп «АЛИСА В СТРАНЕ ЧУДЕС» */
  function triggerAliceStamp() {
    const layer = ensureLayer();
    const el = document.createElement("div");
    el.className = "haunt-stamp";
    el.textContent = "МАРКЕР: АЛИСА В СТРАНЕ ЧУДЕС";
    layer.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-visible"));
    setTimeout(() => {
      el.classList.remove("is-visible");
      setTimeout(() => el.remove(), 1000);
    }, 4000);
  }

  /* 11. Полёт чёрного ворона (0,8 км) */
  function triggerRaven() {
    const layer = ensureLayer();
    const el = document.createElement("div");
    el.className = "haunt-raven";
    el.innerHTML = `
      <svg viewBox="0 0 120 56" width="120" height="56" fill="currentColor">
        <path d="M58 28 C44 12, 22 6, 4 14 C18 20, 32 24, 46 33 C52 37, 56 42, 60 44 C64 42, 68 37, 74 33 C88 24, 102 20, 116 14 C98 6, 76 12, 62 28 L60 22 Z"/>
      </svg>
      <span class="haunt-raven-label">0,8 КМ · ПЕНИЕ ПТИЦ</span>
    `;
    layer.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-flying"));
    setTimeout(() => el.remove(), 4200);
  }

  /* 12. Обратный отсчёт гермозатвора (пост 513) */
  function triggerGateCountdown() {
    const layer = ensureLayer();
    const el = document.createElement("div");
    el.className = "haunt-countdown";
    layer.appendChild(el);
    const steps = ["ГЕРМОЗАТВОР: 00:03", "ГЕРМОЗАТВОР: 00:02", "ГЕРМОЗАТВОР: 00:01", "ГЕРМОЗАТВОР ЗАКРЫТ"];
    requestAnimationFrame(() => el.classList.add("is-visible"));
    steps.forEach((txt, i) => {
      setTimeout(() => { el.textContent = txt; }, i * 850);
    });
    setTimeout(() => {
      el.classList.remove("is-visible");
      setTimeout(() => el.remove(), 800);
    }, 4200);
  }

  /* 13. Лавина пауков по низу экрана (~500 м) */
  function triggerSpiders() {
    const layer = ensureLayer();
    const track = document.createElement("div");
    track.className = "haunt-spiders";
    const spiderSvg = `<svg viewBox="0 0 40 32" width="34" height="28" fill="currentColor"><ellipse cx="20" cy="18" rx="6" ry="7"/><circle cx="20" cy="9" r="3.5"/><path d="M14 14 L4 7 M14 17 L2 16 M14 20 L4 26 M16 23 L9 30 M26 14 L36 7 M26 17 L38 16 M26 20 L36 26 M24 23 L31 30" stroke="currentColor" stroke-width="2" fill="none"/></svg>`;
    for (let i = 0; i < 5; i++) {
      const sp = document.createElement("span");
      sp.className = "haunt-spider";
      sp.style.animationDelay = `${i * 0.22}s`;
      sp.style.bottom = `${6 + (i % 3) * 14}px`;
      sp.innerHTML = spiderSvg;
      track.appendChild(sp);
    }
    layer.appendChild(track);
    setTimeout(() => track.remove(), 3800);
  }

  /* 14. Серебряное кольцо с гравировкой «ОТРАВА» */
  function triggerRingEngraving() {
    const layer = ensureLayer();
    const el = document.createElement("div");
    el.className = "haunt-ring";
    el.innerHTML = `
      <div class="haunt-ring-circle"></div>
      <div class="haunt-ring-word">VENENUM · ОТРАВА</div>
    `;
    layer.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-visible"));
    setTimeout(() => {
      el.classList.remove("is-visible");
      setTimeout(() => el.remove(), 900);
    }, 4200);
  }

  /* 15. Фиолетовые нити в углах экрана (заражение свитком) */
  function triggerVioletThreads() {
    const layer = ensureLayer();
    const el = document.createElement("div");
    el.className = "haunt-threads";
    el.innerHTML = `
      <svg class="thread-corner tl" viewBox="0 0 220 220" fill="none">
        <path d="M0 0 C40 35, 65 25, 115 62 M0 28 C38 52, 50 92, 94 128 M24 0 C56 48, 92 74, 165 95 M0 74 C28 104, 46 135, 58 188" stroke="#8a5ea0" stroke-width="2" stroke-linecap="round"/>
      </svg>
      <svg class="thread-corner br" viewBox="0 0 220 220" fill="none">
        <path d="M220 220 C175 182, 150 190, 95 152 M220 185 C180 160, 162 122, 120 88 M190 220 C158 170, 118 145, 50 122" stroke="#8a5ea0" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `;
    layer.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-visible"));
    setTimeout(() => {
      el.classList.remove("is-visible");
      setTimeout(() => el.remove(), 1100);
    }, 4400);
  }

  /* 16. Мигание лампы в тоннеле + запах горелой меди (50-м Нечто) */
  function triggerLampFlicker() {
    const layer = ensureLayer();
    const flash = document.createElement("div");
    flash.className = "haunt-lamp-flicker";
    layer.appendChild(flash);

    const note = document.createElement("div");
    note.className = "haunt-whisper";
    note.innerHTML = `<span class="haunt-freq">ЗАПАХ //</span> Спирт, чернила и обгоревшая медь. Следов нет.`;
    layer.appendChild(note);
    requestAnimationFrame(() => note.classList.add("is-visible"));

    setTimeout(() => flash.remove(), 1200);
    setTimeout(() => {
      note.classList.remove("is-visible");
      setTimeout(() => note.remove(), 800);
    }, 4600);
  }

  /* 17. Выдержка Романа Семёновича — «Таков путь» */
  function triggerRomanQuote() {
    const layer = ensureLayer();
    const el = document.createElement("div");
    el.className = "haunt-quote-card";
    el.innerHTML = `
      <div class="hq-who">РОМАН СЕМЁНОВИЧ · 0,8 КМ</div>
      <div class="hq-text">«До пятидесятого... Таков путь.»</div>
    `;
    layer.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-visible"));
    setTimeout(() => {
      el.classList.remove("is-visible");
      setTimeout(() => el.remove(), 900);
    }, 4600);
  }

  /* 18. Вызов по рации «Север-3» от Виктора Мухина */
  function triggerSeverRadio() {
    const layer = ensureLayer();
    const el = document.createElement("div");
    el.className = "haunt-radio-call";
    el.innerHTML = `
      <span class="hrc-dot"></span>
      <div>
        <div class="hrc-head">РАЦИЯ «СЕВЕР-3» · ВХОДЯЩИЙ</div>
        <div class="hrc-body">Виктор Мухин: «Жди меня, я скоро приеду...»</div>
      </div>
    `;
    layer.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-visible"));
    setTimeout(() => {
      el.classList.remove("is-visible");
      setTimeout(() => el.remove(), 900);
    }, 4800);
  }

  /* 19. Обрывок фразы Кольки */
  function triggerKolkaNote() {
    const layer = ensureLayer();
    const el = document.createElement("div");
    el.className = "haunt-quote-card is-paper";
    el.innerHTML = `
      <div class="hq-who">КОЛЬКА «МУРАВЕЙ»</div>
      <div class="hq-text">«Лучше жить больным, чем умирать здоровым...»</div>
    `;
    layer.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-visible"));
    setTimeout(() => {
      el.classList.remove("is-visible");
      setTimeout(() => el.remove(), 900);
    }, 4800);
  }

  /* 20. Красный проблеск аварийного фонаря (Самосбор / гермодверь) */
  function triggerRedBeacon() {
    const layer = ensureLayer();
    const bar = document.createElement("div");
    bar.className = "haunt-beacon";
    bar.textContent = "ВНИМАНИЕ · ПРОВЕРЬТЕ ГЕРМЕТИЧНОСТЬ ДВЕРИ";
    layer.appendChild(bar);
    requestAnimationFrame(() => bar.classList.add("is-visible"));
    setTimeout(() => {
      bar.classList.remove("is-visible");
      setTimeout(() => bar.remove(), 900);
    }, 3800);
  }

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
    triggerAliceStamp,
    triggerRaven,
    triggerGateCountdown,
    triggerSpiders,
    triggerRingEngraving,
    triggerVioletThreads,
    triggerLampFlicker,
    triggerRomanQuote,
    triggerSeverRadio,
    triggerKolkaNote,
    triggerRedBeacon
  ];

  function fireRandom(forceAliceChance = 0.18) {
    const now = Date.now();
    if (now - lastTriggerAt < COOLDOWN_MS) return;
    lastTriggerAt = now;

    let idx;
    if (Math.random() < forceAliceChance && lastIndex !== 0) {
      idx = 0;
    } else {
      do {
        idx = Math.floor(Math.random() * EVENTS.length);
      } while (idx === lastIndex);
    }
    lastIndex = idx;
    EVENTS[idx]();
  }

  // 10% шанс при клике по любой части сайта (кроме ввода текста в поиск)
  document.addEventListener("click", (e) => {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    if (Math.random() < 0.10) {
      fireRandom(0.20);
    }
  });

  // Плюс редкий фоновый таймер раз в 3–5 минут для тех, кто просто читает
  function scheduleNext() {
    const delay = 180000 + Math.floor(Math.random() * 120000);
    setTimeout(() => {
      if (!document.hidden) {
        fireRandom(0.20);
      }
      scheduleNext();
    }, delay);
  }
  scheduleNext();

  // Скрытые клавиши проверки для мастера:
  // Alt + Shift + P -> сразу девочка «ПОИГРАЙ СО МНОЙ»
  // Alt + Shift + H -> пролистать все 20 пасхалок по очереди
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
