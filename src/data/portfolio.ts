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

/* Todos los proyectos anonimizados (sin nombres de clientes bajo NDA ni repos privados) y separados fielmente */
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
    id: 'automatizacion-reporteria-etl',
    year: '2025 – 2026',
    category: 'data-bi',
    categoryLabel: {
      es: 'BI & ETL · Sector Telco',
      en: 'BI & ETL · Telecom Sector',
    },
    title: {
      es: 'Automatización de Reportería & Liquidación Operativa',
      en: 'Operational Reporting & Settlement Automation',
    },
    businessPainShort: {
      es: 'Cuellos de botella en cierres operativos y reconciliaciones manuales.',
      en: 'Operational closure bottlenecks and error-prone manual reconciliations.',
    },
    summary: {
      es: 'Optimización de consultas T-SQL (CTEs, Window Functions) y flujos en Python/Polars para cuentas internacionales de telecomunicaciones, reduciendo tiempos de entrega en 40%.',
      en: 'T-SQL query optimization (CTEs, Window Functions) and Python/Polars pipelines for international telecom accounts, cutting delivery latency by 40%.',
    },
    keyMetric: {
      es: '-40% latencia de procesamiento',
      en: '-40% processing latency',
    },
    stack: ['T-SQL', 'Python', 'Polars', 'Pandas', 'Power BI', 'DAX'],
    problem: {
      es: 'Los cierres periódicos de reportería y conciliación de incentivos requerían múltiples cruces manuales en hojas de cálculo y consultas lentas con alto riesgo de inconsistencias.',
      en: 'Recurring reporting closures and incentive reconciliations depended on manual spreadsheet joins and slow SQL queries with high discrepancy risk.',
    },
    solution: {
      es: 'Reingeniería de consultas críticas en T-SQL con CTEs y funciones de ventana acoplada a pipelines automatizados en Python y Polars para validación determinística y entrega a Power BI.',
      en: 'Refactored critical T-SQL queries with CTEs and window functions paired with automated Python/Polars pipelines for deterministic validation into Power BI.',
    },
    results: {
      es: [
        'Reducción de hasta 40% en latencia de procesamiento y entrega operativa.',
        'Eliminación de reconciliaciones manuales recurrentes entre fuentes de datos.',
        '75% de cobertura operativa estandarizada en cuentas globales (arquitectura interna confidencial).',
      ],
      en: [
        'Up to 40% reduction in operational processing and reporting delivery latency.',
        'Eliminated recurring manual reconciliations across operational data sources.',
        '75% standardized operational reporting coverage across global accounts (confidential internal architecture).',
      ],
    },
  },
  {
    id: 'analitica-conversion-comercial',
    year: '2025',
    category: 'data-bi',
    categoryLabel: {
      es: 'Analytics · Conversión',
      en: 'Analytics · Conversion',
    },
    title: {
      es: 'Analítica de Embudo y Conversión Comercial',
      en: 'Commercial Funnel & Conversion Analytics',
    },
    businessPainShort: {
      es: 'Fuga de conversión comercial sin visibilidad granular en tiempo real.',
      en: 'Commercial conversion leakage without granular real-time visibility.',
    },
    summary: {
      es: 'Modelo estratégico en Power BI y SQL (seguimiento tipo Call X Sale) que permitió identificar y corregir una pérdida del 15% en conversión comercial operativa.',
      en: 'Strategic Power BI and SQL funnel tracking model that identified and helped recover a 15% operational commercial conversion leakage.',
    },
    keyMetric: {
      es: '-15% fuga comercial corregida',
      en: '-15% commercial leakage fixed',
    },
    stack: ['Power BI', 'DAX', 'SQL Server', 'Window Functions', 'Modelado Estrella'],
    problem: {
      es: 'La dirección carecía de visibilidad granular entre el volumen atendido y las ventas efectivamente cerradas, ocultando fugas significativas en la conversión operativa.',
      en: 'Leadership lacked granular visibility between handled interactions and closed sales, masking major leakage in operational conversion.',
    },
    solution: {
      es: 'Implementación de un modelo dimensional en Power BI alimentado por consultas SQL con funciones de ventana para auditar cada etapa del embudo comercial.',
      en: 'Built a dimensional Power BI model powered by window-function SQL queries to audit every stage of the commercial funnel.',
    },
    results: {
      es: [
        'Detección y corrección de una fuga del 15% en la conversión de embudos comerciales.',
        'Seguimiento accionable por equipo, campaña y franja horaria para gerencia operativa.',
        'Estandarización de KPIs comerciales (implementación interna confidencial).',
      ],
      en: [
        'Identified and helped recover a 15% leakage across commercial conversion funnels.',
        'Actionable tracking by team, campaign, and operating window for operations management.',
        'Standardized commercial KPI framework (confidential internal implementation).',
      ],
    },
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
      es: 'Desarrollo de una suite modular en Python con motor DuckDB en memoria que automatiza detección de nulos/duplicados, inspección de modelos PBIX y ejecución de consultas SQL locales.',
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
      es: 'Aplicación de escritorio y motor en Python para traducción de voz y texto multilingüe en tiempo real asistido por modelos de lenguaje y síntesis de voz.',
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
      es: 'Construcción de un pipeline de captura de audio, transcripción, traducción contextual vía APIs de lenguaje y síntesis neuronal de voz con credenciales externalizadas por variables de entorno.',
      en: 'Built a streaming pipeline combining audio capture, transcription, contextual LLM translation, and neural speech synthesis with environment-based API configuration.',
    },
    results: {
      es: [
        'Traducción bidireccional hablada de baja latencia para sesiones técnicas y operativas.',
        'Arquitectura modular separando captura, motor de traducción y síntesis de voz.',
        'Repositorio público limpio y parametrizado listo para despliegue local.',
      ],
      en: [
        'Low-latency bidirectional spoken translation supporting technical and operational sessions.',
        'Modular architecture decoupling audio capture, translation engine, and speech synthesis.',
        'Clean, parameterized public repository ready for local setup.',
      ],
    },
    repoUrl: 'https://github.com/elburgos2000/echobridge-ai',
  },
  {
    id: 'plataformas-web-astro',
    year: '2026',
    category: 'web',
    categoryLabel: {
      es: 'Desarrollo Web',
      en: 'Web Engineering',
    },
    title: {
      es: 'Arquitectura Web de Alto Rendimiento (Astro & Cloud Run)',
      en: 'High-Performance Web Architecture (Astro & Cloud Run)',
    },
    businessPainShort: {
      es: 'Sitios web pesados con mala velocidad de carga y mantenimiento rígido.',
      en: 'Bloated web apps with slow load times and rigid maintenance.',
    },
    summary: {
      es: 'Diseño e ingeniería de plataformas web con arquitectura de islas en Astro, React, TypeScript y Tailwind CSS desplegadas en contenedores Docker sobre Google Cloud Run.',
      en: 'Design and engineering of islands-architecture web platforms using Astro, React, TypeScript, and Tailwind CSS deployed via Docker on Google Cloud Run.',
    },
    keyMetric: {
      es: 'Islas estáticas · Docker / Nginx',
      en: 'Static Islands · Docker / Nginx',
    },
    stack: ['Astro', 'React', 'TypeScript', 'Tailwind CSS', 'Docker', 'Cloud Run'],
    problem: {
      es: 'Muchas plataformas corporativas envían grandes volúmenes de JavaScript innecesario al cliente, degradando rendimiento en móvil y dificultando iteraciones rápidas.',
      en: 'Many web platforms ship excessive client-side JavaScript, hurting mobile load speed and slowing iteration cycles.',
    },
    solution: {
      es: 'Implementación con Astro y componentes interactivos aislados en React + TypeScript, diseño sistemático con Tailwind CSS y compilación reproducible multi-etapa Docker + Nginx.',
      en: 'Built with Astro and isolated interactive React + TypeScript islands, systematic Tailwind CSS tokens, and reproducible multi-stage Docker + Nginx containers.',
    },
    results: {
      es: [
        'Carga inicial ultrarrápida hidratando JavaScript únicamente en componentes interactivos.',
        'Interfaz bilingüe sobria enfocada en lectura técnica y conversión sin sobrecarga visual.',
        'Despliegue automatizado y reproducible en Google Cloud Run.',
      ],
      en: [
        'Fast initial page loads hydrating JavaScript strictly on interactive components.',
        'Restrained bilingual interface designed for technical clarity and conversion.',
        'Automated, reproducible container deployment on Google Cloud Run.',
      ],
    },
    repoUrl: 'https://github.com/elburgos2000/my-cv-portfolio',
  },
];

