# 🚀 Guía de Deploy - Inventario & Venta

## 📊 Arquitectura Final

```
┌─────────────────────┐
│  Frontend (Vercel)  │
│  React + Vite       │
└──────────┬──────────┘
           │ HTTPS
           ↓
┌─────────────────────┐
│ Backend (Render)    │
│ NestJS + Prisma     │
└──────────┬──────────┘
           │ SSL
           ↓
┌─────────────────────┐
│ Database (Supabase) │
│ PostgreSQL          │
└─────────────────────┘
```

---

## 🗄️ 1. SUPABASE - Base de Datos

### ✅ Pasos:

1. **Ir a** [supabase.com](https://supabase.com)
2. **Sign up** (gratis)
3. **Crear proyecto** nuevo
4. En el panel, ir a **Settings → Database**
5. **Copiar** la `Connection String` (PostgreSQL)

### 📝 Connection String será así:
```
postgresql://postgres.[project-id]:[password]@aws-0-[region].pooler.supabase.com:6543/postgres?sslmode=require
```

### 💾 Guardar en un lugar seguro (la usaremos después)

---

## 🎨 2. BACKEND - Configurar para Deploy

### ✅ Pasos:

1. **Crear archivo `.env.production`** en `/backend`:
```env
DATABASE_URL=postgresql://postgres.[project-id]:[password]@aws-0-[region].pooler.supabase.com:6543/postgres?sslmode=require
JWT_SECRET=your-super-secret-key-min-32-characters
PORT=3000
NODE_ENV=production
FRONTEND_URL=https://tu-dominio-vercel.vercel.app
```

2. **Verificar archivo `.env.example`**:
```bash
cat backend/.env.example
```

3. **Ejecutar migraciones localmente** (para probar):
```bash
cd backend
pnpm install
pnpm exec prisma migrate deploy
```

---

## ⚙️ 3. RENDER - Hosting Backend

### ✅ Pasos:

1. **Ir a** [render.com](https://render.com)
2. **Sign up** (con GitHub es más fácil)
3. **New → Web Service**
4. **Conectar tu repositorio GitHub**
5. **Configurar settings:**

| Setting | Valor |
|---------|-------|
| **Name** | inventario-venta-backend |
| **Runtime** | Node |
| **Region** | Choose Free |
| **Branch** | main |
| **Build Command** | `cd backend && pnpm install && pnpm run build` |
| **Start Command** | `cd backend && pnpm run start:prod` |
| **Plan** | Free |

### 🔑 Agregar Environment Variables:

1. Ir a **Environment** en el dashboard de Render
2. Agregar variables:

```
DATABASE_URL = [Tu Connection String de Supabase]
JWT_SECRET = [Genera uno fuerte - mínimo 32 caracteres]
NODE_ENV = production
FRONTEND_URL = [Tu URL de Vercel - la configuraremos después]
```

### ✅ Deploy:
- Click en **Deploy**
- Esperar a que compile (3-5 min)
- Tu backend estará en: `https://inventario-venta-backend.onrender.com`

---

## 🎨 4. FRONTEND - Configurar para Vercel

### ✅ Pasos:

1. **Ir a** [vercel.com](https://vercel.com)
2. **Sign up** (con GitHub es más fácil)
3. **New Project → Conectar repositorio GitHub**
4. **Seleccionar el repositorio** `inventario_venta`
5. **Configurar:**

| Setting | Valor |
|---------|-------|
| **Framework** | Vite |
| **Build Command** | `pnpm run build` |
| **Output Directory** | dist |
| **Install Command** | `pnpm install` |

### 🔑 Environment Variables:

1. Ir a **Settings → Environment Variables**
2. Agregar:

```
VITE_API_URL = https://inventario-venta-backend.onrender.com
```

### ✅ Deploy:
- Click en **Deploy**
- Vercel automáticamente desplegará desde GitHub
- Tu frontend estará en: `https://tu-proyecto.vercel.app`

---

## 🔗 5. Conectar Todo

### Backend + Supabase ✅

Ya está configurado con la `DATABASE_URL` en Render.

### Frontend + Backend ✅

Ya está configurado con `VITE_API_URL` en Vercel.

### Actualizar CORS en Backend

En `src/main.ts` ya está configurado para aceptar:
- `http://localhost:5173` (desarrollo)
- `http://localhost:3000` (desarrollo)
- `process.env.FRONTEND_URL` (producción)

---

## 📱 6. Verificación de Deploy

### ✅ Probar Backend:
```bash
curl https://inventario-venta-backend.onrender.com/api/products
```

Deberías ver una respuesta JSON (o error de autenticación si lo requiere).

### ✅ Probar Frontend:
- Abre `https://tu-proyecto.vercel.app`
- Verifica en **DevTools → Network** que las llamadas al API van a Render

---

## 🔄 7. Workflow de Desarrollo

### Para hacer cambios:

1. **Desarrollo local:**
```bash
# Backend
cd backend
pnpm install
pnpm run start:dev

# Frontend (en otra terminal)
cd frontend
pnpm install
pnpm run dev
```

2. **Commit y push a GitHub:**
```bash
git add .
git commit -m "Descripción del cambio"
git push origin main
```

3. **Deploy automático:**
- Render: Auto-despliega cuando hace push a `main`
- Vercel: Auto-despliega cuando hace push a `main`

---

## ⚠️ 8. Troubleshooting

### Backend no conecta a DB
- ✅ Verificar `DATABASE_URL` en Render env vars
- ✅ Verificar que Supabase está activo
- ✅ Ver logs en Render: **Logs → Tail Logs**

### Frontend no conecta a Backend
- ✅ Verificar `VITE_API_URL` en Vercel env vars
- ✅ Ver console del navegador (F12)
- ✅ Verificar CORS en backend (ya está configurado)

### Migraciones de Prisma fallan
- ✅ Ejecutar localmente: `pnpm exec prisma migrate deploy`
- ✅ Forzar sincronización: `pnpm exec prisma db push`
- ✅ Ver errores: `pnpm exec prisma migrate resolve`

---

## 🎯 9. Checklist Final

- [ ] Supabase creado y Connection String copiado
- [ ] Backend variables de entorno configuradas en Render
- [ ] Frontend `VITE_API_URL` configurada en Vercel
- [ ] GitHub en ambos servicios (Render y Vercel)
- [ ] Deploy exitoso en ambos
- [ ] Pruebas funcionales completadas
- [ ] CORS verificado
- [ ] JWT Secret generado y asegurado

---

## 💡 Tips Finales

1. **Genera JWT_SECRET fuerte:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

2. **Monitorea costos:**
   - Supabase: 500 MB gratis
   - Render: Sleep después de inactividad (acceptable)
   - Vercel: Unlimited deployments

3. **Backups:**
   - Supabase tiene backups automáticos
   - Git es tu versionado

4. **Debugging en producción:**
   - Render: Dashboard → Logs
   - Vercel: Dashboard → Deployments → Logs
   - Supabase: Dashboard → Logs

---

**¡Listo! Tu aplicación está en producción. 🎉**
