# 🛠️ Comandos Útiles para Deploy

## 📦 Preparación Local

```bash
# Backend
cd backend
pnpm install
pnpm run build
pnpm run start:prod

# Frontend
cd frontend
pnpm install
pnpm run build
pnpm run preview
```

## 🗄️ Prisma - Migraciones

```bash
cd backend

# Ver estado actual
pnpm exec prisma status

# Crear nueva migración
pnpm exec prisma migrate dev --name nombre_migracion

# Aplicar migraciones en producción
pnpm exec prisma migrate deploy

# Sincronizar schema (sin crear migración)
pnpm exec prisma db push

# Resetear DB (CUIDADO: borra todo)
pnpm exec prisma migrate reset

# Generar cliente Prisma
pnpm exec prisma generate

# Ver studio (UI para DB)
pnpm exec prisma studio
```

## 🔐 Seguridad

```bash
# Generar JWT_SECRET fuerte (32 bytes = 64 caracteres hex)

# PowerShell (Windows)
[System.Convert]::ToHexString([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(32))

# Bash / Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Linux/Mac
openssl rand -hex 32
```

## 📤 Git & GitHub

```bash
# Agregar todo
git add .

# Commit
git commit -m "feat: agregar deploy config"

# Push a main (auto-dispara deploy)
git push origin main

# Ver estado
git status
```

## 🌐 Render Logs

```bash
# Ver logs en tiempo real (desde Render dashboard)
# Render → tu-app → Logs → Tail Logs

# O conectar por SSH:
# Render → tu-app → Shell
# Luego:
cd /opt/render/project/src && pnpm logs
```

## 🎨 Vercel Logs

```bash
# Ver logs en tiempo real (desde Vercel dashboard)
# Vercel → Deployments → [Click deployment] → Logs

# O usar Vercel CLI:
npm i -g vercel
vercel logs [URL]
```

## 🗄️ Supabase

```bash
# Conectar a la DB directamente desde terminal:
# Usar client PostgreSQL (psql)
psql "postgresql://postgres.[id]:[password]@aws-0-[region].pooler.supabase.com:6543/postgres?sslmode=require"

# Comandos SQL útiles una vez conectado:
\dt              # Ver todas las tablas
\d users         # Ver estructura de tabla
SELECT * FROM users;  # Consulta
\q              # Salir
```

## 🧪 Testing

```bash
cd backend

# Correr todos los tests
pnpm run test

# Tests con cobertura
pnpm run test:cov

# E2E tests
pnpm run test:e2e

# Watch mode
pnpm run test:watch
```

## 🐛 Debugging

```bash
# Backend debug mode
cd backend
pnpm run start:debug

# Luego en Chrome: chrome://inspect

# Frontend debug
# F12 en el navegador (DevTools)
```

## 📊 Performance

```bash
# Analizar tamaño del bundle frontend
cd frontend
pnpm run build
# Ver size en dist/

# Profiling backend
cd backend
pnpm run start:debug
# Chrome DevTools → Performance
```

## 🔄 Workflow Daily

```bash
# Mañana: traer cambios del equipo
git pull origin main

# Trabajar en rama nueva (opcional)
git checkout -b feature/mi-feature

# Hacer cambios...

# Commitear
git add .
git commit -m "feat: descripción"

# Push (auto-deploy en main)
git push origin main

# Ver deployment
# Render: https://render.com/dashboard
# Vercel: https://vercel.com/dashboard
```

## 🚨 Troubleshooting

```bash
# Backend no arranca
cd backend
pnpm install
pnpm exec prisma generate
pnpm run build
pnpm run start:prod

# Frontend no compila
cd frontend
pnpm install
pnpm run build
# Ver errores en la terminal

# CORS error
# Revisar main.ts CORS config
# Revisar FRONTEND_URL env var en Render

# DB connection error
# Verificar DATABASE_URL en Render env vars
# Verificar que Supabase está activo
# Ejecutar: pnpm exec prisma db push

# JWT error
# Generar nuevo JWT_SECRET
# Actualizar en Render
# Re-deploy
```

## 📝 Logs Pattern

```bash
# En Render, buscar patrones útiles:
"error"           # Todos los errores
"connection"      # Problemas de conexión
"DATABASE_URL"    # Issues de DB
"CORS"            # Issues de CORS
"JWT"             # Issues de autenticación

# En Vercel:
"build failed"    # Errores de build
"undefined"       # Errores de runtime
```

## 🔌 Monitoreo

```bash
# Health check backend
curl https://inventario-venta-backend.onrender.com/api

# Ver status de servicios
# Render: https://status.render.com
# Vercel: https://www.vercel-status.com
# Supabase: https://status.supabase.com
```

## 💾 Backups

```bash
# Supabase automáticamente hace backups
# Dashboard → Backups → puedes restaurar

# Tu código está en GitHub (es tu backup)
# Siempre haz commits

# Local backup del .env:
# Guarda en lugar seguro (NO en GitHub)
```

---

**💡 Tip:** Marca esta página como favorita. La usarás cada día. 📌
