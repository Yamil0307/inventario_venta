# ✅ Checklist Interactivo de Deploy

## 🎯 Pre-Deploy Checklist

### Local Setup
- [ ] Backend compila sin errores: `pnpm run build` en `/backend`
- [ ] Frontend compila sin errores: `pnpm run build` en `/frontend`
- [ ] Tests pasan: `pnpm run test` en `/backend` (si existen)
- [ ] Linting OK: `pnpm run lint` en ambos
- [ ] `.env` local configurado (no en repo)
- [ ] `.env.example` actualizado SIN valores sensibles
- [ ] Prisma schema actualizado: `DATABASE_URL=env("DATABASE_URL")`
- [ ] CORS configurado dinámicamente en `main.ts`

### GitHub
- [ ] Repositorio creado
- [ ] Todo committeado: `git add . && git commit -m "..."`
- [ ] Pushed a main: `git push origin main`
- [ ] `.gitignore` contiene `.env`
- [ ] `package-lock.json` o `pnpm-lock.yaml` en repo

---

## 🗄️ PASO 1: Supabase Setup

### Crear Proyecto
- [ ] Crear cuenta en https://supabase.com
- [ ] Crear nuevo proyecto
- [ ] Esperar deployment (3-5 min)

### Obtener Connection String
- [ ] Dashboard → Settings → Database
- [ ] Copiar "Connection string" (PostgreSQL)
- [ ] Asegurarse que tiene `?sslmode=require`
- [ ] Guardar en lugar seguro (archivo local, NO en repo)

**Ejemplo obtenido:**
```
postgresql://postgres.[project-id]:[password]@aws-0-[region].pooler.supabase.com:6543/postgres?sslmode=require
```

### Verificar Conexión Local (Opcional)
- [ ] Instalar PostgreSQL client: `scoop install postgresql` (Windows)
- [ ] Probar: `psql "postgresql://..."`
- [ ] Comando: `\dt` (debería estar vacío)
- [ ] Salir: `\q`

---

## 🚀 PASO 2: Render Setup (Backend)

### Crear Cuenta
- [ ] Crear cuenta en https://render.com
- [ ] Conectar con GitHub (recomendado)
- [ ] Autorizar Render a acceder repo

### Crear Web Service
- [ ] Dashboard → New → Web Service
- [ ] Conectar repositorio
- [ ] Seleccionar `main` branch

### Configurar Service
- [ ] **Name:** `inventario-venta-backend`
- [ ] **Region:** Choose free region
- [ ] **Branch:** `main`
- [ ] **Runtime:** `node`
- [ ] **Build Command:** `cd backend && pnpm install && pnpm run build`
- [ ] **Start Command:** `cd backend && pnpm run start:prod`
- [ ] **Plan:** `Free`

### Agregar Environment Variables
```
KEY                 VALUE
────────────────────────────────────────
DATABASE_URL        [De Supabase]
JWT_SECRET          [Genera uno - ver USEFUL_COMMANDS.md]
NODE_ENV            production
FRONTEND_URL        http://localhost:5173 (actualizar después)
```

### Deploy
- [ ] Click "Deploy" o "Create Web Service"
- [ ] Esperar build (3-5 min)
- [ ] Verificar "Build successful"
- [ ] Copiar URL: `https://tu-app.onrender.com`

### Verificar Backend Live
- [ ] Abrir en browser: `https://tu-app.onrender.com/api`
- [ ] Debería retornar JSON o error conocido (NOT "connection refused")

---

## 🎨 PASO 3: Vercel Setup (Frontend)

### Crear Cuenta
- [ ] Crear cuenta en https://vercel.com
- [ ] Conectar con GitHub (recomendado)
- [ ] Autorizar Vercel a acceder repo

### Crear Project
- [ ] Dashboard → Add New → Project
- [ ] Seleccionar repositorio
- [ ] Importar proyecto

### Configurar Project
- [ ] **Framework Preset:** Vite
- [ ] **Root Directory:** `./frontend`
- [ ] **Build Command:** `pnpm run build` (auto-detectado)
- [ ] **Output Directory:** `dist` (auto-detectado)
- [ ] **Install Command:** `pnpm install` (auto-detectado)

### Agregar Environment Variables
- [ ] Settings → Environment Variables
- [ ] Agregar nueva variable:

```
NAME              VALUE
────────────────────────────────────────
VITE_API_URL      https://tu-app.onrender.com
```

### Deploy
- [ ] Click "Deploy"
- [ ] Esperar deployment (2-3 min)
- [ ] Verificar "Production Deployment Successful"
- [ ] Copiar URL: `https://tu-proyecto.vercel.app`

### Verificar Frontend Live
- [ ] Abrir en browser: `https://tu-proyecto.vercel.app`
- [ ] Debería cargar la app
- [ ] F12 → Network → verificar API calls

