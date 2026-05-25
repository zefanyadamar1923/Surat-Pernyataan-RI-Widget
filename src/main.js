import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import print from "vue3-print-nb";
import "./style.css";

// ---------- DEVELOPMENT ----------
// const devRoot = document.getElementById("app");
// if (devRoot) {
//   if (!window.SuratPernyataanRIWidgetConfig) {
//     window.SuratPernyataanRIWidgetConfig = {
//       noReg: "250101001",
//       namaForm: "Surat Pernyataan Rawat Inap",
//     };
//   }

//   createApp(App).use(router).use(print).mount("#app");
// }
const devRoot = document.getElementById("app");
if (devRoot) {
  if (!window.SuratPernyataanRIWidgetConfig) {
    window.SuratPernyataanRIWidgetConfig = {
      dataPasien: {
        noReg: "250101001",
        noRm: "",
        kd_jns_rm: "",
        nik: "",
        nama: "",
        ttl: "",
        umur: "",
        jenisKelamin: "",
        alamat: "",
        penanggung: "",
        nid: "",
        dokter: "",
        noSEP: "",
        noPeserta: ""
      },
      dataUser: {
        nid: "",
        nama: "",
        nik: "",
        superuser: "",
        userLogin: ""
      }
    };
  }

  const app = createApp(App);
  app.use(router);
  app.use(print);
  app.provide("config", window.SuratPernyataanRIWidgetConfig);
  app.mount("#app");
}

// ------------ RELEASE ------------
let appInstance = null;

function mountWidget(selector, config) {
  const target = document.querySelector(selector);

  if (!target) {
    console.error(`SuratPernyataanRIWidget: container ${selector} not found`);
    return;
  }

  if (appInstance) {
    appInstance.unmount();
    appInstance = null;
  }

  appInstance = createApp(App);
  appInstance.use(router);
  appInstance.use(print);

  if (!config) {
    config = {};
  }
  if (!config.reg) {
    const urlParams = new URLSearchParams(window.location.search);
    config.reg = urlParams.get("reg") || "250101001";
  }

  appInstance.provide("config", config);

  appInstance.mount(target);
}

window.SuratPernyataanRIWidget = {
  mount: mountWidget,
};
