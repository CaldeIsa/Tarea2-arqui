<template>
  <article class="border rounded p-4 mb-3">
    <h3 class="m-0">
      <NuxtLink :to="`/laptops/${doc.slug}`">{{ doc.title }}</NuxtLink>
    </h3>
    <p class="text-sm text-gray-600 m-0">{{ doc.brand }} • {{ doc.processor }} • {{ doc.os }}</p>
    <p v-if="doc.priceUSD" class="m-0">Precio aprox.: ${{ doc.priceUSD }}</p>
  </article>
</template>

<script setup lang="ts">
defineProps<{ doc: any }>()
</script>