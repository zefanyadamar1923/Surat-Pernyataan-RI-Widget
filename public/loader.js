(function () {

  const scriptTag = document.currentScript
  const basePath = scriptTag.src.substring(0, scriptTag.src.lastIndexOf('/'))

  const STYLE_URL = basePath + '/surat-pernyataan-ri-widget.css'
  const WIDGET_URL = basePath + '/surat-pernyataan-ri-widget.iife.js'

  function loadScript(scriptSrc, styleSrc, selector, config) {
    // load CSS
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = styleSrc
    document.head.appendChild(link)

    // load JS
    const script = document.createElement('script')
    script.src = scriptSrc

    script.onload = function () {
      if (window.SuratPernyataanRIWidget && window.SuratPernyataanRIWidget.mount) {
        window.SuratPernyataanRIWidget.mount(selector, config)
      } else {
        console.error("Gagal meload widget Vue: window.SuratPernyataanRIWidget tidak ditemukan");
      }
    }

    document.body.appendChild(script)
  }

  function mount(selector, config) {
    loadScript(WIDGET_URL, STYLE_URL, selector, config)
  }

  window.SuratPernyataanRIWidgetLoader = {
    mount: mount
  }

  // AUTO-MOUNT LOGIC:
  function autoMount() {
    const defaultSelector = "#surat-pernyataan-ri-widget";
    const el = document.querySelector(defaultSelector);
    
    if (el) {
      // Ambil atribut data-reg jika ada
      const reg = el.getAttribute("data-reg");
      const config = {};
      if (reg) config.reg = reg;
      
      mount(defaultSelector, config);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", autoMount);
  } else {
    autoMount();
  }

})()