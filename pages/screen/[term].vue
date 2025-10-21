<script setup lang="ts">
const route = useRoute()
const term = computed(() => decodeURIComponent(String(route.params.term || '')))
const { data } = await useAsyncData('screen-list', () => queryContent('/laptops').where({ 'screenInches': term.value }).find())
</script>

<template>
  <div>
    <h1>Laptops por Tamaño de Pantalla (cm): { '{ term }' }</h1>
    <LaptopCard v-for="d in data" :key="d._id" :doc="d" />
    <p v-if="!data || data.length === 0">No se encontraron equipos para este criterio.</p>
  </div>
</template>