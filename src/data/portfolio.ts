export type Lang = 'es' | 'en';

export type ProjectCategory = 'all' | 'data-bi' | 'automation' | 'web';

export interface ProjectCaseStudy {
  id: string;
  year: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: Record<Lang, string>;
  title: Record<Lang, string>;
  businessPainShort: Record<Lang, string>;
  summary: Record<Lang, string>;
  keyMetric: Record<Lang, string>;
  stack: string[];
  problem: Record<Lang, string>;
  solution: Record<Lang, string>;
  results: Record<Lang, string[]>;
  repoUrl?: string;
}

export interface ImpactMetric {
  value: string;
  label: Record<Lang, string>;
  detail: Record<Lang, string>;
  accent?: boolean;
}

export interface PhilosophyPillar {
  code: string;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
}

export interface RepoItem {
  name: string;
  category: string;
  summary: Record<Lang, string>;
  url: string;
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

export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    code: '01',
    title: {
      es: 'Datos sobre intuición',
      en: 'Data over intuition',
    },
    description: {
      es: 'Cada desarrollo o plataforma debe medir conversión, productividad y fugas reales para respaldar decisiones financieras.',
      en: 'Every platform or pipeline must measure real conversion, productivity, and leakage to back financial decisions.',
    },
  },
  {
    code: '02',
    title: {
      es: 'Activos escalables, no parches',
      en: 'Scalable assets, not patches',
    },
    description: {
      es: 'Software limpio, modular y propio que elimina cuellos de botella y crece con la operación sin acumular deuda técnica.',
      en: 'Clean, modular, owned software that removes bottlenecks and scales with operations without accumulating technical debt.',
    },
  },
  {
    code: '03',
    title: {
      es: 'Ejecución End-to-End',
      en: 'End-to-End Execution',
    },
    description: {
      es: 'Capacidad integral para ir desde la extracción en base de datos y modelado analítico hasta la interfaz final o el tablero ejecutivo.',
      en: 'Full ownership from raw database extraction and analytical modeling all the way to the executive dashboard or web interface.',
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
    businessPainShort: {
      es: 'Decisiones tardías por reportes planos dispersos y cargas lentas.',
      en: 'Delayed decisions caused by fragmented flat reports and slow queries.',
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
      es: 'Decisiones operativas lentas y horas perdidas consolidando múltiples reportes planos con consultas pesadas que saturaban servidores y dependían de actualizaciones manuales.',
      en: 'Slow operational decisions and hours lost consolidating flat reports with heavy queries that saturated servers and depended on manual refreshes.',
    },
    solution: {
      es: 'Arquitectura analítica desacoplada sobre almacenamiento columnar Apache Parquet consultado en memoria con DuckDB, sincronización RPA en cascada y consola de consulta ejecutiva unificada.',
      en: 'Decoupled analytical architecture over columnar Apache Parquet queried in-memory with DuckDB, cascading RPA sync, and a unified executive query console.',
    },
    results: {
      es: [
        'Agregaciones analíticas sub-segundo sobre históricos operativos sin impactar bases transaccionales.',
        'Sincronización desatendida en cascada que elimina cuellos de botella de actualización.',
        'Visibilidad ejecutiva unificada de KPIs, control Six Sigma y alertas en una sola interfaz.',
      ],
      en: [
        'Sub-second analytical aggregations over historical operational datasets with zero transactional load.',
        'Unattended cascading synchronization removing recurring refresh bottlenecks.',
        'Unified executive visibility across KPIs, Six Sigma control charts, and alerts.',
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
    businessPainShort: {
      es: 'Cuellos de botella en cierres de reportería y reconciliaciones manuales.',
      en: 'Reporting closure bottlenecks and error-prone manual reconciliations.',
    },
    summary: {
      es: 'Optimización de consultas T-SQL (CTEs, Window Functions) y flujos en Python/Polars, reduciendo tiempos de entrega en 40%.',
      en: 'T-SQL query optimization (CTEs, Window Functions) and Python/Polars pipelines reducing reporting delivery times by 40%.',
    },
    keyMetric: {
      es: '-40% latencia de entrega',
      en: '-40% delivery latency',
    },
    stack: ['T-SQL', 'Python', 'Polars', 'Pandas', 'Power BI', 'DAX'],
    problem: {
      es: 'Los cierres de reportería y consolidación de bonos dependían de múltiples hojas de cálculo manuales y consultas SQL lentas, elevando el riesgo de discrepancias financieras y retrasos de entrega.',
      en: 'Reporting closures and incentive consolidations depended on manual multi-file spreadsheets and slow SQL queries, raising financial discrepancy risk and delivery delays.',
    },
    solution: {
      es: 'Reingeniería de consultas críticas en T-SQL con CTEs y funciones de ventana acoplada a pipelines vectorizados en Python y Polars para validación determinística y carga directa a Power BI.',
      en: 'Refactored critical T-SQL queries with CTEs and window functions paired with vectorized Python/Polars pipelines for deterministic validation and clean Power BI ingestion.',
    },
    results: {
      es: [
        'Reducción de hasta 40% en latencia de procesamiento y tiempos de entrega operativa.',
        'Eliminación de reconciliaciones manuales recurrentes entre tablas de negocio.',
        '75% de cobertura operativa estandarizada en cuentas globales de telecomunicaciones.',
      ],
      en: [
        'Up to 40% reduction in operational processing and reporting delivery latency.',
        'Eliminated recurring manual reconciliations across core operational tables.',
        '75% standardized operational reporting coverage across global telecom accounts.',
      ],
    },
    repoUrl: 'https://github.com/elburgos2000/bonus-consolidator-exporter',
  },
  {
    id: 'call-x-sale',
    year: '2025',
    category: 'data-bi',
    categoryLabel: {
      es: 'Analytics · ROI',
      en: 'Analytics · ROI',
    },
    title: {
      es: 'Rastreador de Conversión Call X Sale',
      en: 'Call X Sale Conversion Tracker',
    },
    businessPainShort: {
      es: 'Fuga de clientes y ventas sin visibilidad en tiempo real.',
      en: 'Commercial conversion leakage without real-time funnel visibility.',
    },
    summary: {
      es: 'Modelo visual estratégico que identificó y permitió corregir una pérdida del 15% en conversión comercial operativa.',
      en: 'Strategic visual analytics model that identified and helped recover a 15% operational commercial conversion leakage.',
    },
    keyMetric: {
      es: '-15% fuga comercial corregida',
      en: '-15% commercial leakage fixed',
    },
    stack: ['Power BI', 'DAX', 'SQL Server', 'Window Functions', 'Modelado Estrella'],
    problem: {
      es: 'Fuga de clientes y caída de ventas sin visibilidad en tiempo real: la dirección no podía aislar en qué etapa del embudo, equipo o franja horaria se perdían las conversiones.',
      en: 'Customer drop-off and lost sales without real-time visibility: leadership could not isolate which funnel stage, team, or shift was losing conversions.',
    },
    solution: {
      es: 'Construcción de un modelo dimensional en Power BI alimentado por SQL con funciones de ventana para auditar cada paso del embudo Call X Sale con alertas ejecutivas.',
      en: 'Engineered a dimensional Power BI model powered by window-function SQL to audit every stage of the Call X Sale conversion funnel with executive tracking.',
    },
    results: {
      es: [
        'Detección y corrección de una fuga del 15% en la conversión comercial operativa.',
        'Visibilidad accionable inmediata por campaña, supervisor y ventana operativa.',
        'Estandarización de KPIs comerciales para decisiones semanales de rentabilidad.',
      ],
      en: [
        'Detected and corrected a 15% leakage in operational commercial conversion.',
        'Immediate actionable visibility by campaign, supervisor, and operating window.',
        'Standardized commercial KPIs backing weekly revenue optimization decisions.',
      ],
    },
    repoUrl: 'https://github.com/elburgos2000/agent-performance-ranking',
  },
  {
    id: 'axioma-liquidacion',
    year: '2026',
    category: 'automation',
    categoryLabel: {
      es: 'Automatización · Motor Financiero',
      en: 'Automation · Settlement Engine',
    },
    title: {
      es: 'A.X.I.O.M.A — Motor de Liquidación',
      en: 'A.X.I.O.M.A — Incentive Settlement Engine',
    },
    businessPainShort: {
      es: 'Procesos manuales de liquidación que generaban retrasos y errores.',
      en: 'Manual incentive settlements causing delays, rework, and payout errors.',
    },
    summary: {
      es: 'Sistema automatizado de cálculo de incentivos y auditoría de reglas de negocio para operación BPO.',
      en: 'Automated incentive calculation and business-rule auditing engine for BPO operations.',
    },
    keyMetric: {
      es: 'Auditoría determinística 100%',
      en: '100% deterministic auditing',
    },
    stack: ['Python', 'SQLite', 'DuckDB', 'OpenPyXL', 'Reglas de Negocio', 'ETL'],
    problem: {
      es: 'Procesos manuales de liquidación de bonos con matrices cambiantes por rol, adherencia y metas generaban retrasos, errores de pago y auditorías costosas cada cierre.',
      en: 'Manual bonus settlement workflows across shifting role matrices, adherence, and KPI thresholds generated delays, payout errors, and costly audits every cycle.',
    },
    solution: {
      es: 'Motor modular de reglas de negocio en Python y SQL que ingesta matrices operativas, valida excepciones automáticamente y ejecuta cálculos determinísticos con bitácora auditable.',
      en: 'Modular Python and SQL business-rule engine ingesting operational matrices, validating anomalies automatically, and running deterministic calculations with auditable logs.',
    },
    results: {
      es: [
        'Eliminación de errores manuales mediante trazabilidad determinística fila por fila.',
        'Detección temprana de duplicados y anomalías de mapeo antes del desembolso.',
        'Activo de software modular que escala nuevas políticas de bonos sin reescribir el núcleo.',
      ],
      en: [
        'Eliminated manual payout errors through row-level deterministic traceability.',
        'Early detection of duplicates and mapping anomalies prior to payroll payout.',
        'Modular software asset scaling new incentive policies without rewriting core logic.',
      ],
    },
    repoUrl: 'https://github.com/elburgos2000/axioma-incentive-engine',
  },
  {
    id: 'fuga-telecomunicaciones',
    year: '2026',
    category: 'data-bi',
    categoryLabel: {
      es: 'Data Science · Retención',
      en: 'Data Science · Retention',
    },
    title: {
      es: 'Modelo Analítico de Fuga en Telecomunicaciones',
      en: 'Telecom Churn Analytical Model',
    },
    businessPainShort: {
      es: 'Inversión de retención diluida por falta de segmentación de riesgo.',
      en: 'Diluted retention budgets due to unsegmented customer churn risk.',
    },
    summary: {
      es: 'Análisis predictivo en Python y SQL sobre más de 7,000 registros de clientes para identificar variables críticas de cancelación.',
      en: 'Predictive analysis in Python and SQL over 7,000+ customer records to isolate critical churn drivers.',
    },
    keyMetric: {
      es: '7,000+ perfiles segmentados',
      en: '7,000+ profiles segmented',
    },
    stack: ['Python', 'SQL', 'Pandas', 'Scikit-Learn', 'Feature Engineering'],
    problem: {
      es: 'Ejecutar campañas de retención sin priorización cuantitativa malgastaba presupuesto en cuentas estables mientras segmentos de alto riesgo cancelaban sin alerta previa.',
      en: 'Running retention campaigns without quantitative prioritization wasted budget on stable accounts while high-risk segments churned unnoticed.',
    },
    solution: {
      es: 'Flujo reproducible de depuración SQL, ingeniería de variables y modelado analítico en Python sobre más de 7,000 registros para rankear los factores críticos de cancelación.',
      en: 'Reproducible workflow of SQL cleansing, feature engineering, and Python analytical modeling over 7,000+ records to rank critical cancellation drivers.',
    },
    results: {
      es: [
        'Priorización objetiva de variables críticas de riesgo (tipo de contrato, antigüedad y soporte).',
        'Segmentación accionable de cohortes prioritarias para optimizar el retorno de retención.',
        'Pipeline limpio y reproducible listo para recalibración periódica en producción.',
      ],
      en: [
        'Objective ranking of critical churn drivers across contract type, tenure, and support.',
        'Actionable risk cohort segmentation maximizing retention campaign ROI.',
        'Clean reproducible pipeline ready for periodic production recalibration.',
      ],
    },
    repoUrl: 'https://github.com/elburgos2000/growth-analytics-consolidator',
  },
  {
    id: 'plataformas-web-corporativas',
    year: '2026',
    category: 'web',
    categoryLabel: {
      es: 'Desarrollo Web & IA',
      en: 'Web & AI Engineering',
    },
    title: {
      es: 'Plataformas Web Corporativas & EchoBridge AI',
      en: 'Corporate Web Platforms & EchoBridge AI',
    },
    businessPainShort: {
      es: 'Sitios comerciales lentos y barreras técnicas de comunicación operativa.',
      en: 'Slow commercial sites and technical barriers in real-time operations.',
    },
    summary: {
      es: 'Desarrollo de sitios comerciales de alta velocidad con Astro, TypeScript y Tailwind CSS, más soluciones de audio IA en tiempo real.',
      en: 'High-speed commercial web platforms engineered with Astro, TypeScript, and Tailwind CSS alongside real-time AI audio tooling.',
    },
    keyMetric: {
      es: 'Cloud Run · Edge-ready',
      en: 'Cloud Run · Edge-ready',
    },
    stack: ['Astro', 'React', 'TypeScript', 'Tailwind CSS', 'Docker', 'Cloud Run'],
    problem: {
      es: 'Sitios corporativos pesados penalizaban la conversión móvil y equipos operativos necesitaban herramientas ligeras de alto rendimiento desplegables sin fricción.',
      en: 'Heavy corporate sites penalized mobile conversion while operational teams needed lightweight high-performance tools deployable without friction.',
    },
    solution: {
      es: 'Arquitectura de islas estáticas con Astro, React tipado en TypeScript y Tailwind CSS desplegada en Google Cloud Run con contenedores multi-etapa Docker + Nginx.',
      en: 'Static islands architecture using Astro, strict TypeScript React, and Tailwind CSS deployed to Google Cloud Run via multi-stage Docker + Nginx builds.',
    },
    results: {
      es: [
        'Carga inicial ultrarrápida hidratando JavaScript solo en islas interactivas.',
        'Diseño sobrio enfocado en claridad ejecutiva y conversión sin ruido visual.',
        'Despliegues reproducibles en la nube con infraestructura contenedorizada.',
      ],
      en: [
        'Ultra-fast initial page loads hydrating JavaScript strictly on interactive islands.',
        'Restrained layout focused on executive clarity and conversion without clutter.',
        'Reproducible cloud deployments backed by containerized infrastructure.',
      ],
    },
    repoUrl: 'https://github.com/elburgos2000/echobridge-ai',
  },
];

export const GITHUB_ECOSYSTEM: RepoItem[] = [
  {
    name: 'telecom-bi-warehouse-dashboard',
    category: 'Data Warehouse',
    summary: {
      es: 'Star Schema Kimball en T-SQL, motor columnar DuckDB OLAP y dashboard ejecutivo con consola SQL.',
      en: 'Kimball Star Schema in T-SQL, DuckDB OLAP columnar engine, and executive dashboard with live SQL console.',
    },
    url: 'https://github.com/elburgos2000/telecom-bi-warehouse-dashboard',
  },
  {
    name: 'axioma-incentive-engine',
    category: 'FinOps / BPO',
    summary: {
      es: 'Motor determinístico de liquidación de incentivos y auditoría de reglas de negocio en Python.',
      en: 'Deterministic incentive settlement engine and business-rule auditor in Python.',
    },
    url: 'https://github.com/elburgos2000/axioma-incentive-engine',
  },
  {
    name: 'office-bi-executive-toolkit',
    category: 'BI Productivity',
    summary: {
      es: 'Suite de auditoría PBIX/DAX, perfilador de Excel/CSV y banco de pruebas SQL local en DuckDB.',
      en: 'PBIX/DAX auditing suite, Excel/CSV data profiler, and local DuckDB SQL workbench.',
    },
    url: 'https://github.com/elburgos2000/office-bi-executive-toolkit',
  },
  {
    name: 'bonus-consolidator-exporter',
    category: 'ETL Pipeline',
    summary: {
      es: 'Consolidador y exportador automatizado de reportes operativos e incentivos.',
      en: 'Automated ETL consolidator and reporting exporter for operational incentives.',
    },
    url: 'https://github.com/elburgos2000/bonus-consolidator-exporter',
  },
  {
    name: 'echobridge-ai',
    category: 'AI Audio',
    summary: {
      es: 'Motor de traducción multilingüe de voz y texto en tiempo real asistido por IA.',
      en: 'Real-time multilingual voice and text translation engine powered by AI.',
    },
    url: 'https://github.com/elburgos2000/echobridge-ai',
  },
  {
    name: 'incentive-modeling-simulator',
    category: 'Financial Modeling',
    summary: {
      es: 'Simulador analítico de escenarios y escalas de bonificación para impacto presupuestal.',
      en: 'Analytical tier simulator evaluating incentive payout scenarios and budget impact.',
    },
    url: 'https://github.com/elburgos2000/incentive-modeling-simulator',
  },
  {
    name: 'agent-performance-ranking',
    category: 'Operations BI',
    summary: {
      es: 'Tablero web de ranking de desempeño operativo (FCR & AHT) para seguimiento de equipos.',
      en: 'Web operational performance ranking dashboard (FCR & AHT) for team tracking.',
    },
    url: 'https://github.com/elburgos2000/agent-performance-ranking',
  },
  {
    name: 'quantitative-trading-engine',
    category: 'ML & Risk',
    summary: {
      es: 'Motor algorítmico cuantitativo en Python con auditoría pre-trade, gestión de riesgo y Pytest.',
      en: 'Quantitative Python trading engine with pre-trade risk auditing and Pytest coverage.',
    },
    url: 'https://github.com/elburgos2000/quantitative-trading-engine',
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
      philosophy: 'Filosofía',
      projects: 'Proyectos',
      architecture: 'Arquitectura',
      trajectory: 'Trayectoria',
    },
    downloadCv: 'Descargar CV (PDF)',
    eyebrow: 'BOGOTÁ, CO · ARQUITECTURA DE SOLUCIONES DE NEGOCIO & BI',
    heroTitle:
      'No construyo código aislado. Diseño arquitectura de datos, automatización BI y software que resuelven cuellos de botella y escalan el negocio.',
    heroBody:
      'Convierto datos dispersos y procesos manuales en sistemas de alto rendimiento que detectan fugas de conversión, reducen latencia operativa y respaldan decisiones financieras.',
    ctaProjects: 'Explorar Proyectos',
    ctaCopy: 'Copiar correo',
    ctaCopied: 'Correo copiado',
    portraitCaption: 'Camilo Burgos Palomino — BI & Software',
    portraitMeta: 'BOGOTÁ · DATA OFFICE & ARQUITECTURA',
    impactHeading: 'Impacto Cuantificado',
    impactSub: 'Métricas verificadas en operaciones de datos, conversión comercial y estabilidad técnica.',
    philosophyHeading: 'Filosofía de Ingeniería',
    philosophySub: 'Enfoque orientado a retorno operativo, activos mantenibles y ejecución completa.',
    projectsHeading: 'Estudios de Caso · Problema a Retorno',
    projectsSub: 'Cada proyecto parte de un cuello de botella real de negocio y cierra con impacto verificable.',
    filters: {
      all: 'Todos',
      'data-bi': 'Data & BI',
      automation: 'Automatización',
      web: 'Desarrollo Web',
    },
    viewArchitecture: 'Ver dolor y arquitectura',
    drawerProblem: '01 · Dolor del negocio',
    drawerSolution: '02 · Arquitectura técnica implementada',
    drawerResults: '03 · Retorno medible',
    drawerStack: 'Stack técnico',
    drawerRepo: 'Ver repositorio en GitHub',
    drawerClose: 'Cerrar panel',
    reposHeading: 'Ecosistema de Repositorios Verificados',
    reposSub: 'Código limpio, sanitizado y documentado disponible en @elburgos2000.',
    reposAllLink: 'Ver perfil completo en GitHub',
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
    contactSub: 'Disponible para roles de Data Analytics, Business Intelligence y arquitectura de soluciones.',
    fieldName: 'Nombre',
    fieldNamePlaceholder: 'Tu nombre o empresa',
    fieldEmail: 'Correo',
    fieldEmailPlaceholder: 'nombre@empresa.com',
    fieldMessage: 'Mensaje',
    fieldMessagePlaceholder: 'Cuéntame brevemente sobre el reto operativo, proyecto o rol...',
    sendButton: 'Preparar correo',
    sentNotice: 'Cliente de correo listo. También puedes escribir directamente a brayancamiloburgospalomino@gmail.com.',
    footerBrand: 'Palomino | Desarrollo Web & BI — Bogotá, Colombia',
  },
  en: {
    brandSub: 'Data & Software Engineering',
    nav: {
      impact: 'Impact',
      philosophy: 'Philosophy',
      projects: 'Projects',
      architecture: 'Architecture',
      trajectory: 'Experience',
    },
    downloadCv: 'Download CV (PDF)',
    eyebrow: 'BOGOTÁ, CO · BUSINESS SOLUTIONS & BI ARCHITECTURE',
    heroTitle:
      'I do not build isolated code. I design data architecture, BI automation, and software that eliminate bottlenecks and scale business.',
    heroBody:
      'I transform fragmented data and manual workflows into high-performance systems that detect conversion leakage, cut operational latency, and back financial decisions.',
    ctaProjects: 'Explore Projects',
    ctaCopy: 'Copy email',
    ctaCopied: 'Email copied',
    portraitCaption: 'Camilo Burgos Palomino — BI & Software',
    portraitMeta: 'BOGOTÁ · DATA OFFICE & ARCHITECTURE',
    impactHeading: 'Quantified Impact',
    impactSub: 'Verified metrics across data operations, commercial conversion, and technical stability.',
    philosophyHeading: 'Engineering Philosophy',
    philosophySub: 'Focused on operational ROI, maintainable software assets, and end-to-end delivery.',
    projectsHeading: 'Case Studies · Problem to Return',
    projectsSub: 'Every system starts with a concrete business bottleneck and closes with measurable return.',
    filters: {
      all: 'All',
      'data-bi': 'Data & BI',
      automation: 'Automation',
      web: 'Web Engineering',
    },
    viewArchitecture: 'Inspect pain & architecture',
    drawerProblem: '01 · Business pain',
    drawerSolution: '02 · Implemented architecture',
    drawerResults: '03 · Measurable return',
    drawerStack: 'Technical stack',
    drawerRepo: 'Open repository on GitHub',
    drawerClose: 'Close drawer',
    reposHeading: 'Verified GitHub Ecosystem',
    reposSub: 'Clean, sanitized, production-focused repositories published under @elburgos2000.',
    reposAllLink: 'View full GitHub profile',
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
    contactSub: 'Open to Data Analytics, Business Intelligence, and business solution engineering roles.',
    fieldName: 'Name',
    fieldNamePlaceholder: 'Your name or company',
    fieldEmail: 'Email',
    fieldEmailPlaceholder: 'name@company.com',
    fieldMessage: 'Message',
    fieldMessagePlaceholder: 'Share a brief overview of the operational challenge or role...',
    sendButton: 'Compose email',
    sentNotice: 'Mail client opened. You can also reach out directly at brayancamiloburgospalomino@gmail.com.',
    footerBrand: 'Palomino | Desarrollo Web & BI — Bogotá, Colombia',
  },
} as const;
