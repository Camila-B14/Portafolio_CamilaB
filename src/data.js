// Todo el contenido del portafolio vive aquí: para agregar un proyecto o cambiar un texto
// no hace falta tocar los componentes.
//
// IMÁGENES: guárdalas en public/media/<proyecto>/ y escribe la ruta en `src` con media('...').
//   Ejemplo: { label: 'Mesa de empaque', src: media('packcheck/mesa.webp'), alt: 'Operaria verificando una caja' }
//   Sin `src`, la página muestra el espacio "Captura pendiente".
// VIDEOS: agrega a un proyecto  video: { youtube: 'ID_DEL_VIDEO' }
//   o un archivo propio           video: { src: media('packcheck/demo.mp4'), poster: media('packcheck/poster.webp') }
//   Con `video`, aparece el botón "Ver video" en la tarjeta del proyecto.

const media = (path) => `${import.meta.env.BASE_URL}media/${path}`

export const profile = {
  name: 'Camila Beleño',
  fullName: 'Ing. Camila Andrea Beleño Cabrales',
  title: 'Ingeniera de Inteligencia Artificial',
  location: 'Bucaramanga, Colombia',
  email: 'cabcabrales1403@gmail.com',
  whatsapp: 'https://wa.me/573128907865',
  phone: '+57 312 890 7865',
  linkedin: 'https://www.linkedin.com/in/camila-andreabele%C3%B1o-cabrales',
  github: 'https://github.com/Camila-B14',
  githubLabel: 'github.com/Camila-B14',
}

export const filters = [
  { id: 'todos', label: 'Todos' },
  { id: 'vision', label: 'Visión artificial' },
  { id: 'web', label: 'Sistemas web' },
  { id: 'datos', label: 'Datos y tableros' },
  { id: 'auto', label: 'Automatización' },
]

