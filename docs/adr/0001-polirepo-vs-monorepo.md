# ADR 0001: Estrategia de repositorios (Polirepo vs. Monorepo)

- **Estado:** Aceptada
- **Fecha:** 2026-12-03
- **Ámbito:** Plataforma MiniBank (todos los servicios)

## Contexto
MiniBank evoluciona de una aplicación monolítica full-stack a una arquitectura distribuida compuesta por múltiples servicios independientes (`core-service`, `api-gateway`, `risk-service`, `payments-service`, `notification-service`, `reconciliation-service`), un frontend SPA y un entorno de plataforma/observabilidad..

## Decisión
Adoptar una estrategia **polirepo** (un repositorio Git independiente por cada servicio y por el frontend), articulada mediante un repositorio central de orquestación y documentación llamado **`minibank-platform`**.

### Regla de gobernanza de ADRs
- **ADR de alcance transversal** (afecta a dos o más servicios, convenciones de red, mensajería o infraestructura): vive en `minibank-platform/docs/adr/`.
- **ADR de alcance local** (afecta únicamente a la implementación interna de un servicio): vive en `docs/adr/` dentro del repositorio propio de ese servicio.

## Consecuencias

### Positivas
- **Aislamiento de CI/CD y despliegues:** Cada servicio ejecuta únicamente sus propios tests, linters y builds de imagen Docker cuando recibe cambios, sin disparar pipelines innecesarios en el resto del sistema.
- **Límites de dominio explícitos:** Al estar físicamente separados, resulta imposible importar clases o modelos internos de otro servicio por error; toda comunicación obliga a definir contratos explícitos (REST/OpenAPI, AMQP o Kafka).
- **Seguridad del portfolio:** Permite trabajar cada etapa evolutiva en ramas y Pull Requests independientes manteniendo `main` siempre estable y demostrable.

### Negativas y Mitigaciones
- **Cambios transversales coordinados:** Una funcionalidad que atraviesa dos servicios requiere sincronizar dos Pull Requests y el orden de despliegue (mitigado mediante versionado de APIs `/api/v1/...` y contratos OpenAPI commiteados).
- **Duplicación de configuración base:** Archivos de CI, filtros de observabilidad y convenciones de error se replican entre repositorios (mitigado documentando estándares en `minibank-platform/docs/conventions.md` y creando una plantilla base de servicio al incorporar el segundo microservicio).