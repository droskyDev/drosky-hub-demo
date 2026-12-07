# Drosky Hub — alcance y modelo de dominio

## Producto
Drosky Hub es una plataforma de operación y presencia digital para negocios. No es una pasarela de pagos, una app bancaria, un sistema de nómina ni un sistema de administración de empleados.

El negocio registra su actividad dentro de Drosky. Los reportes reflejan exclusivamente esa información; no se presentan como estados bancarios ni como ventas completas del establecimiento si hubo operaciones fuera del sistema.

## Rubros iniciales

1. **Comida y bebidas:** cafeterías, restaurantes, snacks, repostería y comida rápida. El flujo principal es catálogo/menú → pedido → ticket/cuenta → cierre. No se fuerza el uso de citas.
2. **Belleza y servicios:** barberías, estéticas, uñas, salones, spas y servicios para eventos. El flujo principal es catálogo → solicitud de cita → aceptación/propuesta/cancelación → atención → registro de visita e importe.
3. **Bienestar y actividad física:** gimnasios, yoga, pilates, academias y centros deportivos. En primera etapa se contempla presencia pública, catálogo de planes y suscripciones. Control de asistencia, accesos y membresías complejas queda fuera del MVP y puede ser un producto separado.

El rubro recomienda módulos iniciales; no impone el paquete. El superadministrador puede habilitar o deshabilitar herramientas individualmente.

## Administración de Drosky
- Alta y edición de negocio: nombre comercial/legal, rubro, dueño, correo, teléfono, plan, fecha de facturación, dominio y estado.
- Planes editables: nombre, precio, ciclo y módulos incluidos.
- Permisos efectivos por negocio: módulo activo/inactivo, incluido, cortesía o complemento con precio adicional.
- Cambios administrativos de módulos sin tener que cambiar el plan base.
- Registro manual de pagos recibidos por suscripciones, próxima fecha de facturación e historial.
- Costos propios de Drosky: hosting, base de datos, almacenamiento, dominios, correo, mensajería y herramientas.
- Solicitudes de negocios para soporte de catálogo, fotos, diseño, redes y otros servicios. Cada negocio puede enviar su logo, colores preferidos y referencias; Drosky revisa y publica la identidad visual final.

## Workspace del negocio
- Identidad visual por negocio: logo, colores principales/secundarios, fondo, texto y referencias de estilo. El negocio envía una propuesta y Drosky la revisa, implementa y publica; la página pública muestra la identidad aprobada.
- Catálogo con plantillas iniciales y personalización libre.
- Pedidos, mesas, cuentas y tickets para negocios de comida.
- Citas y agenda para servicios.
- Clientes, historial y visitas.
- Lealtad configurable por visitas o puntos, con meta y recompensa.
- Promociones, horarios, redes y contacto.
- Tickets imprimibles, cortes operativos y métricas de la actividad registrada.
- Solicitudes a Drosky para que el administrador ayude con imágenes, catálogo, identidad o redes.
- El dueño del negocio administra su operación. No se incluyen empleados, nómina, permisos laborales ni gestión de turnos del personal.

## Flujo de pedidos y cuentas
Un cliente puede agregar artículos desde la página pública. La cuenta permanece abierta; nuevos artículos del mismo cliente/sesión se agregan al mismo ticket. El negocio puede agregar consumos presenciales, revisar la sumatoria, imprimir y cerrar la cuenta. El cierre no procesa pagos. La visita y la recompensa se registran si el cliente se identifica y el negocio tiene habilitado el programa.

En producción no se debe unir cuentas únicamente por teléfono sin verificación. Se debe usar un identificador de sesión/orden, QR de mesa o validación del cliente para evitar que dos personas compartan o alteren una cuenta.

## Flujo de citas
El cliente envía una solicitud con servicio, fecha, hora y contacto. El negocio acepta, cancela o propone un horario alternativo. El cliente acepta la propuesta y el negocio recibe la validación. Una cita confirmada se completa después de su hora; al completar se registra la visita y el importe del servicio. En producción los avisos de WhatsApp/correo y la sincronización de calendarios requerirán integraciones externas, consentimiento y procesos del servidor.

## Datos y futura base de datos
El archivo `src/domain/model.ts` contiene contratos TypeScript de referencia para negocios, planes, permisos, suscripciones, pagos registrados, costos de infraestructura, catálogos, clientes, lealtad, citas, tickets, promociones, cierres y solicitudes.

La demo pública usa localStorage versionado y datos ficticios. No hay autenticación real, API, base de datos ni aislamiento multiempresa seguro. Al construir backend, cada registro operativo debe tener `business_id`, aplicar autorización del lado servidor y conservar historial de cambios para citas, suscripciones y permisos.

## Fuera de alcance por ahora
- Cobros en línea, terminales, pasarelas o custodia de dinero.
- Conciliación bancaria.
- Nómina, empleados, control de asistencia del personal o recursos humanos.
- Gestión avanzada de asistencia/aforo de gimnasios.
- Automatizaciones reales de WhatsApp/correo hasta configurar proveedor y consentimientos.
