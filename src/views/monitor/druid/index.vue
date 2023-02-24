<template>
  <i-frame :src="state.url"></i-frame>
</template>

<script lang="ts" setup>
import IFrame from '@/components/iframe/index.vue';

const env = import.meta.env.VITE_APP_BASE_API;
const state = {
  url: `${env}/druid/login.html`,
};
</script>

<style scoped>

</style>
