# Prototipo de Sistema de Inscripciones

## Descripción

Este es un prototipo funcional de un sistema universitario basado en una arquitectura de microservicios. El sistema está diseñado para manejar inscripciones de estudiantes y procesar pagos de manera distribuida.

### Arquitectura

El sistema está compuesto por:

- **API Gateway** (Puerto 3000): Punto de entrada único que actúa como proxy inverso
- **Servicio de Inscripciones** (Puerto 3001): Maneja el proceso de inscripción de estudiantes
- **Servicio de Pagos** (Puerto 3002): Procesa los pagos de inscripción
- **Frontend React** (Puerto 5173): Interfaz de usuario desarrollada con Vite

## Cómo Instalar y Correr el Sistema

### Prerrequisitos

- Node.js (versión 16 o superior)
- npm o yarn

### Instalación

1. **Instalar dependencias del API Gateway:**
   ```bash
   cd src/api-gateway
   npm install
   ```

2. **Instalar dependencias del Servicio de Inscripciones:**
   ```bash
   cd src/inscripciones-service
   npm install
   ```

3. **Instalar dependencias del Servicio de Pagos:**
   ```bash
   cd src/pagos-service
   npm install
   ```

4. **Instalar dependencias del Frontend:**
   ```bash
   cd src/frontend
   npm install
   ```

### Ejecución

**Opción 1: Ejecutar servicios individualmente**

En terminales separadas:

```bash
# Terminal 1 - API Gateway
cd src/api-gateway
npm start

# Terminal 2 - Servicio de Inscripciones
cd src/inscripciones-service
npm start

# Terminal 3 - Servicio de Pagos
cd src/pagos-service
npm start

# Terminal 4 - Frontend
cd src/frontend
npm run dev
```

**Opción 2: Usar scripts de desarrollo (recomendado)**

```bash
# En cada directorio de servicio
npm run dev
```

## Endpoints para Probar

### API Gateway (Puerto 3000)

- `GET http://localhost:3000/` - Estado del API Gateway
- `GET http://localhost:3000/api/inscripciones/` - Estado del servicio de inscripciones
- `POST http://localhost:3000/api/inscripciones/inscripciones` - Crear inscripción
- `GET http://localhost:3000/api/pagos/` - Estado del servicio de pagos
- `POST http://localhost:3000/api/pagos/pagos` - Procesar pago

### Servicios Directos

**Servicio de Inscripciones (Puerto 3001):**
- `GET http://localhost:3001/` - Estado del servicio
- `POST http://localhost:3001/inscripciones` - Crear inscripción

**Servicio de Pagos (Puerto 3002):**
- `GET http://localhost:3002/` - Estado del servicio
- `POST http://localhost:3002/pagos` - Procesar pago

### Frontend

- `http://localhost:5173/` - Aplicación React con formulario de inscripción

## Estructura del Proyecto

```
/
├── src/
│   ├── api-gateway/          # API Gateway con proxy inverso
│   ├── inscripciones-service/ # Servicio de inscripciones
│   ├── pagos-service/        # Servicio de pagos
│   └── frontend/             # Aplicación React con Vite
├── docs/
│   └── ADR.md               # Architectural Decision Records
└── README.md                # Este archivo
```

## Próximos Pasos

- [ ] Implementar conexión a base de datos PostgreSQL
- [ ] Agregar validación de datos
- [ ] Implementar autenticación y autorización
- [ ] Agregar tests unitarios e integración
- [ ] Implementar logging y monitoreo
- [ ] Configurar Docker para containerización

