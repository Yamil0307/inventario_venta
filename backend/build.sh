#!/bin/bash

# Instalar dependencias del backend
cd backend
pnpm install

# Ejecutar migraciones de Prisma
pnpm exec prisma migrate deploy

# Construir la aplicación
pnpm run build

cd ..
