<template>
  <div class="print-container" id="singdiprint">
    <div class="a4-page">
      <div class="header">
        <div class="header-left">
          <img :src="logo" class="logo" alt="Logo" />
          <div class="hospital-name">
            <div>RSK NGESTI WALUYO</div>
          </div>
        </div>
        <div class="header-right">
          <div class="info-box">
            <div class="info-row">
              <span class="info-label">Nama</span>
              <span class="info-colon">:</span>
              <span class="info-value">{{
                (data.namaPasien || "").toUpperCase()
              }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">NIK</span>
              <span class="info-colon">:</span>
              <span class="info-value">{{ data.noKtp || "-" }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">No. RM</span>
              <span class="info-colon">:</span>
              <span class="info-value">{{ data.noRm || "-" }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Tgl Lahir</span>
              <span class="info-colon">:</span>
              <span class="info-value">{{
                formatTanggalIndo(data.tanggalLahir || data.tglLahir) || "-"
              }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="divider"></div>

      <h1 class="page-title">SURAT PERNYATAAN RAWAT INAP</h1>

      <div class="section">
        <h2 class="section-title">DATA PENANGGUNG JAWAB</h2>
        <div class="labeled-row">
          <span class="row-label">Nama Lengkap</span>
          <span class="row-colon">:</span>
          <span class="row-value">{{ data.penanggungJawab?.nama || "-" }}</span>
        </div>
        <div class="labeled-row">
          <span class="row-label">NIK</span>
          <span class="row-colon">:</span>
          <span class="row-value">{{
            data.penanggungJawab?.noKtp || "-"
          }}</span>
        </div>
        <div class="labeled-row">
          <span class="row-label">Alamat</span>
          <span class="row-colon">:</span>
          <span class="row-value">{{
            data.penanggungJawab?.alamat || "-"
          }}</span>
        </div>
        <div class="labeled-row">
          <span class="row-label">Hubungan dengan Pasien</span>
          <span class="row-colon">:</span>
          <span class="row-value">{{
            data.penanggungJawab?.hubungan || "-"
          }}</span>
        </div>
      </div>

      <div class="section">
        <h2 class="section-title">DATA PASIEN</h2>
        <div class="labeled-row">
          <span class="row-label">Nama Pasien</span>
          <span class="row-colon">:</span>
          <span class="row-value">{{ data.namaPasien || "-" }}</span>
        </div>
        <div class="labeled-row">
          <span class="row-label">NIK</span>
          <span class="row-colon">:</span>
          <span class="row-value">{{ data.noKtp || "-" }}</span>
        </div>
        <div class="labeled-row">
          <span class="row-label">Alamat</span>
          <span class="row-colon">:</span>
          <span class="row-value">{{
            alamatLengkap || data.penanggungJawab?.alamat || "-"
          }}</span>
        </div>
        <div class="labeled-row">
          <span class="row-label">Nomor Rekam Medis</span>
          <span class="row-colon">:</span>
          <span class="row-value">{{ data.noRm || "-" }}</span>
        </div>
        <div class="labeled-row">
          <span class="row-label">Ruang Rawat Inap</span>
          <span class="row-colon">:</span>
          <span class="row-value">{{
            data.ruangRawatInap || data.penanggungJawab?.ruangRawat || "-"
          }}</span>
        </div>
      </div>

      <div class="section">
        <h2 class="section-title">PERNYATAAN</h2>
        <div class="pernyataan-intro">Dengan ini menyatakan bahwa :</div>

        <div class="pernyataan-list">
          <div
            v-for="option in financingOptions"
            :key="option.id"
            class="pernyataan-item"
          >
            <div class="checkbox-box">
              <span v-if="data.dataPernyataan?.pernyataan?.includes(option.id)"
                >v</span
              >
            </div>

            <div v-if="option.id === 14" class="pernyataan-text-wrapper">
              <span class="pernyataan-num"></span>
              <span class="pernyataan-text text-bold-italic">
                {{ getPernyataanText(option) }}
              </span>
            </div>
            <div v-else class="pernyataan-text-wrapper">
              <span class="pernyataan-num text-bold">{{ option.id }}.</span>
              <span class="pernyataan-text">{{
                getPernyataanText(option)
              }}</span>
            </div>
          </div>
        </div>

        <div class="pernyataan-footer">
          Demikian surat pernyataan ini dibuat dengan sebenarnya.
        </div>
      </div>

      <div class="signatures-section">
        <div class="date-row">Parakan, {{ dateNow }}</div>
        <div class="signatures-grid">
          <div class="signature-col">
            <div class="signature-title">Saksi</div>
            <div class="signature-img-box">
              <img
                v-if="data.tandaTangan?.saksi"
                :src="data.tandaTangan.saksi"
                class="signature-img"
              />
            </div>
            <div class="signature-name-box">
              <span class="signature-name">{{
                (data.namaSaksi || "....................").toUpperCase()
              }}</span>
            </div>
          </div>

          <div class="signature-col">
            <div class="signature-title">Pemberi Informasi</div>
            <div class="signature-img-box">
              <img
                v-if="data.tandaTangan?.pemberiInformasi"
                :src="data.tandaTangan.pemberiInformasi"
                class="signature-img"
              />
            </div>
            <div class="signature-name-box">
              <span class="signature-name">{{
                namaPetugas.toUpperCase()
              }}</span>
            </div>
          </div>

          <div class="signature-col">
            <div class="signature-title">Yang Membuat Pernyataan</div>
            <div class="signature-img-box">
              <img
                v-if="data.tandaTangan?.pasien"
                :src="data.tandaTangan.pasien"
                class="signature-img"
              />
            </div>
            <div class="signature-name-box">
              <span class="signature-name">{{
                (
                  data.penanggungJawab?.nama ||
                  data.namaPasien ||
                  "...................."
                ).toUpperCase()
              }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="section antrian-section">
        <h2 class="table-title">DAFTAR ANTRIAN RUANGAN YANG DITUJU</h2>

        <table class="antrian-table">
          <thead>
            <tr>
              <th style="width: 13%">Tanggal</th>
              <th style="width: 22%">Nama Pasien</th>
              <th style="width: 15%">Antri Ruang</th>
              <th style="width: 15%">No. Antrian</th>
              <th style="width: 17.5%">Perawat</th>
              <th style="width: 17.5%">Petugas</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="!data.antrianRuangan || data.antrianRuangan.length === 0">
              <td colspan="6" class="text-center text-italic text-gray">
                ( Tidak Ada Data Antrian)
              </td>
            </tr>
            <tr v-else v-for="(row, idx) in data.antrianRuangan" :key="idx">
              <td class="text-center">
                {{ row.tanggal ? formatTanggalIndo(row.tanggal) : "-" }}
              </td>
              <td class="text-center">{{ row.nama || "-" }}</td>
              <td class="text-center">{{ row.antriRuang || "-" }}</td>
              <td class="text-center text-bold">
                {{ row.nomorAntrian || "-" }}
              </td>
              <td class="text-center">{{ row.perawat || "-" }}</td>
              <td class="text-center">{{ row.petugas || "-" }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onMounted } from "vue";
import logo from "../assets/logo-rsknw.png";

const financingOptions = [
  {
    id: 1,
    label: "1. BPJS JKN PBI",
    desc: "Memiliki kartu peserta BPJS JKN PBI akan menggunakannya dan bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja.",
  },
  {
    id: 2,
    label: "2. BPJS JKN PBI/Non PBI (Tidak Menggunakan)",
    desc: "Memiliki kartu peserta BPJS JKN PBI atau Non PBI, tetapi tidak akan menggunakannya dan bersedia membayar seluruh biaya perawatan.",
  },
  { id: 3, label: "3. BPJS Sesuai Hak Kelas", desc: null },
  {
    id: 4,
    label: "4. BPJS Naik Kelas 1",
    desc: "Memiliki kartu peserta BPJS Non PBI, golongan/kelas II dan menghendaki untuk naik ke kelas I, bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja, dan bersedia membayar selisih tarif INA-CBGs pada kelas rawat inap kelas I dengan tarif INA CBGs pada kelas rawat inap kelas II.",
  },
  {
    id: 5,
    label: "5. BPJS Naik Kelas VIP",
    desc: "Memiliki kartu peserta BPJS Non PBI Kelas II dan menghendaki untuk naik ke kelas VIP, bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja, dan bersedia membayar iur biaya sebesar selisih tarif INA-CBGs antara kelas 1 dengan kelas 2 ditambah 55% dari tarif INA CBGs kelas 1 atau tarif ril rumah sakit dikurangi tarif INA CBGs kelas II.",
  },
  {
    id: 6,
    label: "6. BPJS Naik Kelas VVIP",
    desc: "Memiliki kartu peserta BPJS Non PBI Kelas II dan menghendaki untuk naik ke kelas VVIP, bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja, dan bersedia membayar iur biaya sebesar selisih tarif INA-CBGs antara kelas 1 dengan kelas 2 ditambah 65% dari tarif INA CBGs kelas 1 atau tarif ril rumah sakit dikurangi tarif INA CBGs kelas II.",
  },
  {
    id: 7,
    label: "7. BPJS Naik Kelas Executive",
    desc: "Memiliki kartu peserta BPJS Non PBI Kelas II dan menghendaki untuk naik ke kelas EXECUTIVE, bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja, dan bersedia membayar iur biaya sebesar selisih tarif INA-CBGs antara kelas 1 dengan kelas 2 ditambah 75% dari tarif INA-CBGs kelas I atau tarif ril rumah sakit dikurangi tarif INA CBGs kelas II.",
  },
  {
    id: 8,
    label: "8. BPJS Non PBI Kelas 1 (VIP)",
    desc: "Memiliki kartu peserta BPJS Non PBI Kelas I dan menghendaki untuk naik ke kelas VIP, bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja, dan bersedia membayar iur biaya sebesar 55% dari tarif INA CBGs kelas 1 atau tarif ril rumah sakit dikurangi tarif INA CBGs kelas 1.",
  },
  {
    id: 9,
    label: "9. BPJS Non PBI Kelas 1 (VVIP)",
    desc: "Memiliki kartu peserta BPJS Non PBI Kelas I dan menghendaki untuk naik ke kelas VVIP, bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja, dan bersedia membayar iur biaya sebesar 65% dari tarif INA CBGs kelas 1 atau tarif ril rumah sakit dikurangi tarif INA CBGs kelas 1.",
  },
  {
    id: 10,
    label: "10. BPJS Non PBI Kelas 1 (Executive)",
    desc: "Memiliki kartu peserta BPJS Non PBI Kelas I dan menghendaki untuk naik ke kelas EXECUTIVE, bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja, dan bersedia membayar iur biaya sebesar 75% dari tarif INA CBGs kelas 1 atau tarif ril rumah sakit dikurangi tarif INA CBGs kelas I.",
  },
  { id: 11, label: "11. Jaminan Kesehatan Lain", desc: null },
  {
    id: 12,
    label: "12. Pasien Umum / Mandiri",
    desc: "Pasien umum (tidak memiliki/memiliki asuransi), bersedia membayar seluruh biaya perawatan.",
  },
  {
    id: 13,
    label: "13. Pasien Umum (Non-Prosedural)",
    desc: "Pasien umum (memiliki kartu BPJS Kesehatan, namun tidak prosedural, misal: tidak gawat darurat, tidak ada laporan polisi, dsb), bersedia membayar seluruh biaya perawatan.",
  },
  {
    id: 14,
    label:
      "PEMBIAYAAN PASIEN BPJS TIDAK DIJAMIN OLEH BPJS KESEHATAN JIKA PASIEN INGIN PULANG ATAS PERMINTAAN SENDIRI, BUKAN ATAS ANJURAN DOKTER DAN BERSEDIA MEMBAYAR SELURUH BIAYA PERAWATAN RUMAH SAKIT",
    desc: null,
  },
];

const props = defineProps({
  data: {
    type: Object,
    default: () => ({}),
  },
  logoPath: {
    type: String,
    default: "",
  },
});

const formatTanggalIndo = (dateString) => {
  if (!dateString) return "-";
  try {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);
  } catch (e) {
    return dateString;
  }
};

const dateNow = computed(() => {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
});

const namaPetugas = ref("Admin RS");

onMounted(() => {
  try {
    const userData = localStorage.getItem("user_data");
    if (userData) {
      const parsedData = JSON.parse(userData);
      namaPetugas.value =
        parsedData.RealName || parsedData.UserName || "Admin RS";
    }
  } catch (error) {
    console.warn("Gagal membaca user_data dari local storage", error);
  }
});

const alamatLengkap = computed(() => {
  if (!props.data) return "";
  const parts = [
    props.data.alamat,
    props.data.desa,
    props.data.kecamatan,
    props.data.kabupaten,
    props.data.provinsi,
  ];
  return parts.filter((part) => part && part.trim() !== "").join(", ");
});

const getPernyataanText = (option) => {
  let descText = option.text || option.desc || option.label || "";

  if (option.id === 3) {
    descText = `Memiliki kartu peserta BPJS JKN PBI atau Non PBI, golongan/kelas ${props.data?.dataPernyataan?.opsi3Golongan || "........"}. Akan menggunakan sesuai haknya yaitu di kelas ${props.data?.dataPernyataan?.opsi3Kelas || "........"} dan bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja.`;
  } else if (option.id === 11) {
    descText = `Memiliki jaminan kesehatan lain (${props.data?.dataPernyataan?.opsi11Golongan || "........................................"})`;
  } else if (option.id === 14) {
    descText = option.label;
  }

  return descText;
};

const print = () => {
  window.print();
};

defineExpose({
  print,
});
</script>

<style scoped>
.print-container {
  display: flex;
  justify-content: center;
  background-color: #f0f0f0;
  padding: 20px;
  min-height: 100vh;
}

.a4-page {
  width: 210mm;
  min-height: 297mm;
  background-color: white;
  padding: 20mm;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  font-family: "Times New Roman", Times, serif;
  color: black;
  box-sizing: border-box;
}

.header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 5px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo {
  width: 18mm;
  height: 18mm;
  object-fit: contain;
}

.hospital-name {
  font-weight: bold;
  font-size: 13pt;
  line-height: 1.2;
}

.header-right {
  width: 75mm;
}

.info-box {
  border: 1px solid black;
  padding: 5px;
  font-size: 8.5pt;
}

.info-row {
  display: flex;
  margin-bottom: 2px;
}

.info-label {
  width: 15mm;
  flex-shrink: 0;
}

.info-colon {
  width: 3mm;
  flex-shrink: 0;
}

.info-value {
  flex-grow: 1;
}

.divider {
  border-top: 1.5px solid black;
  border-bottom: 0.5px solid black;
  height: 1px;
  margin-top: 5px;
  margin-bottom: 8px;
}

.page-title {
  text-align: center;
  font-size: 14pt;
  font-weight: bold;
  margin: 10px 0;
}

.section {
  margin-bottom: 5px;
}

.section-title {
  font-size: 10pt;
  font-weight: bold;
  margin: 6px 0;
}

.labeled-row {
  display: flex;
  font-size: 9.5pt;
  margin-bottom: 2px;
  padding-left: 5mm;
}

.row-label {
  width: 40mm;
  flex-shrink: 0;
}

.row-colon {
  width: 4mm;
  flex-shrink: 0;
}

.row-value {
  flex-grow: 1;
}

.pernyataan-intro {
  font-size: 9.5pt;
  margin-bottom: 5px;
}

.pernyataan-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.pernyataan-item {
  display: flex;
  align-items: flex-start;
  gap: 5px;
  font-size: 9.5pt;
}

.checkbox-box {
  width: 4mm;
  height: 4mm;
  border: 1px solid black;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 8pt;
  flex-shrink: 0;
  margin-top: 1px;
  margin-left: 5mm;
}

.pernyataan-text-wrapper {
  display: flex;
  gap: 3px;
  flex-grow: 1;
}

.pernyataan-num {
  font-weight: bold;
  width: 6mm;
  flex-shrink: 0;
}

.pernyataan-text {
  text-align: left;
  flex-grow: 1;
}

.text-bold-italic {
  font-weight: bold;
  font-style: italic;
}

.text-bold {
  font-weight: bold;
}

.pernyataan-footer {
  margin-top: 15px;
  font-style: italic;
  font-size: 9.5pt;
}

.signatures-section {
  margin-top: 20px;
}

.date-row {
  text-align: right;
  font-size: 9pt;
  margin-bottom: 10px;
  padding-right: 15mm;
}

.signatures-grid {
  display: flex;
  justify-content: space-around;
  text-align: center;
}

.signature-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 30%;
}

.signature-title {
  font-size: 9pt;
  margin-bottom: 5px;
}

.signature-img-box {
  height: 25mm;
  display: flex;
  align-items: center;
  justify-content: center;
}

.signature-img {
  max-width: 40mm;
  max-height: 25mm;
  object-fit: contain;
}

.signature-name-box {
  margin-top: 5px;
  border-bottom: 1px solid black;
  min-width: 45mm;
  padding-bottom: 1px;
}

.signature-name {
  font-size: 9pt;
  font-weight: bold;
}

.table-title {
  text-align: center;
  font-size: 10pt;
  font-weight: bold;
  margin: 20px 0 10px 0;
}

.antrian-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 8.5pt;
}

.antrian-table th,
.antrian-table td {
  border: 1px solid black;
  padding: 4px;
}

.antrian-table th {
  background-color: #ebf0f5;
  font-weight: bold;
  text-align: center;
}

.text-center {
  text-align: center;
}

.text-italic {
  font-style: italic;
}

.text-gray {
  color: #787878;
}

@media print {
  .print-container {
    background-color: transparent;
    padding: 0;
    min-height: auto;
  }

  .a4-page {
    box-shadow: none;
    margin: 0;
    padding: 0;
    width: 100%;
    max-width: 210mm;
  }

  .page-break-before {
    page-break-before: always;
  }

  .pernyataan-item,
  .signatures-section,
  .labeled-row,
  .info-box,
  tr {
    page-break-inside: avoid;
    break-inside: avoid;
  }

  @page {
    size: A4 portrait;
    margin: 20mm;
  }
}
</style>
