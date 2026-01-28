// Diagnóstico de UI y accesibilidad básica
(function () {
  const DEBUG_FLAG = "ds_debug";
  const queryDebug = new URLSearchParams(window.location.search).get("debug") === "1";
  const storedDebug = localStorage.getItem(DEBUG_FLAG) === "1";
  if (!queryDebug && !storedDebug) return;

  const report = {
    errors: [],
    warnings: [],
    info: []
  };

  function add(type, msg) {
    report[type].push(msg);
  }

  // 1) Charset meta
  (function checkCharset() {
    const meta = document.querySelector("meta[charset]");
    if (!meta) {
      add("errors", "Falta meta[charset].");
    } else if ((meta.getAttribute("charset") || "").toLowerCase() !== "utf-8") {
      add("errors", "El charset no es UTF-8.");
    }
  })();

  // 2) Mojibake detector
  (function detectMojibake() {
    const badTokens = ["Ã", "Â", "â"];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const txt = node.textContent || "";
      if (badTokens.some((t) => txt.includes(t))) {
        add("warnings", `Posible mojibake en: "${txt.trim().slice(0, 80)}"`);
      }
    }
  })();

  // 3) Contraste de variables
  (function contrastCheck() {
    const styles = getComputedStyle(document.documentElement);
    const bg = styles.getPropertyValue("--bg").trim();
    const text = styles.getPropertyValue("--text").trim();
    const card = styles.getPropertyValue("--card").trim();
    const ratios = [
      { pair: "text vs bg", ratio: contrastRatio(text, bg) },
      { pair: "text vs card", ratio: contrastRatio(text, card) }
    ];
    ratios.forEach(({ pair, ratio }) => {
      if (ratio < 4.5) add("errors", `Contraste bajo (${pair}): ${ratio.toFixed(2)} (min 4.5)`);
    });
  })();

  // 4) Overflow/encimado
  (function overflowCheck() {
    const elements = Array.from(document.querySelectorAll("body *"));
    elements.forEach((el) => {
      if (el.scrollWidth - el.clientWidth > 2) {
        add("warnings", `Posible overflow en ${el.tagName.toLowerCase()}${el.className ? "." + el.className : ""}`);
      }
    });
  })();

  // 5) Imágenes sin alt
  (function imagesAlt() {
    document.querySelectorAll("img").forEach((img) => {
      const alt = img.getAttribute("alt");
      if (alt === null || alt === "") {
        add("warnings", `Imagen sin alt en src="${img.getAttribute("src") || ""}"`);
      }
    });
  })();

  // Reporte
  const summary = `Errors: ${report.errors.length}, Warnings: ${report.warnings.length}, Info: ${report.info.length}`;
  console.group("[Diagnóstico]");
  console.info(summary);
  if (report.errors.length) console.error("Errores:", report.errors);
  if (report.warnings.length) console.warn("Warnings:", report.warnings);
  if (report.info.length) console.log("Info:", report.info);
  console.groupEnd();

  renderPanel(summary, report);

  function renderPanel(summaryText, data) {
    const panel = document.createElement("div");
    panel.style.position = "fixed";
    panel.style.top = "12px";
    panel.style.right = "12px";
    panel.style.zIndex = "9999";
    panel.style.padding = "12px";
    panel.style.background = "rgba(0,0,0,0.8)";
    panel.style.color = "#fff";
    panel.style.fontSize = "14px";
    panel.style.borderRadius = "10px";
    panel.style.boxShadow = "0 6px 18px rgba(0,0,0,0.3)";
    panel.style.maxWidth = "320px";
    panel.innerHTML = `
      <strong>Diagnóstico</strong><br>
      ${summaryText}
      <div style="margin-top:8px; display:flex; gap:8px; flex-wrap:wrap;">
        <button id="diag-copy" style="padding:6px 8px; border-radius:6px; border:1px solid #fff; background:#1d4ed8; color:#fff; cursor:pointer;">Copiar reporte</button>
        <button id="diag-hide" style="padding:6px 8px; border-radius:6px; border:1px solid #fff; background:#444; color:#fff; cursor:pointer;">Ocultar</button>
      </div>
      <div style="margin-top:6px; font-size:12px;">
        Errores: ${data.errors.length} | Warnings: ${data.warnings.length}
      </div>
    `;
    document.body.appendChild(panel);

    panel.querySelector("#diag-hide").addEventListener("click", () => panel.remove());
    panel.querySelector("#diag-copy").addEventListener("click", () => {
      const full = [
        summaryText,
        "Errores:",
        ...data.errors,
        "Warnings:",
        ...data.warnings,
        "Info:",
        ...data.info
      ].join("\n");
      navigator.clipboard.writeText(full).catch(() => {});
    });
  }

  function contrastRatio(fg, bg) {
    const l1 = luminance(hexToRgb(fg));
    const l2 = luminance(hexToRgb(bg));
    const brightest = Math.max(l1, l2);
    const darkest = Math.min(l1, l2);
    return (brightest + 0.05) / (darkest + 0.05);
  }

  function hexToRgb(hex) {
    const clean = hex.replace("#", "").trim();
    if (clean.length === 3) {
      const r = clean[0] + clean[0];
      const g = clean[1] + clean[1];
      const b = clean[2] + clean[2];
      return [parseInt(r, 16), parseInt(g, 16), parseInt(b, 16)];
    }
    return [
      parseInt(clean.substring(0, 2), 16),
      parseInt(clean.substring(2, 4), 16),
      parseInt(clean.substring(4, 6), 16)
    ];
  }

  function luminance([r, g, b]) {
    const a = [r, g, b].map((v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
  }
})();
