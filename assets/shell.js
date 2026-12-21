// Unified Shell: Sticky Nav, Searchable 30-Lab Drawer, DPR Canvas Helper, Check-in & Note Box
(function () {
  const isLabPage = location.pathname.includes("/labs/");
  const prefix = isLabPage ? "../" : "";
  const curFile = location.pathname.split("/").pop() || "index.html";
  const curRel = isLabPage ? `labs/${curFile}` : curFile;

  function loadDataAndBoot() {
    if (window.LEARN_SITE) {
      boot();
      return;
    }
    const s = document.createElement("script");
    s.src = prefix + "assets/data.js";
    s.onload = boot;
    document.head.appendChild(s);
  }

  function boot() {
    const site = window.LEARN_SITE;
    if (!site) return;

    // 1. Replace or inject unified sticky nav
    const oldNav = document.querySelector(".site-nav");
    const nav = document.createElement("nav");
    nav.className = "site-nav";
    nav.innerHTML = `
      <div class="nav-inner">
        <a class="brand" href="${prefix}index.html"><span class="brand-dot"></span>AI 学习工作台</a>
        <div class="nav-links">
          <a class="${curRel === 'index.html' ? 'active' : ''}" href="${prefix}index.html">首页</a>
          <a class="${curRel === 'depth-axis.html' ? 'active' : ''}" href="${prefix}depth-axis.html">深度轴(106)</a>
          <a class="${curRel === 'timeline.html' ? 'active' : ''}" href="${prefix}timeline.html">时间轴</a>
          <button class="btn sm" id="openDrawerBtn" type="button">🧪 全部实验 (${site.labs.length})</button>
        </div>
      </div>`;
    if (oldNav) oldNav.replaceWith(nav);
    else document.body.insertBefore(nav, document.body.firstChild);

    // 2. Build searchable lab drawer
    const backdrop = document.createElement("div");
    backdrop.className = "drawer-backdrop";
    const drawer = document.createElement("aside");
    drawer.className = "lab-drawer";
    drawer.innerHTML = `
      <div class="drawer-head">
        <b style="font-size:.95rem">全部交互实验室 (${site.labs.length})</b>
        <button class="btn sm" id="closeDrawerBtn" type="button">✕</button>
      </div>
      <div class="drawer-body">
        <input class="drawer-search" id="drawerSearch" type="text" placeholder="搜索实验名、编号、概念 cXX...">
        <div id="drawerList" style="display:flex;flex-direction:column;gap:6px"></div>
      </div>`;
    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    function renderDrawerList(q) {
      const list = drawer.querySelector("#drawerList");
      const ql = (q || "").trim().toLowerCase();
      let html = "";
      site.labGroups.forEach((g) => {
        const items = site.labs.filter((lab) => {
          if (lab.group !== g.key) return false;
          if (!ql) return true;
          return [lab.id, lab.title, lab.desc, ...(lab.concepts || [])].join(" ").toLowerCase().includes(ql);
        });
        if (!items.length) return;
        html += `<div class="drawer-group">${g.label}</div>`;
        items.forEach((lab) => {
          const active = curRel === lab.href ? "active" : "";
          html += `<a class="drawer-item ${active}" href="${prefix}${lab.href}">
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${lab.title}</span>
            <span class="di-id">${lab.id}</span>
          </a>`;
        });
      });
      list.innerHTML = html || `<div style="color:var(--muted);font-size:.82rem;padding:10px">无匹配实验</div>`;
    }

    const open = () => {
      drawer.classList.add("open");
      backdrop.classList.add("open");
      renderDrawerList(drawer.querySelector("#drawerSearch").value);
    };
    const close = () => {
      drawer.classList.remove("open");
      backdrop.classList.remove("open");
    };
    nav.querySelector("#openDrawerBtn").addEventListener("click", open);
    drawer.querySelector("#closeDrawerBtn").addEventListener("click", close);
    backdrop.addEventListener("click", close);
    drawer.querySelector("#drawerSearch").addEventListener("input", (e) => renderDrawerList(e.target.value));

    // 3. Inject one-click concept check-in & personal lab note on lab pages
    if (isLabPage) {
      const curLab = site.labs.find((l) => l.href === curRel);
      const main = document.querySelector("main.wrap");
      const footer = main?.querySelector("footer");
      if (curLab && main) {
        const box = document.createElement("section");
        box.className = "panel";
        box.style.marginTop = "16px";
        const prog = window.getConceptProgress().state;
        const chipsHtml = (curLab.concepts || []).map((cid) => {
          const st = prog[cid] || "todo";
          return `<button type="button" class="checkin-chip ${st}" data-cid="${cid}">${cid} ${st === "done" ? "✓" : (st === "doing" ? "◐" : "○")}</button>`;
        }).join("");

        let savedNotes = {};
        try { savedNotes = JSON.parse(localStorage.getItem(site.notesKey) || "{}"); } catch (_) {}
        const myNote = savedNotes[curLab.id] || "";

        box.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
            <b style="font-size:.9rem">✅ 学习打卡（点击切换：待学 → 学习中 → 已学，与深度轴实时同步）</b>
            <div class="checkin-chips">${chipsHtml}</div>
          </div>
          <div class="note-box">
            <label style="font-size:.8rem;color:var(--muted)">我的实验笔记 / 踩坑记录（自动保存到浏览器 localStorage）</label>
            <textarea id="labNoteArea" placeholder="记下你通过这个实验搞懂的直觉或疑问...">${myNote.replace(/</g, "&lt;")}</textarea>
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span id="noteSavedHint" style="font-size:.76rem;color:#7ee787"></span>
              <button type="button" class="btn sm" id="exportNoteMd">复制为 Obsidian Markdown</button>
            </div>
          </div>`;
        if (footer) main.insertBefore(box, footer);
        else main.appendChild(box);

        box.querySelectorAll(".checkin-chip").forEach((btn) => {
          btn.addEventListener("click", () => {
            const cid = btn.dataset.cid;
            const cur = btn.classList.contains("done") ? "done" : (btn.classList.contains("doing") ? "doing" : "todo");
            const next = cur === "todo" ? "doing" : (cur === "doing" ? "done" : "todo");
            window.setConceptStatus(cid, next);
            btn.className = `checkin-chip ${next}`;
            btn.textContent = `${cid} ${next === "done" ? "✓" : (next === "doing" ? "◐" : "○")}`;
          });
        });

        const ta = box.querySelector("#labNoteArea");
        ta.addEventListener("input", () => {
          let all = {};
          try { all = JSON.parse(localStorage.getItem(site.notesKey) || "{}"); } catch (_) {}
          all[curLab.id] = ta.value;
          try { localStorage.setItem(site.notesKey, JSON.stringify(all)); } catch (_) {}
          box.querySelector("#noteSavedHint").textContent = "已自动保存";
        });
        box.querySelector("#exportNoteMd").addEventListener("click", async () => {
          const md = `## ${curLab.id} · ${curLab.title}\n- 概念：${(curLab.concepts || []).join(", ")}\n- 笔记：\n${ta.value || "(空)"}\n`;
          try {
            await navigator.clipboard.writeText(md);
            box.querySelector("#noteSavedHint").textContent = "已复制 Markdown！";
          } catch (_) {
            box.querySelector("#noteSavedHint").textContent = "复制失败，请手动选中";
          }
        });
      }
    }
  }

  // Expose crisp DPR canvas helper globally
  window.setupDprCanvas = function (canvas, logicalW, logicalH) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(logicalW * dpr);
    canvas.height = Math.round(logicalH * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w: logicalW, h: logicalH };
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadDataAndBoot);
  } else {
    loadDataAndBoot();
  }
})();
