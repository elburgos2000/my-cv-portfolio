import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowDownToLine,
  ArrowUpRight,
  BarChart3,
  Blocks,
  Check,
  Copy,
  Database,
  ExternalLink,
  FolderGit2,
  GitBranch,
  Layers,
  Mail,
  MapPin,
  Phone,
  Send,
  Terminal,
  X,
} from 'lucide-react';
import {
  GITHUB_ECOSYSTEM,
  IMPACT_METRICS,
  PHILOSOPHY_PILLARS,
  PROJECTS,
  STACK_BLOCKS,
  TIMELINE,
  UI_COPY,
  type Lang,
  type ProjectCaseStudy,
  type ProjectCategory,
} from '../data/portfolio';
import { TopographicCanvas } from './TopographicCanvas';
import { SpotlightCard } from './SpotlightCard';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EMAIL_ADDRESS = 'brayancamiloburgospalomino@gmail.com';
const PHONE_NUMBER = '+57 322 453 0251';

const GithubMark: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinMark: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const FILTER_ORDER: ProjectCategory[] = ['all', 'data-bi', 'automation', 'web'];
const PILLAR_ICONS = [BarChart3, Blocks, GitBranch];

export const PortfolioApp: React.FC = () => {
  const [lang, setLang] = useState<Lang>('es');
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [copied, setCopied] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [formSent, setFormSent] = useState(false);

  const t = UI_COPY[lang];

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${EMAIL_ADDRESS}`;
    }
  };

  const handleContactSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Contacto Profesional — ${contactName.trim() || 'Consulta Web'}`
    );
    const body = encodeURIComponent(
      `Nombre: ${contactName.trim()}\nCorreo: ${contactEmail.trim()}\n\n${contactMsg.trim()}`
    );
    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;
    setFormSent(true);
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#A1A1AA]">
      {/* 1. HEADER MINIMALISTA */}
      <header className="sticky top-0 z-40 border-b border-[#1F1F23] bg-[#09090B]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#inicio" className="group flex items-baseline gap-3">
            <span className="text-[15px] font-semibold tracking-[-0.03em] text-[#FAFAFA]">
              Palomino
            </span>
            <span className="hidden h-3.5 w-px bg-[#27272A] sm:inline-block" />
            <span className="hidden font-mono text-[11px] tracking-tight text-[#71717A] transition-colors group-hover:text-[#A1A1AA] sm:inline">
              {t.brandSub}
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-[13px] font-medium text-[#A1A1AA] md:flex">
            <a href="#impacto" className="transition-colors hover:text-[#FAFAFA]">
              {t.nav.impact}
            </a>
            <a href="#filosofia" className="transition-colors hover:text-[#FAFAFA]">
              {t.nav.philosophy}
            </a>
            <a href="#proyectos" className="transition-colors hover:text-[#FAFAFA]">
              {t.nav.projects}
            </a>
            <a href="#arquitectura" className="transition-colors hover:text-[#FAFAFA]">
              {t.nav.architecture}
            </a>
            <a href="#trayectoria" className="transition-colors hover:text-[#FAFAFA]">
              {t.nav.trajectory}
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <div
              role="group"
              aria-label="Selector de idioma"
              className="flex items-center rounded-md border border-[#222226] bg-[#121215] p-0.5 font-mono text-[11px]"
            >
              <button
                type="button"
                onClick={() => setLang('es')}
                className={`rounded px-2 py-1 transition-colors ${
                  lang === 'es'
                    ? 'bg-[#222226] text-[#FAFAFA]'
                    : 'text-[#71717A] hover:text-[#A1A1AA]'
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`rounded px-2 py-1 transition-colors ${
                  lang === 'en'
                    ? 'bg-[#222226] text-[#FAFAFA]'
                    : 'text-[#71717A] hover:text-[#A1A1AA]'
                }`}
              >
                EN
              </button>
            </div>

            <a
              href="https://github.com/elburgos2000"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub @elburgos2000"
              title="GitHub @elburgos2000"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#222226] bg-[#121215] text-[#A1A1AA] transition-colors hover:border-[#3F3F46] hover:text-[#FAFAFA]"
            >
              <GithubMark className="h-4 w-4" />
            </a>

            <a
              href="/CV_Brayan_Burgos.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="CV_Camilo_Burgos_Palomino.pdf"
              className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[#FFFFFF] px-3.5 text-[12px] font-medium text-[#09090B] transition-colors hover:bg-[#E4E4E7]"
            >
              <ArrowDownToLine className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span className="hidden sm:inline">{t.downloadCv}</span>
              <span className="sm:hidden">CV</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* 2. HERO ASIMÉTRICO (ARQUITECTO DE SOLUCIONES DE NEGOCIO) */}
        <section
          id="inicio"
          className="relative overflow-hidden border-b border-[#1F1F23] py-20 sm:py-26 lg:py-28"
        >
          <TopographicCanvas />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#09090B] to-transparent"
          />

          <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Columna izquierda 65% (8 de 12 cols) */}
              <motion.div
                initial={{ opacity: 0.92, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, ease: EASE }}
                className="lg:col-span-8"
              >
                <div className="mb-6 inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.08em] text-[#71717A]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                  <span>{t.eyebrow}</span>
                </div>

                <h1 className="mb-6 text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-[#FAFAFA] sm:text-4xl lg:text-[2.75rem]">
                  {t.heroTitle}
                </h1>

                <p className="mb-9 max-w-2xl text-[15.5px] leading-[1.7] text-[#A1A1AA] sm:text-[16.5px]">
                  {t.heroBody}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#proyectos"
                    className="inline-flex h-10 items-center gap-2 rounded-md bg-[#FFFFFF] px-5 text-[13px] font-medium text-[#09090B] transition-colors hover:bg-[#E4E4E7]"
                  >
                    <span>{t.ctaProjects}</span>
                    <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex h-10 items-center gap-2 rounded-md border border-[#27272A] bg-[#121215] px-4 text-[13px] font-medium text-[#FAFAFA] transition-colors hover:border-[#3F3F46] hover:bg-[#18181B]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.75} />
                        <span className="text-[#10B981]">{t.ctaCopied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#71717A]" strokeWidth={1.5} />
                        <span>{t.ctaCopy}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#1F1F23] pt-6 font-mono text-[12px] text-[#71717A]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#52525B]" strokeWidth={1.5} />
                    Bogotá, Colombia
                  </span>
                  <a
                    href={`mailto:${EMAIL_ADDRESS}`}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FAFAFA]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#52525B]" strokeWidth={1.5} />
                    {EMAIL_ADDRESS}
                  </a>
                  <a
                    href="https://github.com/elburgos2000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FAFAFA]"
                  >
                    <GithubMark className="h-3.5 w-3.5 text-[#52525B]" />
                    @elburgos2000
                  </a>
                </div>
              </motion.div>

              {/* Columna derecha 35% (4 de 12 cols) */}
              <motion.div
                initial={{ opacity: 0.92, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="lg:col-span-4"
              >
                <figure className="mx-auto max-w-[320px] overflow-hidden rounded-lg border border-[#27272A] bg-[#121215] lg:ml-auto lg:mr-0">
                  <div className="aspect-[4/5] w-full overflow-hidden bg-[#18181B]">
                    <img
                      src="/brayan_burgos.jpg"
                      alt="Camilo Burgos Palomino — Analista de Datos y BI"
                      className="h-full w-full object-cover object-top grayscale-[12%] contrast-[1.03]"
                    />
                  </div>
                  <figcaption className="border-t border-[#222226] px-4 py-3.5">
                    <p className="text-[13px] font-medium tracking-[-0.01em] text-[#FAFAFA]">
                      {t.portraitCaption}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] tracking-[0.06em] text-[#71717A]">
                      {t.portraitMeta}
                    </p>
                  </figcaption>
                </figure>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 3. BANDA DE MÉTRICAS DE IMPACTO */}
        <section id="impacto" className="border-b border-[#1F1F23] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0.85, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.35, ease: EASE }}
              className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
            >
              <div>
                <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
                  01 / {t.nav.impact}
                </p>
                <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[#FAFAFA] sm:text-3xl">
                  {t.impactHeading}
                </h2>
              </div>
              <p className="max-w-md text-[13.5px] leading-relaxed text-[#71717A]">
                {t.impactSub}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[#222226] bg-[#222226] sm:grid-cols-2 lg:grid-cols-4">
              {IMPACT_METRICS.map((metric, idx) => (
                <motion.div
                  key={metric.value + idx}
                  initial={{ opacity: 0.85, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="flex flex-col justify-between bg-[#121215] p-6"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                        {metric.label[lang]}
                      </span>
                      {metric.accent && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                      )}
                    </div>
                    <p className="font-mono text-4xl font-semibold tracking-[-0.04em] text-[#FAFAFA]">
                      {metric.value}
                    </p>
                  </div>
                  <p className="mt-5 border-t border-[#1F1F23] pt-4 text-[13px] leading-[1.6] text-[#A1A1AA]">
                    {metric.detail[lang]}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 3B. FILOSOFÍA DE INGENIERÍA (3 PILARES) */}
        <section id="filosofia" className="border-b border-[#1F1F23] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0.85, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.35, ease: EASE }}
              className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
            >
              <div>
                <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
                  02 / {t.nav.philosophy}
                </p>
                <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[#FAFAFA] sm:text-3xl">
                  {t.philosophyHeading}
                </h2>
              </div>
              <p className="max-w-md text-[13.5px] leading-relaxed text-[#71717A]">
                {t.philosophySub}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[#222226] bg-[#222226] md:grid-cols-3">
              {PHILOSOPHY_PILLARS.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <motion.div
                    key={pillar.code}
                    initial={{ opacity: 0.85, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="flex flex-col justify-between bg-[#121215] p-6 sm:p-7"
                  >
                    <div>
                      <div className="mb-5 flex items-center justify-between">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#222226] bg-[#09090B] text-[#FAFAFA]">
                          <Icon className="h-4 w-4" strokeWidth={1.5} />
                        </span>
                        <span className="font-mono text-[11px] text-[#71717A]">
                          {pillar.code}
                        </span>
                      </div>
                      <h3 className="mb-2.5 text-[16px] font-semibold tracking-[-0.02em] text-[#FAFAFA]">
                        {pillar.title[lang]}
                      </h3>
                      <p className="text-[13.5px] leading-[1.65] text-[#A1A1AA]">
                        {pillar.description[lang]}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. GALERÍA DE PROYECTOS (PROBLEMA -> ARQUITECTURA -> RETORNO) + ECOSISTEMA GITHUB */}
        <section id="proyectos" className="border-b border-[#1F1F23] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0.85, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.35, ease: EASE }}
              className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end"
            >
              <div>
                <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
                  03 / {t.nav.projects}
                </p>
                <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[#FAFAFA] sm:text-3xl">
                  {t.projectsHeading}
                </h2>
                <p className="mt-2 max-w-xl text-[14px] text-[#71717A]">
                  {t.projectsSub}
                </p>
              </div>

              {/* Pestañas subrayadas */}
              <div
                role="tablist"
                aria-label="Filtrar proyectos por categoría"
                className="flex flex-wrap items-center gap-1 border-b border-[#1F1F23]"
              >
                {FILTER_ORDER.map((category) => {
                  const isActive = activeFilter === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(category)}
                      className={`relative px-3.5 pb-2.5 pt-1 text-[13px] font-medium transition-colors ${
                        isActive ? 'text-[#FAFAFA]' : 'text-[#71717A] hover:text-[#A1A1AA]'
                      }`}
                    >
                      {t.filters[category]}
                      {isActive && (
                        <motion.span
                          layoutId="project-tab-underline"
                          transition={{ duration: 0.28, ease: EASE }}
                          className="absolute inset-x-0 -bottom-px h-[1.5px] bg-[#FAFAFA]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0.85, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  <SpotlightCard
                    onClick={() => setSelectedProject(project)}
                    className="group flex h-full cursor-pointer flex-col justify-between p-6"
                  >
                    <div>
                      <div className="mb-3.5 flex items-center justify-between gap-3 font-mono text-[11px] text-[#71717A]">
                        <span>{project.categoryLabel[lang]}</span>
                        <span>{project.year}</span>
                      </div>

                      <h3 className="mb-2 text-[18px] font-semibold tracking-[-0.02em] text-[#FAFAFA] transition-colors group-hover:text-white">
                        {project.title[lang]}
                      </h3>

                      <p className="mb-3 border-l border-[#27272A] pl-3 text-[12.5px] leading-[1.55] text-[#71717A]">
                        {project.businessPainShort[lang]}
                      </p>

                      <p className="mb-5 line-clamp-2 text-[13.5px] leading-[1.65] text-[#A1A1AA]">
                        {project.summary[lang]}
                      </p>

                      <div className="mb-5 inline-flex items-center gap-2 rounded border border-[#222226] bg-[#09090B] px-2.5 py-1 font-mono text-[11px] text-[#E4E4E7]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                        <span>{project.keyMetric[lang]}</span>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-[#222226] px-2 py-0.5 font-mono text-[11px] text-[#71717A]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#1F1F23] pt-4 text-[12.5px] font-medium text-[#FAFAFA]">
                      <span className="inline-flex items-center gap-1.5 text-[#A1A1AA] transition-colors group-hover:text-[#FAFAFA]">
                        <Layers className="h-3.5 w-3.5" strokeWidth={1.5} />
                        {t.viewArchitecture}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#71717A] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FAFAFA]"
                        strokeWidth={1.5}
                      />
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>

            {/* Directorio verificado de repositorios públicos en GitHub */}
            <div className="mt-14">
              <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[#FAFAFA]">
                    {t.reposHeading}
                  </h3>
                  <p className="mt-1 text-[13px] text-[#71717A]">{t.reposSub}</p>
                </div>
                <a
                  href="https://github.com/elburgos2000?tab=repositories"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[#E4E4E7] transition-colors hover:text-white"
                >
                  <span>{t.reposAllLink}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </div>

              <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[#222226] bg-[#222226] sm:grid-cols-2 lg:grid-cols-4">
                {GITHUB_ECOSYSTEM.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between bg-[#121215] p-4 transition-colors hover:bg-[#16161A]"
                  >
                    <div>
                      <div className="mb-2.5 flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#71717A]">
                          {repo.category}
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-[#52525B] transition-colors group-hover:text-[#FAFAFA]"
                          strokeWidth={1.5}
                        />
                      </div>
                      <p className="mb-2 flex items-center gap-1.5 font-mono text-[12px] font-medium text-[#FAFAFA] break-all">
                        <FolderGit2
                          className="h-3.5 w-3.5 shrink-0 text-[#71717A]"
                          strokeWidth={1.5}
                        />
                        <span className="truncate">{repo.name}</span>
                      </p>
                      <p className="text-[12px] leading-[1.55] text-[#A1A1AA]">
                        {repo.summary[lang]}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. STACK TECNOLÓGICO (MATRIZ ESTRUCTURADA SIN BARRAS DE PORCENTAJE) */}
        <section id="arquitectura" className="border-b border-[#1F1F23] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0.85, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.35, ease: EASE }}
              className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
            >
              <div>
                <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
                  04 / {t.nav.architecture}
                </p>
                <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[#FAFAFA] sm:text-3xl">
                  {t.stackHeading}
                </h2>
              </div>
              <p className="max-w-md text-[13.5px] text-[#71717A]">{t.stackSub}</p>
            </motion.div>

            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[#222226] bg-[#222226] md:grid-cols-2">
              {STACK_BLOCKS.map((block) => (
                <motion.div
                  key={block.code}
                  initial={{ opacity: 0.85, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="bg-[#121215] p-6 sm:p-7"
                >
                  <div className="mb-5 flex items-center justify-between border-b border-[#1F1F23] pb-4">
                    <h3 className="text-[15px] font-semibold tracking-[-0.02em] text-[#FAFAFA]">
                      {block.title[lang]}
                    </h3>
                    <span className="font-mono text-[11px] text-[#71717A]">{block.code}</span>
                  </div>

                  <ul className="space-y-2.5">
                    {block.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-[13.5px] text-[#A1A1AA]"
                      >
                        <span className="h-1 w-1 shrink-0 rounded-full bg-[#52525B]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. TRAYECTORIA & FORMACIÓN (TABLA EDITORIAL LIMPIA) */}
        <section id="trayectoria" className="border-b border-[#1F1F23] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0.85, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.35, ease: EASE }}
              className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
            >
              <div>
                <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
                  05 / {t.nav.trajectory}
                </p>
                <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[#FAFAFA] sm:text-3xl">
                  {t.trajectoryHeading}
                </h2>
              </div>
              <p className="max-w-md text-[13.5px] text-[#71717A]">{t.trajectorySub}</p>
            </motion.div>

            <div className="overflow-hidden rounded-lg border border-[#222226] bg-[#121215]">
              <div className="hidden grid-cols-12 border-b border-[#222226] bg-[#0D0D10] px-6 py-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A] md:grid">
                <div className="col-span-3">{t.colPeriod}</div>
                <div className="col-span-5">{t.colRole}</div>
                <div className="col-span-4">{t.colOrg}</div>
              </div>

              <div className="divide-y divide-[#1F1F23]">
                {TIMELINE.map((entry, idx) => (
                  <motion.div
                    key={entry.role.es + idx}
                    initial={{ opacity: 0.85, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.32, ease: EASE }}
                    className="grid grid-cols-1 gap-1.5 px-6 py-4 transition-colors hover:bg-[#16161A] md:grid-cols-12 md:items-baseline md:gap-4"
                  >
                    <div className="flex items-center gap-2 font-mono text-[12px] text-[#71717A] md:col-span-3">
                      {idx === 0 && <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />}
                      <span>{entry.period[lang]}</span>
                    </div>
                    <div className="text-[14px] font-medium text-[#FAFAFA] md:col-span-5">
                      {entry.role[lang]}
                    </div>
                    <div className="text-[13.5px] text-[#A1A1AA] md:col-span-4">
                      {entry.organization[lang]}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-col justify-between gap-2 border-t border-[#222226] bg-[#0D0D10] px-6 py-4 text-[13px] sm:flex-row sm:items-center">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                  {t.languagesLabel}
                </span>
                <span className="text-[#E4E4E7]">{t.languagesValue}</span>
              </div>
            </div>
          </div>
        </section>

        {/* 7. CONTACTO DIRECTO & FOOTER */}
        <footer id="contacto" className="py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
                  06 / Contact
                </p>
                <h2 className="mb-3 text-2xl font-semibold tracking-[-0.03em] text-[#FAFAFA] sm:text-3xl">
                  {t.contactHeading}
                </h2>
                <p className="mb-8 text-[14px] leading-relaxed text-[#A1A1AA]">
                  {t.contactSub}
                </p>

                <div className="space-y-3 border-t border-[#1F1F23] pt-6 text-[13.5px]">
                  <a
                    href={`mailto:${EMAIL_ADDRESS}`}
                    className="flex items-center gap-3 text-[#A1A1AA] transition-colors hover:text-[#FAFAFA]"
                  >
                    <Mail className="h-4 w-4 text-[#71717A]" strokeWidth={1.5} />
                    <span className="font-mono text-[12.5px]">{EMAIL_ADDRESS}</span>
                  </a>
                  <a
                    href="tel:+573224530251"
                    className="flex items-center gap-3 text-[#A1A1AA] transition-colors hover:text-[#FAFAFA]"
                  >
                    <Phone className="h-4 w-4 text-[#71717A]" strokeWidth={1.5} />
                    <span className="font-mono text-[12.5px]">{PHONE_NUMBER}</span>
                  </a>
                  <div className="flex items-center gap-3 pt-3">
                    <a
                      href="https://github.com/elburgos2000"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-[#222226] bg-[#121215] px-3 py-1.5 font-mono text-[12px] text-[#A1A1AA] transition-colors hover:border-[#3F3F46] hover:text-[#FAFAFA]"
                    >
                      <GithubMark className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                    <a
                      href="https://linkedin.com/in/bryancam20"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-[#222226] bg-[#121215] px-3 py-1.5 font-mono text-[12px] text-[#A1A1AA] transition-colors hover:border-[#3F3F46] hover:text-[#FAFAFA]"
                    >
                      <LinkedinMark className="h-3.5 w-3.5" />
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <form
                  onSubmit={handleContactSubmit}
                  className="rounded-lg border border-[#222226] bg-[#121215] p-6 sm:p-7"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.06em] text-[#71717A]"
                      >
                        {t.fieldName}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder={t.fieldNamePlaceholder}
                        className="w-full rounded-md border border-[#222226] bg-[#09090B] px-3.5 py-2.5 text-[13.5px] text-[#FAFAFA] placeholder-[#52525B] outline-none transition-colors focus:border-[#52525B]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.06em] text-[#71717A]"
                      >
                        {t.fieldEmail}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder={t.fieldEmailPlaceholder}
                        className="w-full rounded-md border border-[#222226] bg-[#09090B] px-3.5 py-2.5 text-[13.5px] text-[#FAFAFA] placeholder-[#52525B] outline-none transition-colors focus:border-[#52525B]"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.06em] text-[#71717A]"
                    >
                      {t.fieldMessage}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={contactMsg}
                      onChange={(e) => setContactMsg(e.target.value)}
                      placeholder={t.fieldMessagePlaceholder}
                      className="w-full resize-none rounded-md border border-[#222226] bg-[#09090B] px-3.5 py-2.5 text-[13.5px] text-[#FAFAFA] placeholder-[#52525B] outline-none transition-colors focus:border-[#52525B]"
                    />
                  </div>

                  <div className="mt-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <button
                      type="submit"
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[#FFFFFF] px-5 text-[13px] font-medium text-[#09090B] transition-colors hover:bg-[#E4E4E7]"
                    >
                      <Send className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>{t.sendButton}</span>
                    </button>

                    {formSent && (
                      <p className="text-[12px] text-[#10B981]">{t.sentNotice}</p>
                    )}
                  </div>
                </form>
              </div>
            </div>

            <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-[#1F1F23] pt-7 font-mono text-[11.5px] text-[#71717A] sm:flex-row sm:items-center">
              <span>{t.footerBrand}</span>
              <span>© 2026 Camilo Burgos Palomino</span>
            </div>
          </div>
        </footer>
      </main>

      {/* PANEL LATERAL (DRAWER): DOLOR DEL NEGOCIO -> ARQUITECTURA -> RETORNO MEDIBLE */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            />

            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title[lang]}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: EASE }}
              className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-[#222226] bg-[#0C0C0E] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#1F1F23] px-6 py-4">
                <div className="flex items-center gap-2.5 font-mono text-[11px] text-[#71717A]">
                  <Terminal className="h-3.5 w-3.5 text-[#A1A1AA]" strokeWidth={1.5} />
                  <span>{selectedProject.categoryLabel[lang]}</span>
                  <span>/</span>
                  <span>{selectedProject.year}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label={t.drawerClose}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#222226] bg-[#121215] text-[#A1A1AA] transition-colors hover:border-[#3F3F46] hover:text-[#FAFAFA]"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="flex-1 space-y-7 overflow-y-auto px-6 py-7">
                <div>
                  <h3 className="text-2xl font-semibold tracking-[-0.03em] text-[#FAFAFA]">
                    {selectedProject.title[lang]}
                  </h3>
                  <div className="mt-3 inline-flex items-center gap-2 rounded border border-[#222226] bg-[#121215] px-2.5 py-1 font-mono text-[11px] text-[#E4E4E7]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                    <span>{selectedProject.keyMetric[lang]}</span>
                  </div>
                </div>

                {/* 01 Dolor del negocio primero */}
                <div className="rounded-md border border-[#222226] bg-[#121215] p-4">
                  <h4 className="mb-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#E4E4E7]">
                    {t.drawerProblem}
                  </h4>
                  <p className="text-[14px] leading-[1.7] text-[#A1A1AA]">
                    {selectedProject.problem[lang]}
                  </p>
                </div>

                {/* 02 Arquitectura implementada */}
                <div className="border-t border-[#1F1F23] pt-5">
                  <h4 className="mb-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                    {t.drawerSolution}
                  </h4>
                  <p className="text-[14px] leading-[1.7] text-[#A1A1AA]">
                    {selectedProject.solution[lang]}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#222226] bg-[#121215] px-2.5 py-1 font-mono text-[11px] text-[#E4E4E7]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 03 Retorno medible */}
                <div className="border-t border-[#1F1F23] pt-5">
                  <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                    {t.drawerResults}
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProject.results[lang].map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-[13.5px] leading-[1.6] text-[#E4E4E7]"
                      >
                        <Database
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-[#10B981]"
                          strokeWidth={1.5}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#1F1F23] bg-[#09090B] px-6 py-4">
                {selectedProject.repoUrl ? (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-2 rounded-md bg-[#FFFFFF] px-4 text-[12.5px] font-medium text-[#09090B] transition-colors hover:bg-[#E4E4E7]"
                  >
                    <GithubMark className="h-3.5 w-3.5" />
                    <span>{t.drawerRepo}</span>
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-[#71717A]">
                    Enterprise Internal Architecture
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex h-9 items-center rounded-md border border-[#222226] px-3.5 text-[12.5px] text-[#A1A1AA] transition-colors hover:border-[#3F3F46] hover:text-[#FAFAFA]"
                >
                  ESC
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
