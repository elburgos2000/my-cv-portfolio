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
      es: 'Cobertura operativa de reportería en cuentas internacionales de telecomunicaciones.',
      en: 'Operational reporting coverage across international telecommunications accounts.',
    },
  },
  {
    value: '-15%',
    label: {
      es: 'Fuga de Conversión',
      en: 'Conversion Leakage',
    },
    detail: {
      es: 'Fuga de conversión detectada y corregida en embudos comerciales operativos.',
      en: 'Conversion leakage identified and corrected across operational sales funnels.',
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

/* 8 Estudios de Caso reales, independientes (cero mezclas) y 100% anonimizados */
export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'telecom-bi-warehouse',
    year: '2026',
    category: 'data-bi',
    categoryLabel: {
      es: 'Data Warehouse & BI',
      en: 'Data Warehouse & BI',
    },
    title: {
      es: 'Enterprise Telecom BI Warehouse & Dashboard OLAP',
      en: 'Enterprise Telecom BI Warehouse & OLAP Dashboard',
    },
    businessPainShort: {
      es: 'Decisiones lentas por reportes planos dispersos y consultas pesadas.',
      en: 'Slow decisions caused by fragmented flat reports and heavy queries.',
    },
    summary: {
      es: 'Almacén dimensional Star Schema (Kimball) en T-SQL con almacenamiento columnar DuckDB y tablero ejecutivo web con consola SQL interactiva.',
      en: 'Kimball Star Schema dimensional warehouse in T-SQL with columnar DuckDB storage and an executive web dashboard with a live SQL console.',
    },
    keyMetric: {
      es: 'OLAP sub-segundo · Star Schema',
      en: 'Sub-second OLAP · Star Schema',
    },
    stack: ['T-SQL', 'SQL Server', 'DuckDB', 'Python', 'Star Schema', 'REST API'],
    problem: {
      es: 'Operaciones de alto volumen dependían de múltiples archivos planos y consultas dispersas que saturaban recursos y retrasaban la lectura ejecutiva de indicadores.',
      en: 'High-volume operations relied on fragmented flat files and slow ad-hoc queries that delayed executive KPI visibility.',
    },
    solution: {
      es: 'Diseño e implementación de un Data Warehouse dimensional (metodología Kimball) en T-SQL replicado a DuckDB columnar para consultas OLAP sub-segundo y visualización web interactiva.',
      en: 'Designed and built a Kimball dimensional Data Warehouse in T-SQL backed by columnar DuckDB for sub-second OLAP queries and interactive web reporting.',
    },
    results: {
      es: [
        'Consultas analíticas sub-segundo sobre interacciones operativas sin carga sobre bases transaccionales.',
        'Modelo dimensional limpio listo para exportación directa a Power BI, Tableau o SQL.',
        'Consola SQL interactiva y scorecard de KPIs centralizados en una interfaz web.',
      ],
      en: [
        'Sub-second analytical queries over operational interactions without transactional load.',
        'Clean dimensional model ready for direct ingestion into Power BI, Tableau, or SQL.',
        'Interactive SQL console and operational KPI scorecard unified in one web view.',
      ],
    },
    repoUrl: 'https://github.com/elburgos2000/telecom-bi-warehouse-dashboard',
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
      es: 'Motor Determinístico de Liquidación de Incentivos',
      en: 'Deterministic Incentive Settlement Engine',
    },
    businessPainShort: {
      es: 'Procesos manuales de liquidación que generaban retrasos y errores de cierre.',
      en: 'Manual incentive settlements causing delays, rework, and payout errors.',
    },
    summary: {
      es: 'Plataforma modular en Python, SQL y web para ingesta de matrices operativas, conciliación determinística de bonos y auditoría fila por fila (versión demo anonimizada).',
      en: 'Modular Python, SQL, and web platform for operational matrix ingestion, deterministic bonus reconciliation, and row-level auditing (anonymized demo).',
    },
    keyMetric: {
      es: 'Auditoría determinística · Demo',
      en: 'Deterministic audit · Demo',
    },
    stack: ['Python', 'SQL', 'SQLite', 'OpenPyXL', 'JavaScript', 'ETL'],
    problem: {
      es: 'Liquidar incentivos con reglas cambiantes por rol, adherencia y metas en hojas de cálculo manuales generaba retrasos, errores de pago y auditorías costosas cada cierre.',
      en: 'Settling incentives across shifting role rules, adherence, and targets in spreadsheets caused delays, payout errors, and costly audits every cycle.',
    },
    solution: {
      es: 'Construcción de un motor determinístico de reglas de negocio con interfaz web que valida mapeos, detecta duplicados y genera salidas auditables con datos sintéticos de demostración.',
      en: 'Built a deterministic business-rule engine with a web interface validating mappings, catching duplicates, and emitting auditable outputs using synthetic demo data.',
    },
    results: {
      es: [
        'Estandarización del cálculo de incentivos con trazabilidad fila por fila.',
        'Detección temprana de inconsistencias antes de cierres financieros.',
        'Repositorio público sanitizado con datos sintéticos (NovaCore / Kestrel Demo).',
      ],
      en: [
        'Standardized incentive calculations with row-level audit traceability.',
        'Early detection of mapping inconsistencies prior to financial payout closure.',
        'Fully anonymized public repository powered by synthetic demo data.',
      ],
    },
    repoUrl: 'https://github.com/elburgos2000/axioma-incentive-engine',
  },
  {
    id: 'automatizacion-reporteria-etl',
    year: '2025 – 2026',
    category: 'data-bi',
    categoryLabel: {
      es: 'BI & ETL · Sector Telco',
      en: 'BI & ETL · Telecom Sector',
    },
    title: {
      es: 'Consolidador y Exportador Automatizado ETL',
      en: 'Automated ETL Reporting Consolidator & Exporter',
    },
    businessPainShort: {
      es: 'Cuellos de botella en cierres operativos y reconciliaciones manuales.',
      en: 'Operational closure bottlenecks and error-prone manual reconciliations.',
    },
    summary: {
      es: 'Optimización de consultas T-SQL (CTEs, Window Functions) y generadores automatizados para consolidación de reportes operativos, reduciendo latencia hasta en 40%.',
      en: 'T-SQL query optimization (CTEs, Window Functions) and automated builders for operational reporting consolidation, cutting latency by up to 40%.',
    },
    keyMetric: {
      es: '-40% latencia de procesamiento',
      en: '-40% processing latency',
    },
    stack: ['T-SQL', 'Node.js', 'Python', 'CTEs', 'Window Functions', 'ETL'],
    problem: {
      es: 'Los cierres periódicos de reportería y consolidación de métricas requerían múltiples cruces manuales y consultas SQL lentas con riesgo de discrepancias.',
      en: 'Periodic reporting closures and metric consolidations relied on slow ad-hoc SQL queries and manual cross-checks with discrepancy risk.',
    },
    solution: {
      es: 'Reingeniería de consultas en T-SQL usando CTEs y funciones de ventana junto con scripts generadores y validadores reproducibles (versión pública 100% anonimizada).',
      en: 'Refactored T-SQL queries with CTEs and window functions coupled with reproducible query builders and validators (100% anonymized public release).',
    },
    results: {
      es: [
        'Reducción de hasta 40% en latencia de procesamiento y entrega operativa.',
        'Eliminación de reconciliaciones manuales recurrentes entre fuentes de datos.',
        'Cobertura operativa estandarizada del 75% en reportería de cuentas globales.',
      ],
      en: [
        'Up to 40% reduction in operational processing and reporting delivery latency.',
        'Eliminated recurring manual reconciliations across operational data sources.',
        'Standardized 75% operational reporting coverage across global accounts.',
      ],
    },
    repoUrl: 'https://github.com/elburgos2000/bonus-consolidator-exporter',
  },
  {
    id: 'ranking-desempeno-operativo',
    year: '2025 – 2026',
    category: 'data-bi',
    categoryLabel: {
      es: 'Analytics · FCR & AHT',
      en: 'Analytics · FCR & AHT',
    },
    title: {
      es: 'Tablero de Ranking Operativo (FCR, AHT & Conversión)',
      en: 'Operational Performance Ranking Dashboard (FCR & AHT)',
    },
    businessPainShort: {
      es: 'Fugas de rendimiento y conversión sin visibilidad diaria por equipo.',
      en: 'Performance and conversion leakage lacking daily team-level visibility.',
    },
    summary: {
      es: 'Aplicación analítica en FastAPI y SQL para ranking diario de indicadores FCR y AHT, alineada con modelos de embudo comercial que corrigieron 15% de fuga operativa.',
      en: 'FastAPI and SQL analytical web app for daily FCR and AHT performance ranking, aligned with funnel tracking models that recovered 15% operational leakage.',
    },
    keyMetric: {
      es: '-15% fuga operativa · FCR/AHT',
      en: '-15% operational leakage · FCR/AHT',
    },
    stack: ['FastAPI', 'Python', 'SQL', 'HTML5', 'KPI Analytics'],
    problem: {
      es: 'Liderazgo y equipos operativos carecían de una vista diaria consolidada para identificar desviaciones en FCR, AHT y conversión comercial antes del cierre mensual.',
      en: 'Operations leaders lacked a unified daily view to catch FCR, AHT, and commercial conversion deviations before month-end.',
    },
    solution: {
      es: 'Servicio ligero en FastAPI alimentado por consultas SQL optimizadas para calcular rankings, promedios globales y alertas visuales (con dataset demo sintético).',
      en: 'Lightweight FastAPI service fed by optimized SQL queries computing rankings, global averages, and visual indicators over synthetic demo data.',
    },
    results: {
      es: [
        'Seguimiento continuo de FCR, AHT y embudos de conversión comercial.',
        'Visibilidad accionable diaria para intervenciones tempranas de coaching.',
        'Arquitectura ligera contenerizable lista para despliegue en servidor Linux.',
      ],
      en: [
        'Continuous tracking of FCR, AHT, and commercial conversion funnels.',
        'Actionable daily visibility enabling proactive coaching interventions.',
        'Lightweight architecture ready for Linux and container deployments.',
      ],
    },
    repoUrl: 'https://github.com/elburgos2000/agent-performance-ranking',
  },
  {
    id: 'office-bi-toolkit',
    year: '2026',
    category: 'automation',
    categoryLabel: {
      es: 'Automatización BI',
      en: 'BI Automation',
    },
    title: {
      es: 'Office BI Executive & Data Profiling Toolkit',
      en: 'Office BI Executive & Data Profiling Toolkit',
    },
    businessPainShort: {
      es: 'Auditorías manuales lentas de archivos Excel/CSV y modelos Power BI.',
      en: 'Slow manual audits of Excel/CSV datasets and Power BI data models.',
    },
    summary: {
      es: 'Suite en Python y DuckDB para perfilado rápido de calidad de datos (nulos, duplicados), auditoría de medidas DAX en archivos PBIX y pruebas SQL locales.',
      en: 'Python and DuckDB productivity suite for rapid Excel/CSV data profiling, PBIX/DAX model auditing, and local SQL benchmarking.',
    },
    keyMetric: {
      es: 'Auditoría DAX & SQL local',
      en: 'Local DAX & SQL auditing',
    },
    stack: ['Python', 'DuckDB', 'Power BI (DAX)', 'OpenPyXL', 'Data Quality'],
    problem: {
      es: 'Validar calidad de datos en fuentes planas y revisar medidas DAX en modelos complejos consumía horas repetitivas antes de cada entrega ejecutiva.',
      en: 'Validating flat-file data quality and auditing DAX measures across complex models consumed repetitive hours before each executive delivery.',
    },
    solution: {
      es: 'Desarrollo de una suite modular en Python con motor DuckDB en memoria que automatiza detección de nulos/duplicados, inspección de modelos PBIX y ejecución SQL local.',
      en: 'Engineered a modular Python suite with an in-memory DuckDB engine automating null/duplicate profiling, PBIX inspection, and local SQL execution.',
    },
    results: {
      es: [
        'Detección inmediata de anomalías estructurales antes de cargar datos a tableros.',
        'Revisión estandarizada de medidas DAX y relaciones de modelo en Power BI.',
        'Herramienta open-source portable y lista para flujos de trabajo de equipos BI.',
      ],
      en: [
        'Immediate detection of structural data anomalies prior to dashboard ingestion.',
        'Standardized review of DAX measures and model relationships in Power BI.',
        'Portable open-source tooling built for BI team productivity.',
      ],
    },
    repoUrl: 'https://github.com/elburgos2000/office-bi-executive-toolkit',
  },
  {
    id: 'echobridge-ai',
    year: '2026',
    category: 'automation',
    categoryLabel: {
      es: 'IA & Audio en Tiempo Real',
      en: 'AI & Real-Time Audio',
    },
    title: {
      es: 'EchoBridge AI — Traductor de Voz Multilingüe',
      en: 'EchoBridge AI — Real-Time Voice Translator',
    },
    businessPainShort: {
      es: 'Barreras de idioma y alta latencia en traducción hablada técnica.',
      en: 'Language friction and high latency in real-time spoken translation.',
    },
    summary: {
      es: 'Aplicación de escritorio y motor en Python para traducción de voz y texto multilingüe en tiempo real asistido por modelos de lenguaje y síntesis neuronal de voz.',
      en: 'Desktop Python application and engine for real-time multilingual speech-to-speech and text translation powered by LLMs and neural TTS.',
    },
    keyMetric: {
      es: 'Traducción de voz baja latencia',
      en: 'Low-latency speech translation',
    },
    stack: ['Python', 'Speech-to-Text', 'Neural TTS', 'LLM APIs', 'Audio Pipeline'],
    problem: {
      es: 'Las herramientas convencionales de traducción de voz presentan alta latencia y cortes artificiales que dificultan conversaciones técnicas fluidas en inglés y español.',
      en: 'Conventional speech translators introduce high latency and awkward breaks that hinder fluid technical conversations across English and Spanish.',
    },
    solution: {
      es: 'Pipeline de captura de audio, transcripción, traducción contextual vía APIs de lenguaje y síntesis neuronal con credenciales externalizadas por variables de entorno.',
      en: 'Built a streaming pipeline combining audio capture, transcription, contextual LLM translation, and neural speech synthesis with environment-based API configuration.',
    },
    results: {
      es: [
        'Traducción bidireccional hablada de baja latencia para sesiones técnicas y operativas.',
        'Arquitectura modular separando captura, motor de traducción y síntesis de voz.',
        'Repositorio público parametrizado listo para configuración local segura.',
      ],
      en: [
        'Low-latency bidirectional spoken translation supporting technical and operational sessions.',
        'Modular architecture decoupling audio capture, translation engine, and speech synthesis.',
        'Clean, parameterized public repository ready for secure local setup.',
      ],
    },
    repoUrl: 'https://github.com/elburgos2000/echobridge-ai',
  },
  {
    id: 'garmino-platform',
    year: '2026',
    category: 'web',
    categoryLabel: {
      es: 'Desarrollo Web · E-Commerce 2D',
      en: 'Web Engineering · 2D Studio',
    },
    title: {
      es: 'GARMINO — Plataforma Web & Estudio 2D de Preprensa',
      en: 'GARMINO — Web Platform & 2D Prepress Studio',
    },
    businessPainShort: {
      es: 'Cotizaciones manuales lentas y falta de vista previa real antes de producción.',
      en: 'Slow manual quoting and lack of real-time visual preview before production.',
    },
    summary: {
      es: 'Plataforma web interactiva en Next.js y TypeScript para sublimación y estampados con estudio visual 2D, asistencia de diseño y exportación técnica a 300 DPI.',
      en: 'Interactive Next.js and TypeScript web platform for sublimation and custom apparel featuring a 2D visual studio, design assistance, and 300 DPI prepress output.',
    },
    keyMetric: {
      es: 'Next.js · Estudio 2D · 300 DPI',
      en: 'Next.js · 2D Studio · 300 DPI',
    },
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Canvas 2D', 'Vitest'],
    problem: {
      es: 'El proceso comercial de personalización textil dependía de ida y vuelta manual por chat sin validación previa de resolución ni medidas de impresión.',
      en: 'Custom apparel orders relied on slow manual chat back-and-forth without upfront print resolution or layout validation.',
    },
    solution: {
      es: 'Desarrollo de una aplicación web full-stack en Next.js y TypeScript con editor interactivo 2D-First, validación de área imprimible y pipeline de preprensa a 300 DPI con pruebas en Vitest.',
      en: 'Engineered a Next.js and TypeScript web app with a 2D-first interactive editor, print-area validation, 300 DPI prepress pipeline, and Vitest test suite.',
    },
    results: {
      es: [
        'Personalización visual en navegador antes de enviar a producción.',
        'Reducción de reprocesos de diseño mediante validaciones técnicas de preprensa.',
        'Arquitectura moderna tipada en TypeScript con pruebas automatizadas.',
      ],
      en: [
        'Live in-browser visual customization prior to manufacturing.',
        'Reduced design rework via built-in technical prepress validations.',
        'Modern strictly typed TypeScript architecture backed by automated tests.',
      ],
    },
    repoUrl: 'https://github.com/elburgos2000/garmino',
  },
  {
    id: 'palomino-estampados',
    year: '2026',
    category: 'web',
    categoryLabel: {
      es: 'Desarrollo Web · Catálogo DTF',
      en: 'Web Engineering · DTF Platform',
    },
    title: {
      es: 'Palomino Estampados — Plataforma Integral DTF & Sublimación',
      en: 'Palomino Estampados — DTF & Sublimation Web Platform',
    },
    businessPainShort: {
      es: 'Catálogos estáticos sin flujo estructurado de pedido ni personalización.',
      en: 'Static catalogs without structured order flows or live customization.',
    },
    summary: {
      es: 'Plataforma comercial en Next.js, TypeScript y Tailwind CSS para producción DTF y sublimación en Bogotá con catálogo estructurado, contratos de datos y pruebas unitarias.',
      en: 'Commercial Next.js, TypeScript, and Tailwind CSS platform for DTF and sublimation printing in Bogotá featuring structured catalogs, data contracts, and unit tests.',
    },
    keyMetric: {
      es: 'Catálogo 2D-First · TypeScript',
      en: '2D-First Catalog · TypeScript',
    },
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Zod', 'Vitest'],
    problem: {
      es: 'Un negocio de estampados sin catálogo interactivo ni especificaciones estandarizadas pierde conversión móvil y acumula fricción operativa en cada pedido.',
      en: 'A custom printing business without an interactive catalog or standardized specs loses mobile conversion and faces friction on every order.',
    },
    solution: {
      es: 'Arquitectura web modular con validación de contratos en Zod, componentes reutilizables en React/TypeScript y flujo 2D-First optimizado para conversión rápida.',
      en: 'Modular web architecture using Zod data contracts, reusable React/TypeScript components, and a 2D-first flow optimized for fast conversion.',
    },
    results: {
      es: [
        'Experiencia comercial rápida y clara para cotización y selección de prendas.',
        'Contratos de datos estrictos que garantizan consistencia entre catálogo y pedido.',
        'Código modular probado con Vitest listo para escalar nuevas líneas de producto.',
      ],
      en: [
        'Fast, clear commercial experience for quoting and garment selection.',
        'Strict data contracts ensuring consistency between catalog and order specs.',
        'Modular Vitest-tested codebase ready to scale new product lines.',
      ],
    },
    repoUrl: 'https://github.com/elburgos2000/palomino-estampados',
  },
];