/* Únicamente repositorios PÚBLICOS reales y propios (cero repositorios privados ni internos de empresa) */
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
    name: 'office-bi-executive-toolkit',
    category: 'BI Productivity',
    summary: {
      es: 'Suite de auditoría PBIX/DAX, perfilador de Excel/CSV y banco de pruebas SQL local en DuckDB.',
      en: 'PBIX/DAX auditing suite, Excel/CSV data profiler, and local DuckDB SQL workbench.',
    },
    url: 'https://github.com/elburgos2000/office-bi-executive-toolkit',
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
    category: 'Predictive Analytics',
    summary: {
      es: 'Sistema de analítica deportiva multivariable en Python y SQLite con bucle de retroalimentación.',
      en: 'Multivariable sports analytics system in Python and SQLite with statistical feedback loops.',
    },
    url: 'https://github.com/elburgos2000/dt-futbol-analytics',
  },
  {
    name: 'coach-ia-lol',
    category: 'Distributed AI',
    summary: {
      es: 'Arquitectura distribuida cliente-servidor en FastAPI y Google Cloud para inferencia en tiempo real.',
      en: 'Distributed client-server architecture with FastAPI and Google Cloud for real-time inference.',
    },
    url: 'https://github.com/elburgos2000/coach-ia-lol',
  },
  {
    name: 'dataset-mapper-app',
    category: 'Data Quality',
    summary: {
      es: 'Utilidad de mapeo de esquemas y perfilamiento automatizado de calidad sobre datasets.',
      en: 'Automated schema mapping and data quality profiling utility for structured datasets.',
    },
    url: 'https://github.com/elburgos2000/dataset-mapper-app',
  },
  {
    name: 'datawarehouse-kimball-research',
    category: 'Architecture',
    summary: {
      es: 'Documentación y diseño técnico de arquitectura Data Warehouse dimensional (metodología Kimball).',
      en: 'Technical architecture research and dimensional Data Warehouse modeling (Kimball methodology).',
    },
    url: 'https://github.com/elburgos2000/datawarehouse-kimball-research',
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
    reposHeading: 'Repositorios Públicos Verificados',
    reposSub: 'Proyectos personales y open-source publicados en @elburgos2000.',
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
    reposHeading: 'Verified Public Repositories',
    reposSub: 'Personal and open-source engineering repositories published under @elburgos2000.',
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
