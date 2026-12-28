export type Lang = 'es' | 'en';

export type ProjectCategory = 'all' | 'data-bi' | 'automation' | 'web';

export interface ProjectCaseStudy {
  id: string;
  year: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: Record<Lang, string>;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  keyMetric: Record<Lang, string>;
  stack: string[];
  problem: Record<Lang, string>;
  solution: Record<Lang, string>;
  results: Record<Lang, string[]>;
  repoUrl?: string;
  liveUrl?: string;
}

export interface ImpactMetric {
  value: string;
  label: Record<Lang, string>;
  detail: Record<Lang, string>;
  accent?: boolean;
}

export interface StackBlock {
  code: string;
  title: Record<Lang, string>;
  items: string[];
}

export interface TimelineEntry {
  period: Record<Lang, string>;
  role: Record<Lang, string>;
  organization: Record<Lang, string>;
  kind: 'work' | 'education';
}

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: '-40%',
    label: {
      es: 'Latencia ETL',
      en: 'ETL Latency',
    },
    detail: {
      es: 'Reducción en latencia de procesamiento ETL mediante pipelines en Python y SQL.',
      en: 'Reduction in ETL processing latency through automated Python and SQL pipelines.',
    },
    accent: true,
  },
  {
    value: '75%',
    label: {
      es: 'Cobertura Operativa',
      en: 'Operational Coverage',
    },
    detail: {
      es: 'Cobertura operativa de reportería en cuentas globales de telecomunicaciones.',
      en: 'Operational reporting coverage across global telecommunications accounts.',
    },
  },
  {
    value: '-15%',
    label: {
      es: 'Fuga de Conversión',
      en: 'Conversion Leakage',
    },
    detail: {
      es: 'Fuga de conversión detectada y corregida en embudos comerciales (Call X Sale).',
      en: 'Conversion leakage identified and corrected across commercial funnels (Call X Sale).',
    },
    accent: true,
  },
  {
    value: '-30%',
    label: {
      es: 'Inactividad Técnica',
      en: 'Technical Downtime',
    },
    detail: {
      es: 'Disminución de inactividad técnica mediante diagnóstico sistemático de infraestructura.',
      en: 'Decrease in technical downtime via systematic infrastructure diagnostics.',
    },
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'centro-mando-mar',
    year: '2026',
    category: 'data-bi',
    categoryLabel: {
      es: 'Data & BI / IA',
      en: 'Data & BI / AI',
    },
    title: {
      es: 'Centro de Mando MAR',
      en: 'MAR Command Center',
    },
    summary: {
      es: 'Portal analítico web construido con Python, DuckDB y Apache Parquet con sincronizador RPA en cascada y asistente de consulta ejecutiva.',
      en: 'Web analytics portal built with Python, DuckDB, and Apache Parquet featuring a cascading RPA sync engine and executive query assistant.',
    },
    keyMetric: {
      es: 'OLAP sub-segundo · Parquet',
      en: 'Sub-second OLAP · Parquet',
    },
    stack: ['Python', 'DuckDB', 'Apache Parquet', 'FastAPI', 'React', 'RPA'],
    problem: {
      es: 'La operación consolidaba múltiples reportes planos y consultas dispersas de alto volumen con tiempos de carga elevados y dependencia de actualizaciones manuales.',
      en: 'Operations consolidated multiple flat reports and high-volume queries with slow load times and manual refresh dependencies.',
    },
    solution: {
      es: 'Se diseñó un portal analítico desacoplado sobre almacenamiento columnar Apache Parquet consultado en memoria con DuckDB, acompañado de un sincronizador RPA en cascada y un asistente de consultas ejecutivas.',
      en: 'Designed a decoupled analytics portal over columnar Apache Parquet queried in-memory via DuckDB, paired with a cascading RPA sync pipeline and an executive query assistant.',
    },
    results: {
      es: [
        'Agregaciones analíticas sub-segundo sobre históricos operativos sin saturar servidores transaccionales.',
        'Sincronización desatendida en cascada que elimina pasos repetitivos de actualización.',
        'Consulta ejecutiva unificada de KPIs, control estadístico y alertas desde una sola interfaz web.',
      ],
      en: [
        'Sub-second analytical aggregations over historical operational datasets without loading transactional DBs.',
        'Unattended cascading sync eliminating repetitive manual refresh cycles.',
        'Unified executive consultation of KPIs, statistical process control, and alerts in one web interface.',
      ],
    },
    repoUrl: 'https://github.com/elburgos2000/telecom-bi-warehouse-dashboard',
  },
  {
    id: 'automatizacion-vodafone',
    year: '2025 – 2026',
    category: 'data-bi',
    categoryLabel: {
      es: 'BI & ETL',
      en: 'BI & ETL',
    },
    title: {
      es: 'Automatización de Reportería & Bonos Vodafone',
      en: 'Vodafone Reporting & Bonus Automation',
    },
    summary: {
      es: 'Optimización de consultas T-SQL (CTEs, Window Functions) y flujos en Python/Polars, reduciendo tiempos de entrega en 40%.',
      en: 'T-SQL query optimization (CTEs, Window Functions) and Python/Polars pipelines reducing reporting delivery times by 40%.',
    },
    keyMetric: {
      es: '-40% tiempo de entrega',
      en: '-40% delivery latency',
    },
    stack: ['T-SQL', 'Python', 'Polars', 'Pandas', 'Power BI', 'DAX'],
    problem: {
      es: 'Los cierres de reportería y consolidación de incentivos requerían múltiples cruces en hojas de cálculo con alto riesgo de inconsistencias y cuellos de botella en SQL.',
      en: 'Reporting closures and incentive reconciliations relied on multi-file spreadsheet joins with high discrepancy risk and SQL bottlenecks.',
    },
    solution: {
      es: 'Reescritura de consultas críticas en T-SQL usando CTEs y funciones de ventana junto con pipelines vectorizados en Python y Polars para validación automática y carga limpia hacia Power BI.',
      en: 'Refactored critical T-SQL queries using CTEs and window functions combined with vectorized Python/Polars pipelines for automated validation and clean Power BI ingestion.',
    },
    results: {
      es: [
        'Reducción de hasta 40% en la latencia de procesamiento y entrega de reportes operativos.',
        'Eliminación de reconciliaciones manuales recurrentes entre tablas de negocio.',
        'Cobertura operativa consistente para cuentas globales de telecomunicaciones.',
      ],
      en: [
        'Up to 40% reduction in operational processing and reporting delivery latency.',
        'Eliminated recurring manual reconciliations across core business tables.',
        'Consistent operational reporting coverage across global telecom accounts.',
      ],
    },
  },
  {
    id: 'call-x-sale',
    year: '2025',
    category: 'data-bi',
    categoryLabel: {
      es: 'Analytics',
      en: 'Analytics',
    },
    title: {
      es: 'Rastreador de Conversión Call X Sale',
      en: 'Call X Sale Conversion Tracker',
    },
    summary: {
      es: 'Modelo visual estratégico que identificó una pérdida del 15% en conversión comercial operativa.',
      en: 'Strategic visual analytics model that identified a 15% operational commercial conversion leakage.',
    },
    keyMetric: {
      es: '-15% fuga detectada',
      en: '-15% leakage uncovered',
    },
    stack: ['Power BI', 'DAX', 'SQL Server', 'Window Functions', 'Modelado Estrella'],
    problem: {
      es: 'La dirección carecía de trazabilidad granular entre el volumen de llamadas atendidas y el cierre efectivo de ventas por segmento y equipo.',
      en: 'Leadership lacked granular traceability between handled call volume and closed sales across segments and teams.',
    },
    solution: {
      es: 'Se construyó un modelo dimensional en Power BI alimentado por consultas SQL con funciones de ventana para descomponer cada etapa del embudo Call X Sale.',
      en: 'Built a dimensional Power BI model fed by window-function SQL queries to decompose each stage of the Call X Sale conversion funnel.',
    },
    results: {
      es: [
        'Detección y cuantificación de una fuga del 15% en la conversión de embudos comerciales.',
        'Visibilidad accionable por campaña, supervisor y franja horaria para gerencia operativa.',
        'Base estandarizada de KPIs para seguimiento semanal de rendimiento comercial.',
      ],
      en: [
        'Detected and quantified a 15% leakage across commercial conversion funnels.',
        'Actionable visibility by campaign, supervisor, and time slot for operations leadership.',
        'Standardized KPI foundation for weekly commercial performance tracking.',
      ],
    },
  },
  {
    id: 'axioma-liquidacion',
    year: '2026',
    category: 'automation',
    categoryLabel: {
      es: 'Automatización',
      en: 'Automation',
    },
    title: {
      es: 'A.X.I.O.M.A — Motor de Liquidación',
      en: 'A.X.I.O.M.A — Incentive Settlement Engine',
    },
    summary: {
      es: 'Sistema automatizado de cálculo de incentivos y auditoría de reglas de negocio para operación BPO.',
      en: 'Automated incentive calculation and business-rule auditing engine for BPO operations.',
    },
    keyMetric: {
      es: 'Auditoría determinística',
      en: 'Deterministic auditing',
    },
    stack: ['Python', 'SQLite', 'DuckDB', 'OpenPyXL', 'Reglas de Negocio', 'ETL'],
    problem: {
      es: 'La liquidación de bonos con matrices cambiantes por rol, adherencia y cumplimiento de metas generaba reprocesos y auditorías manuales lentas.',
      en: 'Settling bonuses across shifting matrices by role, adherence, and target thresholds caused rework and slow manual audits.',
    },
    solution: {
      es: 'Desarrollo de un motor modular de reglas de negocio que ingesta matrices operativas, valida excepciones, ejecuta el cálculo determinístico de incentivos y genera trazabilidad auditable.',
      en: 'Engineered a modular business-rule engine ingesting operational matrices, validating exceptions, executing deterministic incentive calculations, and emitting auditable logs.',
    },
    results: {
      es: [
        'Estandarización completa del cálculo de incentivos con trazabilidad fila por fila.',
        'Detección temprana de inconsistencias de mapeo y duplicados antes del cierre.',
        'Arquitectura desacoplada preparada para evolucionar reglas sin reescribir el núcleo.',
      ],
      en: [
        'End-to-end standardization of incentive calculations with row-level traceability.',
        'Early detection of mapping anomalies and duplicates prior to payout closure.',
        'Decoupled rule architecture ready for policy updates without rewriting core logic.',
      ],
    },
  },
  {
    id: 'fuga-telecomunicaciones',
    year: '2026',
    category: 'data-bi',
    categoryLabel: {
      es: 'Data Science',
      en: 'Data Science',
    },
    title: {
      es: 'Modelo Analítico de Fuga en Telecomunicaciones',
      en: 'Telecom Churn Analytical Model',
    },
    summary: {
      es: 'Análisis predictivo en Python y SQL sobre más de 7,000 registros de clientes para identificar variables críticas de cancelación.',
      en: 'Predictive analysis in Python and SQL over 7,000+ customer records to isolate critical churn drivers.',
    },
    keyMetric: {
      es: '7,000+ registros analizados',
      en: '7,000+ records analyzed',
    },
    stack: ['Python', 'SQL', 'Pandas', 'Scikit-Learn', 'Feature Engineering'],
    problem: {
      es: 'Priorizar acciones de retención sin segmentación cuantitativa diluía recursos en clientes de bajo riesgo mientras segmentos críticos cancelaban.',
      en: 'Prioritizing retention without quantitative segmentation diluted effort on low-risk users while high-risk segments churned.',
    },
    solution: {
      es: 'Construcción de un flujo reproducible de depuración SQL, ingeniería de variables y modelado analítico en Python sobre más de 7,000 perfiles para rankear factores de riesgo.',
      en: 'Built a reproducible workflow of SQL cleansing, feature engineering, and analytical modeling in Python over 7,000+ customer profiles to rank churn risk drivers.',
    },
    results: {
      es: [
        'Identificación y jerarquización de variables de riesgo por tipo de contrato, antigüedad y soporte.',
        'Segmentación accionable de cohortes prioritarias para estrategias de retención preventiva.',
        'Pipeline reproducible listo para recalibración y validación de métricas según umbral operativo.',
      ],
      en: [
        'Ranked key risk variables across contract type, tenure, and support interactions.',
        'Actionable risk cohort segmentation for proactive retention campaigns.',
        'Reproducible pipeline ready for threshold calibration and ongoing metric validation.',
      ],
    },
    repoUrl: 'https://github.com/elburgos2000/telecom-bi-warehouse-dashboard',
  },
  {
    id: 'plataformas-web-corporativas',
    year: '2026',
    category: 'web',
    categoryLabel: {
      es: 'Desarrollo Web',
      en: 'Web Engineering',
    },
    title: {
      es: 'Plataformas Web Corporativas & Catálogo Interactivo',
      en: 'Corporate Web Platforms & Interactive Catalogs',
    },
    summary: {
      es: 'Desarrollo de sitios comerciales de alta velocidad con Astro, TypeScript y Tailwind CSS.',
      en: 'High-speed commercial web platforms engineered with Astro, TypeScript, and Tailwind CSS.',
    },
    keyMetric: {
      es: 'Arquitectura estática · Edge',
      en: 'Static Islands · Edge-ready',
    },
    stack: ['Astro', 'React', 'TypeScript', 'Tailwind CSS', 'Docker', 'Cloud Run'],
    problem: {
      es: 'Los sitios comerciales tradicionales arrastraban JavaScript innecesario, tiempos de carga lentos en móvil y catálogos difíciles de mantener.',
      en: 'Traditional commercial websites shipped unnecessary JavaScript, suffered slow mobile loads, and had rigid catalogs.',
    },
    solution: {
      es: 'Implementación de arquitectura de islas con Astro y React tipado en TypeScript, estilos sistemáticos con Tailwind CSS y despliegue contenedorizado en Google Cloud Run.',
      en: 'Implemented islands architecture with Astro and typed React components, systematic Tailwind CSS styling, and containerized Google Cloud Run deployments.',
    },
    results: {
      es: [
        'Carga inicial ultrarrápida enviando JavaScript solo a componentes interactivos críticos.',
        'Diseño responsivo sobrio enfocado en conversión y lectura técnica sin sobrecarga visual.',
        'Pipelines de compilación reproducibles con Docker y Nginx listos para producción.',
      ],
      en: [
        'Ultra-fast initial page loads shipping JavaScript strictly to interactive islands.',
        'Restrained responsive layout focused on clarity and conversion without visual bloat.',
        'Reproducible Docker + Nginx build pipelines ready for production deployments.',
      ],
    },
    repoUrl: 'https://github.com/elburgos2000/my-cv-portfolio',
  },
];

