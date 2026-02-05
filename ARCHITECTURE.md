# 🏗️ Arquitectura y Flujo de Deploy

## 📊 Arquitectura General

```
┌──────────────────────────────────────────────────────────────┐
│                        CLIENTE (Browser)                      │
│                                                                │
│        📱 React App (TypeScript + Tailwind + Vite)           │
│              VITE_API_URL env var                             │
└─────────────────┬──────────────────────────────────────────────┘
                  │ HTTPS
                  │ /api/...
                  ↓
┌──────────────────────────────────────────────────────────────┐
│                    🌐 VERCEL CDN GLOBAL                       │
│                                                                │
│    Distribuido en +30 data centers globales                  │
│    Auto-deploy desde GitHub en cada push                     │
│    Production: https://tu-proyecto.vercel.app               │
└──────────────────────────────────────────────────────────────┘
                  │ HTTPS
                  │ https://tu-backend.onrender.com
                  ↓
┌──────────────────────────────────────────────────────────────┐
│                    🚀 RENDER (Backend)                        │
│                                                                │
│    NestJS Application (TypeScript)                           │
│    Prisma ORM (type-safe)                                    │
│    JWT Authentication                                         │
│    CORS dinámico por env vars                                │
│                                                                │
│    Production: https://tu-backend.onrender.com              │
└────────────────┬────────────────────────────────────────────────┘
                 │ PostgreSQL SSL
                 │ DATABASE_URL env var
                 ↓
┌──────────────────────────────────────────────────────────────┐
│               🗄️  SUPABASE PostgreSQL                         │
│                                                                │
│    Base de datos PostgreSQL real                             │
│    500 MB gratis                                              │
│    Backups automáticos                                        │
│    Dashboard web integrado                                    │
│    SSL/TLS incluido                                           │
└──────────────────────────────────────────────────────────────┘
```

---

## 🔄 Flujo de Desarrollo

```
┌─────────────────┐
│  LOCAL MACHINE  │
│                 │
│ 💻 Code changes │
│ 📝 test locally │
│ ✅ commit       │
│                 │
└────────┬────────┘
         │
         │ git push origin main
         │
         ↓
┌──────────────────┐
│    GITHUB        │
│                  │
│ 📦 Repositorio   │
│    central       │
│                  │
└────┬──────┬──────┘
     │      │
     │      │ Webhook
     │      │ "Push to main"
     │      │
     │      ├─────────────────────┐
     │      │                     │
     ↓      ↓                     ↓
┌─────────┐ ┌──────────────┐  ┌─────────┐
│ RENDER  │ │   VERCEL     │  │ Others  │
│ Backend │ │   Frontend   │  │         │
│ Deploy  │ │   Deploy     │  │         │
└─────────┘ └──────────────┘  └─────────┘
     │            │
     │ Build      │ Build
     │ & Test     │ & Test
     │ & Deploy   │ & Deploy
     │            │
     ↓            ↓
  LIVE! 🎉      LIVE! 🎉
```

---

## 🌍 Ambiente por Etapa

### 1️⃣ DESARROLLO

```
┌─────────────────────────────────────┐
│         Tu Computadora Local        │
│                                     │
│  Frontend:                          │
│  http://localhost:5173              │
│  VITE_API_URL=http://localhost:3000 │
│                                     │
│  Backend:                           │
│  http://localhost:3000              │
│  DATABASE_URL=localhost:5432        │
│  JWT_SECRET=any-string              │
│                                     │
│  Database:                          │
│  PostgreSQL local (docker/dev)      │
│                                     │
│  ↓                                  │
│  pnpm run dev (frontend)            │
│  pnpm run start:dev (backend)       │
│                                     │
└─────────────────────────────────────┘
```

### 2️⃣ STAGING (Opcional - No usamos aquí)

```
Similar a producción pero con datos de prueba
```

### 3️⃣ PRODUCCIÓN

```
┌──────────────────────────────────────────┐
│           FRONTEND (Vercel)              │
│  https://inventario-venta.vercel.app    │
│                                          │
│  VITE_API_URL=https://tu-backend.onrender.com
│                                          │
│  + SSG / Static Assets                  │
│  + CDN Global                           │
│  + Auto-deploy                          │
│  + SSL automático                       │
│                                          │
└────────────┬─────────────────────────────┘
             │ HTTPS
             ↓
┌──────────────────────────────────────────┐
│           BACKEND (Render)               │
│  https://inventario-venta.onrender.com  │
│                                          │
│  NODE_ENV=production                    │
│  PORT=3000                              │
│  JWT_SECRET=[strong-key]                │
│  FRONTEND_URL=https://...vercel.app     │
│                                          │
│  + NestJS                               │
│  + Prisma                               │
│  + Auto-deploy                          │
│  + SSL automático                       │
│                                          │
└────────────┬─────────────────────────────┘
             │ PostgreSQL SSL
             ↓
┌──────────────────────────────────────────┐
│       DATABASE (Supabase PostgreSQL)     │
│  aws-0-[region].pooler.supabase.com     │
│                                          │
│  DATABASE_URL=[connection-string]       │
│  NODE_ENV=production                    │
│                                          │
│  + PostgreSQL 15+                       │
│  + 500 MB storage                       │
│  + Backups automáticos                  │
│  + SSL/TLS                              │
│  + Dashboard web                        │
│                                          │
└──────────────────────────────────────────┘
```

