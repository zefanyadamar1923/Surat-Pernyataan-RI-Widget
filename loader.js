(function () {
  const scriptTag = document.currentScript;
  const basePath = scriptTag.src.substring(0, scriptTag.src.lastIndexOf("/"));

  const STYLE_URL = basePath + "/surat-pernyataan-ri-widget.css";
  const WIDGET_URL = basePath + "/surat-pernyataan-ri-widget.iife.js";

  function loadWidget(scriptSrc, styleSrc) {
    // 1. Load CSS jika belum ada di head
    if (!document.querySelector(`link[href="${styleSrc}"]`)) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = styleSrc;
      document.head.appendChild(link);
    }

    // 2. Load JS Widget
    // Karena widget sekarang bersifat self-executing, begitu script ini masuk ke body,
    // dia akan langsung otomatis membuat container dan me-mount dirinya sendiri.
    const script = document.createElement("script");
    script.src = scriptSrc;
    document.body.appendChild(script);
  }

  function mount(config) {
    // 1. Simpan config yang dikirim dari parent ke dalam window object global
    // agar bisa dibaca oleh main.js milik widget
    window.SuratPernyataanRIWidgetConfig = config;

    // 2. Jalankan loader untuk memuat CSS dan JS widget
    loadWidget(WIDGET_URL, STYLE_URL);
  }

  // Diekspos ke global agar bisa dipanggil oleh aplikasi parent (SIMRS)
  window.SuratPernyataanRIWidgetLoader = {
    mount: mount,
  };
})();
