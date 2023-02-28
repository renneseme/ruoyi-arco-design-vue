<template>
  <div class="container">
    <!--面包屑-->
    <Breadcrumb :items="['menu.monitor', 'menu.monitor.druid']"></Breadcrumb>

    <i-frame :src="state.url"></i-frame>

  </div>
</template>

<script lang="ts" setup>
import IFrame from '@/components/iframe/index.vue';

const env = import.meta.env.VITE_APP_BASE_API;
const state = {
  url: `${env}/druid/login.html`,
};
</script>

<style scoped>
.container {
  padding: 0 20px 20px 20px;
}
</style>
