# ⚡ Quick Start - Deploy en 30 minutos

## 🎯 Resumen Ejecutivo

Tu stack está 100% listo para deployment GRATIS y profesional:

| Servicio | Proveedor | Costo | Ventajas |
|----------|-----------|-------|----------|
| **Backend** | Render | Free | Node.js ready, auto-deploy |
| **Frontend** | Vercel | Free | React ready, CDN global |
| **Database** | Supabase | Free | PostgreSQL real, 500MB |

---

## ✅ Paso 1: Preparar Supabase (5 min)

```bash
# 1. Ir a https://supabase.com
# 2. Sign up
# 3. New Project
# 4. Copiar Connection String
# 5. Guardar en un lugar seguro
```

**Connection String se verá así:**
```
postgresql://postgres.[id]:[password]@aws-0-[region].pooler.supabase.com:6543/postgres?sslmode=require
```

---

## ✅ Paso 2: Deploy Backend en Render (5 min)

```bash
# 1. Ir a https://render.com
# 2. Sign up (mejor con GitHub)
# 3. New Web Service
# 4. Conectar repositorio

# Build Command:
cd backend && pnpm install && pnpm run build

# Start Command:
cd backend && pnpm run start:prod

# Env Vars:
DATABASE_URL = [Tu URL de Supabase]
JWT_SECRET = [Genera uno: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"]
NODE_ENV = production
FRONTEND_URL = [Lo pondremos después]
```

**Resultado:** `https://inventario-venta-backend.onrender.com` ✅

---

## ✅ Paso 3: Deploy Frontend en Vercel (5 min)

```bash
# 1. Ir a https://vercel.com
# 2. Sign up (mejor con GitHub)
# 3. New Project
# 4. Conectar repositorio
# 5. Root Directory: ./frontend

# Build Command (Vercel auto-detecta):
pnpm run build

# Env Vars:
VITE_API_URL = https://inventario-venta-backend.onrender.com
```

**Resultado:** `https://tu-proyecto.vercel.app` ✅

---

## ✅ Paso 4: Actualizar CORS (2 min)

En Render env vars, actualizar:
```
FRONTEND_URL = https://tu-proyecto.vercel.app
```

**¡Listo!** ✅

---

## 🔍 Verificación

### Backend está vivo:
```bash
curl https://inventario-venta-backend.onrender.com/api
```

### Frontend conecta con Backend:
1. Abre https://tu-proyecto.vercel.app
2. F12 → Network
3. Verifica que las requests van a tu backend

---

## 📊 Flujo de Cambios

```
1. Editas código
   ↓
2. git commit
   ↓
3. git push origin main
   ↓
4. GitHub notifica Render + Vercel
   ↓
5. Ambos auto-deploy
   ↓
6. 🎉 En producción
```

---

## 💡 Generar JWT_SECRET Fuerte

```bash
# Opción 1: PowerShell
[System.Convert]::ToHexString([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(32))

# Opción 2: Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Opción 3: En línea (usa cualquier generador online)
```

---

## 🆘 Si algo falla

### Backend no conecta a DB
```
Render → Logs → Buscar "DATABASE_URL" o "connection error"
```

### Frontend no ve Backend
```
F12 → Console → Buscar errores CORS
```

### Migraciones fallaron
```
SSH en Render → pnpm exec prisma migrate deploy
```

---

## 📚 Documentos Completos

- `DEPLOY_GUIDE.md` - Guía paso a paso completa
- `backend/RENDER_SETUP.md` - Detalles de Render
- `frontend/VERCEL_SETUP.md` - Detalles de Vercel

---

## 🎓 Aprendes esto en el proceso:

✅ DevOps real  
✅ CI/CD automático  
✅ Variables de entorno  
✅ PostgreSQL en la nube  
✅ CORS y seguridad  
✅ Migraciones de BD  
✅ Troubleshooting profesional  

**Esto es lo que hace un desarrollador full-stack real. 💪**

---

**Tiempo total: ~30 minutos desde cero a producción.** 🚀
