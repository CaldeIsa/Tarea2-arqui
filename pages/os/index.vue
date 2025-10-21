<script setup lang="ts">
const { data } = await useAsyncData('os-index', () =>
  queryContent('/laptops').only(['os']).find()
)
const values = computed(() => Array.from(new Set(
  (data.value || []).map((d:any) => d['os']).filter(Boolean)
)).sort())
</script>

<template>
  <div>
    <h1>Índice por Sistema Operativo</h1>
    <ul>
      <li v-for="v in values" :key="String(v)">
        <NuxtLink :to="`/os/` + encodeURIComponent(String(v))">{{ v }}</NuxtLink>
      </li>
    </ul>
  </div>
</template>