export const projects = [
  {
    id: 'packcheck',
    index: '01',
    name: 'PackCheck',
    categories: ['vision', 'web', 'datos'],
    status: { tone: 'live', label: 'En piloto en producción · desde oct. 2026' },
    tagline: 'Del corte de pedidos del día a la caja cerrada: todo el despacho controlado en un solo sistema.',
    summary:
      'Sistema web a la medida para el área de despacho de una empresa colombiana de e-commerce. Carga en bloque los documentos de pedidos que exportan las plataformas de venta, entiende qué lleva cada pedido, lo pasa de inmediato a la mesa de empaque y allí verifica cada caja con visión artificial antes de cerrarla. Cada rol tiene su vista y la operación se mide día a día.',
    flow: ['Carga masiva del día', 'Lectura de pedidos', 'Mesa de empaque', 'Visión artificial', 'Métricas diarias'],
    metrics: [
      { value: 77, of: 77, label: 'guías leídas y cuadradas en cortes reales' },
      { value: 0, of: 45, label: 'cajas incorrectas aprobadas en la prueba de visión', good: 'low' },
      { value: 14, of: 15, label: 'cajas correctas aprobadas en la misma prueba' },
      { value: 45, label: 'pruebas automáticas con documentos reales' },
    ],
    caseStudy: {
      problem:
        'Una bodega que despacha decenas de pedidos al día desde varias plataformas de venta, con presentaciones X2/X3, combos y clientes repetidos en varias guías. Revisar a mano qué lleva cada caja era lento, y un producto o una cantidad equivocada significaba devolución, reenvío y un cliente molesto.',
      solution: [
        'Carga masiva del corte del día: se suben de una vez los documentos que exportan las plataformas de pedidos y cada transportadora, y el sistema cuadra lo leído contra los totales del mismo documento.',
        'Interpretación del pedido: traduce cada publicación a los productos reales que van en la caja (presentaciones X2/X3 y combos) y detecta pedidos duplicados del mismo destinatario.',
        'Paso inmediato a la mesa de empaque: cada pedido entra en la cola del empacador con lo que debe llevar.',
        'Verificación con visión artificial: foto de la caja abierta, detección y reconocimiento de cada producto, lectura de etiquetas y una explicación clara de lo que falta, lo que sobra o lo que no se reconoce.',
        'Excepciones con autorización del supervisor, trazabilidad completa y foto de evidencia de cada caja.',
        'Roles con permisos y vistas propias, métricas diarias de la operación y reentrenamiento automático del modelo cada noche con las fotos nuevas.',
      ],
      role:
        'Diseño y desarrollo de punta a punta: levantamiento del proceso en bodega, lectura de documentos, reglas de negocio, modelo de datos, visión artificial, interfaz por rol, métricas, despliegue en Azure, plan de lanzamiento y manuales de usuario.',
    },
    stack: ['React', 'FastAPI', 'PostgreSQL', 'PyTorch', 'YOLO-World', 'DINOv2', 'RapidOCR', 'Azure'],
    shots: [
      { label: 'Caja correcta · empacada', src: media('packcheck/caja-correcta.webp'), alt: 'PackCheck aprueba una caja: los 8 productos detectados coinciden con la guía' },
      { label: 'Faltan productos', src: media('packcheck/falta-producto.webp'), alt: 'PackCheck rechaza una caja: faltan 2 unidades y hay productos que no van en el pedido' },
      { label: 'Objetos sin reconocer', src: media('packcheck/no-reconocidos.webp'), alt: 'PackCheck marca objetos no reconocidos y productos de otra marca en la caja' },
    ],
    gallery: [
      { label: 'Producto que no va en el pedido', src: media('packcheck/producto-extra.webp'), alt: 'PackCheck detecta un producto que no corresponde a la guía' },
    ],
    video: null,
    links: [],
    note: 'Código privado del cliente. Las imágenes son de pruebas reales en bodega.',
  },
  {
    id: 'importaciones',
    index: '02',
    name: 'Sistema de importaciones',
    categories: ['web', 'datos'],
    status: { tone: 'live', label: 'En uso · 2026' },
    tagline: 'Se sube la orden de compra y la factura en PDF, y el sistema arma la operación completa.',
    summary:
      'Sistema web a la medida, con su tablero de control, para el área de importaciones de una empresa colombiana. Lee las órdenes de compra y facturas del proveedor, detecta contenedores, referencias y precios, y calcula los vencimientos de pago con sus descuentos por pronto pago.',
    flow: ['PDF de orden y factura', 'Contenedores y referencias', 'Revisión', 'Pagos y vencimientos', 'Tablero'],
    metrics: [
      { value: 20, label: 'contenedores detectados en una sola carga de PDF' },
      { value: 22, label: 'referencias leídas de la misma orden de compra' },
      { value: 4, label: 'fechas de pago calculadas con su descuento por pronto pago' },
      { text: 'USD · COP', label: 'costos por referencia con la TRM de la factura' },
    ],
    caseStudy: {
      problem:
        'Cada importación llega con órdenes de compra y facturas de decenas de contenedores y referencias. Digitarlas, cruzarlas con el catálogo y vigilar los vencimientos de pago en archivos de Excel tomaba horas y dejaba espacio para errores costosos.',
      solution: [
        'Lectura automática de la orden de compra y la factura en PDF: proveedor, fechas, TRM, contenedores, referencias, cantidades y costos.',
        'Cruce de cada referencia detectada con el catálogo, y una pantalla de revisión para corregir antes de guardar.',
        'Cálculo de vencimientos a 45, 69 y 89 días con su descuento por pronto pago, y el pago pleno.',
        'Registro de pagos y notas crédito por operación.',
        'Sincronización con los archivos maestros en OneDrive y usuarios con roles.',
        'Tablero de control: inversión total, contenedores, unidades, llegadas del mes, historial de costos en USD y COP y referencias en producción.',
      ],
      role: 'Análisis del proceso, diseño de la base de datos, lectores de PDF, desarrollo del sistema web y del tablero, e interfaz.',
    },
    stack: ['PHP', 'Python', 'Streamlit', 'pandas', 'Plotly', 'Microsoft Graph', 'OneDrive'],
    shots: [
      { label: 'Carga de orden de compra y factura', src: media('importaciones/carga-factura.webp'), alt: 'El sistema detecta 20 contenedores y 22 referencias de una orden de compra y calcula los vencimientos de pago' },
      { label: 'Referencias por contenedor', src: media('importaciones/referencias.webp'), alt: 'Revisión de las referencias detectadas en cada contenedor, con datos confidenciales difuminados' },
      { label: 'Tablero: modelos en fabricación', src: media('importaciones/tablero-produccion.webp'), alt: 'Tablero de control con las referencias en fabricación, sus cantidades y la fecha estimada de despacho' },
    ],
    video: null,
    links: [{ label: 'Código del tablero', href: 'https://github.com/Camila-B14/Dashboard_logistica_distribucion_PYS' }],
    note: 'Logos, datos del proveedor, modelos, códigos y costos difuminados por confidencialidad.',
  },
  {
    id: 'mantenimiento',
    index: '03',
    name: 'Sistema de mantenimiento',
    categories: ['web', 'datos', 'auto'],
    status: { tone: 'live', label: 'Sistema a la medida · 2026' },
    tagline: 'Cada aviso de mantenimiento, del correo del cliente al informe final, con su plazo, su cuadrilla y su indicador.',
    summary:
      'Sistema web para el área de mantenimientos preventivos y correctivos de una empresa de servicios con cobertura nacional. Convierte los correos de los clientes en solicitudes con plazo según la prioridad, controla las cotizaciones, programa las visitas por cuadrilla en un calendario y un mapa de sedes, y mide el cumplimiento del SLA.',
    flow: ['Correo del cliente', 'Solicitud con SLA', 'Cotización', 'Programación', 'Ejecución', 'Informe y cierre'],
    metrics: [
      { value: 81, label: 'zonas del país en el mapa de planeación' },
      { value: 130, label: 'sedes activas de 23 clientes' },
      { value: 55, label: 'personas organizadas en cuadrillas' },
      { value: 5, label: 'roles, de administración a cliente' },
    ],
    caseStudy: {
      problem:
        'Los avisos de mantenimiento llegaban por correo y se seguían en hojas de Excel. No había una forma rápida de saber en qué iba cada solicitud, quién la tenía, si se iba a cumplir el plazo acordado con el cliente o qué cuadrilla estaba libre para una visita.',
      solution: [
        'Lectura automática del buzón de avisos: identifica la empresa por el dominio del remitente, crea la solicitud y estima la prioridad por las palabras del correo.',
        'Plazo (SLA) calculado según la prioridad, 7, 14 o 21 días, con días adicionales justificados y estados a tiempo, en riesgo y vencido.',
        'Cotizaciones con aprobación del cliente: la visita queda bloqueada hasta que se aprueba.',
        'Planeación: clientes con contrato y sus sedes en un mapa, personal, cuadrillas y un calendario de visitas periódicas que se reprograman arrastrándolas.',
        'Registro de llegada y salida de los técnicos, envío del informe y cierre comparado contra la fecha límite.',
        'Cinco roles con permisos propios, aprobación de cambios sensibles con auditoría, notificaciones internas y un tablero de indicadores; cada cliente ve solo los datos de su empresa.',
      ],
      role:
        'Diseño y desarrollo completo: modelo de datos de los dos módulos, lector de correo, reglas de SLA, API de planeación, interfaz, roles, auditoría y documentación de instalación.',
    },
    stack: ['PHP', 'MySQL', 'JavaScript', 'API REST', 'Leaflet', 'IMAP'],
    shots: [
      { label: 'Programación de visitas por cuadrilla', src: media('mantenimiento/programacion.webp'), alt: 'Calendario mensual de visitas de mantenimiento con cuadrillas asignadas y su ocupación' },
      { label: 'Mapa de zonas y sedes', src: media('mantenimiento/mapa-zonas.webp'), alt: 'Mapa de Colombia con las sedes de los clientes agrupadas por región' },
      { label: 'Indicadores de SLA', src: media('mantenimiento/dashboard.webp'), alt: 'Tablero de cumplimiento del SLA por prioridad y estado de las solicitudes' },
    ],
    gallery: [
      { label: 'Solicitudes registradas', src: media('mantenimiento/solicitudes.webp'), alt: 'Listado de avisos con prioridad, cotización, fecha límite y cumplimiento' },
      { label: 'Registro de un nuevo aviso', src: media('mantenimiento/nuevo-aviso.webp'), alt: 'Formulario para registrar un aviso; el sistema calcula la fecha límite según la prioridad' },
    ],
    video: null,
    links: [],
    note: 'Logos, clientes y nombres del personal difuminados por confidencialidad.',
  },
  {
    id: 'ductos',
    index: '04',
    name: 'Sistema de fabricación de ductos',
    categories: ['web', 'datos', 'auto'],
    status: { tone: 'live', label: 'En uso en planta · 2026' },
    tagline: 'Del plano de ingeniería a la pieza despachada: toda la planta de ductos HVAC en un solo sistema.',
    summary:
      'Sistema web para una planta de fabricación de ductos HVAC. Recibe los planos DWG o el despiece en Excel, saca las piezas y la lámina que necesita cada orden, sigue cada pieza por las etapas de su proceso, mide la productividad desde tablets en cada área, controla el inventario de láminas, rollos y repuestos, y cierra con la remisión y la confirmación de entrega.',
    flow: ['Plano DWG o Excel', 'Despiece y lámina', 'Producción por etapa', 'Control de calidad', 'Despacho y entrega'],
    metrics: [
      { text: '2.405', label: 'piezas de las órdenes en curso, seguidas una por una' },
      { value: 977, label: 'piezas despachadas en el mes' },
      { text: '14,2 m²/h', label: 'productividad de planta medida desde las tablets' },
      { value: 190, label: 'piezas leídas automáticamente de un solo plano DWG' },
    ],
    caseStudy: {
      problem:
        'La planta recibía planos de ingeniería con cientos de piezas por orden y llevaba el avance, la lámina y las horas del personal en papel y hojas de cálculo. No se sabía con certeza en qué etapa iba cada pieza, si la lámina en bodega alcanzaba para las órdenes en curso ni cuánto producía cada área.',
      solution: [
        'Lectura de planos DWG y despieces en Excel: detecta las piezas, sus medidas, el material y su ubicación en el plano, con control de revisiones del plano.',
        'Producción pieza por pieza con el proceso propio de cada lámina: galvanizada y cold rolled, desde corte hasta pintura o aislamiento, y control de calidad que puede devolver piezas a un área anterior con su motivo.',
        'Tablets en cada área: el personal inicia su sesión, trabaja solo o en grupo, marca lo terminado y registra pausas y paradas; de ahí salen los m² por hora, por área, por orden y por colaborador.',
        'Inventario de láminas y rollos por calibre en m² y kg, con el desbobinador y sus cuatro puestos, el balance de lámina según planos frente a la real utilizada y una alerta si la lámina podría no alcanzar.',
        'Repuestos de máquinas con foto y alertas de reposición, y solicitudes de compra.',
        'Despachos con remisión, vehículo y conductor, firma y confirmación de entrega; al entregar todas las piezas la orden se finaliza sola.',
        'Centro de control y reportes de planta, exportación a Excel, permisos por rol y despliegue en la nube.',
      ],
      role:
        'Diseño y desarrollo completo: levantamiento de los procesos de planta, lectura de planos DWG, modelo de datos, reglas de producción por tipo de lámina, integración con las tablets, inventario, reportes, despliegue en AWS y documentación.',
    },
    stack: ['Python', 'Flask', 'MySQL', 'ezdxf', 'LibreDWG', 'openpyxl', 'Chart.js', 'Apps Script', 'AWS'],
    shots: [
      { label: 'Centro de control de la planta', src: media('ductos/centro-control.webp'), alt: 'Centro de control: órdenes en curso, piezas listas, despachos, inventario y balance de lámina' },
      { label: 'Inventario y desbobinador', src: media('ductos/inventario.webp'), alt: 'Inventario de láminas y rollos por calibre con los cuatro puestos del desbobinador' },
      { label: 'Plano DWG y despiece', src: media('ductos/plano-dwg.webp'), alt: 'Orden con su plano DWG: 190 piezas y 707 ubicaciones detectadas automáticamente' },
    ],
    gallery: [
      { label: 'Productividad desde las tablets', src: media('ductos/productividad.webp'), alt: 'Productividad en m² por hora de toda la planta y por área' },
      { label: 'Reportes de la planta', src: media('ductos/graficas.webp'), alt: 'Gráficas de productividad, m² por área, órdenes por estado y piezas por tipo de lámina' },
      { label: 'Producción por etapa', src: media('ductos/produccion-etapa.webp'), alt: 'Piezas por etapa de producción con la opción de moverlas a la siguiente' },
      { label: 'Piezas de una orden', src: media('ductos/piezas.webp'), alt: 'Listado de las piezas de una orden con medidas, m², material y etapa' },
      { label: 'Remisiones y entregas', src: media('ductos/remisiones.webp'), alt: 'Remisiones de despacho en camino con confirmación de entrega' },
    ],
    video: null,
    links: [],
    note: 'Logos, nombres del personal, cliente y vehículos difuminados por confidencialidad.',
  },
  {
    id: 'espectro',
    index: '05',
    name: 'Monitoreo del espectro radioeléctrico',
    categories: ['datos'],
    status: { tone: 'live', label: 'UIS · Agencia Nacional del Espectro · 2025' },
    tagline: 'Millones de mediciones de un analizador de espectro convertidas en alertas casi en tiempo real.',
    summary:
      'Dashboard casi en tiempo real para el monitoreo del espectro radioeléctrico, desarrollado en la UIS para un proyecto con la Agencia Nacional del Espectro. Procesa millones de datos crudos de un analizador de espectro, detecta los picos altos y el comportamiento anómalo en cada punto, y muestra el lugar exacto de la medición. Hacía parte de un sistema más grande de monitoreo.',
    flow: ['Analizador de espectro', 'Pipeline en Python', 'Métricas y anomalías', 'Dashboard y mapa'],
    visual: 'spectrum',
    metrics: [
      { text: 'Millones', label: 'de datos crudos de RF procesados' },
      { text: 'En vivo', label: 'detección de picos casi en tiempo real por punto de medición' },
    ],
    caseStudy: {
      problem:
        'Los analizadores de espectro generan volúmenes enormes de datos crudos. Encontrar a tiempo los picos de potencia, las interferencias y su ubicación exigía revisar mediciones a mano, sin una vista clara de qué pasaba en cada punto.',
      solution: [
        'Procesamiento de grandes volúmenes de datos crudos del espectro radioeléctrico, garantizando su integridad y trazabilidad.',
        'Análisis exploratorio, estadística y machine learning para detectar patrones, interferencias y anomalías en las señales RF.',
        'Pipelines automatizados en Python para calcular las métricas espectrales y exportar los resultados de forma estructurada.',
        'Dashboard casi en tiempo real con los picos altos y el comportamiento por punto, ubicando en el mapa el lugar exacto de cada medición.',
        'Criterios normativos colombianos e internacionales integrados en la analítica, con documentación técnica completa.',
      ],
      role: 'Ingeniera de datos y machine learning: procesamiento de datos, analítica de señales RF, pipelines y dashboard de monitoreo.',
    },
    stack: ['Python', 'Machine Learning', 'EDA', 'Estadística', 'DSP', 'Dashboards'],
    shots: [],
    video: null,
    links: [],
    note: 'La animación ilustra el tipo de monitoreo; las capturas del sistema están en preparación.',
  },
  {
    id: 'finanzas',
    index: '06',
    name: 'MVP para finanzas',
    categories: ['web', 'datos'],
    status: { tone: 'wait', label: 'MVP en desarrollo' },
    tagline: 'Un producto propio pensado para el público de finanzas.',
    summary: 'En construcción. Aquí se podrá seguir su avance y ver las primeras pantallas.',
    pending: true,
    stack: ['Producto propio', 'Finanzas'],
  },
]

