<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/brand/cb-logo-horizontal-blanco.svg">
    <img src="public/brand/cb-logo-horizontal.svg" alt="Camila Beleño · AI · Data · Systems" width="420">
  </picture>
</p>

<p align="center">
  Convierto procesos operativos y administrativos que consumen tiempo en <b>sistemas a la medida</b>, con visión artificial, agentes de IA, CRMs y automatizaciones, para que los equipos dediquen sus horas a lo que de verdad aporta valor.<br>
  Ing. Camila Andrea Beleño Cabrales · Ingeniera electrónica (UIS) · Colombia
</p>

<p align="center">
  <a href="https://camila-b14.github.io/Portafolio_CamilaB/"><b>Ver el portafolio web →</b></a>
</p>

---

## Proyectos

### 01 · PackCheck — despacho verificado con visión artificial
`En piloto en producción` · React · FastAPI · PostgreSQL · PyTorch · YOLO-World · DINOv2 · OCR · Azure

Sistema a la medida para el área de despacho de una empresa colombiana de e-commerce. Carga en bloque los documentos de pedidos del día que exportan las plataformas de venta, entiende qué lleva cada pedido, lo pasa a la mesa de empaque y allí verifica cada caja con visión artificial antes de cerrarla. Tiene roles, autorizaciones del supervisor con evidencia fotográfica y métricas diarias.

**Carga masiva → lectura de pedidos → mesa de empaque → visión artificial → métricas**

| Caja correcta | Faltan productos |
|---|---|
| ![PackCheck aprueba una caja cuyos productos coinciden con la guía](public/media/packcheck/caja-correcta.webp) | ![PackCheck rechaza una caja a la que le faltan productos](public/media/packcheck/falta-producto.webp) |

- 77 de 77 guías leídas y cuadradas en cortes reales.
- 0 de 45 cajas incorrectas aprobadas en la prueba de visión; 14 de 15 cajas correctas aprobadas.
- 45 pruebas automáticas con documentos reales.

> Código privado del cliente; aquí se presenta el caso.

### 02 · Sistema de importaciones — de PDF a operación
`En uso` · PHP · Python · Streamlit · pandas · Plotly · Microsoft Graph

Lee la orden de compra y la factura del proveedor en PDF, detecta contenedores, referencias y costos, los cruza con el catálogo y calcula los vencimientos de pago con sus descuentos por pronto pago. Incluye pagos y notas crédito, sincronización con OneDrive, usuarios por rol y un tablero de control.

![Carga de una orden de compra: 20 contenedores y 22 referencias detectadas, con vencimientos de pago calculados](public/media/importaciones/carga-factura.webp)

