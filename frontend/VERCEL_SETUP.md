# 🎨 Vercel Deployment Guide

## Archivo vercel.json explicado

```json
{
  "buildCommand": "pnpm run build",
  "devCommand": "pnpm run dev",
  "installCommand": "pnpm install",
  "framework": "vite",
  "outputDirectory": "dist"
}
```

## Cómo usarlo:

1. **Subir a GitHub** (incluyendo `vercel.json` en `/frontend`)
2. **En Vercel**: New Project → Conectar GitHub
3. **Seleccionar repo** y root directory: `./frontend`
4. **Vercel lee `vercel.json`** automáticamente
5. **Agregar env vars** en Settings

## Environment Variables en Vercel

Ir a **Settings → Environment Variables**:

```
VITE_API_URL = https://inventario-venta-backend.onrender.com
```

### Importante:
- Las variables con prefijo `VITE_` son accesibles en el cliente
- Se reemplazan en tiempo de build
- Si cambias la URL del backend, debes re-deploy

## Root Directory Setup

En Vercel, asegúrate de:

1. Settings → General → Root Directory: `./frontend`
2. Vercel buscará `package.json` en `frontend/`
3. Ejecutará comandos desde ahí

## Auto-Deploy

Cada push a `main` trigger un deploy:
1. GitHub notifica a Vercel
2. Vercel hace pull
3. Lee `vercel.json`
4. Corre `buildCommand`
5. Publica en CDN global
6. 🎉 Deployed

## Deployment Previews

Cada PR crea un preview:
- `https://inventario-venta-preview-hash.vercel.app`
- Perfecto para testing antes de merge

## Logs & Analytics

```
Dashboard → Deployments → [Click en deployment]
```

Ver:
- Build logs
- Runtime logs
- Performance analytics

## Domain Setup (Opcional)

Ir a **Settings → Domains**:
- Agregar tu dominio custom
- Configurar DNS
- (Gratis con Vercel)

---

**Nota:** 
- Vercel es extremadamente rápido
- CDN global automático
- Muy estable y profesional
