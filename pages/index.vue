<script setup lang="ts">
const { data } = await useAsyncData('all', () => queryContent('/laptops').find())
</script>

<template>
  <div>
    <h1>Catálogo de Laptops</h1>
    <p>Explora por categoría usando el menú superior o navega todos los equipos:</p>
    <LaptopCard v-for="d in data" :key="d._id" :doc="d" />
  </div>
</template>