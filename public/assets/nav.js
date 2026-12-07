(() => {
  const config = window.REPORT_CONFIG || {};
  if (config.goatcounterCode && !window.goatcounter) {
    const gc = document.createElement("script");
    gc.async = true;
    gc.src = "https://gc.zgo.at/count.js";
    gc.dataset.goatcounter = `https://${config.goatcounterCode}.goatcounter.com/count`;
    document.head.appendChild(gc);
  }
  const items = [
    ["01-conclusiones.html", "1", "Conclusiones"],
    ["02-congreso-totales.html", "2", "Congreso"],
    ["03-congreso-provincias.html", "3", "Provincias"],
    ["04-congreso-municipios.html", "4", "Municipios"],
    ["04b-fa-detalle.html", "4.4", "FA al detalle"],
    ["05-congreso-secciones.html", "5", "Secciones"],
    ["06-informes-municipales.html", "6", "PDFs municipales"],
    ["07-senado-totales.html", "7", "Senado"],
    ["08-senado-provincias.html", "8", "Senado provincias"],
  ];
  const current = location.pathname.split("/").pop() || "01-conclusiones.html";
  const activeHref = current === "index.html" ? "01-conclusiones.html" : current;
  const style = document.createElement("style");
  style.textContent = `
    #site-nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 99999;
      display: flex; align-items: stretch; height: 48px; overflow-x: auto;
      background: #151515; color: #fff; box-shadow: 0 2px 12px rgba(0,0,0,.18);
      font-family: "Open Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
      font-size: 12px; line-height: 1; scrollbar-width: thin;
    }
    #site-nav::-webkit-scrollbar { height: 5px; }
    #site-nav::-webkit-scrollbar-thumb { background: #555; }
    #site-nav .brand {
      display: flex; align-items: center; flex: 0 0 auto; padding: 0 16px;
      border-right: 1px solid #3a3a3a; color: #fff; text-decoration: none;
      font-weight: 800; letter-spacing: .04em; white-space: nowrap;
    }
    #site-nav .brand small { display: block; color: #bdbdbd; font-size: 8px; font-weight: 600; letter-spacing: .12em; margin-top: 2px; }
    #site-nav a.item {
      display: flex; align-items: center; gap: 5px; flex: 0 0 auto; padding: 0 11px;
      color: #e9e9e9; text-decoration: none; border-right: 1px solid #2c2c2c;
      white-space: nowrap;
    }
    #site-nav a.item b { color: #b8d856; font-size: 10px; font-weight: 800; }
    #site-nav a.item:hover { background: #2b2b2b; color: #fff; }
    #site-nav a.item.active { background: #fff !important; color: #151515 !important; }
    #site-nav a.item.active b { color: #151515 !important; }
    body { padding-top: 48px !important; }
    html { scroll-padding-top: 58px; }
    @media (max-width: 640px) {
      #site-nav { height: 44px; font-size: 11px; }
      #site-nav .brand { padding: 0 10px; }
      #site-nav .brand span { display: none; }
      #site-nav a.item { padding: 0 8px; }
      body { padding-top: 44px !important; }
    }
    #file-warning {
      position: fixed; top: 48px; left: 0; right: 0; z-index: 99998;
      padding: 7px 12px; background: #a4262c; color: #fff; text-align: center;
      font: 600 12px/1.35 "Open Sans", system-ui, sans-serif;
    }
    body.file-mode { padding-top: 86px !important; }
    @media (max-width: 640px) {
      #file-warning { top: 44px; font-size: 11px; }
      body.file-mode { padding-top: 82px !important; }
    }
    @media print {
      #site-nav, #file-warning { display: none !important; }
      body { padding-top: 0 !important; }
    }
  `;
  document.head.appendChild(style);
  const nav = document.createElement("nav");
  nav.id = "site-nav";
  nav.setAttribute("aria-label", "Apartados del informe");
  const brand = document.createElement("a");
  brand.className = "brand";
  brand.href = "01-conclusiones.html";
  brand.innerHTML = "<span>29N · Informe</span><small>29 NOV 2026</small>";
  nav.appendChild(brand);
  for (const [href, num, label] of items) {
    const a = document.createElement("a");
    a.className = "item" + (href === activeHref ? " active" : "");
    a.href = href;
    if (href === activeHref) a.setAttribute("aria-current", "page");
    a.innerHTML = `<b>${num}</b><span>${label}</span>`;
    nav.appendChild(a);
  }
  document.body.insertBefore(nav, document.body.firstChild);
  if (location.protocol === "file:") {
    document.body.classList.add("file-mode");
    const warn = document.createElement("div");
    warn.id = "file-warning";
    warn.innerHTML = "Est?s abriendo el informe como archivo. Para que funcionen los PDFs y mapas, ejecuta <b>servir_publico.bat</b> y abre <b>http://localhost:8000/</b>.";
    document.body.insertBefore(warn, nav.nextSibling);
  }
})();