export const STACK_BLOCKS: StackBlock[] = [
  {
    code: '01',
    title: {
      es: 'Ingeniería de Datos',
      en: 'Data Engineering',
    },
    items: ['SQL Server (T-SQL)', 'DuckDB', 'Apache Parquet', 'SQLite', 'ETL / ELT'],
  },
  {
    code: '02',
    title: {
      es: 'Lenguajes & Procesamiento',
      en: 'Languages & Processing',
    },
    items: ['Python (Pandas, Polars)', 'TypeScript', 'JavaScript', 'PHP'],
  },
  {
    code: '03',
    title: {
      es: 'Business Intelligence',
      en: 'Business Intelligence',
    },
    items: ['Power BI (DAX, Visuales HTML5/SVG)', 'Tableau', 'Streamlit', 'Excel (Power Query / VBA)'],
  },
  {
    code: '04',
    title: {
      es: 'Web, Cloud & Control',
      en: 'Web, Cloud & Control',
    },
    items: ['Astro', 'React', 'Tailwind CSS', 'Google Cloud Platform (Cloud Run, Compute Engine)', 'Git / GitHub'],
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    period: { es: 'Nov 2025 – Presente', en: 'Nov 2025 – Present' },
    role: {
      es: 'Business Intelligence Analyst & Report Analyst',
      en: 'Business Intelligence Analyst & Report Analyst',
    },
    organization: {
      es: 'Teleperformance Colombia (Data Office · Vodafone & Trade Republic)',
      en: 'Teleperformance Colombia (Data Office · Vodafone & Trade Republic)',
    },
    kind: 'work',
  },
  {
    period: { es: 'En curso (5.º sem.)', en: 'In progress (5th sem.)' },
    role: {
      es: 'Ingeniería de Software',
      en: 'Software Engineering (B.Sc.)',
    },
    organization: {
      es: 'Corporación Universitaria Minuto de Dios (UNIMINUTO)',
      en: 'Corporación Universitaria Minuto de Dios (UNIMINUTO)',
    },
    kind: 'education',
  },
  {
    period: { es: '2025', en: '2025' },
    role: {
      es: 'Certificación en Analítica de Datos, Power BI y SQL',
      en: 'Certification in Data Analytics, Power BI & SQL',
    },
    organization: {
      es: 'Especialización Técnica en BI y Consultas Analíticas',
      en: 'Technical Specialization in BI & Analytical SQL',
    },
    kind: 'education',
  },
  {
    period: { es: '2021 – 2024', en: '2021 – 2024' },
    role: {
      es: 'Especialista en Infraestructura TI',
      en: 'IT Infrastructure Specialist',
    },
    organization: {
      es: 'Asinse S.A.S',
      en: 'Asinse S.A.S',
    },
    kind: 'work',
  },
  {
    period: { es: 'Formación Base', en: 'Foundation' },
    role: {
      es: 'Técnico en Negocios y Contabilidad',
      en: 'Technical Degree in Business & Accounting',
    },
    organization: {
      es: 'Servicio Nacional de Aprendizaje (SENA)',
      en: 'Servicio Nacional de Aprendizaje (SENA)',
    },
    kind: 'education',
  },
];

