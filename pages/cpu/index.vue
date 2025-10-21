<script setup lang="ts">
const { data } = await useAsyncData('cpu-index', () =>
  queryContent('/laptops').only(['processor']).find()
)
const values = computed(() => Array.from(new Set(
  (data.value || []).map((d:any) => d['processor']).filter(Boolean)
)).sort())
</script>

<template>
  <div>
    <h1>Índice por Procesador</h1>
    <ul>
      <li v-for="v in values" :key="String(v)">
        <NuxtLink :to="`/cpu/` + encodeURIComponent(String(v))">{{ v }}</NuxtLink>
      </li>
    </ul>
  </div>
</template>