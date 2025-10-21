<script setup lang="ts">
const route = useRoute()
const slug = computed(() => {
  const s = route.params.slug
  return Array.isArray(s) ? s.join('/') : String(s || '')
})
</script>

<template>
  <article>
    <ContentDoc :path="`/laptops/${slug}`" :surround="false">
      <template #not-found>
        <p>Documento no encontrado. Revisa el slug: <code>{{ slug }}</code></p>
      </template>
    </ContentDoc>
  </article>
</template>