export const UI_COPY = {
  es: {
    brandSub: 'Data & Software Engineering',
    nav: {
      impact: 'Impacto',
      projects: 'Proyectos',
      architecture: 'Arquitectura',
      trajectory: 'Trayectoria',
    },
    downloadCv: 'Descargar CV (PDF)',
    eyebrow: 'BOGOTÁ, CO · DATA OFFICE & SOFTWARE ENGINEERING',
    heroTitle: 'Arquitectura de datos, automatización BI e ingeniería de software.',
    heroBody:
      'Soy Camilo Burgos Palomino, Analista de BI y estudiante de Ingeniería de Software (UNIMINUTO). Diseño pipelines automatizados en SQL y Python, modelos analíticos en Power BI y aplicaciones web de alto rendimiento.',
    ctaProjects: 'Explorar Proyectos',
    ctaCopy: 'Copiar correo',
    ctaCopied: 'Correo copiado',
    portraitCaption: 'Camilo Burgos Palomino — BI & Software',
    portraitMeta: 'BOGOTÁ · DISPONIBLE PARA PROYECTOS',
    impactHeading: 'Impacto Cuantificado',
    impactSub: 'Métricas verificadas en operaciones de datos, automatización y estabilidad técnica.',
    projectsHeading: 'Proyectos & Estudios de Caso',
    projectsSub: 'Selección de sistemas de BI, automatización operativa y arquitectura web.',
    filters: {
      all: 'Todos',
      'data-bi': 'Data & BI',
      automation: 'Automatización',
      web: 'Desarrollo Web',
    },
    viewArchitecture: 'Ver arquitectura',
    drawerProblem: 'Problema operativo',
    drawerSolution: 'Solución implementada',
    drawerStack: 'Stack técnico',
    drawerResults: 'Resultados clave',
    drawerRepo: 'Ver repositorio',
    drawerClose: 'Cerrar panel',
    stackHeading: 'Arquitectura & Stack Técnico',
    stackSub: 'Herramientas organizadas por capa de ingeniería, sin escalas subjetivas.',
    trajectoryHeading: 'Trayectoria & Formación',
    trajectorySub: 'Experiencia profesional en Data Office, infraestructura y formación universitaria.',
    colPeriod: 'Periodo',
    colRole: 'Rol / Programa',
    colOrg: 'Organización / Institución',
    languagesLabel: 'Idiomas',
    languagesValue: 'Español (Nativo) · Inglés (Intermedio — lectura técnica y documentación)',
    contactHeading: 'Contacto Directo',
    contactSub: 'Disponible para roles de Data Analytics, Business Intelligence y desarrollo web técnico.',
    fieldName: 'Nombre',
    fieldNamePlaceholder: 'Tu nombre o empresa',
    fieldEmail: 'Correo',
    fieldEmailPlaceholder: 'nombre@empresa.com',
    fieldMessage: 'Mensaje',
    fieldMessagePlaceholder: 'Cuéntame brevemente sobre el proyecto o rol...',
    sendButton: 'Preparar correo',
    sentNotice: 'Cliente de correo listo. También puedes escribir directamente a brayancamiloburgospalomino@gmail.com.',
    footerBrand: 'Palomino | Desarrollo Web & BI — Bogotá, Colombia',
  },
  en: {
    brandSub: 'Data & Software Engineering',
    nav: {
      impact: 'Impact',
      projects: 'Projects',
      architecture: 'Architecture',
      trajectory: 'Experience',
    },
    downloadCv: 'Download CV (PDF)',
    eyebrow: 'BOGOTÁ, CO · DATA OFFICE & SOFTWARE ENGINEERING',
    heroTitle: 'Data architecture, BI automation, and software engineering.',
    heroBody:
      'I am Camilo Burgos Palomino, a BI Analyst and Software Engineering student (UNIMINUTO). I design automated SQL and Python pipelines, analytical Power BI models, and high-performance web applications.',
    ctaProjects: 'Explore Projects',
    ctaCopy: 'Copy email',
    ctaCopied: 'Email copied',
    portraitCaption: 'Camilo Burgos Palomino — BI & Software',
    portraitMeta: 'BOGOTÁ · AVAILABLE FOR ENGAGEMENTS',
    impactHeading: 'Quantified Impact',
    impactSub: 'Verified metrics across data operations, reporting automation, and technical stability.',
    projectsHeading: 'Projects & Case Studies',
    projectsSub: 'Selected Business Intelligence platforms, workflow automation, and web engineering.',
    filters: {
      all: 'All',
      'data-bi': 'Data & BI',
      automation: 'Automation',
      web: 'Web Engineering',
    },
    viewArchitecture: 'View architecture',
    drawerProblem: 'Operational problem',
    drawerSolution: 'Implemented solution',
    drawerStack: 'Technical stack',
    drawerResults: 'Key outcomes',
    drawerRepo: 'Open repository',
    drawerClose: 'Close drawer',
    stackHeading: 'Architecture & Technical Stack',
    stackSub: 'Core tooling organized by engineering layer without subjective progress bars.',
    trajectoryHeading: 'Experience & Education',
    trajectorySub: 'Professional background in Data Office analytics, infrastructure, and university training.',
    colPeriod: 'Period',
    colRole: 'Role / Program',
    colOrg: 'Organization / Institution',
    languagesLabel: 'Languages',
    languagesValue: 'Spanish (Native) · English (Intermediate — technical reading & documentation)',
    contactHeading: 'Direct Contact',
    contactSub: 'Open to Data Analytics, Business Intelligence, and technical web engineering opportunities.',
    fieldName: 'Name',
    fieldNamePlaceholder: 'Your name or company',
    fieldEmail: 'Email',
    fieldEmailPlaceholder: 'name@company.com',
    fieldMessage: 'Message',
    fieldMessagePlaceholder: 'Share a brief overview of the project or opportunity...',
    sendButton: 'Compose email',
    sentNotice: 'Mail client opened. You can also reach out directly at brayancamiloburgospalomino@gmail.com.',
    footerBrand: 'Palomino | Desarrollo Web & BI — Bogotá, Colombia',
  },
} as const;
