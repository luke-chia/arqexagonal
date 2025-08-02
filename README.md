# Transfer App - Arquitectura Hexagonal 🧱💸

Este proyecto es una demostración básica de una arquitectura hexagonal aplicando:
- Backend en Node.js con Express, TypeScript y Prisma
- Base de datos PostgreSQL en Docker
- Frontend en React con Vite
- Casos de uso desacoplados del framework
- Comunicación REST entre frontend y backend
- **Migración y seed automático de base de datos**

---

## 🚀 Requisitos

- **macOS** (instrucciones optimizadas para Mac)
- Node.js 18+
- Docker Desktop para Mac
- pnpm o npm

---

## 🔧 Pasos para levantar el proyecto

### 1. Clona el proyecto

```bash
git clone <url-del-repo> # o descomprime el .zip
cd transfer-app
```

### 2. Levanta la base de datos y backend (TODO AUTOMÁTICO)

```bash
cd backend
docker-compose up --build -d
```

Esto levanta automáticamente:
- ✅ **PostgreSQL** en puerto `5432`
- ✅ **Backend** en `http://localhost:3000`
- ✅ **Migraciones** de Prisma aplicadas automáticamente
- ✅ **Datos de ejemplo** insertados automáticamente

> 🎉 **¡No necesitas hacer nada más!** El backend ya está funcionando con datos de prueba.

---

### 3. Verifica que todo funciona

```bash
# Verifica que el backend responde
curl -I http://localhost:3000/

# Verifica que los contenedores están corriendo
docker-compose ps
```

Deberías ver:
- `HTTP/1.1 404 Not Found` (normal, no hay ruta raíz)
- `X-Powered-By: Express` (confirma que Express está corriendo)

---

### 4. Prueba el API de transferencias

```bash
# Transferencia de $100 de la cuenta 1 a la cuenta 2
curl -X POST http://localhost:3000/api/transfer \
  -H "Content-Type: application/json" \
  -d '{"from": 1, "to": 2, "amount": 100}'
```

Respuesta esperada: `{"success": true}`

---

### 5. Instala y levanta el frontend (opcional)

```bash
cd ../frontend
npm install
npm run dev
```

Esto levantará el frontend en `http://localhost:5173`

---

## 🗄️ Datos de ejemplo (insertados automáticamente)

El sistema viene con 2 cuentas de prueba:

| ID | Nombre | Balance Inicial |
|----|--------|-----------------|
| 1  | Leia Chia | $1,000.00 |
| 2  | Luke Chia | $500.00 |

---

## 🧪 Probar la App

### Opción 1: Usando curl (recomendado)

```bash
# Transferir $100 de John a Jane
curl -X POST http://localhost:3000/api/transfer \
  -H "Content-Type: application/json" \
  -d '{"from": 1, "to": 2, "amount": 100}'
```

### Opción 2: Usando el frontend

1. Abre `http://localhost:5173` en tu navegador
2. Usa los IDs `1` y `2` para las cuentas
3. Realiza una transferencia

---

## 📂 Estructura del proyecto

```
transfer-app/
├── backend/
│   ├── src/
│   │   ├── application/           # Casos de uso (TransferService)
│   │   ├── domain/                # Entidades y puertos (Account, AccountRepository)
│   │   ├── infrastructure/        # Repositorio (PrismaAccountRepository)
│   │   ├── interfaces/            # API REST (routes.ts)
│   │   └── index.ts               # EntryPoint
│   ├── prisma/
│   │   ├── schema.prisma          # Modelo Prisma
│   │   └── seed.ts                # Datos de ejemplo
│   ├── package.json               # Dependencias actualizadas
│   ├── tsconfig.json              # Configuración TypeScript
│   ├── Dockerfile                 # Build automático
│   └── docker-compose.yml         # Base de datos + backend
├── frontend/
│   ├── src/App.tsx                # Formulario React
```

---

## 🔧 Comandos útiles

### Docker
```bash
# Ver logs del backend
docker-compose logs backend

# Parar todo
docker-compose down

# Reconstruir y levantar
docker-compose up --build -d

# Ver estado de contenedores
docker-compose ps
```

### Base de datos
```bash
# Conectar a PostgreSQL (desde el host)
psql postgres://user:password@localhost:5432/transferdb

# Ver tablas
\dt

# Ver datos de Account
SELECT * FROM "Account";
```

### Desarrollo local (sin Docker)
```bash
# Instalar dependencias
npm install

# Generar cliente Prisma
npx prisma generate

# Ejecutar migraciones
npx prisma migrate dev

# Ejecutar seed
npx prisma db seed

# Iniciar servidor
npm run start
```

---

## ✅ Características implementadas

- ✅ **Arquitectura hexagonal** con separación clara de capas
- ✅ **TypeScript** con configuración estricta
- ✅ **Prisma ORM** con migraciones automáticas
- ✅ **Docker Compose** con build automático
- ✅ **Seed automático** con datos de ejemplo
- ✅ **API REST** funcional para transferencias
- ✅ **Manejo de errores** robusto
- ✅ **Configuración optimizada para Mac**

---

## 🐛 Solución de problemas

### Error: "Can't reach database server"
```bash
# Asegúrate de que Docker Desktop esté corriendo
docker-compose down
docker-compose up --build -d
```

### Error: "Port already in use"
```bash
# Verifica qué está usando el puerto
lsof -i :3000
lsof -i :5432

# Mata el proceso si es necesario
kill -9 <PID>
```

### Error: "TypeScript compilation failed"
```bash
# Reinstala dependencias
rm -rf node_modules package-lock.json
npm install
```

---

¡Listo! Ahora tienes una app hexagonal para transferencias completamente funcional con migración automática 😎🔥