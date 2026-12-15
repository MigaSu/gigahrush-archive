(() => {
  const state = {
    section: "overview",
    dossierId: "sofia",
    chronicleId: "s03",
    evidenceId: "case-014",
    catalogTab: "people",
    rumorFilter: "all",
    quoteSession: "all",
    quoteCategory: "all",
    transcriptId: "t03",
    transcriptSearch: "",
    transcriptSpeaker: "ALL",
    transcriptLimit: 250,
    fontSize: 17.5
  };

  const TRANSCRIPT_META = [
    { id: "t01", title: "Сессия 1 · Алиса в стране чудес", date: "08.11.2026", src: "data/transcript-1.js" },
    { id: "t02", title: "Сессия 2 · Спуск в метро", date: "15.11.2026", src: "data/transcript-2.js" },
    { id: "t03", title: "Сессия 3 · Чёрная ветка", date: "13.12.2026", src: "data/transcript-3.js" }
  ];

  const transcriptCache = {};

  window.__REGISTER_TRANSCRIPT = (id, payload) => {
    transcriptCache[id] = payload;
  };

  const mainEl = document.getElementById("mainContent");
  const sidebarEl = document.getElementById("sidebar");
  const backdropEl = document.getElementById("sidebarBackdrop");
  const menuToggleEl = document.getElementById("menuToggle");

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function closeMobileMenu() {
    sidebarEl.classList.remove("is-open");
    backdropEl.classList.remove("is-open");
  }

  menuToggleEl.addEventListener("click", () => {
    sidebarEl.classList.toggle("is-open");
    backdropEl.classList.toggle("is-open");
  });

  backdropEl.addEventListener("click", closeMobileMenu);

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.section = btn.dataset.section;
      closeMobileMenu();
      render();
      window.scrollTo({ top: 0, behavior: "instant" });
    });
  });

  function updateActiveNav() {
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.section === state.section);
    });
  }

  function navigate(section, subId) {
    state.section = section;
    if (section === "dossiers" && subId) state.dossierId = subId;
    if (section === "chronicles" && subId) state.chronicleId = subId;
    if (section === "evidence" && subId) state.evidenceId = subId;
    if (section === "transcripts" && subId) {
      state.transcriptId = subId;
      state.transcriptLimit = 250;
      state.transcriptSpeaker = "ALL";
      state.transcriptSearch = "";
    }
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* =========================================================
     1. OVERVIEW
  ========================================================= */
  function renderOverview() {
    const milestones = [
      { km: "0,0 км", name: "Развилка и гермозатвор", desc: "Полутораметровая сталь закрылась за спиной. Обратного хода нет.", cls: "is-passed" },
      { km: "0,5 км", name: "Одиночный вагон", desc: "Лавина пауков, 50-метровое Нечто, аномальное радио и бой с Алисой.", cls: "is-passed" },
      { km: "0,8 км", name: "Стоянка экспедиции", desc: "ТЕКУЩАЯ ПОЗИЦИЯ. Последняя точка связи, папка НИИ, чёрный ворон.", cls: "is-current" },
      { km: "5,2 км", name: "«Перевалочная»", desc: "По папке НИИ: подземный город (~500 душ) и знахарь с «синим отваром».", cls: "is-known" },
      { km: "8,6 км", name: "Брошенный состав", desc: "По папке НИИ: аптечный ящик и приборы Котолуна в герметичном вагоне.", cls: "is-known" },
      { km: "10,1 км", name: "Точка распада", desc: "По папке НИИ: погасли фонари, частота 148,5 («Сектор 40»), гибель группы.", cls: "is-known" },
      { km: "50,0 км", name: "Сектор питания", desc: "Официальная конечная цель экспедиции Волконского.", cls: "is-known" }
    ];

    mainEl.innerHTML = `
      <div class="overview-banner">
        <img class="overview-banner-img" src="assets/scenes/cover.jpg" alt="Гигахрущёвка — Чёрная ветка">
        <div class="overview-banner-overlay">
          <span class="banner-stamp">Дело № 014-ОПД · 1 декабря</span>
          <h2 class="banner-title">Чёрная ветка метрополитена</h2>
          <p class="banner-sub">Отряд особого назначения прошёл полутораметровый гермозатвор и закрепился на стоянке 800-го метра. Впереди — почти пятьдесят километров темноты без связи с поверхностью.</p>
        </div>
      </div>

      <section class="panel">
        <div class="panel-title">
          <span>Схема перегона (по фактам и папке НИИ)</span>
          <span>ПК 00 — ПК 500</span>
        </div>
        <div class="route-track">
          ${milestones.map((m) => `
            <div class="route-stop ${m.cls}">
              <div class="route-km">${esc(m.km)}</div>
              <div class="route-name">${esc(m.name)}</div>
              <div class="route-desc">${esc(m.desc)}</div>
            </div>
          `).join("")}
        </div>
      </section>

      <div class="overview-grid">
        <section class="panel">
          <div class="panel-title"><span>Состав отряда на маршруте</span><span>6 человек</span></div>
          <ul class="quick-list">
            ${window.CAMPAIGN_DOSSIERS.map((d) => `
              <li>
                <button class="quick-link" data-go="dossiers" data-id="${d.id}">${esc(d.name)} <span style="color:var(--text-muted)">(${esc(d.callsign)})</span></button>
                <span class="quick-note">${esc(d.role.split("·")[0].trim())}</span>
              </li>
            `).join("")}
          </ul>
        </section>

        <section class="panel">
          <div class="panel-title"><span>Последние материалы архива</span><span>Сессии 1–3</span></div>
          <ul class="quick-list">
            <li>
              <button class="quick-link" data-go="chronicles" data-id="s03">Хроника 03 · Чёрная ветка</button>
              <span class="quick-note">13.12.2026</span>
            </li>
            <li>
              <button class="quick-link" data-go="evidence" data-id="case-014">Папка экспедиции НИИ (5 листов)</button>
              <span class="quick-note">Дело № 014-ОПД</span>
            </li>
            <li>
              <button class="quick-link" data-go="evidence" data-id="volkonsky-draft">Черновик рапорта Волконского</button>
              <span class="quick-note">0,8 км</span>
            </li>
            <li>
              <button class="quick-link" data-go="evidence" data-id="rings">Два кольца одного мастера</button>
              <span class="quick-note">Вещдок</span>
            </li>
            <li>
              <button class="quick-link" data-go="transcripts" data-id="t03">Полная транскрибация 3-й игры</button>
              <span class="quick-note">6 304 реплики</span>
            </li>
          </ul>
        </section>
      </div>
    `;

    mainEl.querySelectorAll("[data-go]").forEach((el) => {
      el.addEventListener("click", () => navigate(el.dataset.go, el.dataset.id));
    });
  }

  /* =========================================================
     2. DOSSIERS
  ========================================================= */
  function renderDossiers() {
    const dossiers = window.CAMPAIGN_DOSSIERS || [];
    const current = dossiers.find((d) => d.id === state.dossierId) || dossiers[0];

    mainEl.innerHTML = `
      <header class="page-header">
        <div class="page-kicker">Раздел 02 · Картотека личного состава</div>
        <h2 class="page-title">Личные дела отряда</h2>
        <p class="page-lead">Актуальные сведения на 1 декабря (после 3-й сессии). В карточках отражены только факты, известные игрокам.</p>
      </header>

      <div class="folder-tabs" role="tablist">
        ${dossiers.map((d) => `
          <button class="folder-tab ${d.id === current.id ? "is-active" : ""}" data-dossier="${d.id}" type="button">
            ${esc(d.name.split(" ")[0])} · ${esc(d.callsign.split(" ")[0])}
          </button>
        `).join("")}
      </div>

      <article class="dossier-card">
        <div class="dossier-top">
          <div class="dossier-photo-frame">
            ${current.portrait
              ? `<img src="${esc(current.portrait)}" alt="${esc(current.name)}">`
              : `<div class="photo-missing"><span>ФОТОГРАФИЯ<br>УТРАЧЕНА</span><span style="margin-top:8px;opacity:0.7">[${esc(current.fileNo)}]</span></div>`
            }
          </div>
          <div>
            <div class="dossier-head-meta">
              <span class="dossier-file-no">ЛИЧНОЕ ДЕЛО · ${esc(current.fileNo)}</span>
              <span class="stamp-badge">${esc(current.stamp)}</span>
            </div>
            <h3 class="dossier-name">${esc(current.name)} <span class="dossier-callsign">«${esc(current.callsign)}»</span></h3>
            <div class="dossier-role">${esc(current.role)}</div>

            <div class="dossier-meta-grid">
              <div><span>ВОЗРАСТ</span>${esc(current.age)}</div>
              <div><span>ИГРОК</span>${esc(current.player)}</div>
              <div><span>СТАТУС</span>${esc(current.status)}</div>
            </div>

            ${current.alert ? `<div class="dossier-alert"><strong>Текущее состояние:</strong> ${esc(current.alert)}</div>` : ""}
          </div>
        </div>

        <p class="dossier-summary">${esc(current.summary)}</p>

        <div class="dossier-sections">
          <div>
            <h4 class="sub-heading">Ключевые факты и прошлое</h4>
            <div class="fact-list">
              ${current.facts.map((f) => `
                <div class="fact-item">
                  <strong>${esc(f.label)}</strong>
                  <p>${esc(f.text)}</p>
                </div>
              `).join("")}
            </div>

            <h4 class="sub-heading">Хроника участия</h4>
            <div class="chronicle-mini">
              ${current.chronicle.map((c) => `
                <div class="chronicle-mini-item">
                  <strong>${esc(c.session)}</strong><br>
                  ${esc(c.text)}
                </div>
              `).join("")}
            </div>
          </div>

          <div>
            <h4 class="sub-heading">Снаряжение и особые вещи</h4>
            <ul class="gear-list">
              ${current.gear.map((g) => `<li>${esc(g)}</li>`).join("")}
            </ul>

            <h4 class="sub-heading">Связи в отряде</h4>
            <div class="fact-list">
              ${current.relations.map((r) => `
                <div class="fact-item">
                  <strong>${esc(r.who)}</strong>
                  <p>${esc(r.note)}</p>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </article>
    `;

    mainEl.querySelectorAll("[data-dossier]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.dossierId = btn.dataset.dossier;
        renderDossiers();
      });
    });
  }

  /* =========================================================
     3. CHRONICLES READER
  ========================================================= */
  function parseChronicleMarkdown(md) {
    const lines = md.replace(/\r\n/g, "\n").split("\n");
    const chapters = [];
    const htmlParts = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      if (line.startsWith("# ")) continue; // main title rendered separately
      if (line === "---") {
        htmlParts.push("<hr>");
        continue;
      }
      if (line.startsWith("### ")) {
        const title = line.slice(4).trim();
        const cid = "ch-" + chapters.length;
        chapters.push({ id: cid, title });
        htmlParts.push(`<h3 id="${cid}">${esc(title)}</h3>`);
        continue;
      }
      // Inline bold/italic formatting
      let formatted = esc(line)
        .replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>")
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.+?)\*/g, "<em>$1</em>");
      htmlParts.push(`<p>${formatted}</p>`);
    }

    return { chapters, html: htmlParts.join("\n") };
  }

  function renderChronicles() {
    const list = window.CAMPAIGN_CHRONICLES || [];
    const idx = Math.max(0, list.findIndex((c) => c.id === state.chronicleId));
    const current = list[idx] || list[0];
    const parsed = parseChronicleMarkdown(current.body);

    document.documentElement.style.setProperty("--reader-font-size", state.fontSize + "px");

    mainEl.innerHTML = `
      <header class="page-header">
        <div class="page-kicker">Раздел 03 · Художественная запись событий</div>
        <h2 class="page-title">Хроника сессий</h2>
        <p class="page-lead">Литературная хроника кампании, написанная строго по событиям игр без отсебятины.</p>
      </header>

      <div class="reader-toolbar">
        <div class="session-tabs">
          ${list.map((s) => `
            <button class="folder-tab ${s.id === current.id ? "is-active" : ""}" data-chron="${s.id}" type="button">
              ${esc(s.num)}. ${esc(s.title)}
            </button>
          `).join("")}
        </div>
        <div class="reader-controls">
          <button class="ctrl-btn" id="fontDec" type="button" title="Уменьшить шрифт">A−</button>
          <button class="ctrl-btn" id="fontInc" type="button" title="Увеличить шрифт">A+</button>
        </div>
      </div>

      ${parsed.chapters.length ? `
        <div class="chapter-nav">
          ${parsed.chapters.map((ch) => `<a class="chapter-pill" href="#${ch.id}">${esc(ch.title)}</a>`).join("")}
        </div>
      ` : ""}

      <article class="book-surface">
        <div class="book-meta">СЕССИЯ ${esc(current.num)} · ${esc(current.date)} · ${esc(current.location)}</div>
        <h2 class="book-title">${esc(current.num)}. ${esc(current.title)}</h2>
        <div class="book-body">
          ${parsed.html}
        </div>

        <div class="book-footer-nav">
          <div>
            ${idx > 0 ? `<button class="btn-primary" data-chron-nav="${list[idx - 1].id}" type="button">← ${esc(list[idx - 1].num)}. ${esc(list[idx - 1].title)}</button>` : ""}
          </div>
          <div>
            ${idx < list.length - 1 ? `<button class="btn-primary" data-chron-nav="${list[idx + 1].id}" type="button">${esc(list[idx + 1].num)}. ${esc(list[idx + 1].title)} →</button>` : ""}
          </div>
        </div>
      </article>
    `;

    mainEl.querySelectorAll("[data-chron]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.chronicleId = btn.dataset.chron;
        renderChronicles();
      });
    });

    mainEl.querySelectorAll("[data-chron-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.chronicleId = btn.dataset.chronNav;
        renderChronicles();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    document.getElementById("fontDec").addEventListener("click", () => {
      state.fontSize = Math.max(14.5, state.fontSize - 1);
      document.documentElement.style.setProperty("--reader-font-size", state.fontSize + "px");
    });

    document.getElementById("fontInc").addEventListener("click", () => {
      state.fontSize = Math.min(22, state.fontSize + 1);
      document.documentElement.style.setProperty("--reader-font-size", state.fontSize + "px");
    });
  }

  /* =========================================================
     4. EVIDENCE ARCHIVE
  ========================================================= */
  function renderEvidenceDetail(item) {
    if (item.sheets) {
      return `
        <div class="paper-stack">
          ${item.sheets.map((sh) => `
            <article class="paper-sheet">
              <div class="paper-head">
                <div class="paper-sheet-no">${esc(item.code)} · ${esc(sh.sheetNo)}</div>
                <h3 class="paper-heading">${esc(sh.heading)}</h3>
              </div>
              <div class="paper-meta">${esc(sh.meta)}</div>
              <div class="paper-body">
                ${sh.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
                ${(sh.hasSeal || sh.hasSignature) ? `
                  <div class="paper-sign-row">
                    ${sh.hasSignature ? `
                      <div class="paper-sig-block">
                        <img class="paper-sig-img" src="assets/handouts/signature.png" alt="Подпись">
                        <div class="paper-sig-label">${esc(sh.signer || "")}</div>
                      </div>
                    ` : ""}
                    ${sh.hasSeal ? `<img class="paper-seal-img" src="assets/handouts/seal.png" alt="Печать НИИ">` : ""}
                  </div>
                ` : ""}
              </div>
              ${sh.handwritten ? `<div class="paper-handwritten">${esc(sh.handwritten)}</div>` : ""}
            </article>
          `).join("")}
        </div>
      `;
    }

    return `
      <article class="evidence-card">
        <div class="evidence-card-meta">${esc(item.code)} · ${esc(item.session)}</div>
        <h2>${esc(item.title)}</h2>
        <p class="evidence-card-summary">${esc(item.summary)}</p>
        ${(item.details || []).map((d) => `
          <div class="evidence-detail-block">
            <strong>${esc(d.label)}</strong>
            <p>${esc(d.text)}</p>
          </div>
        `).join("")}
      </article>
    `;
  }

  function renderEvidence() {
    const items = window.CAMPAIGN_EVIDENCE || [];
    const current = items.find((e) => e.id === state.evidenceId) || items[0];

    mainEl.innerHTML = `
      <header class="page-header">
        <div class="page-kicker">Раздел 04 · Вещественные доказательства и бумаги</div>
        <h2 class="page-title">Архив улик</h2>
        <p class="page-lead">Только документы, артефакты и записи, действительно найденные или прочитанные отрядом в Сессиях 1–3.</p>
      </header>

      <div class="evidence-layout">
        <div class="evidence-list">
          ${items.map((e) => `
            <button class="evidence-item-btn ${e.id === current.id ? "is-active" : ""}" data-ev="${e.id}" type="button">
              <div class="ev-code">${esc(e.code)}</div>
              <div class="ev-title">${esc(e.title)}</div>
              <div class="ev-badge">${esc(e.badge)}</div>
            </button>
          `).join("")}
        </div>
        <div>
          ${renderEvidenceDetail(current)}
        </div>
      </div>
    `;

    mainEl.querySelectorAll("[data-ev]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.evidenceId = btn.dataset.ev;
        renderEvidence();
      });
    });
  }

  /* =========================================================
     5. CATALOG (NPCs & CREATURES)
  ========================================================= */
  function renderCatalog() {
    const cat = window.CAMPAIGN_CATALOG || { people: [], creatures: [] };
    const isPeople = state.catalogTab === "people";
    const list = isPeople ? cat.people : cat.creatures;

    mainEl.innerHTML = `
      <header class="page-header">
        <div class="page-kicker">Раздел 05 · Учёт встреченных лиц и угроз</div>
        <h2 class="page-title">Картотека</h2>
        <p class="page-lead">Люди, существа и аномалии, с которыми отряд уже сталкивался или о которых узнал из документов.</p>
      </header>

      <div class="folder-tabs">
        <button class="folder-tab ${isPeople ? "is-active" : ""}" data-cat="people" type="button">
          Встреченные люди (${cat.people.length})
        </button>
        <button class="folder-tab ${!isPeople ? "is-active" : ""}" data-cat="creatures" type="button">
          Твари и аномалии (${cat.creatures.length})
        </button>
      </div>

      <div class="catalog-grid">
        ${list.map((item) => `
          <article class="catalog-card ${item.portrait ? "has-portrait" : ""}">
            ${item.portrait ? `
              <div class="catalog-thumb">
                <img src="${esc(item.portrait)}" alt="${esc(item.name)}">
              </div>
            ` : ""}
            <div class="catalog-body">
              <div class="catalog-top-row">
                <span class="ev-code">${esc(item.code)}</span>
                <span class="catalog-status ${!isPeople ? "is-danger" : ""}">${esc(isPeople ? item.status : item.danger)}</span>
              </div>
              <h3 class="catalog-name">${esc(item.name)}</h3>
              ${item.role ? `<div class="catalog-role">${esc(item.role)}</div>` : ""}
              <p class="catalog-desc">${esc(item.desc)}</p>
              <div class="catalog-seen">Первое упоминание / встреча: ${esc(item.firstSeen)}</div>
            </div>
          </article>
        `).join("")}
      </div>
    `;

    mainEl.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.catalogTab = btn.dataset.cat;
        renderCatalog();
      });
    });
  }

  /* =========================================================
     6. RUMORS & TALES
  ========================================================= */
  function renderRumors() {
    const all = window.CAMPAIGN_RUMORS || [];
    const filtered = all.filter((r) => {
      if (state.rumorFilter === "all") return true;
      if (state.rumorFilter === "confirmed") return r.status === "confirmed" || r.status === "partial";
      return r.status === "unverified";
    });

    mainEl.innerHTML = `
      <header class="page-header">
        <div class="page-kicker">Раздел 06 · Непроверенные сведения и фольклор</div>
        <h2 class="page-title">Байки и слухи</h2>
        <p class="page-lead">Разговоры на постах, байки из детства и пересказы со слов местных. Статус обновляется только после личной проверки отрядом.</p>
      </header>

      <div class="folder-tabs">
        <button class="folder-tab ${state.rumorFilter === "all" ? "is-active" : ""}" data-rf="all" type="button">Все (${all.length})</button>
        <button class="folder-tab ${state.rumorFilter === "confirmed" ? "is-active" : ""}" data-rf="confirmed" type="button">Подтверждённые</button>
        <button class="folder-tab ${state.rumorFilter === "unverified" ? "is-active" : ""}" data-rf="unverified" type="button">Не проверено</button>
      </div>

      <div class="rumors-list">
        ${filtered.map((r) => `
          <article class="rumor-card is-${esc(r.status)}">
            <div class="rumor-head">
              <h3 class="rumor-title">${esc(r.title)}</h3>
              <span class="rumor-badge is-${esc(r.status)}">${esc(r.statusLabel)}</span>
            </div>
            <p class="rumor-text">${esc(r.text)}</p>
            <div class="rumor-source">Источник: ${esc(r.source)}</div>
          </article>
        `).join("")}
      </div>
    `;

    mainEl.querySelectorAll("[data-rf]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.rumorFilter = btn.dataset.rf;
        renderRumors();
      });
    });
  }

  /* =========================================================
     7. QUOTES (ЦИТАТНИК)
  ========================================================= */
  function renderQuotes() {
    const all = window.CAMPAIGN_QUOTES || [];
    const filtered = all.filter((q) => {
      if (state.quoteSession !== "all" && q.session !== state.quoteSession) return false;
      if (state.quoteCategory !== "all" && q.category !== state.quoteCategory) return false;
      return true;
    });

    const sessions = [
      { id: "all", label: "Все сессии" },
      { id: "s03", label: "Сессия 3" },
      { id: "s02", label: "Сессия 2" },
      { id: "s01", label: "Сессия 1" }
    ];

    const cats = [
      { id: "all", label: "Все" },
      { id: "funny", label: "Смешное и абсурд" },
      { id: "drama", label: "Пафос и драма" },
      { id: "character", label: "Характер" },
      { id: "horror", label: "Жуть" }
    ];

    mainEl.innerHTML = `
      <header class="page-header">
        <div class="page-kicker">Раздел 07 · Золотой фонд эфира</div>
        <h2 class="page-title">Цитатник</h2>
        <p class="page-lead">Реальные реплики из игровых сессий — смешные, пафосные, характерные и жуткие. Пополняется после каждой игры.</p>
      </header>

      <div class="folder-tabs">
        ${sessions.map((s) => `
          <button class="folder-tab ${state.quoteSession === s.id ? "is-active" : ""}" data-qs="${s.id}" type="button">${esc(s.label)}</button>
        `).join("")}
      </div>

      <div class="speaker-chips">
        ${cats.map((c) => `
          <button class="chip ${state.quoteCategory === c.id ? "is-active" : ""}" data-qc="${c.id}" type="button">${esc(c.label)}</button>
        `).join("")}
      </div>

      <div class="quotes-grid">
        ${filtered.length ? filtered.map((q) => `
          <article class="quote-card is-cat-${esc(q.category)}">
            <div class="quote-meta-top">
              <span class="ev-code">${esc(q.sessionLabel)}</span>
              <span class="quote-tag is-cat-${esc(q.category)}">${esc(q.categoryLabel)}</span>
            </div>
            <blockquote class="quote-text">${esc(q.text).replace(/\n/g, "<br>")}</blockquote>
            <div class="quote-footer">
              <strong class="quote-speaker">— ${esc(q.speaker)}</strong>
              <span class="quote-context">${esc(q.context)}</span>
            </div>
          </article>
        `).join("") : `<div class="loading-state">Нет цитат под выбранный фильтр.</div>`}
      </div>
    `;

    mainEl.querySelectorAll("[data-qs]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.quoteSession = btn.dataset.qs;
        renderQuotes();
      });
    });

    mainEl.querySelectorAll("[data-qc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.quoteCategory = btn.dataset.qc;
        renderQuotes();
      });
    });
  }

  /* =========================================================
     8. FULL TRANSCRIPTS VIEWER (lazy-loaded JS bundles)
  ========================================================= */
  function loadTranscript(id, callback) {
    if (transcriptCache[id]) {
      callback(transcriptCache[id]);
      return;
    }
    const meta = TRANSCRIPT_META.find((m) => m.id === id);
    if (!meta) return;

    const script = document.createElement("script");
    script.src = meta.src;
    script.onload = () => callback(transcriptCache[id]);
    script.onerror = () => callback(null);
    document.body.appendChild(script);
  }

  function highlightText(text, query) {
    const safe = esc(text);
    if (!query) return safe;
    const escapedQ = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return safe.replace(new RegExp(`(${escapedQ})`, "gi"), "<mark>$1</mark>");
  }

  function renderTranscriptRows(data) {
    const box = document.getElementById("transcriptBox");
    const stats = document.getElementById("transcriptStats");
    if (!box || !stats || !data) return;

    const q = state.transcriptSearch.trim().toLowerCase();
    const sp = state.transcriptSpeaker;

    const filtered = data.rows.filter((r) => {
      if (sp !== "ALL" && r[1] !== sp) return false;
      if (q && !r[2].toLowerCase().includes(q) && !r[1].toLowerCase().includes(q)) return false;
      return true;
    });

    const slice = filtered.slice(0, state.transcriptLimit);
    stats.textContent = `Показано ${slice.length} из ${filtered.length} реплик (всего в записи: ${data.count}) · ${data.meta}`;

    if (slice.length === 0) {
      box.innerHTML = `<div class="loading-state">Ничего не найдено по запросу.</div>`;
      return;
    }

    box.innerHTML =
      slice.map((r) => `
        <div class="tr-row">
          <div class="tr-time">${esc(r[0])}</div>
          <div class="tr-speaker">${esc(r[1])}</div>
          <div class="tr-text">${highlightText(r[2], state.transcriptSearch.trim())}</div>
        </div>
      `).join("") +
      (filtered.length > slice.length
        ? `<div class="load-more-wrap"><button id="loadMoreTr" class="btn-primary" type="button">Показать ещё 250 реплик (осталось ${filtered.length - slice.length})</button></div>`
        : "");

    const moreBtn = document.getElementById("loadMoreTr");
    if (moreBtn) {
      moreBtn.addEventListener("click", () => {
        state.transcriptLimit += 250;
        renderTranscriptRows(data);
      });
    }
  }

  function renderTranscripts() {
    mainEl.innerHTML = `
      <header class="page-header">
        <div class="page-kicker">Раздел 05 · Стенограммы игровых сессий</div>
        <h2 class="page-title">Полные транскрибации</h2>
        <p class="page-lead">Исходные расшифровки записей всех трёх игр с поиском по тексту и фильтром по участникам.</p>
      </header>

      <div class="folder-tabs">
        ${TRANSCRIPT_META.map((m) => `
          <button class="folder-tab ${m.id === state.transcriptId ? "is-active" : ""}" data-tr="${m.id}" type="button">
            ${esc(m.title)} (${esc(m.date)})
          </button>
        `).join("")}
      </div>

      <div id="transcriptMount">
        <div class="loading-state">Загрузка стенограммы...</div>
      </div>
    `;

    mainEl.querySelectorAll("[data-tr]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.transcriptId = btn.dataset.tr;
        state.transcriptLimit = 250;
        state.transcriptSpeaker = "ALL";
        state.transcriptSearch = "";
        renderTranscripts();
      });
    });

    loadTranscript(state.transcriptId, (data) => {
      const mount = document.getElementById("transcriptMount");
      if (!mount) return;
      if (!data) {
        mount.innerHTML = `<div class="loading-state">Не удалось загрузить файл стенограммы.</div>`;
        return;
      }

      mount.innerHTML = `
        <div class="transcript-controls">
          <input id="trSearch" class="search-input" type="search" placeholder="Поиск по тексту или имени (например: свиток, Волконский, кольцо, 148)..." value="${esc(state.transcriptSearch)}">
        </div>
        <div class="speaker-chips">
          <button class="chip ${state.transcriptSpeaker === "ALL" ? "is-active" : ""}" data-sp="ALL" type="button">Все участники</button>
          ${data.speakers.map((s) => `
            <button class="chip ${state.transcriptSpeaker === s ? "is-active" : ""}" data-sp="${esc(s)}" type="button">${esc(s)}</button>
          `).join("")}
        </div>
        <div id="transcriptStats" class="transcript-stats"></div>
        <div id="transcriptBox" class="transcript-box"></div>
      `;

      const searchEl = document.getElementById("trSearch");
      let debounceTimer = null;
      searchEl.addEventListener("input", () => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          state.transcriptSearch = searchEl.value;
          state.transcriptLimit = 250;
          renderTranscriptRows(data);
        }, 160);
      });

      mount.querySelectorAll("[data-sp]").forEach((chip) => {
        chip.addEventListener("click", () => {
          state.transcriptSpeaker = chip.dataset.sp;
          state.transcriptLimit = 250;
          mount.querySelectorAll("[data-sp]").forEach((c) => c.classList.toggle("is-active", c.dataset.sp === state.transcriptSpeaker));
          renderTranscriptRows(data);
        });
      });

      renderTranscriptRows(data);
    });
  }

  function render() {
    updateActiveNav();
    if (state.section === "overview") renderOverview();
    else if (state.section === "dossiers") renderDossiers();
    else if (state.section === "chronicles") renderChronicles();
    else if (state.section === "evidence") renderEvidence();
    else if (state.section === "catalog") renderCatalog();
    else if (state.section === "rumors") renderRumors();
    else if (state.section === "quotes") renderQuotes();
    else if (state.section === "transcripts") renderTranscripts();
  }

  render();
})();
