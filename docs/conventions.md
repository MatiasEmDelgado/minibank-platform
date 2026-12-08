# Convenciones de la Plataforma MiniBank

Este documento define los estándares obligatorios para todos los microservicios de **MiniBank**.

## 1. Formato de Error Unificado
Toda respuesta HTTP con código `4xx` o `5xx` debe devolver exactamente esta estructura JSON:

```json
{
  "status": 400,
  "error": "Bad Request",
  "message": "Descripción clara del error para el cliente",
  "timestamp": "2026-12-07T23:20:00Z",
  "correlationId": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
  "validationErrors": {
    "amount": "El monto debe ser mayor a cero"
  }
}