---

## 🔐 Seguridad - Flujo de Variables

```
┌─────────────────────────────────────────────────────────┐
│                    SECRETOS                             │
│                                                         │
│  JWT_SECRET         ← NUNCA en GitHub (solo en .env)   │
│  DATABASE_URL       ← NUNCA en GitHub (solo en .env)   │
│  API_KEYS           ← NUNCA en GitHub                  │
│                                                         │
│  ✓ En Render env vars (server-side seguro)             │
│  ✓ En Vercel env vars (build-time)                     │
│  ✗ Nunca en código                                     │
│  ✗ Nunca en GitHub                                     │
│  ✗ Nunca en comments                                   │
│                                                         │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                  PÚBLICAS (OK en GitHub)                │
│                                                         │
│  VITE_API_URL       ← Visible en bundle (¡es normal!)  │
│  API endpoints      ← Públicos (cliente los llamar)    │
│  Versiones          ← Públicas                         │
│                                                         │
│  ✓ En .env.example (SIN valores reales)                │
│  ✓ En GitHub (sin información sensible)                │
│  ✓ En bundle frontend (es cliente-side)                │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## 📊 Pipeline de Datos

```
Usuario en Frontend
       │
       ↓
React Form
       │
       ↓
axios.post("/api/products", data)
       │
       ↓ HTTPS
┌──────────────────────┐
│  Vercel (Frontend)   │
│  Se ejecutó la req   │
└──────────────────────┘
       │
       ↓ HTTPS
┌──────────────────────┐
│  Render (Backend)    │
│  - Recibe request    │
│  - Valida datos      │
│  - Verifica JWT      │
│  - Procesa lógica    │
└──────────┬───────────┘
           │
           ↓ PostgreSQL SSL
┌──────────────────────┐
│ Supabase (Database)  │
│ - INSERT product    │
│ - Retorna ID        │
└──────────┬───────────┘
           │
           ↓
Render retorna JSON
           │
           ↓ HTTPS
Frontend recibe respuesta
           │
           ↓
Actualiza UI con nuevo producto
           │
           ↓
✅ Usuario ve el cambio
```

---

## 🔄 Deployment Workflow

```
Día a día:

1️⃣ Escribir código
   └─ git add .
   └─ git commit -m "feature: ..."
   └─ git push origin main

2️⃣ GitHub recibe push
   └─ Dispara webhooks

3️⃣ Render recibe notificación
   └─ git pull
   └─ npm ci (install dependencies)
   └─ npm run build
   └─ npm run start:prod
   └─ Health check (/api)
   └─ ✅ Backend LIVE

4️⃣ Vercel recibe notificación
   └─ git pull
   └─ npm ci
   └─ npm run build
   └─ Deploy a CDN
   └─ ✅ Frontend LIVE

5️⃣ Database (Supabase)
   └─ Prisma automáticamente migra si hay schema changes
   └─ ✅ Database MIGRATED

6️⃣ Ambos ambientes actualizados
   └─ Todo en sync
   └─ Usuarios ven cambios en ~5 min
```

---

## 🎯 URLs Finales

```
Frontend:     https://tu-proyecto.vercel.app
Backend:      https://tu-proyecto.onrender.com
Database:     Supabase (no accesible directamente - solo Backend)

Ejemplo real:
Frontend:     https://inventario-venta.vercel.app
Backend:      https://inventario-venta-backend.onrender.com
Database:     supabase.com (dashboard privado)
```

---

## ⚡ Performance Esperado

```
Frontend (Vercel)
  ✅ Time to First Byte: <100ms (CDN global)
  ✅ Lighthouse Score: 90+
  ✅ Cache inteligente (1 año para assets)

Backend (Render Free)
  ⚠️ First request: 30-60s (spin up)
  ✅ Requests subsecuentes: 50-200ms
  ✅ Conexión DB: 20-50ms
  ✅ Query simple: 5-10ms

Database (Supabase)
  ✅ Query simple: 5-10ms
  ✅ Query compleja: 50-100ms
  ✅ Backup automático: cada hora

Latencia total end-to-end:
  Desarrollo:  50-100ms
  Producción:  100-300ms (primer request) / 50-150ms (subsecuentes)
```

---

## 🚨 Error Handling

```
Si Cliente no puede conectar a Backend:
  1. Browser console → Network tab
  2. Ver error CORS (verify FRONTEND_URL)
  3. Ver error conexión (verify backend está UP)
  4. Render logs: "error" | head -20

Si Backend no puede conectar a DB:
  1. Render logs: "connection" | head -20
  2. Verificar DATABASE_URL (¿tiene SSL?)
  3. Verificar Supabase dashboard (¿activo?)
  4. SSH en Render: psql $DATABASE_URL

Si migraciones fallan:
  1. Render logs: "migrat" | head -20
  2. SSH en Render: pnpm exec prisma db push
  3. Si necesario: pnpm exec prisma migrate resolve
```

---

**Conclusión:** Arquitectura simple, sólida, y 100% profesional. ✅
