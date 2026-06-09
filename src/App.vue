<template>
  <div class="nama-widget">
    <router-view />
  </div>
</template>

<script>
import { computed } from "vue";

export default {
  name: "NamaWidget",
  // 1. Deklarasikan prop 'config' untuk menangkap data dari main.js
  props: {
    config: {
      type: Object,
      default: () => ({
        dataPasien: {},
        dataUser: {},
      }),
    },
  },
  // 2. Gunakan provide untuk meneruskan config ke seluruh child component (Pages/Components)
  provide() {
    return {
      config: this.config,
    };
  },
};
</script>
