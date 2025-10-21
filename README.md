# Catálogo Nuxt de Laptops

Generado automáticamente el 2025-10-21 desde `Laptops.csv`.

## Requisitos
- Node.js 18+ y npm
- Nuxt 3
- @nuxt/content

## Instalación
```bash
npm i
```

## Modo desarrollo
```bash
npm run dev
```

## Generar sitio estático (para Netlify)
```bash
npm run generate
```
El sitio generado quedará en `.output/public`. En Netlify, configure:
- **Build command:** `npm run generate`
- **Publish directory:** `.output/public`

## Estructura
- `content/laptops/*.md`: fichas de cada equipo (Markdown con front matter YAML)
- `pages/brand, /os, /screen, /cpu`: navegación por categorías
- `pages/laptops/[...slug].vue`: render de cada ficha

## Campos en front matter
```yaml
title: "Marca Modelo"
brand: "HP"
model: "15s-fq5007TU"
processor: "Core i3"
os: "Windows 11 Home"
screenInches: 39.62
ramGB: 8
storageMB: 512
touch: "No"
priceUSD: 467.88
slug: "hp-15s-fq5007tu-core-i3"
```

## Nota para Node.js 22+
Este proyecto está configurado para usar **SQLite nativa de Node 22** con `@nuxt/content`:
```ts
// nuxt.config.ts
content: { experimental: { sqliteConnector: 'native', nativeSqlite: true } }
```
Si en desarrollo te pide instalar `better-sqlite3`, puedes responder **No**; con Node 22+ se usará `node:sqlite`.