export const services = [
  {
    title: 'Sistemas a medida para la operación',
    text: 'Aplicaciones web para bodega, despacho, importaciones, mantenimiento o planta, pensadas para quien las usa todo el día.',
    tag: 'React · FastAPI · PHP · PostgreSQL',
  },
  {
    title: 'Agentes de IA con voz y RAG',
    text: 'Agentes que conversan por voz o por chat y responden con el conocimiento de tu empresa: documentos, políticas, catálogos y procesos.',
    tag: 'Agentes de voz · RAG · LLM',
  },
  {
    title: 'CRM: creación y gestión',
    text: 'Creo CRMs a la medida o implemento y administro el tuyo: embudo de ventas, seguimiento de clientes, automatizaciones, reportes y capacitación del equipo.',
    tag: 'Creación · Implementación · Gestión',
  },
  {
    title: 'Visión artificial aplicada',
    text: 'Verificación con cámara de lo que entra y sale: productos, cantidades, etiquetas y evidencia fotográfica.',
    tag: 'YOLO · DINOv2 · OCR',
  },
  {
    title: 'Tableros de datos',
    text: 'Tus archivos y sistemas convertidos en indicadores claros, alertas de vencimiento y detalle a un clic.',
    tag: 'Python · Streamlit · Plotly',
  },
  {
    title: 'Automatizaciones e integraciones',
    text: 'Flujos que mueven información entre tu CRM, tus formularios, el correo y tus demás herramientas sin copiar y pegar.',
    tag: 'n8n · APIs · Microsoft 365',
  },
]

