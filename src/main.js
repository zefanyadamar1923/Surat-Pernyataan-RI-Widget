import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import print from "vue3-print-nb";
import "./style.css";

function mountSuratPernyataanRIWidget() {
  // Jika ingin menggunakan mock data untuk testing lokal, un-comment bagian di bawah ini:

  // if (!window.SuratPernyataanRIWidgetConfig) {
  //   window.SuratPernyataanRIWidgetConfig = {
  //     dataPasien: {
  //       noReg: "260609008",
  //       noRm: "",
  //       kd_jns_rm: "",
  //       nik: "",
  //       nama: "",
  //       ttl: "",
  //       umur: "",
  //       jenisKelamin: "",
  //       alamat: "",
  //       penanggung: "",
  //       nid: "",
  //       dokter: "",
  //       noSEP: "",
  //       noPeserta: "",
  //     },
  //     dataUser: {
  //       nid: "",
  //       nama: "",
  //       nik: "",
  //       superuser: "",
  //       userLogin: "",
  //     },
  //   };
  // }

  // 1. Mencari elemen kontainer dengan ID 'surat-pernyataan-ri-widget' di DOM
  let container = document.getElementById("surat-pernyataan-ri-widget");

  // 2. Jika elemen tidak ditemukan, buat secara dinamis dan tempelkan ke <body>
  if (!container) {
    container = document.createElement("div");
    container.id = "surat-pernyataan-ri-widget";
    document.body.appendChild(container);
  }

  // 3. Deklarasi informasi status widget
  const WIDGET_INFO = {
    version: "1.0.0",
    ready: true,
  };

  // 4. Memberitahu parent aplikasi bahwa widget Surat Pernyataan RI siap
  window.dispatchEvent(
    new CustomEvent("SuratPernyataanRIStatus", {
      detail: WIDGET_INFO,
    }),
  );

  // 5. Inisialisasi Vue App, melempar 'config' dari window ke root component (App.vue) sebagai PROP
  const app = createApp(App, {
    config: window.SuratPernyataanRIWidgetConfig,
  });

  // 6. Menyambungkan router, library print, dan me-mount aplikasi ke kontainer
  app.use(router);
  app.use(print);
  app.mount(container);
}

// Eksekusi fungsi untuk menjalankan widget secara otomatis
mountSuratPernyataanRIWidget();
