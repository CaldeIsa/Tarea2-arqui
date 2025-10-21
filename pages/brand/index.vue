<script setup lang="ts">
const { data } = await useAsyncData('brand-index', () =>
  queryContent('/laptops').only(['brand']).find()
)
const values = computed(() => Array.from(new Set(
  (data.value || []).map((d:any) => d['brand']).filter(Boolean)
)).sort())
</script>

<template>
  <div>
    <h1>Índice por Marca</h1>
    <ul>
      <li v-for="v in values" :key="String(v)">
        <NuxtLink :to="`/brand/${encodeURIComponent(String(v))}`">{{ v }}</NuxtLink>
      </li>
    </ul>
  </div>
</template>