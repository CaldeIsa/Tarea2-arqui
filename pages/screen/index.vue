<script setup lang="ts">
const { data } = await useAsyncData('screen-index', () =>
  queryContent('/laptops').only(['screenInches']).find()
)
const values = computed(() => Array.from(new Set(
  (data.value || []).map((d:any) => d['screenInches']).filter(Boolean)
)).sort())
</script>

<template>
  <div>
    <h1>Índice por Tamaño de Pantalla (cm)</h1>
    <ul>
      <li v-for="v in values" :key="String(v)">
        <NuxtLink :to="`/screen/` + encodeURIComponent(String(v))">{{ v }}</NuxtLink>
      </li>
    </ul>
  </div>
</template>