export const process = [
  { step: 'Entender', text: 'Voy a la operación, observo el proceso real y mido dónde se pierde tiempo o se cometen errores.' },
  { step: 'Diseñar', text: 'Defino el flujo, las reglas de negocio y las pantallas con quienes las van a usar.' },
  { step: 'Construir y probar', text: 'Desarrollo por etapas y pruebo con documentos y datos reales, no con ejemplos inventados.' },
  { step: 'Desplegar y acompañar', text: 'Pongo el sistema en producción, capacito por rol y dejo manuales y respaldos.' },
]

export const experience = [
  {
    period: 'May 2026 – actual',
    role: 'Analista de Planeación Estratégica · IA y Transformación Digital',
    org: 'Proyectos y Servicios S.A.S. · Sistemas HVAC industriales',
    points: [
      'Iniciativas de IA y automatización para procesos administrativos y operativos.',
      'Sistema integral para la fábrica de ductos: planos, extracción automática de piezas y trazabilidad en planta.',
      'Sistemas a la medida para distintas áreas, incluida contabilidad, y dashboards de indicadores para la gerencia.',
      'Seguimiento automático de órdenes de trabajo y control presupuestal con análisis de viabilidad.',
    ],
  },
  {
    period: 'Oct 2025 – abr 2026',
    role: 'Implementación de tecnología de videovigilancia',
    org: 'Intermegamundo Partners S.A.S. · Curumaní, Cesar',
    points: ['Cámaras y grabadores DVR/NVR, plataforma de captura y almacenamiento, y su mantenimiento.'],
  },
  {
    period: 'Sep – dic 2025',
    role: 'Ingeniera de Datos y Machine Learning',
    org: 'UIS · Agencia Nacional del Espectro',
    points: ['Analítica de grandes volúmenes de datos del espectro radioeléctrico, detección de anomalías en señales RF y pipelines en Python.'],
  },
  {
    period: 'Jul – dic 2025',
    role: 'Ingeniera de IA y Automatizaciones',
    org: 'Black Swan S.A.S.',
    points: [
      'Agentes de IA y pipelines RAG con LangChain y LLMs; chatbots conectados a bases SQL y APIs REST.',
      'Flujos automatizados de punta a punta con n8n, Make y Zapier.',
    ],
  },
  {
    period: 'Sep 2024 – feb 2025',
    role: 'Practicante · Desarrollo de IA generativa',
    org: 'TES America Andina S.A.S. · Proyecto de grado',
    points: ['Sistema RAG para consultar la normativa del espectro radioeléctrico: 70 % menos tiempo en búsquedas técnicas.'],
  },
]