/* Ecosistema completo de repositorios PÚBLICOS verificados (todos limpios y anonimizados) */
export const GITHUB_ECOSYSTEM: RepoItem[] = [
  {
    name: 'sixsigma-fcr-dmaic',
    category: 'Six Sigma / Stats',
    summary: {
      es: 'Análisis estadístico Six Sigma DMAIC para mejora de FCR y generación automática de gráficos e informes.',
      en: 'Six Sigma DMAIC statistical analysis toolkit for FCR improvement with automated charts and reports.',
    },
    url: 'https://github.com/elburgos2000/sixsigma-fcr-dmaic',
  },
  {
    name: 'operations-kpi-dashboard',
    category: 'Operations BI',
    summary: {
      es: 'Tablero web interactivo para monitoreo de KPIs operativos y control de indicadores clave.',
      en: 'Interactive web dashboard for monitoring operational KPIs and core performance targets.',
    },
    url: 'https://github.com/elburgos2000/operations-kpi-dashboard',
  },
  {
    name: 'operations-incidents-portal',
    category: 'Web App / Ops',
    summary: {
      es: 'Portal web para gestión de novedades operativas, reglas de asignación y consolidación (demo anonimizado).',
      en: 'Web portal for operational incidents tracking, assignment rules, and consolidation (anonymized demo).',
    },
    url: 'https://github.com/elburgos2000/operations-incidents-portal',
  },
  {
    name: 'incentive-reconciler-engine',
    category: 'Audit / FinOps',
    summary: {
      es: 'Motor de conciliación y auditoría automatizada de incentivos operativos en Python.',
      en: 'Automated reconciliation and auditing engine for operational incentives in Python.',
    },
    url: 'https://github.com/elburgos2000/incentive-reconciler-engine',
  },
  {
    name: 'incentive-modeling-simulator',
    category: 'Financial Model',
    summary: {
      es: 'Simulador analítico de escenarios y escalas de bonificación para evaluar impacto presupuestal.',
      en: 'Analytical tier simulator evaluating incentive payout scenarios and budget impact.',
    },
    url: 'https://github.com/elburgos2000/incentive-modeling-simulator',
  },
  {
    name: 'kpi-etl-importer',
    category: 'ETL Pipeline',
    summary: {
      es: 'Importador y normalizador automatizado de plantillas KPI multifuente en Python.',
      en: 'Automated multi-source KPI template importer and normalizer in Python.',
    },
    url: 'https://github.com/elburgos2000/kpi-etl-importer',
  },
  {
    name: 'smart-mail-assistant',
    category: 'Automation / Ext',
    summary: {
      es: 'Asistente de clasificación y redacción operativa de correos con extensión web y companion desktop.',
      en: 'Operational email triage and drafting assistant with browser extension and desktop companion.',
    },
    url: 'https://github.com/elburgos2000/smart-mail-assistant',
  },
  {
    name: 'jarvis-voice-assistant',
    category: 'Desktop AI',
    summary: {
      es: 'Asistente de voz en Python con interfaz de escritorio, recordatorios y automatización local.',
      en: 'Python desktop voice assistant with GUI, scheduled reminders, and local automation.',
    },
    url: 'https://github.com/elburgos2000/jarvis-voice-assistant',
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
  {
    name: 'dt-futbol-analytics',
    category: 'Predictive Data',
    summary: {
      es: 'Sistema de analítica táctica multivariable en Python y SQLite con bucle de retroalimentación.',
      en: 'Multivariable tactical analytics engine in Python and SQLite with statistical feedback loops.',
    },
    url: 'https://github.com/elburgos2000/dt-futbol-analytics',
  },
  {
    name: 'AranzaIntima',
    category: 'Web Commercial',
    summary: {
      es: 'Landing page comercial moderna enfocada en presentación de marca y conversión directa.',
      en: 'Modern commercial landing page focused on brand presentation and direct conversion.',
    },
    url: 'https://github.com/elburgos2000/AranzaIntima',
  },
  {
    name: 'Curso-python',
    category: 'Education',
    summary: {
      es: 'Repositorio formativo estructurado de Python desde fundamentos hasta automatización aplicada.',
      en: 'Structured Python learning curriculum from fundamentals to applied automation.',
    },
    url: 'https://github.com/elburgos2000/Curso-python',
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
    items: ['Astro', 'Next.js & React', 'Tailwind CSS', 'Google Cloud Platform (Cloud Run, Compute Engine)', 'Git / GitHub'],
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
      es: 'Operación Multinacional BPO (Data Office · Telecomunicaciones & Fintech)',
      en: 'Multinational BPO Operations (Data Office · Telecom & Fintech)',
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
    projectsSub: 'Cada proyecto parte de un cuello de botella real y enlaza a su repositorio público limpio y anonimizado.',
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
    reposHeading: 'Ecosistema Completo de Repositorios Públicos',
    reposSub: 'Herramientas de BI, automatización, IA y web sanitizadas y disponibles en @elburgos2000.',
    reposAllLink: 'Ver todos los repos en GitHub',
    stackHeading: 'Arquitectura & Stack Técnico',
    stackSub: 'Herramientas organizadas por capa de ingeniería, sin escalas subjetivas.',
    trajectoryHeading: 'Trayectoria & Formación',
    trajectorySub: 'Experiencia profesional en Data Office, infraestructura y formación universitaria.',
    colPeriod: 'Periodo',
    colRole: 'Rol / Programa',
    colOrg: 'Organización / Institución',
    languagesLabel: 'Idiomas',
    languagesValue: 'Español (Nativo) · Inglés (Intermedio – Conversacional · comunicación operativa y técnica)',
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
    projectsSub: 'Every system starts with a real bottleneck and links directly to its clean, anonymized public repository.',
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
    reposHeading: 'Complete Public Repository Ecosystem',
    reposSub: 'Sanitized BI, automation, AI, and web engineering repositories published under @elburgos2000.',
    reposAllLink: 'View all repos on GitHub',
    stackHeading: 'Architecture & Technical Stack',
    stackSub: 'Core tooling organized by engineering layer without subjective progress bars.',
    trajectoryHeading: 'Experience & Education',
    trajectorySub: 'Professional background in Data Office analytics, infrastructure, and university training.',
    colPeriod: 'Period',
    colRole: 'Role / Program',
    colOrg: 'Organization / Institution',
    languagesLabel: 'Languages',
    languagesValue: 'Spanish (Native) · English (Intermediate – Conversational · technical & operational communication)',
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