---

## 🔗 PASO 4: Conectar Todo (CORS)

### Actualizar Render Environment Variables
- [ ] Render Dashboard → tu-backend → Environment
- [ ] Editar `FRONTEND_URL`
- [ ] Nuevo valor: `https://tu-proyecto.vercel.app` (de Vercel)
- [ ] Guardar cambios
- [ ] Backend auto-redeploy

### Esperar Deploy
- [ ] Esperar a que Render redeploy (2-3 min)
- [ ] Verificar "Build and deploy live"

---

## 🧪 PASO 5: Verificación Final

### Test Frontend → Backend
- [ ] Abrir Frontend: `https://tu-proyecto.vercel.app`
- [ ] F12 → Console
- [ ] F12 → Network
- [ ] Hacer una acción que requiera API call
- [ ] Verificar requests van a `https://tu-app.onrender.com`
- [ ] Verificar respuesta 200/201 (no CORS error)

### Test Backend → Database
- [ ] Render Dashboard → tu-backend → Logs
- [ ] Buscar: "connection" o "database"
- [ ] NO debería haber errores de conexión

### Test Completo (End-to-End)
- [ ] Registrarse en la app (si existe auth)
- [ ] Crear un producto
- [ ] Ver el producto
- [ ] Editar el producto
- [ ] Eliminar el producto
- [ ] TODO debería funcionar

---

## ✅ Post-Deploy Checklist

### Monitoreo Diario
- [ ] Revisar logs diariamente: Render → Logs
- [ ] Verificar CPU/Memory: Render → Metrics
- [ ] Verificar errors: Vercel → Analytics

### Backups
- [ ] Supabase backups: Automáticos (cada hora)
- [ ] GitHub: Mirar que haya commits recientes

### Documentación
- [ ] Guardar todas las URLs en lugar seguro
- [ ] Compartir credentials con el equipo (si aplica)
- [ ] Documentar proceso en wiki/docs

### Workflow Regular
- [ ] Cada push a main → auto-deploy ambos
- [ ] Monitorear logs si hay deploy
- [ ] Test en producción post-deploy

---

## 🐛 Troubleshooting Checklist

### Si Backend no compila
- [ ] Verificar Node.js version: `node --version` (debe ser 18+)
- [ ] Limpiar: `cd backend && rm -r node_modules && pnpm install`
- [ ] Builds logs: Render → Logs → scroll up

### Si Frontend no compila
- [ ] Mismo proceso que backend
- [ ] Verificar `VITE_API_URL` está definida

### Si conexión a DB falla
- [ ] Verificar `DATABASE_URL` en Render env vars
- [ ] Supabase activo: https://status.supabase.com
- [ ] Probar conexión local con `psql`

### Si CORS error
- [ ] Verificar `FRONTEND_URL` en Render es correcto
- [ ] Esperar 5 min después de cambiar CORS
- [ ] Clear browser cache (Ctrl+Shift+Delete)

### Si todo falla
- [ ] Leer logs Render + Vercel + browser console
- [ ] Buscar en: `DEPLOY_GUIDE.md` → Troubleshooting
- [ ] Comandos útiles: `USEFUL_COMMANDS.md`

---

## 📊 Métricas de Éxito

Una vez en producción, debería tener:

```
✅ Frontend                      ✅ Backend
────────────────────────────────────────────
- Lighthouse 90+                 - Response time <200ms
- TTL Byte <100ms                - CPU <20%
- Lighthouse CLS <0.1            - Memory <256MB
- Load time <3s                  - 0 errors en logs

✅ Database
────────────────────────────────────────────
- Uptime 99.9%
- Query time <50ms (avg)
- Backups automáticos
- 0 connection errors
```

---

## 🎉 Celebración

```
Si todo esto está ✅:

┌─────────────────────────────────┐
│  🎉 FELICIDADES 🎉             │
│                                 │
│  Tu app está en PRODUCCIÓN      │
│  100% profesional               │
│  100% GRATIS                    │
│  100% escalable                 │
│                                 │
│  Aprendiste DevOps real         │
│  Aprendiste CI/CD               │
│  Aprendiste Security            │
│                                 │
│  Eres Developer Full-Stack 💪   │
└─────────────────────────────────┘
```

---

## 📋 Resumen Final

```
Tiempo total:      30 minutos
Costo total:       $0
Stack:             React + NestJS + PostgreSQL
Deployment:        Vercel + Render + Supabase
Uptime esperado:   99.9%
Complejidad:       Beginner-Friendly ⭐⭐

Status:            ✅ READY FOR PRODUCTION
```

**Next: Abre `QUICKSTART_DEPLOY.md` y comienza el step-by-step.**
