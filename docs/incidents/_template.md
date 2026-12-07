# Incidente XXX: [Título breve del problema]

- **Fecha:** YYYY-MM-DD
- **Servicio(s) afectado(s):** [ej. core-service, payments-service]
- **Severidad:** [Baja / Media / Alta / Crítica]

## 1. Síntoma
¿Qué observó el usuario o qué alerta se disparó? (ej. latencia p95 > 2s, errores HTTP 500/429, discrepancia de saldos).

## 2. Detección
¿Cómo se identificó el problema? (panel de Grafana, métricas de Prometheus, logs filtrados por `X-Correlation-Id`, reporte de usuario).

## 3. Causa Raíz
Explicación técnica exacta de por qué ocurrió el fallo (ej. agotamiento del pool Hikari por llamada HTTP bloqueante dentro de `@Transactional`).

## 4. Arreglo Aplicado
Cambios concretos realizados en código, configuración o infraestructura (incluir enlace al PR o commit).

## 5. Prevención
¿Qué medida evita que vuelva a ocurrir? (test de regresión, alerta nueva en Grafana, timeout explícito, idempotencia, etc.).