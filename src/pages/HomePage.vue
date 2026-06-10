<template>
  <div class="root">
    <div class="header">
      <div>{{ loadConfig?.namaForm || "Surat Pernyataan Rawat Inap" }}</div>
      <button class="btn_print" v-print="printObj">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          height="24px"
          viewBox="0 -960 960 960"
          width="24px"
          fill="#ffffff"
        >
          <path
            d="M720-680H240v-160h480v160Zm0 220q17 0 28.5-11.5T760-500q0-17-11.5-28.5T720-540q-17 0-28.5 11.5T680-500q0 17 11.5 28.5T720-460Zm-80 260v-160H320v160h320Zm80 80H240v-160H80v-240q0-51 35-85.5t85-34.5h560q51 0 85.5 34.5T880-520v240H720v160Z"
          />
        </svg>
        Print
      </button>
    </div>

    <div
      v-if="isLoading"
      class="flex flex-col items-center justify-center p-12 flex-1"
    >
      <div
        class="animate-spin rounded-full h-10 w-10 border-b-2 border-sky-600 mb-4"
      ></div>
      <p class="text-sm text-gray-500 font-medium">Memuat data pasien...</p>
    </div>

    <div v-else class="container_konten bg-gray-50 overflow-y-auto">
      <div
        class="relative flex flex-col sm:flex-row items-center sm:justify-start gap-4 sm:gap-6 pb-6 pt-6 px-4 sm:px-0"
      >
        <div class="grid grid-cols-3 gap-4 w-full flex items-center">
          <div class="col-span-1 flex justify-start">
            <img
              :src="logo"
              alt="Logo"
              class="h-16 sm:h-20 w-auto drop-shadow-md shrink-0"
            />
          </div>
          <div
            class="col-span-1 text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight text-center uppercase"
          >
            SURAT PERNYATAAN RAWAT INAP
          </div>
        </div>
      </div>

      <div class="form-wrapper">
        <div
          class="bg-white rounded-xl p-2 border border-sky-100 ring-1 ring-sky-50 mb-6"
        >
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div class="w-full max-w-sm mx-auto flex items-center gap-4 p-4">
              <div
                class="p-3 text-sky-600 shrink-0 flex items-center justify-center"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  stroke-width="1.5"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <div class="text-left">
                <p
                  class="text-xs font-semibold text-sky-700 uppercase tracking-wider mb-0.5"
                >
                  No. Registrasi
                </p>
                <p class="text-xl font-bold text-gray-900 tracking-tight">
                  {{ formData.noReg || "-" }}
                </p>
              </div>
            </div>

            <div class="w-full max-w-sm mx-auto flex items-center gap-4 p-4">
              <div
                class="p-3 text-sky-600 shrink-0 flex items-center justify-center"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  stroke-width="1.5"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <div class="text-left">
                <p
                  class="text-xs font-semibold text-sky-700 uppercase tracking-wider mb-0.5"
                >
                  No. Rekam Medis
                </p>
                <p class="text-xl font-bold text-gray-900 tracking-tight">
                  {{ formData.noRm || "-" }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <section
            class="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-y-auto"
          >
            <div
              class="bg-sky-50/50 px-6 py-4 border-b border-gray-100 flex items-center gap-3"
            >
              <div
                class="h-8 w-8 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center font-bold text-sm"
              >
                1
              </div>
              <h2 class="text-lg font-bold text-gray-800">
                Data Penanggung Jawab
              </h2>
            </div>
            <div class="p-6 md:p-8 space-y-6">
              <div class="flex flex-col gap-1.5">
                <label
                  class="text-xs font-bold text-gray-600 uppercase tracking-wide"
                  >Nama Lengkap</label
                >
                <input
                  type="text"
                  :value="formData.penanggungJawab?.nama"
                  disabled
                  class="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-gray-50"
                />
              </div>
              <div class="flex flex-col gap-1.5">
                <label
                  class="text-xs font-bold text-gray-600 uppercase tracking-wide"
                  >No. Identitas (KTP/SIM)</label
                >
                <input
                  type="text"
                  :value="formData.penanggungJawab?.noKtp"
                  disabled
                  class="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-gray-50"
                />
              </div>
              <div class="flex flex-col gap-1.5">
                <label
                  class="text-xs font-bold text-gray-600 uppercase tracking-wide"
                  >Alamat Lengkap</label
                >
                <input
                  type="text"
                  :value="formData.penanggungJawab?.alamat"
                  disabled
                  class="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-gray-50"
                />
              </div>
              <div class="flex flex-col gap-1.5">
                <label
                  class="text-xs font-bold text-gray-600 uppercase tracking-wide"
                  >Hubungan dengan Pasien</label
                >
                <input
                  type="text"
                  :value="formData.penanggungJawab?.hubungan"
                  disabled
                  class="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-gray-50"
                />
              </div>
            </div>
          </section>

          <section
            class="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-y-auto"
          >
            <div
              class="bg-sky-50/50 px-6 py-4 border-b border-gray-100 flex items-center gap-3"
            >
              <div
                class="h-8 w-8 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center font-bold text-sm"
              >
                2
              </div>
              <h2 class="text-lg font-bold text-gray-800">Data Pasien</h2>
            </div>
            <div class="p-6 md:p-8 space-y-6">
              <div class="flex flex-col gap-1.5">
                <label
                  class="text-xs font-bold text-gray-600 uppercase tracking-wide"
                  >Nama Pasien</label
                >
                <input
                  type="text"
                  :value="formData.namaPasien"
                  disabled
                  class="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-gray-50"
                />
              </div>
              <div class="flex flex-col gap-1.5">
                <label
                  class="text-xs font-bold text-gray-600 uppercase tracking-wide"
                  >No. Identitas Pasien</label
                >
                <input
                  type="text"
                  :value="formData.noKtp"
                  disabled
                  class="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-gray-50"
                />
              </div>
              <div class="flex flex-col gap-1.5">
                <label
                  class="text-xs font-bold text-gray-600 uppercase tracking-wide"
                  >No. Rekam Medis</label
                >
                <input
                  type="text"
                  :value="formData.noRm"
                  disabled
                  class="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-gray-50"
                />
              </div>
              <div class="flex flex-col gap-1.5">
                <label
                  class="text-xs font-bold text-gray-600 uppercase tracking-wide"
                  >Alamat Pasien</label
                >
                <input
                  type="text"
                  :value="alamatLengkapPasien"
                  disabled
                  class="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-gray-50"
                />
              </div>
              <div class="flex flex-col gap-1.5">
                <label
                  class="text-xs font-bold text-gray-600 uppercase tracking-wide"
                  >Ruang Rawat Inap</label
                >
                <input
                  type="text"
                  :value="formData.ruangRawatInap"
                  disabled
                  class="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-gray-50"
                />
              </div>
            </div>
          </section>
        </div>

        <section
          class="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-y-auto mt-6"
        >
          <div
            class="bg-sky-50/50 px-6 py-4 border-b border-gray-100 flex items-center gap-3"
          >
            <div
              class="h-8 w-8 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center font-bold text-sm"
            >
              3
            </div>
            <h2 class="text-lg font-bold text-gray-800">Poin Pernyataan</h2>
          </div>

          <div class="p-6 md:p-8">
            <p class="text-sm text-gray-600 font-medium mb-4">
              Dengan ini menyatakan bahwa:
            </p>

            <div class="space-y-3 pr-2">
              <div
                v-for="option in financingOptions"
                :key="option.id"
                class="group border border-gray-100 rounded-xl p-4 transition-colors"
                :class="{
                  'bg-sky-50 border-sky-200':
                    formData.dataPernyataan?.pernyataan?.includes(option.id),
                }"
              >
                <label class="flex items-start gap-3 w-full">
                  <div class="mt-1 shrink-0">
                    <input
                      type="checkbox"
                      :checked="
                        formData.dataPernyataan?.pernyataan?.includes(option.id)
                      "
                      disabled
                      class="h-5 w-5 rounded border-gray-300 text-sky-600 opacity-100"
                    />
                  </div>
                  <div class="w-full">
                    <span class="block text-sm font-bold text-gray-800 mb-1">{{
                      option.label
                    }}</span>
                    <div
                      v-if="option.id === 3"
                      class="text-sm text-gray-700 leading-relaxed text-justify"
                    >
                      Memiliki kartu peserta BPJS JKN PBI atau Non PBI, golongan
                      kelas
                      <input
                        type="text"
                        :value="formData.dataPernyataan?.opsi3Golongan"
                        disabled
                        class="mx-1 border-b border-gray-400 px-1 w-24 text-center bg-transparent font-semibold text-blue-700"
                      />
                      . Akan menggunakan sesuai haknya yaitu di kelas
                      <input
                        type="text"
                        :value="formData.dataPernyataan?.opsi3Kelas"
                        disabled
                        class="mx-1 border-b border-gray-400 px-1 w-24 text-center bg-transparent font-semibold text-blue-700"
                      />
                      dan bersedia mengumpulkan persyaratan dalam waktu 3 x 24
                      jam hari kerja.
                    </div>
                    <div
                      v-else-if="option.id === 11"
                      class="text-sm text-gray-700 leading-relaxed"
                    >
                      Memiliki jaminan kesehatan lain
                      <input
                        type="text"
                        :value="formData.dataPernyataan?.opsi11Golongan"
                        disabled
                        class="mx-1 border-b border-gray-400 px-1 w-40 text-center bg-transparent font-semibold text-blue-700"
                        placeholder="( Sebutkan )"
                      />.
                    </div>
                    <p
                      v-else
                      class="text-sm text-gray-600 leading-relaxed text-justify"
                    >
                      {{ option.desc }}
                    </p>
                  </div>
                </label>
              </div>
            </div>
          </div>
        </section>

        <section
          class="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-y-auto mt-6"
        >
          <div
            class="bg-sky-50/50 px-6 py-4 border-b border-gray-100 flex items-center gap-3"
          >
            <div
              class="h-8 w-8 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center font-bold text-sm"
            >
              4
            </div>
            <h2 class="text-lg font-bold text-gray-800">Antrian Ruangan</h2>
          </div>

          <div class="p-6 md:p-8">
            <div
              v-if="
                !formData.antrianRuangan || formData.antrianRuangan.length === 0
              "
              class="text-center py-8 text-gray-500 italic border border-gray-200 rounded-xl bg-gray-50/50"
            >
              ( Tidak Ada Data Antrian )
            </div>
            <div v-else>
              <div
                v-for="(row, idx) in formData.antrianRuangan"
                :key="idx"
                class="border border-gray-200 rounded-xl p-6 mb-4 last:mb-0"
              >
                <div class="flex justify-between items-center mb-6">
                  <div class="flex items-center gap-3">
                    <div
                      class="h-6 w-6 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center font-bold text-xs"
                    >
                      {{ idx + 1 }}
                    </div>
                    <h3 class="text-base font-bold text-sky-800">
                      Data Antrian
                    </h3>
                  </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div class="flex flex-col gap-1.5">
                    <label
                      class="text-xs font-bold text-gray-600 uppercase tracking-wide"
                      >Tanggal</label
                    >
                    <input
                      type="text"
                      :value="row.tanggal"
                      disabled
                      class="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-gray-50"
                    />
                  </div>
                  <div class="flex flex-col gap-1.5">
                    <label
                      class="text-xs font-bold text-gray-600 uppercase tracking-wide"
                      >Nama Pasien</label
                    >
                    <input
                      type="text"
                      :value="row.nama"
                      disabled
                      class="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-gray-50"
                    />
                  </div>
                  <div class="flex flex-col gap-1.5">
                    <label
                      class="text-xs font-bold text-gray-600 uppercase tracking-wide"
                      >Antri Ruang</label
                    >
                    <input
                      type="text"
                      :value="row.antriRuang"
                      disabled
                      class="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-gray-50"
                    />
                  </div>
                  <div class="flex flex-col gap-1.5">
                    <label
                      class="text-xs font-bold text-gray-600 uppercase tracking-wide"
                      >Nomor Antrian</label
                    >
                    <input
                      type="text"
                      :value="row.nomorAntrian"
                      disabled
                      class="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-gray-50 font-bold text-blue-700"
                    />
                  </div>
                  <div class="flex flex-col gap-1.5">
                    <label
                      class="text-xs font-bold text-gray-600 uppercase tracking-wide"
                      >Perawat Penerima</label
                    >
                    <input
                      type="text"
                      :value="row.perawat"
                      disabled
                      class="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-gray-50"
                    />
                  </div>
                  <div class="flex flex-col gap-1.5">
                    <label
                      class="text-xs font-bold text-gray-600 uppercase tracking-wide"
                      >Petugas</label
                    >
                    <input
                      type="text"
                      :value="row.petugas"
                      disabled
                      class="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-gray-50"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          class="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-y-auto mt-6"
        >
          <div
            class="bg-sky-50/50 px-6 py-4 border-b border-gray-100 flex items-center gap-3"
          >
            <div
              class="h-8 w-8 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center font-bold text-sm"
            >
              5
            </div>
            <h2 class="text-lg font-bold text-gray-800">
              Pernyataan & Tanda Tangan
            </h2>
          </div>

          <div class="p-6 md:p-8">
            <div class="flex justify-end mb-6">
              <p class="text-sm text-gray-600">
                Parakan,
                <span class="font-bold text-gray-900">{{ currentDate }}</span>
              </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div class="flex flex-col items-center gap-2">
                <span class="text-sm font-bold text-gray-800">Saksi</span>
                <div
                  class="w-full h-32 md:h-40 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center bg-gray-50/50 p-2"
                >
                  <img
                    v-if="formData.tandaTangan?.saksi"
                    :src="formData.tandaTangan.saksi"
                    class="max-h-full max-w-full object-contain"
                  />
                  <span v-else class="text-gray-400 text-sm italic"
                    >( Belum ada tanda tangan )</span
                  >
                </div>
                <span
                  class="text-sm font-bold text-gray-800 uppercase mt-2 border-b border-gray-300 min-w-[150px] text-center pb-1"
                >
                  {{ formData.namaSaksi || "...................." }}
                </span>
              </div>

              <div class="flex flex-col items-center gap-2">
                <span class="text-sm font-bold text-gray-800"
                  >Pemberi Informasi</span
                >
                <div
                  class="w-full h-32 md:h-40 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center bg-gray-50/50 p-2"
                >
                  <img
                    v-if="formData.tandaTangan?.pemberiInformasi"
                    :src="formData.tandaTangan.pemberiInformasi"
                    class="max-h-full max-w-full object-contain"
                  />
                  <span v-else class="text-gray-400 text-sm italic"
                    >( Belum ada tanda tangan )</span
                  >
                </div>
                <span
                  class="text-sm font-bold text-gray-800 uppercase mt-2 border-b border-gray-300 min-w-[150px] text-center pb-1"
                >
                  {{ formData.pemberiInformasi || "...................." }}
                </span>
              </div>

              <div class="flex flex-col items-center gap-2">
                <span class="text-sm font-bold text-gray-800"
                  >Yang Membuat Pernyataan</span
                >
                <div
                  class="w-full h-32 md:h-40 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center bg-gray-50/50 p-2"
                >
                  <img
                    v-if="formData.tandaTangan?.pasien"
                    :src="formData.tandaTangan.pasien"
                    class="max-h-full max-w-full object-contain"
                  />
                  <span v-else class="text-gray-400 text-sm italic"
                    >( Belum ada tanda tangan )</span
                  >
                </div>
                <span
                  class="text-sm font-bold text-gray-800 uppercase mt-2 border-b border-gray-300 min-w-[150px] text-center pb-1"
                >
                  {{
                    formData.penanggungJawab?.nama ||
                    formData.namaPasien ||
                    "...................."
                  }}
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>

  <div style="display: none">
    <PrintPage id="singdiprint" :data="formData" :logoPath="logo" />
  </div>
