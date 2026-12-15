(function () {
  "use strict";

  const DATA = window.IELTS_ROADMAP_DATA;
  const STORAGE_KEY = "ielts_logic_hub_v1";
  const THEME_KEY = "ielts_logic_hub_theme";

  function resolveAssetHref(href) {
    if (!href) return "#";
    if (/^(https?:|mailto:)/i.test(href)) return href;
    return `./${String(href).replace(/^\.?\//, "")}`;
  }

  function applyTheme(theme) {
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_err) {
      // ignore storage quota errors gracefully
    }
  }

  const defaultState = {
    activeTab: "today",
    activeCourse: 1,
    activeEnergy: "green",
    quotaProgress: { q_listen: 0, q_read: 0, q_speak: 0, q_write: 0 },
    kickstartDone: [],
    resourcesDone: [],
    clozeCards: Array.isArray(DATA?.defaultClozeCards) ? DATA.defaultClozeCards.slice() : []
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        quotaProgress: { ...defaultState.quotaProgress, ...(parsed.quotaProgress || {}) },
        kickstartDone: Array.isArray(parsed.kickstartDone) ? parsed.kickstartDone : [],
        resourcesDone: Array.isArray(parsed.resourcesDone) ? parsed.resourcesDone : [],
        clozeCards: Array.isArray(parsed.clozeCards) && parsed.clozeCards.length ? parsed.clozeCards : structuredClone(defaultState.clozeCards)
      };
    } catch (_err) {
      return structuredClone(defaultState);
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_err) {
      // ignore storage quota errors gracefully
    }
  }

  function esc(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast-live");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2600);
  }

  function updateHeroMetrics() {
    const courseEl = document.getElementById("hero-active-course");
    const quotaEl = document.getElementById("hero-quota-ratio");
    const kickEl = document.getElementById("hero-kickstart-ratio");
    const clozeEl = document.getElementById("hero-cloze-count");

    if (courseEl) courseEl.textContent = `Khóa 0${state.activeCourse}`;
    const qTotal = DATA.weeklyQuota.reduce((sum, q) => sum + q.target, 0);
    const qDone = DATA.weeklyQuota.reduce((sum, q) => sum + Math.min(q.target, state.quotaProgress[q.id] || 0), 0);
    if (quotaEl) quotaEl.textContent = `${qDone} / ${qTotal}`;
    if (kickEl) kickEl.textContent = `${state.kickstartDone.length} / ${DATA.kickstart14Days.length}`;
    if (clozeEl) clozeEl.textContent = `${state.clozeCards.length}`;

    const stepper = document.getElementById("hero-course-stepper");
    if (stepper) {
      stepper.innerHTML = DATA.courses.map((c) => `
        <button type="button" class="step-pill ${Number(state.activeCourse) === c.id ? "is-active" : ""}" data-set-course="${c.id}">
          <span class="step-pill-code">${esc(c.code)}</span>
          <span class="step-pill-months">${esc(c.months)}</span>
        </button>
      `).join("");
    }
  }

  function switchTab(tabId) {
    state.activeTab = tabId;
    saveState();

    document.querySelectorAll(".nav-pill[data-tab]").forEach((btn) => {
      const isMatch = btn.dataset.tab === tabId;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });

    document.querySelectorAll(".tab-panel").forEach((panel) => {
      const isMatch = panel.id === `panel-${tabId}`;
      panel.hidden = !isMatch;
      panel.classList.toggle("is-active", isMatch);
    });
  }

  function renderTodayTab() {
    const select = document.getElementById("active-course-select");
    if (select) select.value = String(state.activeCourse);

    const group = document.getElementById("energy-mode-group");
    if (group) {
      group.innerHTML = DATA.energyModes.map((mode) => `
        <button type="button" class="energy-btn ${state.activeEnergy === mode.id ? "is-selected" : ""}" data-energy="${esc(mode.id)}">
          <span class="energy-btn-title">${esc(mode.label)}</span>
          <span class="energy-btn-sub">${esc(mode.badge)}</span>
        </button>
      `).join("");
    }

    const modeObj = DATA.energyModes.find((m) => m.id === state.activeEnergy) || DATA.energyModes[0];
    const courseObj = DATA.courses.find((c) => c.id === Number(state.activeCourse)) || DATA.courses[0];
    const out = document.getElementById("today-recipe-output");
    if (out) {
      out.innerHTML = `
        <div class="recipe-header">
          <strong>${esc(modeObj.label)} · ${esc(modeObj.badge)}</strong>
          <span class="recipe-when">${esc(modeObj.when)}</span>
        </div>
        <div class="recipe-blocks">
          ${modeObj.blocks.map((b) => `
            <div class="recipe-block">
              <strong>${esc(b.title)}</strong>
              <p>${esc(b.detail)}</p>
            </div>
          `).join("")}
        </div>
        <div class="recipe-course-tip">
          <strong>Gợi ý riêng cho ${esc(courseObj.code)} (${esc(courseObj.name)}):</strong>
          ${esc(courseObj.quickFocusByMode[modeObj.id])}
        </div>
      `;
    }

    const quotaContainer = document.getElementById("weekly-quota-list");
    if (quotaContainer) {
      quotaContainer.innerHTML = DATA.weeklyQuota.map((q) => {
        const cur = state.quotaProgress[q.id] || 0;
        return `
          <div class="quota-row">
            <div class="quota-info">
              <strong>${esc(q.skill)}</strong>
              <span>${esc(q.hint)}</span>
            </div>
            <div class="quota-controls">
              <button type="button" class="quota-step-btn" data-quota-id="${esc(q.id)}" data-delta="-1" aria-label="Giảm ${esc(q.skill)}">−</button>
              <span class="quota-count tabular">${cur} / ${q.target}</span>
              <button type="button" class="quota-step-btn" data-quota-id="${esc(q.id)}" data-delta="1" aria-label="Tăng ${esc(q.skill)}">+</button>
            </div>
          </div>
        `;
      }).join("");
    }
  }

  function renderCoursesTab() {
    const grid = document.getElementById("courses-grid");
    if (grid) {
      grid.innerHTML = DATA.courses.map((c) => {
        const isCur = Number(state.activeCourse) === c.id;
        return `
          <article class="course-card ${isCur ? "is-current" : ""}">
            <div class="course-top">
              <span class="course-tag">${esc(c.code)}</span>
              <span class="course-months">${esc(c.months)}</span>
            </div>
            <h3>${esc(c.name)}</h3>
            <p class="course-meta-line">${esc(c.level)} · ${esc(c.ratio)}</p>
            <p class="muted-note">${esc(c.focus)}</p>
            <div>
              <strong class="course-gate-title">Cổng kiểm tra chuyển Khóa:</strong>
              <ul class="gate-list">
                ${c.gate.map((g) => `<li>${esc(g)}</li>`).join("")}
              </ul>
            </div>
            <div class="course-actions">
              <button type="button" class="btn-secondary" data-set-course="${c.id}">
                ${isCur ? "Đang chọn Khóa này" : `Chuyển sang ${esc(c.code)}`}
              </button>
            </div>
          </article>
        `;
      }).join("");
    }

    const kickList = document.getElementById("kickstart-list");
    const pill = document.getElementById("kickstart-progress-pill");
    if (pill) pill.textContent = `${state.kickstartDone.length} / ${DATA.kickstart14Days.length} ngày`;
    if (kickList) {
      kickList.innerHTML = DATA.kickstart14Days.map((item) => {
        const done = state.kickstartDone.includes(item.day);
        return `
          <label class="kickstart-item ${done ? "is-done" : ""}">
            <input type="checkbox" data-kick-day="${item.day}" ${done ? "checked" : ""}>
            <div>
              <strong>Ngày ${item.day}: ${esc(item.title)}</strong>
              <span>${esc(item.detail)}</span>
            </div>
          </label>
        `;
      }).join("");
    }
  }

  function renderResourcesTab() {
    const cFilter = document.getElementById("filter-course")?.value || "all";
    const tFilter = document.getElementById("filter-type")?.value || "all";
    const pFilter = document.getElementById("filter-priority")?.value || "all";
    const qSearch = (document.getElementById("filter-search")?.value || "").trim().toLowerCase();

    const filtered = DATA.resources.filter((r) => {
      if (cFilter !== "all" && String(r.course) !== cFilter) return false;
      if (tFilter !== "all" && r.type !== tFilter) return false;
      if (pFilter !== "all" && r.priority !== pFilter) return false;
      if (qSearch) {
        const hay = `${r.title} ${r.skill} ${r.note} ${r.difficulty} ${r.type}`.toLowerCase();
        if (!hay.includes(qSearch)) return false;
      }
      return true;
    });

    const countEl = document.getElementById("resources-count-label");
    if (countEl) countEl.textContent = `Hiển thị ${filtered.length} / ${DATA.resources.length} tài nguyên đã xếp hạng`;

    const grid = document.getElementById("resources-grid");
    if (!grid) return;

    if (!filtered.length) {
      grid.innerHTML = `<div class="card"><p class="muted-note">Không tìm thấy tài nguyên khớp bộ lọc hiện tại. Thử chọn "Tất cả" để xem toàn bộ kho.</p></div>`;
      return;
    }

    grid.innerHTML = filtered.map((r) => {
      const done = state.resourcesDone.includes(r.id);
      const prioClass = r.priority === "P0" ? "badge-p0" : r.priority === "P1" ? "badge-p1" : "badge-debug";
      const isExternal = /^https?:\/\//i.test(r.href);
      const isMarkdown = !isExternal && /\.md$/i.test(r.href);
      const actionHtml = isMarkdown
        ? `<button type="button" class="btn-secondary" data-read-guide="${esc(r.href)}" data-guide-title="${esc(r.title)}">Đọc hướng dẫn</button>`
        : `<a class="btn-secondary" href="${esc(resolveAssetHref(r.href))}" target="_blank" rel="noopener">${isExternal ? "Mở Web" : "Mở PDF"}</a>`;
      return `
        <article class="resource-card ${done ? "is-done" : ""}">
          <div class="badges-row">
            <span class="badge ${prioClass}">${esc(r.priority)}</span>
            <span class="badge">Khóa ${r.course}</span>
            <span class="badge">${esc(r.type)}</span>
            <span class="badge">${esc(r.difficulty)}</span>
          </div>
          <h3 class="resource-title">${esc(r.title)}</h3>
          <p class="resource-note">${esc(r.note)}</p>
          <div class="resource-footer">
            ${actionHtml}
            <button type="button" class="${done ? "btn-primary" : "btn-ghost"}" data-res-toggle="${esc(r.id)}">
              ${done ? "Đã hoàn thành" : "Đánh dấu xong"}
            </button>
          </div>
        </article>
      `;
    }).join("");

    const guidesGrid = document.getElementById("guides-grid");
    if (guidesGrid && Array.isArray(DATA.guides)) {
      const repoBase = (DATA.meta?.repoUrl || "").replace(/\/$/, "");
      guidesGrid.innerHTML = DATA.guides.map((g) => `
        <article class="guide-card">
          <div>
            <span class="guide-role">${esc(g.role)}</span>
            <h4>${esc(g.title)}</h4>
          </div>
          <div class="guide-actions">
            <button type="button" class="btn-secondary" data-read-guide="${esc(g.href)}" data-guide-title="${esc(g.title)}">Đọc nhanh</button>
            <a class="btn-ghost" href="${esc(`${repoBase}/blob/main/${g.href}`)}" target="_blank" rel="noopener">GitHub</a>
          </div>
        </article>
      `).join("");
    }
  }

  function renderSkillsTab() {
    const grid = document.getElementById("skills-grid");
    if (!grid) return;
    grid.innerHTML = DATA.skills.map((s) => `
      <article class="skill-card">
        <div class="badges-row">
          <span class="badge badge-debug">${esc(s.badge)}</span>
          <span class="badge">${esc(s.role)}</span>
        </div>
        <h3>${esc(s.title)}</h3>
        <div class="skill-highlight">${esc(s.highlight)}</div>
        <pre class="skill-preview">${esc(s.prompt)}</pre>
        <div>
          <button type="button" class="btn-primary" data-copy-skill="${esc(s.id)}">Copy Skill cho Gemini Web</button>
        </div>
      </article>
    `).join("");
  }

  function renderClozeTab() {
    const srcEl = document.getElementById("vocab-sources-summary");
    if (srcEl) {
      srcEl.innerHTML = DATA.vocabSourcesByCourse.map((v) => `
        <div class="vocab-source-item">
          <strong>${esc(v.course)}:</strong> ${esc(v.sources)}
        </div>
      `).join("");
    }

    const listEl = document.getElementById("cloze-cards-list");
    const pill = document.getElementById("cloze-total-pill");
    if (pill) pill.textContent = `${state.clozeCards.length} thẻ`;
    if (!listEl) return;

    listEl.innerHTML = state.clozeCards.map((c) => `
      <article class="cloze-card">
        <div class="cloze-top">
          <div class="cloze-head-main">
            <span class="cloze-chunk">${esc(c.chunk)}</span>
            ${c.ipa ? `<code>${esc(c.ipa)}</code>` : ""}
          </div>
          <div class="cloze-badges-bar">
            <span class="badge">Khóa ${esc(c.course)}</span>
            <span class="badge">${esc(c.skill)}</span>
            <button type="button" class="btn-delete-mini" data-del-cloze="${esc(c.id)}">Xóa</button>
          </div>
        </div>
        <p class="cloze-sentence">${esc(c.cloze_sentence)}</p>
        <p class="cloze-meta"><strong>Nghĩa:</strong> ${esc(c.meaning_vi)}${c.nuance_note ? ` · <strong>Tại sao:</strong> ${esc(c.nuance_note)}` : ""}</p>
        ${c.my_sentence ? `<p class="cloze-meta"><strong>Câu tự đặt:</strong> ${esc(c.my_sentence)}</p>` : ""}
      </article>
    `).join("");
  }

  function formatInlineMd(rawText, baseDir) {
    let out = esc(rawText);
    out = out.replace(/&lt;br\s*\/?&gt;/gi, "<br>");
    out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label, url) => {
      const cleanUrl = url.replaceAll("&amp;", "&").trim();
      if (/^javascript:/i.test(cleanUrl)) return label;
      let resolved = cleanUrl;
      if (!/^(https?:|mailto:|#)/i.test(cleanUrl)) {
        const prefix = baseDir ? `${baseDir}/` : "";
        resolved = resolveAssetHref(`${prefix}${cleanUrl.replace(/^\.\//, "")}`);
      }
      return `<a href="${esc(resolved)}" target="_blank" rel="noopener">${label}</a>`;
    });
    return out;
  }

  function renderSimpleMarkdown(mdText, baseDir) {
    const lines = String(mdText ?? "").replace(/\r\n/g, "\n").split("\n");
    const html = [];
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      if (line.trim().startsWith("```")) {
        const codeLines = [];
        i += 1;
        while (i < lines.length && !lines[i].trim().startsWith("```")) {
          codeLines.push(esc(lines[i]));
          i += 1;
        }
        i += 1;
        html.push(`<pre>${codeLines.join("\n")}</pre>`);
        continue;
      }
      if (/^---+$/.test(line.trim())) {
        html.push("<hr>");
        i += 1;
        continue;
      }
      const hMatch = line.match(/^(#{1,3})\s+(.+)$/);
      if (hMatch) {
        const tag = `h${hMatch[1].length}`;
        html.push(`<${tag}>${formatInlineMd(hMatch[2], baseDir)}</${tag}>`);
        i += 1;
        continue;
      }
      if (line.trim().startsWith(">")) {
        const quoteLines = [];
        while (i < lines.length && lines[i].trim().startsWith(">")) {
          quoteLines.push(formatInlineMd(lines[i].trim().replace(/^>\s?/, ""), baseDir));
          i += 1;
        }
        html.push(`<blockquote>${quoteLines.join("<br>")}</blockquote>`);
        continue;
      }
      if (line.trim().startsWith("|") && i + 1 < lines.length && /^\|\s*[-:]+/.test(lines[i + 1].trim())) {
        const headers = line.trim().slice(1, -1).split("|").map((c) => `<th>${formatInlineMd(c.trim(), baseDir)}</th>`).join("");
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) {
          const cells = lines[i].trim().slice(1, -1).split("|").map((c) => `<td>${formatInlineMd(c.trim(), baseDir)}</td>`).join("");
          rows.push(`<tr>${cells}</tr>`);
          i += 1;
        }
        html.push(`<div class="reader-table-wrap"><table><thead><tr>${headers}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`);
        continue;
      }
      if (/^\s*[-*]\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
          items.push(`<li>${formatInlineMd(lines[i].replace(/^\s*[-*]\s+/, ""), baseDir)}</li>`);
          i += 1;
        }
        html.push(`<ul>${items.join("")}</ul>`);
        continue;
      }
      if (/^\s*\d+\.\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          items.push(`<li>${formatInlineMd(lines[i].replace(/^\s*\d+\.\s+/, ""), baseDir)}</li>`);
          i += 1;
        }
        html.push(`<ol>${items.join("")}</ol>`);
        continue;
      }
      if (!line.trim()) {
        i += 1;
        continue;
      }
      const para = [];
      while (i < lines.length && lines[i].trim() && !/^(#{1,3}\s|>|---|\||```|\s*[-*]\s|\s*\d+\.\s)/.test(lines[i])) {
        para.push(formatInlineMd(lines[i], baseDir));
        i += 1;
      }
      html.push(`<p>${para.join(" ")}</p>`);
    }
    return html.join("");
  }

  async function openGuideReader(relHref, title) {
    const dialog = document.getElementById("reader-modal");
    const titleEl = document.getElementById("reader-modal-title");
    const kickerEl = document.getElementById("reader-modal-kicker");
    const ghLink = document.getElementById("reader-github-link");
    const bodyEl = document.getElementById("reader-body");
    if (!dialog || !bodyEl) return;

    const cleanHref = String(relHref || "").replace(/^\.?\//, "");
    const repoBase = (DATA.meta?.repoUrl || "").replace(/\/$/, "");
    const ghUrl = `${repoBase}/blob/main/${cleanHref}`;
    const baseDir = cleanHref.includes("/") ? cleanHref.slice(0, cleanHref.lastIndexOf("/")) : "";

    if (kickerEl) kickerEl.textContent = cleanHref;
    if (titleEl) titleEl.textContent = title || cleanHref;
    if (ghLink) ghLink.href = ghUrl;
    bodyEl.innerHTML = `<p class="muted-note">Đang tải nội dung tài liệu...</p>`;
    dialog.showModal();

    if (window.location.protocol === "file:") {
      bodyEl.innerHTML = `
        <p>Trình duyệt đang mở trực tiếp từ ổ đĩa cục bộ (<code>file:///</code>) nên chặn đọc nội dung Markdown tự động. Bạn có thể mở trực tiếp file hoặc xem bản web trên GitHub:</p>
        <div class="form-actions">
          <a class="btn-primary" href="${esc(resolveAssetHref(cleanHref))}" target="_blank" rel="noopener">Mở file .md trực tiếp</a>
          <a class="btn-secondary" href="${esc(ghUrl)}" target="_blank" rel="noopener">Xem trên GitHub Web</a>
        </div>
      `;
      return;
    }

    try {
      const resp = await fetch(resolveAssetHref(cleanHref));
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const mdText = await resp.text();
      bodyEl.innerHTML = renderSimpleMarkdown(mdText, baseDir);
    } catch (_err) {
      bodyEl.innerHTML = `
        <p class="muted-note">Không thể tải trực tiếp file lúc này. Bạn có thể xem bản gốc tại liên kết bên dưới:</p>
        <div class="form-actions">
          <a class="btn-primary" href="${esc(resolveAssetHref(cleanHref))}" target="_blank" rel="noopener">Mở file gốc</a>
          <a class="btn-secondary" href="${esc(ghUrl)}" target="_blank" rel="noopener">Xem trên GitHub</a>
        </div>
      `;
    }
  }

  function renderAll() {
    updateHeroMetrics();
    renderTodayTab();
    renderCoursesTab();
    renderResourcesTab();
    renderSkillsTab();
    renderClozeTab();
    switchTab(state.activeTab || "today");
  }

  document.addEventListener("click", async (e) => {
    if (e.target.closest("#theme-toggle-btn")) {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      applyTheme(isDark ? "light" : "dark");
      showToast(isDark ? "Đã chuyển sang Giao diện Sáng." : "Đã chuyển sang Giao diện Tối (Dark Mode).");
      return;
    }

    if (e.target.closest("#open-sync-btn")) {
      const dlg = document.getElementById("sync-modal");
      if (dlg) dlg.showModal();
      return;
    }

    const closeDlgBtn = e.target.closest("[data-close-dialog]");
    if (closeDlgBtn) {
      const dlg = document.getElementById(closeDlgBtn.dataset.closeDialog);
      if (dlg && dlg.open) dlg.close();
      return;
    }

    if (e.target.matches("dialog.sheet-modal")) {
      e.target.close();
      return;
    }

    const guideBtn = e.target.closest("[data-read-guide]");
    if (guideBtn) {
      openGuideReader(guideBtn.dataset.readGuide, guideBtn.dataset.guideTitle);
      return;
    }

    const tabBtn = e.target.closest(".nav-pill[data-tab]");
    if (tabBtn) {
      switchTab(tabBtn.dataset.tab);
      return;
    }

    const energyBtn = e.target.closest(".energy-btn[data-energy]");
    if (energyBtn) {
      state.activeEnergy = energyBtn.dataset.energy;
      saveState();
      renderTodayTab();
      return;
    }

    const quotaBtn = e.target.closest(".quota-step-btn[data-quota-id]");
    if (quotaBtn) {
      const qid = quotaBtn.dataset.quotaId;
      const delta = Number(quotaBtn.dataset.delta);
      const qObj = DATA.weeklyQuota.find((x) => x.id === qid);
      const next = Math.max(0, Math.min(qObj ? qObj.target + 2 : 10, (state.quotaProgress[qid] || 0) + delta));
      state.quotaProgress[qid] = next;
      saveState();
      updateHeroMetrics();
      renderTodayTab();
      return;
    }

    if (e.target.closest("#reset-quota-btn")) {
      state.quotaProgress = { q_listen: 0, q_read: 0, q_speak: 0, q_write: 0 };
      saveState();
      updateHeroMetrics();
      renderTodayTab();
      showToast("Đã đặt lại Weekly Quota cho tuần mới.");
      return;
    }

    const setCourseBtn = e.target.closest("[data-set-course]");
    if (setCourseBtn) {
      state.activeCourse = Number(setCourseBtn.dataset.setCourse);
      saveState();
      updateHeroMetrics();
      renderTodayTab();
      renderCoursesTab();
      showToast(`Đã chuyển sang Khóa 0${state.activeCourse}.`);
      return;
    }

    const resBtn = e.target.closest("[data-res-toggle]");
    if (resBtn) {
      const rid = resBtn.dataset.resToggle;
      if (state.resourcesDone.includes(rid)) {
        state.resourcesDone = state.resourcesDone.filter((x) => x !== rid);
      } else {
        state.resourcesDone.push(rid);
      }
      saveState();
      renderResourcesTab();
      return;
    }

    const copyBtn = e.target.closest("[data-copy-skill]");
    if (copyBtn) {
      const sk = DATA.skills.find((s) => s.id === copyBtn.dataset.copySkill);
      if (!sk) return;
      try {
        await navigator.clipboard.writeText(sk.prompt);
      } catch (_err) {
        const ta = document.createElement("textarea");
        ta.value = sk.prompt;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      const oldText = copyBtn.textContent;
      copyBtn.textContent = "Đã copy Skill!";
      showToast(`Đã copy ${sk.title} — dán thẳng vào Gemini Gem!`);
      setTimeout(() => {
        copyBtn.textContent = oldText;
      }, 1800);
      return;
    }

    const delCloze = e.target.closest("[data-del-cloze]");
    if (delCloze) {
      const cid = delCloze.dataset.delCloze;
      state.clozeCards = state.clozeCards.filter((c) => c.id !== cid);
      saveState();
      updateHeroMetrics();
      renderClozeTab();
      showToast("Đã xóa thẻ khỏi danh sách.");
      return;
    }

    if (e.target.closest("#export-full-state-btn")) {
      const payload = {
        app: "IELTS Logic Studio",
        version: 1,
        exportedAt: new Date().toISOString(),
        theme: document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light",
        state
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `ielts-studio-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast("Đã tải bản sao lưu toàn bộ tiến độ (.json)!");
      return;
    }

    if (e.target.closest("#export-json-btn")) {
      const blob = new Blob([JSON.stringify(state.clozeCards, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `ielts-cloze-flashcards-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast("Đã xuất JSON sẵn sàng nạp vào Web Flashcard!");
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target.id === "active-course-select") {
      state.activeCourse = Number(e.target.value);
      saveState();
      updateHeroMetrics();
      renderTodayTab();
      renderCoursesTab();
      return;
    }

    if (e.target.matches("[data-kick-day]")) {
      const day = Number(e.target.dataset.kickDay);
      if (e.target.checked) {
        if (!state.kickstartDone.includes(day)) state.kickstartDone.push(day);
      } else {
        state.kickstartDone = state.kickstartDone.filter((d) => d !== day);
      }
      saveState();
      updateHeroMetrics();
      renderCoursesTab();
      return;
    }

    if (["filter-course", "filter-type", "filter-priority"].includes(e.target.id)) {
      renderResourcesTab();
      return;
    }

    if (e.target.id === "import-json-input") {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (Array.isArray(parsed)) {
            state.clozeCards = parsed;
            saveState();
            updateHeroMetrics();
            renderClozeTab();
            showToast(`Đã nhập thành công ${parsed.length} thẻ Cloze!`);
          }
        } catch (_err) {
          showToast("File JSON không hợp lệ.");
        }
      };
      reader.readAsText(file);
      return;
    }

    if (e.target.id === "import-full-state-input") {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (parsed && parsed.state && typeof parsed.state === "object") {
            state = {
              ...structuredClone(defaultState),
              ...parsed.state,
              quotaProgress: { ...defaultState.quotaProgress, ...(parsed.state.quotaProgress || {}) },
              kickstartDone: Array.isArray(parsed.state.kickstartDone) ? parsed.state.kickstartDone : [],
              resourcesDone: Array.isArray(parsed.state.resourcesDone) ? parsed.state.resourcesDone : [],
              clozeCards: Array.isArray(parsed.state.clozeCards) && parsed.state.clozeCards.length ? parsed.state.clozeCards : structuredClone(defaultState.clozeCards)
            };
            saveState();
            if (parsed.theme === "dark" || parsed.theme === "light") applyTheme(parsed.theme);
            renderAll();
            document.getElementById("sync-modal")?.close();
            showToast("Đã khôi phục toàn bộ tiến độ từ bản sao lưu!");
          } else {
            showToast("File sao lưu không đúng định dạng IELTS Logic Studio.");
          }
        } catch (_err) {
          showToast("Không đọc được file sao lưu JSON.");
        }
      };
      reader.readAsText(file);
    }
  });

  document.getElementById("filter-search")?.addEventListener("input", renderResourcesTab);

  document.getElementById("cloze-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const chunk = document.getElementById("f-chunk").value.trim();
    const meaning = document.getElementById("f-meaning").value.trim();
    const cloze = document.getElementById("f-cloze").value.trim();
    if (!chunk || !meaning || !cloze) return;

    state.clozeCards.unshift({
      id: `card-${Date.now()}`,
      chunk,
      cloze_sentence: cloze,
      ipa: document.getElementById("f-ipa").value.trim(),
      meaning_vi: meaning,
      nuance_note: document.getElementById("f-nuance").value.trim(),
      my_sentence: document.getElementById("f-mysent").value.trim(),
      course: Number(document.getElementById("f-course").value),
      skill: document.getElementById("f-skill").value,
      source: "Self-Captured",
      tags: ["user-cloze"]
    });
    saveState();
    e.target.reset();
    updateHeroMetrics();
    renderClozeTab();
    showToast("Đã lưu thẻ Cloze mới!");
  });

  renderAll();
})();
