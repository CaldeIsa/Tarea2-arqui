<template>
  <div>
    <header class="p-4 bg-gray-100 border-b">
      <nav class="flex gap-4 text-sm">
        <NuxtLink to="/">Inicio</NuxtLink>
        <NuxtLink to="/brand">Por Marca</NuxtLink>
        <NuxtLink to="/os">Por Sistema Operativo</NuxtLink>
        <NuxtLink to="/screen">Por Tamaño de Pantalla</NuxtLink>
        <NuxtLink to="/cpu">Por Procesador</NuxtLink>
      </nav>
    </header>
    <main class="p-6">
      <NuxtPage />
    </main>
  </div>
</template>

<style>
:root { font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial; }
a { text-decoration: none; }
nav a.router-link-active { font-weight: 700; }
table { width: 100%; border-collapse: collapse; }
td, th { border: 1px solid #ddd; padding: 6px; }
</style>