export const education = [
  { period: '2020 – 2025', title: 'Ingeniería Electrónica', org: 'Universidad Industrial de Santander (UIS)' },
  { period: '2023', title: 'Intercambio académico · robótica', org: 'Universidade Federal de Uberlândia · Brasil' },
  { period: '2018 – 2019', title: 'Técnico en Sistemas', org: 'SENA' },
]

export const languages = ['Español · nativo', 'Portugués · avanzado', 'Inglés · técnico']

export const stack = [
  { group: 'IA generativa', items: ['LLM', 'Agentes de IA', 'RAG', 'LangChain', 'Prompt engineering', 'Agentes de voz'] },
  { group: 'Machine learning y señales', items: ['Modelos supervisados', 'Detección de anomalías', 'NLP', 'DSP', 'Análisis espectral RF'] },
  { group: 'Visión artificial', items: ['PyTorch', 'YOLO-World', 'DINOv2', 'RapidOCR'] },
  { group: 'Datos', items: ['Python', 'pandas', 'ETL/ELT', 'Power BI', 'Streamlit', 'Dash', 'Plotly'] },
  { group: 'Desarrollo', items: ['React', 'Node.js', 'FastAPI', 'Flask', 'PHP', 'APIs REST', 'SQL'] },
  { group: 'Bases de datos', items: ['PostgreSQL', 'MySQL', 'Supabase', 'Pinecone', 'ChromaDB'] },
  { group: 'Automatización y CRM', items: ['n8n', 'Make', 'Zapier', 'RPA', 'CRM a la medida'] },
  { group: 'Nube y hardware', items: ['Azure', 'AWS', 'Arduino', 'ESP32', 'MATLAB/Simulink'] },
]