</template>

<script>
import PrintPage from "./PrintPage.vue";
import apiService from "../services/apiService";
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
    desc: "Memiliki kartu peserta BPJS Non PBI, golongan/kelas II dan menghendaki untuk naik ke kelas 1, bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja, dan bersedia membayar selisih tarif INA-CBGs pada kelas rawat inap kelas I dengan tarif INA CBGs pada kelas rawat inap kelas II.",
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

export default {
  name: "HomePage",
  components: { PrintPage },
  // Inject config yang berasal dari props App.vue
  inject: {
    config: {
      default: () => ({}),
    },
  },
  data() {
    return {
      logo,
      financingOptions,
      printObj: {
        id: "singdiprint",
        beforeOpenCallback(vue) {
          console.log("sebelum kebuka");
        },
        openCallback(vue) {
          console.log("kebuka");
        },
        closeCallback(vue) {
          console.log("tertutup");
        },
      },
      apiData: null,
      isLoading: false,
    };
  },
  async mounted() {
    // Jalankan fetch jika data lengkap bawaan (berupa objek form jadi) tidak dikirim oleh parent
    if (!this.loadConfig?.data) {
      // Pembacaan noReg disesuaikan dengan skema config window yang baru (.dataPasien langsung)
      let noReg =
        this.loadConfig?.dataPasien?.noReg ||
        window.SuratPernyataanRIWidgetConfig?.dataPasien?.noReg;

      if (!noReg) {
        const urlParams = new URLSearchParams(window.location.search);
        noReg = urlParams.get("reg") || this.$route?.query?.reg;
      }

      if (noReg) {
        await this.fetchDataPasien(noReg);
      } else {
        console.warn("⚠️ [Widget] Parameter noReg tidak ditemukan.");
      }
    }
  },
  methods: {
    async fetchDataPasien(noReg) {
      this.isLoading = true;
      try {
        console.log("⏳ [Widget] Mengambil data pasien dengan noReg:", noReg);
        const response = await apiService.getPasien(noReg);

        console.log("✅ [Widget] Respons dari API:", response.data);

        if (response.data && response.data.success && response.data.data) {
          const data = response.data.data;
          console.log("🔄 [Widget] Mapping data ke form...");

          this.apiData = {
            namaPasien: data.vc_nama_p || "",
            noKtp: data.vc_no_ktp || "",
            noRm: data.vc_no_rm || "",
            kd_jns_rm: data.kd_jns_rm || "",
            noReg: data.vc_no_reg || "",
            alamat: data.vc_alamat || "",
            desa: data.vc_kelurahan || "",
            kecamatan: data.vc_kecamatan || "",
            kabupaten: data.vc_kota || "",
            provinsi: data.vc_propinsi || "",
            tanggalLahir: data.dt_tgl_lhr ? data.dt_tgl_lhr.split("T")[0] : "",
            ruangRawatInap: data.Ruang || "",
            penanggungJawab: {
              nama: data.vc_n_wali || "",
              noKtp: data.vc_no_ktp_w || "",
              alamat: data.vc_alamat_w || "",
              hubungan: data.vc_hubungan || "",
            },
            dataPernyataan: {
              pernyataan: data.dataPernyataan?.pernyataan || [],
              opsi3Golongan: data.dataPernyataan?.opsi3Golongan || "",
              opsi3Kelas: data.dataPernyataan?.opsi3Kelas || "",
              opsi11Golongan: data.dataPernyataan?.opsi11Golongan || "",
            },
            tandaTangan: {
              pemberiInformasi:
                data.tandaTanganPernyataan?.pemberiInformasi ||
                data.tandaTangan?.pemberiInformasi ||
                "",
              saksi:
                data.tandaTanganPernyataan?.saksi ||
                data.tandaTangan?.saksi ||
                "",
              pasien:
                data.tandaTanganPernyataan?.pasien ||
                data.tandaTangan?.pasien ||
                "",
            },
            namaSaksi: data.namaSaksiPR || "",
            pemberiInformasi: data.namaPemberiInformasiPR || "",
            antrianRuangan: (data.antrianRuangan || []).map((item) => ({
              tanggal: item.tanggal || "",
              nama: item.nama || "",
              antriRuang: item.antriRuang || "",
              nomorAntrian: item.nomorAntrian || "",
              perawat: item.perawat || "",
              petugas: item.petugas || "",
            })),
            logo: "",
          };
          console.log(
            "✨ [Widget] Data berhasil di-set ke apiData",
            this.apiData,
          );
        } else {
          console.warn(
            "⚠️ [Widget] Respons API tidak sukses atau data kosong.",
          );
        }
      } catch (error) {
        console.error("❌ [Widget] Gagal memuat data dari API", error);
      } finally {
        this.isLoading = false;
      }
    },
  },
  computed: {
    loadConfig() {
      return this.config || window.SuratPernyataanRIWidgetConfig || {};
    },
    formData() {
      // Jika parent mengirim data object lengkap langsung dimasukkan, jika tidak gunakan hasil hit API
      const data = this.loadConfig?.data || this.apiData || {};

      if (data.tandaTanganPernyataan && !data.tandaTangan) {
        data.tandaTangan = data.tandaTanganPernyataan;
      }

      if (data.tandaTangan) {
        ["pemberiInformasi", "saksi", "pasien"].forEach((key) => {
          let url = data.tandaTangan[key];
          if (url && typeof url === "string") {
            if (url.startsWith("//")) {
              const protocol =
                window.location.protocol === "file:"
                  ? "http:"
                  : window.location.protocol;
              data.tandaTangan[key] = protocol + url;
            } else if (!url.startsWith("http") && !url.startsWith("data:")) {
              data.tandaTangan[key] = "http://" + url;
            }
          }
        });
      }

      return data;
    },
    alamatLengkapPasien() {
      const parts = [
        this.formData.alamat,
        this.formData.desa,
        this.formData.kecamatan,
        this.formData.kabupaten,
        this.formData.provinsi,
      ];
      return parts.filter((part) => part && part.trim() !== "").join(", ");
    },
    currentDate() {
      const date = new Date();
      const options = { day: "numeric", month: "long", year: "numeric" };
      return date.toLocaleDateString("id-ID", options);
    },
  },
};
</script>

<style>
.root {
  width: 100%;
  height: 100%;
  max-height: 100vh; /* Agar tidak melebihi wadah parent, tapi tetap ada batas saat standalone */
  padding: 15px;
  box-sizing: border-box;
  background-color: #fff;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.header {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.container_konten {
  flex: 1;
  min-height: 0;
  border: 1px solid #000;
  padding: 15px;
  box-sizing: border-box;
  overflow: auto;
}

.btn_print {
  display: flex;
  gap: 15px;
  align-items: center;
  background-color: #334b4a;
  border: none;
  border-radius: 5px;
  padding: 7px 15px;
  box-sizing: border-box;
  font-weight: bold;
  color: #fff;
  margin-left: auto;
}
</style>