> Logos, datos del proveedor, modelos, códigos y costos difuminados por confidencialidad. · [Código del tablero](https://github.com/Camila-B14/Dashboard_logistica_distribucion_PYS)

### 03 · Sistema de mantenimiento — avisos, SLA y planeación nacional
`Sistema a la medida` · PHP · MySQL · JavaScript · API REST · Leaflet · IMAP

Sistema para el área de mantenimientos preventivos y correctivos de una empresa de servicios con cobertura nacional. Lee los avisos que llegan por correo, crea la solicitud con su plazo según la prioridad (7, 14 o 21 días), controla cotizaciones, programa las visitas por cuadrilla en un calendario y un mapa de sedes, y mide el cumplimiento del SLA. Tiene 5 roles, aprobación de cambios con auditoría y una vista propia para cada cliente.

**Correo del cliente → solicitud con SLA → cotización → programación → ejecución → informe y cierre**

| Programación por cuadrilla | Mapa de zonas y sedes |
|---|---|
| ![Calendario de visitas de mantenimiento con cuadrillas asignadas](public/media/mantenimiento/programacion.webp) | ![Mapa de Colombia con las sedes de los clientes por región](public/media/mantenimiento/mapa-zonas.webp) |

- 81 zonas, 130 sedes activas de 23 clientes y 55 personas en cuadrillas.

> Logos, clientes y nombres del personal difuminados por confidencialidad.

### 04 · Sistema de fabricación de ductos — del plano DWG a la pieza despachada
`En uso en planta` · Python · Flask · MySQL · ezdxf · LibreDWG · openpyxl · Chart.js · Apps Script · AWS

Sistema para una planta de ductos HVAC. Lee los planos DWG o el despiece en Excel, calcula las piezas y la lámina de cada orden, sigue cada pieza por las etapas de su proceso (galvanizada o cold rolled) con control de calidad, mide la productividad desde tablets en cada área, controla láminas, rollos, desbobinador y repuestos, y cierra con remisión y confirmación de entrega.

**Plano DWG o Excel → despiece y lámina → producción por etapa → control de calidad → despacho y entrega**

| Centro de control | Inventario y desbobinador |
|---|---|
| ![Centro de control de la planta de ductos](public/media/ductos/centro-control.webp) | ![Inventario de láminas y rollos con el desbobinador](public/media/ductos/inventario.webp) |

- 2.405 piezas en curso seguidas una por una y 977 despachadas en el mes.
- 14,2 m²/h de productividad de planta medida desde las tablets.
- 190 piezas y 707 ubicaciones leídas automáticamente de un solo plano.

> Logos, nombres del personal, cliente y vehículos difuminados por confidencialidad.

### 05 · Monitoreo del espectro radioeléctrico
`UIS · Agencia Nacional del Espectro · 2025` · Python · Machine Learning · EDA · DSP

Dashboard casi en tiempo real que procesa millones de datos crudos de un analizador de espectro, detecta picos altos, interferencias y anomalías en señales RF, y muestra el punto exacto de cada medición. Hacía parte de un sistema de monitoreo más grande.

### 06 · MVP para finanzas
`En desarrollo` · Producto propio para el público de finanzas.

### Además · Integraciones y automatizaciones con n8n
Muchos flujos que conectan CRMs, formularios, correo, hojas de cálculo y otras herramientas por API, para que la información se mueva sola entre sistemas.

---

## Sobre mí

Ingeniera electrónica de la Universidad Industrial de Santander (UIS), especializada en inteligencia artificial, ciencia de datos y desarrollo de software. Diseño soluciones de punta a punta con LLMs, agentes de IA, pipelines RAG, machine learning y procesamiento de grandes volúmenes de datos y señales. Desarrollo sistemas a la medida, automatizaciones y dashboards que optimizan procesos operativos y administrativos en entornos industriales, integrando hardware, datos e IA en soluciones aplicadas al negocio.

## Experiencia

- **May 2026 – actual · Analista de Planeación Estratégica, IA y Transformación Digital** — Proyectos y Servicios S.A.S.
- **Oct 2025 – abr 2026 · Implementación de videovigilancia** — Intermegamundo Partners S.A.S.
- **Sep – dic 2025 · Ingeniera de Datos y Machine Learning** — UIS · Agencia Nacional del Espectro
- **Jul – dic 2025 · Ingeniera de IA y Automatizaciones** — Black Swan S.A.S.
- **Sep 2024 – feb 2025 · Practicante de IA generativa** — TES America Andina S.A.S. (sistema RAG: 70 % menos tiempo de búsqueda técnica)

**Formación:** Ingeniería Electrónica, UIS (2020 – 2025) · Intercambio en robótica, Universidade Federal de Uberlândia (2023) · Técnico en Sistemas, SENA.

## Servicios

- **Sistemas a medida** para bodega, despacho, importaciones, mantenimiento o planta.
- **Agentes de IA con voz y RAG** que responden con el conocimiento de la empresa.
- **CRM:** creación a la medida, implementación y gestión.
- **Visión artificial aplicada** a verificación de productos.
- **Tableros de datos** e indicadores.
- **Automatizaciones e integraciones** entre herramientas.

## Herramientas

- **Desarrollo web:** React, Vite, Flask, FastAPI, PHP, SQLAlchemy, PostgreSQL, MySQL
- **Visión artificial:** PyTorch, YOLO-World, DINOv2, RapidOCR
- **Datos:** Python, pandas, Plotly, Streamlit, Excel
- **Inteligencia artificial:** LLM, agentes de IA y de voz, RAG, machine learning, embeddings, procesamiento de señales
- **CRM:** creación a la medida, implementación, gestión y soporte
- **Nube y automatización:** Azure, AWS, Microsoft Graph, OneDrive, Apps Script, n8n

## Contacto

- Correo: cabcabrales1403@gmail.com
- WhatsApp: +57 312 890 7865
- LinkedIn: [Camila Andrea Beleño Cabrales](https://www.linkedin.com/in/camila-andreabele%C3%B1o-cabrales)

---

<details>
<summary><b>Sobre este repositorio (el sitio web)</b></summary>

El portafolio es una página en **React + Vite**, animada con **Framer Motion** y con una escena 3D en **Three.js / React Three Fiber**. Se publica sola en GitHub Pages con cada cambio en `main` (`.github/workflows/deploy.yml`).

- Todo el contenido (proyectos, textos, métricas, imágenes y videos) está en `src/data.js`.
- Las imágenes van en `public/media/<proyecto>/` (ver `public/media/LEEME.md`).
- Para verlo en tu computador: `npm install` y luego `npm run dev`.

</details>
