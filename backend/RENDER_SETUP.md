# 🚀 Render Deployment Guide

## Archivo render.yaml explicado

Este archivo configura automáticamente el deploy en Render:

```yaml
services:
  - type: web
    name: inventario-venta-backend
    env: node
    plan: free
    buildCommand: cd backend && pnpm install && pnpm run build
    startCommand: cd backend && pnpm run start:prod
```

### Cómo usarlo:

1. **Subir a GitHub** (incluyendo `render.yaml` en la raíz)
2. **En Render**: New → Web Service → Conectar GitHub
3. **Seleccionar repo** y branch `main`
4. **Render lee `render.yaml`** automáticamente
5. **Configurar las env vars** en el dashboard

## Environment Variables en Render

```
DATABASE_URL=postgresql://...
JWT_SECRET=abc123...
NODE_ENV=production
FRONTEND_URL=https://tu-vercel-app.vercel.app
```

## Health Check

Render puede chequear si tu app está viva:

- Tu backend responde en: `GET /api`
- Render espera un status code 200

## Logs

```
Dashboard → Logs → Tail Logs
```

Ver logs en tiempo real del deploy.

## Auto-Deploy

Cada vez que hagas push a `main`:

1. GitHub notifica a Render
2. Render hace pull
3. Lee `render.yaml`
4. Corre `buildCommand`
5. Corre `startCommand`
6. 🎉 Deployed

---

**Nota:** El plan free tiene limitaciones:

- Duerme después de 15 min sin requests
- Primer request tarda 30 seg (es normal)
- Ideal para MVP y aprendizaje
