# Drosky Hub — Demo pública

Demostración interactiva de una plataforma de operación y presencia digital para negocios.

## Tres experiencias
- **Drosky Control (superadministrador):** alta y edición de negocios, rubros, dueños, correo, teléfono, planes, fechas de facturación, dominios, permisos por módulo, pagos registrados manualmente y costos de infraestructura.
- **Workspace del negocio:** menú y catálogo, pedidos y cuentas, mesas, citas según rubro, clientes, lealtad por visitas o puntos, promociones, horarios, redes, métricas, tickets imprimibles, cortes operativos y solicitudes de apoyo a Drosky.
- **Página del cliente:** catálogos, pedidos o solicitudes de citas, promociones, lealtad, contacto y redes sociales.

## Rubros y lógica
- **Comida y bebidas:** pedidos, mesas, para llevar, tickets y cierres. No se fuerza agenda de citas.
- **Belleza y servicios:** citas, servicios, horarios, atención y visitas.
- **Bienestar y actividad física:** catálogo de membresías y presencia pública. El control avanzado de asistencia de gimnasios queda en evaluación y fuera de este MVP.

Los planes son editables y los permisos efectivos se configuran individualmente por negocio. Un módulo puede estar incluido, habilitado como cortesía o tener un precio adicional.

## Límites importantes
- Todos los registros son ficticios y se guardan en localStorage del navegador.
- No hay API, base de datos, autenticación real ni aislamiento multiempresa seguro.
- No se procesan pagos, no hay pasarela ni terminal. Los pagos de planes de Drosky son registros manuales de dinero recibido fuera de la plataforma.
- Los pedidos y cierres son sumatorias operativas e imprimibles; no son confirmaciones de cobro ni estados bancarios.
- Métricas solo reflejan lo capturado dentro de Drosky.
- Los avisos de WhatsApp/correo son simulados. La integración real requiere proveedor y consentimiento.
- No hay gestión de empleados, nómina ni recursos humanos.

## Modelo para backend
- Contratos TypeScript: `src/domain/model.ts`.
- Alcance y reglas de producto/base de datos: `docs/DOMAIN-MODEL.md`.
- La demo usa claves versionadas `drosky:v4:*`; no son una base de datos de producción.

No introduzcas información personal, contraseñas ni datos reales.
