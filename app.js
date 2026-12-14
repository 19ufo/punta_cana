/* ==========================================================================
   Lógica Interactiva & Estado Sincronizado — Punta Cana · Bahia Principe
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "puntaCanaBahiaPrincipe_v1";
  const DATA = window.TRIP_DATA;

  if (!DATA) {
    console.error("TRIP_DATA no está cargado.");
    return;
  }

  /* ------------------------------------------------------------------------
     Utilidades
     ------------------------------------------------------------------------ */
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatUsd(amount) {
    const num = Number(amount) || 0;
    return "$" + num.toLocaleString("en-US", {
      minimumFractionDigits: num % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2
    }) + " USD";
  }

  function formatLocal(usdAmount, currencyCode, ratesMap) {
    if (!currencyCode || currencyCode === "USD") return "";
    const cur = DATA.CURRENCIES[currencyCode];
    if (!cur) return "";
    const rate = Number(ratesMap && ratesMap[currencyCode]) || cur.defaultRate;
    const converted = (Number(usdAmount) || 0) * rate;
    const decimals = rate >= 100 ? 0 : 2;
    return "≈ " + cur.symbol + " " + converted.toLocaleString("es-CO", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }) + " " + cur.code;
  }

  function buildDefaultState() {
    const additionalState = {};
    DATA.ADDITIONAL_ITEMS.forEach(function (item) {
      additionalState[item.id] = {
        included: Boolean(item.defaultIncluded),
        bought: false,
        priceUsd: item.defaultPriceUsd
      };
    });

    const rates = {};
    Object.keys(DATA.CURRENCIES).forEach(function (code) {
      rates[code] = DATA.CURRENCIES[code].defaultRate;
    });

    const defaultDinners = {};
    if (DATA.NIGHTS_DEFAULT) {
      Object.keys(DATA.NIGHTS_DEFAULT).forEach(function (nid) {
        defaultDinners[nid] = Object.assign({}, DATA.NIGHTS_DEFAULT[nid]);
      });
    }

    const defaultInventoryItems = {};
    (DATA.INVENTORY_ITEMS || []).forEach(function (item) {
      defaultInventoryItems[item.id] = {
        needToBuy: Boolean(item.defaultNeedToBuy),
        packed: false
      };
    });

    return {
      scheduleVersion: 2,
      subHotelId: "luxury-ambar",
      travelers: 2,
      currency: "USD",
      exchangeRates: rates,
      completedTasks: {},
      customTasks: [],
      checklistFilter: "todos",
      transport: {
        providerId: "civitatis",
        tripType: "roundtrip",
        customPriceUsd: null,
        booked: false
      },
      additionalItems: additionalState,
      customAdditionalItems: [],
      agenda: {
        activeDayId: "lun-14",
        showAllDays: false,
        wednesdayPlan: "resort",
        dinners: defaultDinners,
        completedBlocks: {},
        customNotes: {}
      },
      inventory: {
        filter: "todos",
        items: defaultInventoryItems,
        customItems: []
      }
    };
  }

  function loadState() {
    const fallback = buildDefaultState();
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return fallback;

      const merged = Object.assign({}, fallback, parsed);
      merged.exchangeRates = Object.assign({}, fallback.exchangeRates, parsed.exchangeRates || {});
      merged.completedTasks = Object.assign({}, parsed.completedTasks || {});
      merged.customTasks = Array.isArray(parsed.customTasks) ? parsed.customTasks : [];
      merged.transport = Object.assign({}, fallback.transport, parsed.transport || {});
      merged.additionalItems = Object.assign({}, fallback.additionalItems, parsed.additionalItems || {});
      merged.customAdditionalItems = Array.isArray(parsed.customAdditionalItems) ? parsed.customAdditionalItems : [];

      const parsedAgenda = parsed.agenda && typeof parsed.agenda === "object" ? parsed.agenda : {};
      const mergedDinners = {};
      Object.keys(fallback.agenda.dinners).forEach(function (nid) {
        mergedDinners[nid] = Object.assign({}, fallback.agenda.dinners[nid], (parsedAgenda.dinners || {})[nid] || {});
      });

      merged.agenda = {
        activeDayId: parsedAgenda.activeDayId || fallback.agenda.activeDayId,
        showAllDays: Boolean(parsedAgenda.showAllDays),
        wednesdayPlan: parsedAgenda.wednesdayPlan === "excursion" ? "excursion" : "resort",
        dinners: mergedDinners,
        completedBlocks: Object.assign({}, parsedAgenda.completedBlocks || {}),
        customNotes: parsedAgenda.customNotes && typeof parsedAgenda.customNotes === "object" ? parsedAgenda.customNotes : {}
      };

      const parsedInv = parsed.inventory && typeof parsed.inventory === "object" ? parsed.inventory : {};
      merged.inventory = {
        filter: parsedInv.filter || "todos",
        items: Object.assign({}, fallback.inventory.items, parsedInv.items || {}),
        customItems: Array.isArray(parsedInv.customItems) ? parsedInv.customItems : []
      };

      merged.travelers = Math.max(1, Math.min(12, parseInt(merged.travelers, 10) || 2));
      if (!DATA.CURRENCIES[merged.currency]) merged.currency = "USD";

      if (parsed.scheduleVersion !== 2) {
        merged.scheduleVersion = 2;
        merged.subHotelId = "luxury-ambar";
        merged.agenda.wednesdayPlan = "resort";
        merged.agenda.dinners = fallback.agenda.dinners;
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
        } catch (storageErr) {
          // Ignorar si el navegador bloquea localStorage
        }
      }

      return merged;
    } catch (err) {
      return fallback;
    }
  }

  let state = loadState();

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      // Ignorar si el navegador bloquea localStorage en modo privado estricto
    }
  }

  /* ------------------------------------------------------------------------
     Cálculos Compartidos (Checklist % y Presupuesto USD)
     ------------------------------------------------------------------------ */
  function getAllTasks() {
    const all = [];
    DATA.CHECKLIST_SECTIONS.forEach(function (sec) {
      sec.tasks.forEach(function (t) {
        all.push(Object.assign({}, t, { sectionId: sec.id, isCustom: false }));
      });
    });
    state.customTasks.forEach(function (ct) {
      all.push(Object.assign({}, ct, { isCustom: true }));
    });
    return all;
  }

  function getChecklistStats() {
    const all = getAllTasks();
    const total = all.length;
    let done = 0;
    let mandatoryRemaining = 0;

    all.forEach(function (task) {
      const isDone = Boolean(state.completedTasks[task.id]);
      if (isDone) {
        done += 1;
      } else if (task.priority === "obligatorio") {
        mandatoryRemaining += 1;
      }
    });

    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { total: total, done: done, pct: pct, mandatoryRemaining: mandatoryRemaining };
  }

  function getSelectedProvider() {
    const found = DATA.TRANSPORT_PROVIDERS.find(function (p) {
      return p.id === state.transport.providerId;
    });
    return found || DATA.TRANSPORT_PROVIDERS[0];
  }

  function getTransportPriceUsd() {
    if (state.transport.customPriceUsd !== null && state.transport.customPriceUsd !== "" && !isNaN(Number(state.transport.customPriceUsd))) {
      return Math.max(0, Number(state.transport.customPriceUsd));
    }
    const provider = getSelectedProvider();
    return state.transport.tripType === "oneway" ? provider.oneWayUsd : provider.roundTripUsd;
  }

  function getAllAdditionalItems() {
    const builtins = DATA.ADDITIONAL_ITEMS.map(function (item) {
      return Object.assign({}, item, { isCustom: false });
    });
    const customs = state.customAdditionalItems.map(function (item) {
      return Object.assign({}, item, { isCustom: true });
    });
    return builtins.concat(customs);
  }

  function getBudgetStats() {
    const travelers = state.travelers;
    const transportUsd = getTransportPriceUsd();
    let essentialsUsd = 0;
    let excursionsUsd = 0;
    let boughtUsd = state.transport.booked ? transportUsd : 0;
    let pendingUsd = state.transport.booked ? 0 : transportUsd;

    getAllAdditionalItems().forEach(function (item) {
      const itemState = state.additionalItems[item.id] || {
        included: Boolean(item.defaultIncluded),
        bought: false,
        priceUsd: item.defaultPriceUsd
      };
      if (!itemState.included) return;

      const unitPrice = Math.max(0, Number(itemState.priceUsd) || 0);
      const subtotal = item.pricingType === "per_person" ? unitPrice * travelers : unitPrice;

      if (item.category === "excursiones") {
        excursionsUsd += subtotal;
      } else {
        essentialsUsd += subtotal;
      }

      if (itemState.bought) {
        boughtUsd += subtotal;
      } else {
        pendingUsd += subtotal;
      }
    });

    const totalUsd = transportUsd + essentialsUsd + excursionsUsd;
    const perPersonUsd = travelers > 0 ? totalUsd / travelers : totalUsd;

    return {
      transportUsd: transportUsd,
      essentialsUsd: essentialsUsd,
      excursionsUsd: excursionsUsd,
      totalUsd: totalUsd,
      perPersonUsd: perPersonUsd,
      boughtUsd: boughtUsd,
      pendingUsd: pendingUsd
    };
  }

  /* ------------------------------------------------------------------------
     SVG Icons Helper
     ------------------------------------------------------------------------ */
  function getIconSvg(name) {
    const icons = {
      doc: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
      palm: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4"/><path d="M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3"/><path d="M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35z"/><path d="M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14"/></svg>',
      bag: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
      plane: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>',
      check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
      external: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
      shield: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
      compass: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
      wallet: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4"/><path d="M4 6v12c0 1.1.9 2 2 2h14v-4"/><path d="M18 12a2 2 0 0 0 0 4h4v-4h-4z"/></svg>',
      sparkles: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/></svg>',
      chevron: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>'
    };
    return icons[name] || icons.doc;
  }

  /* ------------------------------------------------------------------------
     Sincronización de Barra Superior y Controles Globales (Ambas Páginas)
     ------------------------------------------------------------------------ */
  function updateTopStatusAndControls() {
    const checkStats = getChecklistStats();
    const budgetStats = getBudgetStats();

    const navChecklistPct = document.getElementById("navChecklistPct");
    const navBudgetTotal = document.getElementById("navBudgetTotal");
    if (navChecklistPct) navChecklistPct.textContent = checkStats.pct + "% listo";
    if (navBudgetTotal) navBudgetTotal.textContent = formatUsd(budgetStats.totalUsd);

    const subHotelSelect = document.getElementById("subHotelSelect");
    const subHotelNote = document.getElementById("subHotelNote");
    if (subHotelSelect) {
      if (subHotelSelect.options.length === 0) {
        DATA.SUB_HOTELS.forEach(function (h) {
          const opt = document.createElement("option");
          opt.value = h.id;
          opt.textContent = h.name;
          subHotelSelect.appendChild(opt);
        });
      }
      subHotelSelect.value = state.subHotelId;
    }
    if (subHotelNote) {
      const hotel = DATA.SUB_HOTELS.find(function (h) { return h.id === state.subHotelId; }) || DATA.SUB_HOTELS[0];
      subHotelNote.innerHTML = '<strong>Tu hotel elegido:</strong>&nbsp;' + escapeHtml(hotel.note);
    }

    const travelersCountEl = document.getElementById("travelersCount");
    if (travelersCountEl) travelersCountEl.textContent = String(state.travelers);

    const currencySelect = document.getElementById("currencySelect");
    if (currencySelect) {
      if (currencySelect.options.length === 0) {
        Object.keys(DATA.CURRENCIES).forEach(function (code) {
          const opt = document.createElement("option");
          opt.value = code;
          opt.textContent = DATA.CURRENCIES[code].label;
          currencySelect.appendChild(opt);
        });
      }
      currencySelect.value = state.currency;
    }
  }

  function bindGlobalPersonalizeControls(onUpdate) {
    const subHotelSelect = document.getElementById("subHotelSelect");
    if (subHotelSelect) {
      subHotelSelect.addEventListener("change", function (e) {
        state.subHotelId = e.target.value;
        saveState();
        updateTopStatusAndControls();
        if (onUpdate) onUpdate();
      });
    }

    const decBtn = document.getElementById("travelersDec");
    const incBtn = document.getElementById("travelersInc");
    if (decBtn) {
      decBtn.addEventListener("click", function () {
        if (state.travelers > 1) {
          state.travelers -= 1;
          saveState();
          updateTopStatusAndControls();
          if (onUpdate) onUpdate();
        }
      });
    }
    if (incBtn) {
      incBtn.addEventListener("click", function () {
        if (state.travelers < 12) {
          state.travelers += 1;
          saveState();
          updateTopStatusAndControls();
          if (onUpdate) onUpdate();
        }
      });
    }

    const currencySelect = document.getElementById("currencySelect");
    if (currencySelect) {
      currencySelect.addEventListener("change", function (e) {
        state.currency = e.target.value;
        saveState();
        updateTopStatusAndControls();
        if (onUpdate) onUpdate();
      });
    }
  }

  /* ========================================================================
     PÁGINA 1: CHECKLIST DE ÚLTIMA SEMANA (index.html)
     ======================================================================== */
  function initChecklistPage() {
    const quickLinksGrid = document.getElementById("quickLinksGrid");
    const stagesContainer = document.getElementById("checklistStages");
    const guidesContainer = document.getElementById("firstTimerGuides");

    function renderQuickLinks() {
      if (!quickLinksGrid) return;
      quickLinksGrid.innerHTML = DATA.QUICK_LINKS.map(function (link) {
        return (
          '<a class="quick-link-card" href="' + escapeHtml(link.url) + '" target="_blank" rel="noopener noreferrer">' +
            '<div>' +
              '<span class="badge ' + escapeHtml(link.badgeClass) + '" style="margin-bottom:8px;">' + escapeHtml(link.badge) + '</span>' +
              '<div class="quick-link-title">' + escapeHtml(link.title) + '</div>' +
              '<div class="quick-link-sub">' + escapeHtml(link.subtitle) + '</div>' +
            '</div>' +
            '<span class="quick-link-arrow" aria-hidden="true">' + getIconSvg("external") + '</span>' +
          '</a>'
        );
      }).join("");
    }

    function renderHeroStats() {
      const stats = getChecklistStats();
      const pctEl = document.getElementById("heroProgressPct");
      const barEl = document.getElementById("heroProgressBar");
      const doneEl = document.getElementById("heroDoneCount");
      const mandEl = document.getElementById("heroMandatoryLeft");

      if (pctEl) pctEl.textContent = stats.pct + "%";
      if (barEl) barEl.style.width = stats.pct + "%";
      if (doneEl) doneEl.textContent = stats.done + " / " + stats.total;
      if (mandEl) {
        mandEl.textContent = stats.mandatoryRemaining === 0
          ? "¡Todo obligatorio listo!"
          : stats.mandatoryRemaining + " pendiente" + (stats.mandatoryRemaining === 1 ? "" : "s");
      }
    }

    function taskMatchesFilter(task, sectionId, filter) {
      const isDone = Boolean(state.completedTasks[task.id]);
      if (filter === "pendientes") return !isDone;
      if (filter === "completados") return isDone;
      if (filter === "obligatorios") return task.priority === "obligatorio";
      if (["tramites", "hotel", "equipaje", "aeropuerto"].indexOf(filter) !== -1) {
        return sectionId === filter;
      }
      return true;
    }

    function priorityBadge(priority) {
      if (priority === "obligatorio") return '<span class="badge badge-obligatorio">Obligatorio</span>';
      if (priority === "recomendado") return '<span class="badge badge-recomendado">Recomendado</span>';
      return '<span class="badge badge-tip">Consejo Pro</span>';
    }

    function renderTaskHtml(task) {
      const isDone = Boolean(state.completedTasks[task.id]);
      const linksHtml = (task.links || []).map(function (lnk) {
        if (lnk.external) {
          return '<a class="task-link" href="' + escapeHtml(lnk.url) + '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(lnk.label) + ' ' + getIconSvg("external") + '</a>';
        }
        return '<a class="task-link internal" href="' + escapeHtml(lnk.url) + '">' + escapeHtml(lnk.label) + ' →</a>';
      }).join("");

      const hintBtnHtml = task.hint
        ? '<button type="button" class="tip-toggle-btn" data-action="toggle-hint" data-task-id="' + escapeHtml(task.id) + '">Ver consejo del asesor</button>'
        : "";

      const deleteBtnHtml = task.isCustom
        ? '<button type="button" class="task-delete-btn" data-action="delete-custom-task" data-task-id="' + escapeHtml(task.id) + '">Eliminar</button>'
        : "";

      const hintBoxHtml = task.hint
        ? '<div class="advisor-hint" id="hint-' + escapeHtml(task.id) + '">' + escapeHtml(task.hint) + '</div>'
        : "";

      return (
        '<article class="task-item ' + (isDone ? "is-done" : "") + '" data-task-id="' + escapeHtml(task.id) + '">' +
          '<button type="button" class="check-btn" data-action="toggle-task" data-task-id="' + escapeHtml(task.id) + '" aria-label="Marcar tarea">' +
            getIconSvg("check") +
          '</button>' +
          '<div class="task-body">' +
            '<div class="task-top-row">' +
              '<h3 class="task-title">' + escapeHtml(task.title) + '</h3>' +
              priorityBadge(task.priority) +
            '</div>' +
            (task.description ? '<p class="task-desc">' + escapeHtml(task.description) + '</p>' : '') +
            '<div class="task-actions-row">' + linksHtml + hintBtnHtml + deleteBtnHtml + '</div>' +
            hintBoxHtml +
          '</div>' +
        '</article>'
      );
    }

    function renderStages() {
      if (!stagesContainer) return;
      const filter = state.checklistFilter || "todos";
      let html = "";

      DATA.CHECKLIST_SECTIONS.forEach(function (sec) {
        const customForSec = state.customTasks
          .filter(function (ct) { return ct.sectionId === sec.id; })
          .map(function (ct) { return Object.assign({}, ct, { isCustom: true }); });

        const combined = sec.tasks.concat(customForSec);
        const visibleTasks = combined.filter(function (t) {
          return taskMatchesFilter(t, sec.id, filter);
        });

        if (visibleTasks.length === 0) return;

        const doneCount = combined.filter(function (t) { return Boolean(state.completedTasks[t.id]); }).length;

        html += (
          '<section class="stage-card" id="sec-' + escapeHtml(sec.id) + '">' +
            '<header class="stage-head">' +
              '<div class="stage-head-left">' +
                '<div class="stage-icon" aria-hidden="true">' + getIconSvg(sec.icon) + '</div>' +
                '<div>' +
                  '<div class="stage-window">' + escapeHtml(sec.window) + '</div>' +
                  '<h2 class="stage-title">' + escapeHtml(sec.title) + '</h2>' +
                '</div>' +
              '</div>' +
              '<div class="stage-count">' + doneCount + ' de ' + combined.length + ' completadas</div>' +
            '</header>' +
            '<div class="task-list">' +
              visibleTasks.map(renderTaskHtml).join("") +
            '</div>' +
          '</section>'
        );
      });

      if (!html) {
        html = (
          '<div class="card" style="padding:28px; text-align:center; color:var(--ink-muted);">' +
            'No hay tareas que coincidan con este filtro. Prueba seleccionando <strong>Todas</strong>.' +
          '</div>'
        );
      }

      stagesContainer.innerHTML = html;
      renderHeroStats();
      updateTopStatusAndControls();
    }

    function renderGuides() {
      if (!guidesContainer) return;
      guidesContainer.innerHTML = DATA.FIRST_TIMER_GUIDES.map(function (g, idx) {
        const isOpen = idx === 0;
        return (
          '<article class="guide-card ' + (isOpen ? "open" : "") + '" data-guide-id="' + escapeHtml(g.id) + '">' +
            '<button type="button" class="guide-trigger" data-action="toggle-guide">' +
              '<span class="guide-trigger-left">' +
                '<span class="guide-icon" aria-hidden="true">' + getIconSvg(g.icon) + '</span>' +
                '<span class="guide-title">' + escapeHtml(g.title) + '</span>' +
              '</span>' +
              '<span class="guide-chevron" aria-hidden="true">' + getIconSvg("chevron") + '</span>' +
            '</button>' +
            '<div class="guide-body">' +
              '<ul>' + g.bullets.map(function (b) { return '<li>' + b + '</li>'; }).join("") + '</ul>' +
            '</div>' +
          '</article>'
        );
      }).join("");
    }

    // Event delegation en Checklist
    if (stagesContainer) {
      stagesContainer.addEventListener("click", function (e) {
        const toggleBtn = e.target.closest('[data-action="toggle-task"]');
        if (toggleBtn) {
          const id = toggleBtn.getAttribute("data-task-id");
          state.completedTasks[id] = !state.completedTasks[id];
          saveState();
          renderStages();
          return;
        }

        const hintBtn = e.target.closest('[data-action="toggle-hint"]');
        if (hintBtn) {
          const id = hintBtn.getAttribute("data-task-id");
          const hintEl = document.getElementById("hint-" + id);
          if (hintEl) {
            const isOpen = hintEl.classList.toggle("open");
            hintBtn.textContent = isOpen ? "Ocultar consejo" : "Ver consejo del asesor";
          }
          return;
        }

        const delBtn = e.target.closest('[data-action="delete-custom-task"]');
        if (delBtn) {
          const id = delBtn.getAttribute("data-task-id");
          state.customTasks = state.customTasks.filter(function (ct) { return ct.id !== id; });
          delete state.completedTasks[id];
          saveState();
          renderStages();
        }
      });
    }

    // Filtros
    const filterBar = document.getElementById("checklistFilters");
    if (filterBar) {
      filterBar.addEventListener("click", function (e) {
        const pill = e.target.closest("[data-filter]");
        if (!pill) return;
        state.checklistFilter = pill.getAttribute("data-filter");
        saveState();
        filterBar.querySelectorAll(".filter-pill").forEach(function (el) {
          el.classList.toggle("active", el.getAttribute("data-filter") === state.checklistFilter);
        });
        renderStages();
      });

      // Sincronizar botón activo inicial
      filterBar.querySelectorAll(".filter-pill").forEach(function (el) {
        el.classList.toggle("active", el.getAttribute("data-filter") === state.checklistFilter);
      });
    }

    // Agregar tarea personalizada
    const customTaskForm = document.getElementById("customTaskForm");
    if (customTaskForm) {
      customTaskForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const titleInput = document.getElementById("customTaskTitle");
        const stageSelect = document.getElementById("customTaskStage");
        const prioritySelect = document.getElementById("customTaskPriority");

        const title = titleInput ? titleInput.value.trim() : "";
        if (!title) return;

        state.customTasks.push({
          id: "custom-task-" + Date.now(),
          title: title,
          sectionId: stageSelect ? stageSelect.value : "equipaje",
          priority: prioritySelect ? prioritySelect.value : "recomendado",
          description: "Tarea agregada por ti a tu lista personal de viaje."
        });

        saveState();
        if (titleInput) titleInput.value = "";
        renderStages();
      });
    }

    // Botones Print y Reset
    const printBtn = document.getElementById("printChecklistBtn");
    if (printBtn) {
      printBtn.addEventListener("click", function () { window.print(); });
    }

    const resetBtn = document.getElementById("resetChecklistBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        if (window.confirm("¿Deseas desmarcar todas las tareas del checklist para empezar desde cero?")) {
          state.completedTasks = {};
          saveState();
          renderStages();
        }
      });
    }

    // Acordeón Guías Primerizos
    if (guidesContainer) {
      guidesContainer.addEventListener("click", function (e) {
        const trigger = e.target.closest('[data-action="toggle-guide"]');
        if (!trigger) return;
        const card = trigger.closest(".guide-card");
        if (card) card.classList.toggle("open");
      });
    }

    bindGlobalPersonalizeControls(renderHeroStats);
    updateTopStatusAndControls();
    renderQuickLinks();
    renderStages();
    renderGuides();
  }

  /* ========================================================================
     PÁGINA 2: ADICIONALES, COTIZACIONES Y TRANSPORTE (adicionales.html)
     ======================================================================== */
  function initAdicionalesPage() {
    const providersGrid = document.getElementById("transportProvidersGrid");
    const essentialsGrid = document.getElementById("essentialsQuoteGrid");
    const excursionsGrid = document.getElementById("excursionsQuoteGrid");

    function renderBudgetSummary() {
      const stats = getBudgetStats();
      const cur = state.currency;

      const totalEl = document.getElementById("summaryTotalUsd");
      const totalLocalEl = document.getElementById("summaryTotalLocal");
      const perPersonEl = document.getElementById("summaryPerPersonUsd");
      const perPersonLocalEl = document.getElementById("summaryPerPersonLocal");
      const pendingEl = document.getElementById("summaryPendingUsd");
      const boughtEl = document.getElementById("summaryBoughtUsd");

      const bkTransport = document.getElementById("bkTransportUsd");
      const bkEssentials = document.getElementById("bkEssentialsUsd");
      const bkExcursions = document.getElementById("bkExcursionsUsd");
      const bkTravelersLabel = document.getElementById("bkTravelersLabel");

      if (totalEl) totalEl.textContent = formatUsd(stats.totalUsd);
      if (totalLocalEl) totalLocalEl.textContent = formatLocal(stats.totalUsd, cur, state.exchangeRates);
      if (perPersonEl) perPersonEl.textContent = formatUsd(stats.perPersonUsd);
      if (perPersonLocalEl) perPersonLocalEl.textContent = formatLocal(stats.perPersonUsd, cur, state.exchangeRates);
      if (pendingEl) pendingEl.textContent = formatUsd(stats.pendingUsd);
      if (boughtEl) boughtEl.textContent = formatUsd(stats.boughtUsd);

      if (bkTransport) bkTransport.textContent = formatUsd(stats.transportUsd);
      if (bkEssentials) bkEssentials.textContent = formatUsd(stats.essentialsUsd);
      if (bkExcursions) bkExcursions.textContent = formatUsd(stats.excursionsUsd);
      if (bkTravelersLabel) bkTravelersLabel.textContent = state.travelers + (state.travelers === 1 ? " viajero" : " viajeros");

      const rateWrapper = document.getElementById("exchangeRateBox");
      const rateCodeEl = document.getElementById("rateCurrencyCode");
      const rateInput = document.getElementById("exchangeRateInput");
      if (rateWrapper) {
        if (cur === "USD") {
          rateWrapper.style.display = "none";
        } else {
          rateWrapper.style.display = "flex";
          if (rateCodeEl) rateCodeEl.textContent = cur;
          if (rateInput) rateInput.value = state.exchangeRates[cur] || DATA.CURRENCIES[cur].defaultRate;
        }
      }

      updateTopStatusAndControls();
    }

    function renderTransportModule() {
      const tripType = state.transport.tripType === "oneway" ? "oneway" : "roundtrip";
      const btnRound = document.getElementById("btnTripRound");
      const btnOne = document.getElementById("btnTripOneWay");
      if (btnRound) btnRound.classList.toggle("active", tripType === "roundtrip");
      if (btnOne) btnOne.classList.toggle("active", tripType === "oneway");

      const customInput = document.getElementById("transportCustomUsd");
      if (customInput) customInput.value = getTransportPriceUsd();

      const bookedCb = document.getElementById("transportBookedCb");
      if (bookedCb) bookedCb.checked = Boolean(state.transport.booked);

      if (!providersGrid) return;
      providersGrid.innerHTML = DATA.TRANSPORT_PROVIDERS.map(function (p) {
        const isSelected = state.transport.providerId === p.id;
        const activePrice = tripType === "oneway" ? p.oneWayUsd : p.roundTripUsd;
        const tripLabel = tripType === "oneway" ? "Solo ida · por vehículo" : "Ida y vuelta · por vehículo";

        return (
          '<article class="provider-card ' + (isSelected ? "selected" : "") + '">' +
            '<div>' +
              '<div class="provider-head">' +
                '<span class="badge ' + (isSelected ? "badge-recomendado" : "badge-gold") + '">' +
                  (isSelected ? "✓ Seleccionado en tu cotización · " : "") + escapeHtml(p.badge) +
                '</span>' +
                '<h3 class="provider-name">' + escapeHtml(p.name) + '</h3>' +
                '<div class="provider-meta">' +
                  '<span>★ ' + escapeHtml(p.rating) + '</span>' +
                  '<span>• ' + escapeHtml(p.vehicle) + '</span>' +
                '</div>' +
              '</div>' +
              '<div class="provider-price-box" style="margin-top:12px;">' +
                '<div class="provider-price-main">~' + formatUsd(activePrice) + '</div>' +
                '<div class="provider-price-range">' + escapeHtml(tripLabel) + ' (' + escapeHtml(p.rangeText) + ')</div>' +
              '</div>' +
              '<ul class="provider-highlights" style="margin-top:12px;">' +
                p.highlights.map(function (h) { return '<li>' + escapeHtml(h) + '</li>'; }).join("") +
              '</ul>' +
            '</div>' +
            '<div class="provider-actions">' +
              '<button type="button" class="btn ' + (isSelected ? "btn-lagoon" : "btn-primary") + '" data-action="select-provider" data-provider-id="' + escapeHtml(p.id) + '">' +
                (isSelected ? "Proveedor elegido en tu presupuesto" : "Elegir este proveedor") +
              '</button>' +
              '<div class="provider-links-row">' +
                '<a class="btn btn-secondary btn-sm" style="flex:1;" href="' + escapeHtml(p.primaryUrl) + '" target="_blank" rel="noopener noreferrer">' +
                  escapeHtml(p.primaryLabel) + ' ' + getIconSvg("external") +
                '</a>' +
                (p.secondaryUrl
                  ? '<a class="btn btn-secondary btn-sm" style="flex:1;" href="' + escapeHtml(p.secondaryUrl) + '" target="_blank" rel="noopener noreferrer">' +
                      escapeHtml(p.secondaryLabel) + ' ' + getIconSvg("external") +
                    '</a>'
                  : "") +
              '</div>' +
            '</div>' +
          '</article>'
        );
      }).join("");
    }

    function renderQuoteCard(item) {
      const itemState = state.additionalItems[item.id] || {
        included: Boolean(item.defaultIncluded),
        bought: false,
        priceUsd: item.defaultPriceUsd
      };
      const unitPrice = Math.max(0, Number(itemState.priceUsd) || 0);
      const subtotal = item.pricingType === "per_person" ? unitPrice * state.travelers : unitPrice;
      const pricingLabel = item.pricingType === "per_person"
        ? "Por persona (× " + state.travelers + ")"
        : "Por grupo / viaje completo";

      const linksHtml = (item.links || []).map(function (lnk) {
        return '<a class="task-link" href="' + escapeHtml(lnk.url) + '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(lnk.label) + ' ' + getIconSvg("external") + '</a>';
      }).join("");

      const delBtn = item.isCustom
        ? '<button type="button" class="task-delete-btn" data-action="delete-custom-quote" data-item-id="' + escapeHtml(item.id) + '">Eliminar</button>'
        : "";

      return (
        '<article class="quote-card ' + (!itemState.included ? "is-excluded" : "") + (itemState.bought ? " is-bought" : "") + '" data-item-id="' + escapeHtml(item.id) + '">' +
          '<div>' +
            '<div class="quote-card-head">' +
              '<div>' +
                '<h3 class="quote-title">' + escapeHtml(item.title) + '</h3>' +
                '<div class="quote-range">' + escapeHtml(item.rangeText || "Cotización editable en USD") + '</div>' +
              '</div>' +
              '<label class="switch" title="Incluir en la cotización total">' +
                '<input type="checkbox" data-action="toggle-include" data-item-id="' + escapeHtml(item.id) + '" ' + (itemState.included ? "checked" : "") + '>' +
                '<span class="slider"></span>' +
              '</label>' +
            '</div>' +
            (item.tip ? '<p class="quote-tip" style="margin-top:8px;">' + escapeHtml(item.tip) + '</p>' : '') +
          '</div>' +
          '<div>' +
            '<div class="quote-controls">' +
              '<div class="quote-price-edit">' +
                '<span style="font-size:0.82rem; font-weight:700; color:var(--ink-muted);">USD $</span>' +
                '<input type="number" min="0" step="1" class="mini-usd-input" data-action="edit-price" data-item-id="' + escapeHtml(item.id) + '" value="' + escapeHtml(unitPrice) + '" aria-label="Precio en USD">' +
              '</div>' +
              '<div class="quote-subtotal-box">' +
                '<span class="quote-subtotal-label">' + escapeHtml(pricingLabel) + '</span>' +
                '<span class="quote-subtotal-val">' + (itemState.included ? formatUsd(subtotal) : "No incluido") + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="quote-footer" style="margin-top:12px;">' +
              '<label class="checkbox-inline">' +
                '<input type="checkbox" data-action="toggle-bought" data-item-id="' + escapeHtml(item.id) + '" ' + (itemState.bought ? "checked" : "") + '>' +
                '<span>Ya lo tengo / Comprado</span>' +
              '</label>' +
              '<div class="task-actions-row">' + linksHtml + delBtn + '</div>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }

    function renderQuoteSections() {
      const all = getAllAdditionalItems();
      if (essentialsGrid) {
        essentialsGrid.innerHTML = all.filter(function (i) { return i.category !== "excursiones"; }).map(renderQuoteCard).join("");
      }
      if (excursionsGrid) {
        excursionsGrid.innerHTML = all.filter(function (i) { return i.category === "excursiones"; }).map(renderQuoteCard).join("");
      }
    }

    function refreshAllAdicionales() {
      renderTransportModule();
      renderQuoteSections();
      renderBudgetSummary();
    }

    // Eventos de Transporte
    const btnRound = document.getElementById("btnTripRound");
    const btnOne = document.getElementById("btnTripOneWay");
    if (btnRound) {
      btnRound.addEventListener("click", function () {
        state.transport.tripType = "roundtrip";
        state.transport.customPriceUsd = null;
        saveState();
        refreshAllAdicionales();
      });
    }
    if (btnOne) {
      btnOne.addEventListener("click", function () {
        state.transport.tripType = "oneway";
        state.transport.customPriceUsd = null;
        saveState();
        refreshAllAdicionales();
      });
    }

    const customTransportInput = document.getElementById("transportCustomUsd");
    if (customTransportInput) {
      customTransportInput.addEventListener("input", function (e) {
        const val = e.target.value;
        state.transport.customPriceUsd = val === "" ? 0 : Math.max(0, Number(val) || 0);
        saveState();
        renderBudgetSummary();
      });
    }

    const transportBookedCb = document.getElementById("transportBookedCb");
    if (transportBookedCb) {
      transportBookedCb.addEventListener("change", function (e) {
        state.transport.booked = Boolean(e.target.checked);
        saveState();
        renderBudgetSummary();
      });
    }

    if (providersGrid) {
      providersGrid.addEventListener("click", function (e) {
        const btn = e.target.closest('[data-action="select-provider"]');
        if (!btn) return;
        state.transport.providerId = btn.getAttribute("data-provider-id");
        state.transport.customPriceUsd = null;
        saveState();
        refreshAllAdicionales();
      });
    }

    // Eventos de Cotizaciones (delegación para Esenciales y Excursiones)
    function handleQuoteGridEvent(e) {
      const target = e.target;
      const action = target.getAttribute("data-action");
      const id = target.getAttribute("data-item-id");
      if (!action || !id) return;

      if (!state.additionalItems[id]) {
        state.additionalItems[id] = { included: true, bought: false, priceUsd: 0 };
      }

      if (action === "toggle-include") {
        state.additionalItems[id].included = Boolean(target.checked);
        saveState();
        renderQuoteSections();
        renderBudgetSummary();
      } else if (action === "toggle-bought") {
        state.additionalItems[id].bought = Boolean(target.checked);
        saveState();
        renderQuoteSections();
        renderBudgetSummary();
      } else if (action === "edit-price") {
        state.additionalItems[id].priceUsd = Math.max(0, Number(target.value) || 0);
        saveState();
        const card = target.closest(".quote-card");
        if (card) {
          const item = getAllAdditionalItems().find(function (x) { return x.id === id; });
          const subEl = card.querySelector(".quote-subtotal-val");
          if (item && subEl && state.additionalItems[id].included) {
            const sub = item.pricingType === "per_person"
              ? state.additionalItems[id].priceUsd * state.travelers
              : state.additionalItems[id].priceUsd;
            subEl.textContent = formatUsd(sub);
          }
        }
        renderBudgetSummary();
      } else if (action === "delete-custom-quote") {
        state.customAdditionalItems = state.customAdditionalItems.filter(function (x) { return x.id !== id; });
        delete state.additionalItems[id];
        saveState();
        refreshAllAdicionales();
      }
    }

    if (essentialsGrid) {
      essentialsGrid.addEventListener("change", handleQuoteGridEvent);
      essentialsGrid.addEventListener("input", handleQuoteGridEvent);
      essentialsGrid.addEventListener("click", handleQuoteGridEvent);
    }
    if (excursionsGrid) {
      excursionsGrid.addEventListener("change", handleQuoteGridEvent);
      excursionsGrid.addEventListener("input", handleQuoteGridEvent);
      excursionsGrid.addEventListener("click", handleQuoteGridEvent);
    }

    // Tasa de cambio editable
    const rateInput = document.getElementById("exchangeRateInput");
    if (rateInput) {
      rateInput.addEventListener("input", function (e) {
        const val = Number(e.target.value);
        if (val > 0 && state.currency !== "USD") {
          state.exchangeRates[state.currency] = val;
          saveState();
          renderBudgetSummary();
        }
      });
    }

    // Agregar ítem personalizado de cotización
    const customQuoteForm = document.getElementById("customQuoteForm");
    if (customQuoteForm) {
      customQuoteForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const nameEl = document.getElementById("customQuoteName");
        const catEl = document.getElementById("customQuoteCategory");
        const typeEl = document.getElementById("customQuoteType");
        const priceEl = document.getElementById("customQuotePrice");

        const title = nameEl ? nameEl.value.trim() : "";
        const price = Math.max(0, Number(priceEl ? priceEl.value : 0) || 0);
        if (!title) return;

        const id = "custom-quote-" + Date.now();
        state.customAdditionalItems.push({
          id: id,
          title: title,
          category: catEl ? catEl.value : "esenciales",
          pricingType: typeEl ? typeEl.value : "per_group",
          defaultPriceUsd: price,
          rangeText: "Agregado por ti",
          defaultIncluded: true,
          tip: "Gasto o compra adicional agregada a tu presupuesto personal."
        });

        state.additionalItems[id] = {
          included: true,
          bought: false,
          priceUsd: price
        };

        saveState();
        if (nameEl) nameEl.value = "";
        if (priceEl) priceEl.value = "";
        refreshAllAdicionales();
      });
    }

    const printBtn = document.getElementById("printBudgetBtn");
    if (printBtn) {
      printBtn.addEventListener("click", function () { window.print(); });
    }

    bindGlobalPersonalizeControls(refreshAllAdicionales);
    updateTopStatusAndControls();
    refreshAllAdicionales();
  }

  /* ========================================================================
     PÁGINA 3: AGENDA 5 DÍAS & SECRETOS BAHIA PRINCIPE (agenda.html)
     ======================================================================== */
  function initAgendaPage() {
    const dinnerPlannerGrid = document.getElementById("dinnerPlannerGrid");
    const restaurantsCatalogGrid = document.getElementById("restaurantsCatalogGrid");
    const dayTabsBar = document.getElementById("dayTabsBar");
    const timelineContainer = document.getElementById("agendaTimelineContainer");
    const resortTipsGrid = document.getElementById("resortTipsGrid");

    function getRestaurantById(restId) {
      return (DATA.RESTAURANTS || []).find(function (r) { return r.id === restId; }) || DATA.RESTAURANTS[0];
    }

    function getDayDataResolved(day) {
      if (day.hasWednesdaySwitch && day.plans) {
        const planKey = state.agenda.wednesdayPlan === "resort" ? "resort" : "excursion";
        const chosen = day.plans[planKey];
        return {
          id: day.id,
          shortLabel: day.shortLabel,
          dateLabel: day.dateLabel,
          title: day.title,
          hasWednesdaySwitch: true,
          planLabel: chosen.label,
          wakeUp: chosen.wakeUp,
          outfit: chosen.outfit,
          advisorNote: chosen.advisorNote,
          blocks: chosen.blocks
        };
      }
      return day;
    }

    function renderAgendaHeroAndQuota() {
      const dinners = state.agenda.dinners || {};
      const nightKeys = Object.keys(dinners);
      let reservedCount = 0;
      nightKeys.forEach(function (k) {
        if (dinners[k] && dinners[k].reserved) reservedCount += 1;
      });

      let totalBlocks = 0;
      let doneBlocks = 0;
      (DATA.AGENDA_DAYS || []).forEach(function (d) {
        const resolved = getDayDataResolved(d);
        resolved.blocks.forEach(function (b) {
          totalBlocks += 1;
          if (state.agenda.completedBlocks[b.id]) doneBlocks += 1;
        });
      });

      const dinnersStatEl = document.getElementById("agendaDinnersCount");
      const blocksStatEl = document.getElementById("agendaBlocksDone");
      if (dinnersStatEl) dinnersStatEl.textContent = reservedCount + " / " + nightKeys.length;
      if (blocksStatEl) blocksStatEl.textContent = doneBlocks + " / " + totalBlocks;

      const quotaBox = document.getElementById("diningQuotaBanner");
      if (quotaBox && DATA.RESORT_DINING_QUOTA) {
        const q = DATA.RESORT_DINING_QUOTA[state.subHotelId] || DATA.RESORT_DINING_QUOTA["grand-punta-cana"];
        const hotelObj = DATA.SUB_HOTELS.find(function (h) { return h.id === state.subHotelId; }) || DATA.SUB_HOTELS[0];
        quotaBox.innerHTML =
          '<div class="quota-banner-icon" aria-hidden="true">' + getIconSvg("sparkles") + '</div>' +
          '<div>' +
            '<div class="quota-banner-title">Regla de Cenas para ' + escapeHtml(hotelObj.name) + ' (' + escapeHtml(q.tier) + ')</div>' +
            '<p class="quota-banner-text">' + escapeHtml(q.summary) + '</p>' +
          '</div>';
      }

      updateTopStatusAndControls();
    }

    function renderDinnerPlanner() {
      if (!dinnerPlannerGrid) return;
      const nights = Object.keys(DATA.NIGHTS_DEFAULT || {});
      dinnerPlannerGrid.innerHTML = nights.map(function (nightId) {
        const night = state.agenda.dinners[nightId] || DATA.NIGHTS_DEFAULT[nightId];
        const rest = getRestaurantById(night.restaurantId);

        const restOptions = DATA.RESTAURANTS.map(function (r) {
          return '<option value="' + escapeHtml(r.id) + '" ' + (r.id === night.restaurantId ? "selected" : "") + '>' +
            escapeHtml(r.name) + '</option>';
        }).join("");

        const timeOptions = DATA.DINNER_TIMES.map(function (t) {
          return '<option value="' + escapeHtml(t) + '" ' + (t === night.time ? "selected" : "") + '>' +
            escapeHtml(t) + '</option>';
        }).join("");

        return (
          '<article class="night-card ' + (night.reserved ? "is-reserved" : "") + '" data-night-id="' + escapeHtml(nightId) + '">' +
            '<div>' +
              '<div class="night-day-kicker">' + escapeHtml(night.dayLabel) + '</div>' +
              '<h3 class="night-role">' + escapeHtml(night.roleLabel) + '</h3>' +
            '</div>' +
            '<div class="night-controls">' +
              '<div class="field-group">' +
                '<label class="field-label">Restaurante</label>' +
                '<select class="input-control" data-action="change-night-rest" data-night-id="' + escapeHtml(nightId) + '">' + restOptions + '</select>' +
              '</div>' +
              '<div class="field-group">' +
                '<label class="field-label">Hora sugerida</label>' +
                '<select class="input-control" data-action="change-night-time" data-night-id="' + escapeHtml(nightId) + '">' + timeOptions + '</select>' +
              '</div>' +
            '</div>' +
            '<div class="night-dress-hint"><strong>Vestimenta:</strong> ' + escapeHtml(rest.dressCode) + '</div>' +
            '<label class="checkbox-inline">' +
              '<input type="checkbox" data-action="toggle-night-reserved" data-night-id="' + escapeHtml(nightId) + '" ' + (night.reserved ? "checked" : "") + '>' +
              '<span>' + (night.reserved ? "Mesa reservada en App / Lobby" : "Marcar cuando reserves") + '</span>' +
            '</label>' +
          '</article>'
        );
      }).join("");
    }

    function renderRestaurantsCatalog() {
      if (!restaurantsCatalogGrid) return;
      restaurantsCatalogGrid.innerHTML = DATA.RESTAURANTS.map(function (r) {
        return (
          '<article class="restaurant-card">' +
            '<div class="restaurant-card-head">' +
              '<div>' +
                '<h3 class="restaurant-name">' + escapeHtml(r.name) + '</h3>' +
                '<div class="restaurant-meta">' + escapeHtml(r.cuisine) + ' · ' + escapeHtml(r.hours) + '</div>' +
              '</div>' +
              '<span class="badge ' + escapeHtml(r.urgencyClass) + '">' + escapeHtml(r.urgency) + '</span>' +
            '</div>' +
            '<p class="restaurant-tip">' + escapeHtml(r.tip) + '</p>' +
            '<div class="restaurant-dress"><strong>Vestimenta:</strong> ' + escapeHtml(r.dressCode) + '</div>' +
          '</article>'
        );
      }).join("");
    }

    function renderDayTabs() {
      if (!dayTabsBar) return;
      const showAll = Boolean(state.agenda.showAllDays);
      const pillsHtml = DATA.AGENDA_DAYS.map(function (d) {
        const isActive = !showAll && state.agenda.activeDayId === d.id;
        return (
          '<button type="button" class="day-tab ' + (isActive ? "active" : "") + '" data-action="select-day" data-day-id="' + escapeHtml(d.id) + '">' +
            '<strong>' + escapeHtml(d.shortLabel) + '</strong>' +
            '<span>' + escapeHtml(d.dateLabel.split("·")[1] ? d.dateLabel.split("·")[1].trim() : "") + '</span>' +
          '</button>'
        );
      }).join("");

      dayTabsBar.innerHTML =
        '<div class="day-pills-wrap" role="tablist" aria-label="Días del viaje">' + pillsHtml + '</div>' +
        '<div class="toolbar-actions no-print">' +
          '<button type="button" class="filter-pill ' + (showAll ? "active" : "") + '" data-action="toggle-all-days">' +
            (showAll ? "Viendo los 5 días" : "Ver los 5 días juntos") +
          '</button>' +
        '</div>';
    }

    function renderTimelineBlock(block) {
      const isDone = Boolean(state.agenda.completedBlocks[block.id]);
      const isDinner = Boolean(block.nightId);
      let timeText = block.time;
      let titleText = block.title;
      let detailText = block.detail || "";
      let dinnerExtra = "";

      if (isDinner) {
        const night = state.agenda.dinners[block.nightId] || DATA.NIGHTS_DEFAULT[block.nightId];
        const rest = getRestaurantById(night.restaurantId);
        timeText = night.time;
        titleText = block.title + ": " + rest.name;
        detailText = rest.tip + (block.detail ? " — " + block.detail : "");
        dinnerExtra = '<span class="badge ' + (night.reserved ? "badge-recomendado" : "badge-gold") + '">' +
          (night.reserved ? "✓ Reservada" : "Pendiente reservar") + '</span>';
      }

      const deleteBtn = block.isCustomNote
        ? '<button type="button" class="task-delete-btn" data-action="delete-day-note" data-day-id="' + escapeHtml(block.dayId) + '" data-note-id="' + escapeHtml(block.id) + '">Quitar</button>'
        : "";

      return (
        '<div class="timeline-item ' + (isDone ? "is-done" : "") + (isDinner ? " is-dinner" : "") + '">' +
          '<span class="timeline-dot" aria-hidden="true"></span>' +
          '<div class="timeline-card">' +
            '<div class="timeline-main">' +
              '<div class="timeline-time-row">' +
                '<span class="timeline-time">' + escapeHtml(timeText) + '</span>' +
                dinnerExtra +
                deleteBtn +
              '</div>' +
              '<div class="timeline-title">' + escapeHtml(titleText) + '</div>' +
              (detailText ? '<p class="timeline-detail">' + escapeHtml(detailText) + '</p>' : '') +
            '</div>' +
            '<button type="button" class="check-btn" data-action="toggle-block" data-block-id="' + escapeHtml(block.id) + '" aria-label="Marcar actividad">' +
              getIconSvg("check") +
            '</button>' +
          '</div>' +
        '</div>'
      );
    }

    function renderAgendaTimeline() {
      if (!timelineContainer) return;
      const daysToRender = state.agenda.showAllDays
        ? DATA.AGENDA_DAYS
        : DATA.AGENDA_DAYS.filter(function (d) { return d.id === state.agenda.activeDayId; });

      timelineContainer.innerHTML = daysToRender.map(function (rawDay) {
        const day = getDayDataResolved(rawDay);
        const customForDay = ((state.agenda.customNotes || {})[day.id] || []).map(function (n) {
          return Object.assign({}, n, { isCustomNote: true, dayId: day.id });
        });
        const allBlocks = day.blocks.concat(customForDay);

        const wedSwitchHtml = day.hasWednesdaySwitch
          ? '<div class="wednesday-switch-wrap no-print">' +
              '<span style="font-size:0.8rem; font-weight:700; color:var(--palm-deep);">Elige tu plan del miércoles:</span>' +
              '<div class="segmented" role="group" aria-label="Plan de miércoles">' +
                '<button type="button" class="segmented-btn ' + (state.agenda.wednesdayPlan === "resort" ? "active" : "") + '" data-action="set-wed-plan" data-plan="resort">Plan A: 100% Resort + Village</button>' +
                '<button type="button" class="segmented-btn ' + (state.agenda.wednesdayPlan === "excursion" ? "active" : "") + '" data-action="set-wed-plan" data-plan="excursion">Plan B: Excursión (Opcional)</button>' +
              '</div>' +
            '</div>'
          : "";

        return (
          '<article class="day-section-card" id="day-' + escapeHtml(day.id) + '">' +
            '<header class="day-banner-head">' +
              '<div class="day-banner-top">' +
                '<div>' +
                  '<div class="day-banner-kicker">' + escapeHtml(day.dateLabel) + '</div>' +
                  '<h3 class="day-banner-title">' + escapeHtml(day.title) + '</h3>' +
                '</div>' +
              '</div>' +
              '<div class="day-badges-row">' +
                '<span class="badge badge-recomendado">' + escapeHtml(day.wakeUp) + '</span>' +
                '<span class="badge badge-tip">Vestimenta: ' + escapeHtml(day.outfit) + '</span>' +
              '</div>' +
              wedSwitchHtml +
              '<div class="day-advisor-callout"><strong>Consejo de tu asesor:</strong> ' + escapeHtml(day.advisorNote) + '</div>' +
            '</header>' +
            '<div class="timeline">' +
              allBlocks.map(renderTimelineBlock).join("") +
            '</div>' +
          '</article>'
        );
      }).join("");
    }

    function renderResortTips() {
      if (!resortTipsGrid) return;
      resortTipsGrid.innerHTML = DATA.RESORT_TIPS.map(function (t) {
        return (
          '<article class="resort-tip-card">' +
            '<div class="resort-tip-head">' +
              '<span class="guide-icon" aria-hidden="true">' + getIconSvg(t.icon) + '</span>' +
              '<h3 class="resort-tip-title">' + escapeHtml(t.title) + '</h3>' +
            '</div>' +
            '<ul class="resort-tip-list">' +
              t.bullets.map(function (b) { return '<li>' + b + '</li>'; }).join("") +
            '</ul>' +
          '</article>'
        );
      }).join("");
    }

    function refreshAllAgenda() {
      renderAgendaHeroAndQuota();
      renderDinnerPlanner();
      renderDayTabs();
      renderAgendaTimeline();
    }

    // Eventos Planificador de Cenas
    if (dinnerPlannerGrid) {
      dinnerPlannerGrid.addEventListener("change", function (e) {
        const target = e.target;
        const action = target.getAttribute("data-action");
        const nightId = target.getAttribute("data-night-id");
        if (!action || !nightId || !state.agenda.dinners[nightId]) return;

        if (action === "change-night-rest") {
          state.agenda.dinners[nightId].restaurantId = target.value;
        } else if (action === "change-night-time") {
          state.agenda.dinners[nightId].time = target.value;
        } else if (action === "toggle-night-reserved") {
          state.agenda.dinners[nightId].reserved = Boolean(target.checked);
        }
        saveState();
        refreshAllAgenda();
      });
    }

    // Eventos Pestañas de Días
    if (dayTabsBar) {
      dayTabsBar.addEventListener("click", function (e) {
        const dayBtn = e.target.closest('[data-action="select-day"]');
        if (dayBtn) {
          state.agenda.activeDayId = dayBtn.getAttribute("data-day-id");
          state.agenda.showAllDays = false;
          saveState();
          renderDayTabs();
          renderAgendaTimeline();
          return;
        }
        const allBtn = e.target.closest('[data-action="toggle-all-days"]');
        if (allBtn) {
          state.agenda.showAllDays = !state.agenda.showAllDays;
          saveState();
          renderDayTabs();
          renderAgendaTimeline();
        }
      });
    }

    // Eventos Timeline (Check, Plan Miércoles, Eliminar nota propia)
    if (timelineContainer) {
      timelineContainer.addEventListener("click", function (e) {
        const blockBtn = e.target.closest('[data-action="toggle-block"]');
        if (blockBtn) {
          const bid = blockBtn.getAttribute("data-block-id");
          state.agenda.completedBlocks[bid] = !state.agenda.completedBlocks[bid];
          saveState();
          renderAgendaHeroAndQuota();
          renderAgendaTimeline();
          return;
        }

        const wedBtn = e.target.closest('[data-action="set-wed-plan"]');
        if (wedBtn) {
          state.agenda.wednesdayPlan = wedBtn.getAttribute("data-plan") === "resort" ? "resort" : "excursion";
          saveState();
          renderAgendaHeroAndQuota();
          renderAgendaTimeline();
          return;
        }

        const delBtn = e.target.closest('[data-action="delete-day-note"]');
        if (delBtn) {
          const dayId = delBtn.getAttribute("data-day-id");
          const noteId = delBtn.getAttribute("data-note-id");
          const list = (state.agenda.customNotes || {})[dayId] || [];
          state.agenda.customNotes[dayId] = list.filter(function (n) { return n.id !== noteId; });
          delete state.agenda.completedBlocks[noteId];
          saveState();
          renderAgendaHeroAndQuota();
          renderAgendaTimeline();
        }
      });
    }

    // Formulario agregar recordatorio en un día
    const customDayForm = document.getElementById("customAgendaForm");
    if (customDayForm) {
      customDayForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const dayEl = document.getElementById("customAgendaDay");
        const timeEl = document.getElementById("customAgendaTime");
        const titleEl = document.getElementById("customAgendaTitle");

        const dayId = dayEl ? dayEl.value : "lun-14";
        const time = timeEl && timeEl.value.trim() ? timeEl.value.trim() : "Horario libre";
        const title = titleEl ? titleEl.value.trim() : "";
        if (!title) return;

        if (!state.agenda.customNotes[dayId]) state.agenda.customNotes[dayId] = [];
        state.agenda.customNotes[dayId].push({
          id: "note-" + Date.now(),
          time: time,
          title: title,
          detail: "Recordatorio agregado por ti a tu itinerario."
        });

        state.agenda.activeDayId = dayId;
        saveState();
        if (timeEl) timeEl.value = "";
        if (titleEl) titleEl.value = "";
        refreshAllAgenda();
      });
    }

    const printAgendaBtn = document.getElementById("printAgendaBtn");
    if (printAgendaBtn) {
      printAgendaBtn.addEventListener("click", function () { window.print(); });
    }

    bindGlobalPersonalizeControls(refreshAllAgenda);
    updateTopStatusAndControls();
    renderRestaurantsCatalog();
    renderResortTips();
    refreshAllAgenda();
  }

  /* ========================================================================
     PÁGINA 4: INVENTARIO, BOTIQUÍN Y GUÍA BLOQUEADOR (inventario.html)
     ======================================================================== */
  function initInventoryPage() {
    const sectionsContainer = document.getElementById("inventorySections");
    const sunscreenContainer = document.getElementById("sunscreenGuideContainer");
    const healthGrid = document.getElementById("healthProblemsGrid");
    const filterBar = document.getElementById("inventoryFilters");

    function getAllInventoryItems() {
      const builtins = (DATA.INVENTORY_ITEMS || []).map(function (it) {
        return Object.assign({}, it, { isCustom: false });
      });
      const customs = (state.inventory.customItems || []).map(function (it) {
        return Object.assign({}, it, { isCustom: true });
      });
      return builtins.concat(customs);
    }

    function getItemState(item) {
      return state.inventory.items[item.id] || {
        needToBuy: Boolean(item.defaultNeedToBuy),
        packed: false
      };
    }

    function renderInventoryStats() {
      const all = getAllInventoryItems();
      const total = all.length;
      let toBuyCount = 0;
      let packedCount = 0;

      all.forEach(function (it) {
        const st = getItemState(it);
        if (st.needToBuy) toBuyCount += 1;
        if (st.packed) packedCount += 1;
      });

      const pct = total > 0 ? Math.round((packedCount / total) * 100) : 0;
      const pctEl = document.getElementById("invPackedPct");
      const barEl = document.getElementById("invPackedBar");
      const toBuyEl = document.getElementById("invToBuyCount");
      const packedCountEl = document.getElementById("invPackedCount");

      if (pctEl) pctEl.textContent = pct + "%";
      if (barEl) barEl.style.width = pct + "%";
      if (toBuyEl) {
        toBuyEl.textContent = toBuyCount === 0
          ? "¡Compras listas!"
          : toBuyCount + " por comprar";
      }
      if (packedCountEl) packedCountEl.textContent = packedCount + " / " + total;

      updateTopStatusAndControls();
    }

    function matchesFilter(item, st, filter) {
      if (filter === "comprar") return st.needToBuy;
      if (filter === "pendientes") return !st.packed;
      if (filter === "mano") return item.bag === "mano";
      if (filter === "bodega") return item.bag === "bodega";
      if (["botiquin", "solar", "ropa", "playa-mano"].indexOf(filter) !== -1) {
        return item.category === filter;
      }
      return true;
    }

    function bagLabel(bag) {
      if (bag === "mano") return '<span class="bag-pill mano">Cabina / Mano</span>';
      if (bag === "bodega") return '<span class="bag-pill bodega">Maleta Bodega</span>';
      return '<span class="bag-pill cualquiera">Mano o Bodega</span>';
    }

    function renderInventorySections() {
      if (!sectionsContainer) return;
      const filter = state.inventory.filter || "todos";
      const allItems = getAllInventoryItems();
      let html = "";

      (DATA.INVENTORY_CATEGORIES || []).forEach(function (cat) {
        const catItems = allItems.filter(function (it) { return it.category === cat.id; });
        const visible = catItems.filter(function (it) {
          return matchesFilter(it, getItemState(it), filter);
        });

        if (visible.length === 0) return;

        const packedInCat = catItems.filter(function (it) { return getItemState(it).packed; }).length;

        html +=
          '<section class="stage-card" id="inv-' + escapeHtml(cat.id) + '">' +
            '<header class="stage-head">' +
              '<div class="stage-head-left">' +
                '<div class="stage-icon" aria-hidden="true">' + getIconSvg(cat.icon) + '</div>' +
                '<div>' +
                  '<div class="stage-window">' + escapeHtml(cat.subtitle) + '</div>' +
                  '<h3 class="stage-title">' + escapeHtml(cat.title) + '</h3>' +
                '</div>' +
              '</div>' +
              '<div class="stage-count">' + packedInCat + ' de ' + catItems.length + ' empacados</div>' +
            '</header>' +
            '<div>' +
              visible.map(function (it) {
                const st = getItemState(it);
                const buyBtnClass = st.needToBuy ? "need-buy" : "have-it";
                const buyBtnText = st.needToBuy ? "Por comprar hoy" : "✓ Ya lo tengo";
                const delBtn = it.isCustom
                  ? '<button type="button" class="task-delete-btn" data-action="delete-custom-inv" data-item-id="' + escapeHtml(it.id) + '">Eliminar</button>'
                  : "";

                return (
                  '<article class="inventory-row ' + (st.packed ? "is-packed" : "") + '" data-item-id="' + escapeHtml(it.id) + '">' +
                    '<div class="inventory-left">' +
                      '<button type="button" class="check-btn" data-action="toggle-packed" data-item-id="' + escapeHtml(it.id) + '" aria-label="Marcar como empacado">' +
                        getIconSvg("check") +
                      '</button>' +
                      '<div>' +
                        '<div class="inventory-title-row">' +
                          '<span class="inventory-title">' + escapeHtml(it.title) + '</span>' +
                          (it.qty ? '<span class="badge badge-tip">' + escapeHtml(it.qty) + '</span>' : '') +
                          bagLabel(it.bag) +
                        '</div>' +
                        (it.note ? '<p class="inventory-note">' + escapeHtml(it.note) + '</p>' : '') +
                      '</div>' +
                    '</div>' +
                    '<div class="inventory-right">' +
                      '<button type="button" class="buy-toggle-btn ' + buyBtnClass + '" data-action="toggle-buy" data-item-id="' + escapeHtml(it.id) + '">' +
                        buyBtnText +
                      '</button>' +
                      delBtn +
                    '</div>' +
                  '</article>'
                );
              }).join("") +
            '</div>' +
          '</section>';
      });

      if (!html) {
        html =
          '<div class="card" style="padding:28px; text-align:center; color:var(--ink-muted);">' +
            'No hay artículos bajo este filtro. Prueba seleccionando <strong>Todos</strong>.' +
          '</div>';
      }

      sectionsContainer.innerHTML = html;
      renderInventoryStats();
    }

    function renderSunscreenGuide() {
      if (!sunscreenContainer || !DATA.SUNSCREEN_GUIDE) return;
      const guide = DATA.SUNSCREEN_GUIDE;

      const rulesHtml = guide.labelRules.map(function (r) {
        return (
          '<div class="sun-rule-item">' +
            '<strong>' + escapeHtml(r.title) + '</strong>' +
            '<p>' + escapeHtml(r.detail) + '</p>' +
          '</div>'
        );
      }).join("");

      const brandsHtml = guide.brands.map(function (b) {
        return (
          '<div class="sun-brand-box">' +
            '<strong>' + escapeHtml(b.group) + '</strong>' +
            '<p>' + escapeHtml(b.items) + '</p>' +
          '</div>'
        );
      }).join("");

      sunscreenContainer.innerHTML =
        '<div class="sunscreen-layout">' +
          '<article class="sun-card">' +
            '<h3 style="font-size:1.38rem; margin-bottom:10px;">Qué Exigir en la Etiqueta Hoy</h3>' +
            rulesHtml +
          '</article>' +
          '<article class="sun-card">' +
            '<h3 style="font-size:1.38rem; margin-bottom:12px;">Marcas Recomendadas y Repelente</h3>' +
            brandsHtml +
          '</article>' +
        '</div>';
    }

    function renderHealthProblems() {
      if (!healthGrid || !DATA.HEALTH_PROBLEMS_MAP) return;
      healthGrid.innerHTML = DATA.HEALTH_PROBLEMS_MAP.map(function (hp) {
        return (
          '<article class="health-card">' +
            '<div class="health-card-top">' +
              '<h3 class="health-problem">' + escapeHtml(hp.problem) + '</h3>' +
              '<p class="health-why">' + escapeHtml(hp.why) + '</p>' +
            '</div>' +
            '<div class="health-pack-box">' +
              '<strong>Qué empacar:</strong> ' + escapeHtml(hp.pack) +
            '</div>' +
            '<p class="health-tip"><strong>Uso práctico:</strong> ' + escapeHtml(hp.tip) + '</p>' +
          '</article>'
        );
      }).join("");
    }

    if (sectionsContainer) {
      sectionsContainer.addEventListener("click", function (e) {
        const packBtn = e.target.closest('[data-action="toggle-packed"]');
        if (packBtn) {
          const id = packBtn.getAttribute("data-item-id");
          const item = getAllInventoryItems().find(function (x) { return x.id === id; });
          const cur = getItemState(item || { id: id, defaultNeedToBuy: false });
          state.inventory.items[id] = { needToBuy: cur.needToBuy, packed: !cur.packed };
          saveState();
          renderInventorySections();
          return;
        }

        const buyBtn = e.target.closest('[data-action="toggle-buy"]');
        if (buyBtn) {
          const id = buyBtn.getAttribute("data-item-id");
          const item = getAllInventoryItems().find(function (x) { return x.id === id; });
          const cur = getItemState(item || { id: id, defaultNeedToBuy: false });
          state.inventory.items[id] = { needToBuy: !cur.needToBuy, packed: cur.packed };
          saveState();
          renderInventorySections();
          return;
        }

        const delBtn = e.target.closest('[data-action="delete-custom-inv"]');
        if (delBtn) {
          const id = delBtn.getAttribute("data-item-id");
          state.inventory.customItems = (state.inventory.customItems || []).filter(function (x) { return x.id !== id; });
          delete state.inventory.items[id];
          saveState();
          renderInventorySections();
        }
      });
    }

    if (filterBar) {
      filterBar.addEventListener("click", function (e) {
        const pill = e.target.closest("[data-filter]");
        if (!pill) return;
        state.inventory.filter = pill.getAttribute("data-filter");
        saveState();
        filterBar.querySelectorAll(".filter-pill").forEach(function (el) {
          el.classList.toggle("active", el.getAttribute("data-filter") === state.inventory.filter);
        });
        renderInventorySections();
      });

      filterBar.querySelectorAll(".filter-pill").forEach(function (el) {
        el.classList.toggle("active", el.getAttribute("data-filter") === state.inventory.filter);
      });
    }

    const customInvForm = document.getElementById("customInventoryForm");
    if (customInvForm) {
      customInvForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const titleEl = document.getElementById("customInvTitle");
        const catEl = document.getElementById("customInvCategory");
        const bagEl = document.getElementById("customInvBag");
        const buyEl = document.getElementById("customInvNeedBuy");

        const title = titleEl ? titleEl.value.trim() : "";
        if (!title) return;

        const id = "custom-inv-" + Date.now();
        state.inventory.customItems.push({
          id: id,
          title: title,
          category: catEl ? catEl.value : "botiquin",
          qty: "Personal",
          bag: bagEl ? bagEl.value : "mano",
          defaultNeedToBuy: buyEl ? buyEl.value === "buy" : true,
          note: "Artículo agregado por ti a tu inventario de viaje."
        });

        state.inventory.items[id] = {
          needToBuy: buyEl ? buyEl.value === "buy" : true,
          packed: false
        };

        saveState();
        if (titleEl) titleEl.value = "";
        renderInventorySections();
      });
    }

    const printInvBtn = document.getElementById("printInventoryBtn");
    if (printInvBtn) {
      printInvBtn.addEventListener("click", function () { window.print(); });
    }

    bindGlobalPersonalizeControls(renderInventoryStats);
    updateTopStatusAndControls();
    renderSunscreenGuide();
    renderHealthProblems();
    renderInventorySections();
  }

  /* ------------------------------------------------------------------------
     Inicialización Automática por Página
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    const page = document.body.getAttribute("data-page");
    if (page === "checklist") {
      initChecklistPage();
    } else if (page === "adicionales") {
      initAdicionalesPage();
    } else if (page === "agenda") {
      initAgendaPage();
    } else if (page === "inventario") {
      initInventoryPage();
    }
  });
})();
