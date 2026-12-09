# 🏦 MiniBank Platform

Plataforma bancaria modular orientada a microservicios, integridad transaccional bajo alta concurrencia, observabilidad en tiempo real y pruebas de rendimiento.

---

## 📐 Arquitectura del Ecosistema

```mermaid
flowchart LR
    Client["🌐 Frontend / k6"] --> Core["☕ core-service<br/>(Spring Boot)"]
    Core --> PG[("🐘 PostgreSQL<br/>(ACID / Locks)")]
    Core --> Mongo[("🍃 MongoDB<br/>(Audit Logs)")]
    Prom["🔥 Prometheus"] -. "Scrape /actuator/prometheus" .-> Core
    Graf["📊 Grafana"] --> Prom
```

### Componentes Principales

| Servicio / Herramienta | Tecnología | Puerto Local | Rol en la Plataforma |
| :--- | :--- | :--- | :--- |
| **Frontend** | React / TypeScript | `3000` | Interfaz web para gestión de cuentas, depósitos, transferencias e historial |
| **Core Service** | Java 17 + Spring Boot | `8080` | Lógica bancaria central, autenticación JWT, idempotencia y control de concurrencia |
| **Base Transaccional** | PostgreSQL | `5432` | Persistencia relacional de usuarios, cuentas, movimientos y claves de idempotencia |
| **Base de Auditoría** | MongoDB | `27017` | Registro documental asíncrono de eventos de auditoría |
| **Recolección de Métricas** | Prometheus | `9090` | Scraping periódico de métricas JVM, HTTP y HikariCP vía Micrometer |
| **Visualización** | Grafana | `3001` | Tableros en tiempo real (`MiniBank Core Service - Observability`) |
| **Load Testing** | Grafana k6 | — | Pruebas de carga y estrés en contenedores efímeros sobre la red interna |

---

## 🚀 Inicio Rápido

### Prerrequisitos
* Docker Desktop y Docker Compose v2+

### Levantar toda la plataforma
Desde la raíz del repositorio (`minibank-platform`):

```bash
docker compose up -d --build
```

### URLs de Acceso
* **Aplicación Web:** http://localhost:3000
* **API Core Service:** http://localhost:8080
* **Grafana Dashboards:** http://localhost:3001/d/minibank-core-obs
* **Prometheus UI:** http://localhost:9090

---

## 🛠️ Comandos Útiles de Operación

```bash
# Ver el estado de los contenedores
docker compose ps

# Reconstruir únicamente el backend tras cambios en Java
docker compose up -d --build core-service

# Seguir logs en vivo
docker compose logs -f core-service

# Detener servicios conservando datos en volúmenes
docker compose down

# Reiniciar entorno desde cero eliminando volúmenes de bases de datos
docker compose down -v
```

---

## ⚡ Pruebas de Carga y Concurrencia

El repositorio incluye scripts de **k6** en `k6/load-test.js` para validar latencias (`p95`), tasas de error, comportamiento del *Garbage Collector* de la JVM y saturación del pool de conexiones HikariCP.

### Ejecutar benchmark con k6 (sin instalaciones locales)

```bash
docker run --rm -i \
  --network minibank-platform_minibank-net \
  -v "${PWD}/k6:/scripts" \
  grafana/k6 run /scripts/load-test.js
```

### Patrones de Ingeniería Validados
* **Prevención de Lost Updates:** Uso de bloqueo pesimista a nivel de fila (`@Lock(LockModeType.PESSIMISTIC_WRITE)` / `SELECT ... FOR UPDATE`) en transacciones concurrentes de depósitos y transferencias.
* **Prevención de Deadlocks:** Adquisición ordenada de bloqueos por ID ascendente (`Math.min` / `Math.max`) en transferencias entre dos cuentas.
* **Idempotencia:** Control mediante cabecera `Idempotency-Key` con verificación doble (*Double-Check Locking*) para evitar acreditaciones duplicadas ante reintentos de red.

---
