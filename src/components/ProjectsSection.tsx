import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Database,
  LayoutTemplate,
  Maximize2,
  Palette,
  Server,
  Terminal,
  X,
} from 'lucide-react';
import { SectionId } from '../types/navigation';

interface ProjectsSectionProps {
  onNavigate: (section: SectionId) => void;
}

interface DevelopmentAreaItem {
  id: string;
  indexLabel: string;
  title: string;
  focusLabel: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  iconBoxClass: string;
  iconColorClass: string;
  Icon: typeof Server;
  fullWidth?: boolean;
}

const DEVELOPMENT_AREAS: DevelopmentAreaItem[] = [
  {
    id: 'laravel-development',
    indexLabel: '01',
    title: '01 — Laravel Development',
    focusLabel: 'Backend Architecture',
    description:
      'Currently learning Laravel fundamentals, application architecture, routing, controllers, and backend development.',
    imageSrc: '/src/assets/images/proj_laravel_backend_1796761926462.jpg',
    imageAlt: 'Laravel backend MVC and API routing architecture illustration',
    iconBoxClass: 'border-[#2B6CEE]/25 bg-[#151D2F]',
    iconColorClass: 'text-[#60A5FA]',
    Icon: Server,
  },
  {
    id: 'blade-templating',
    indexLabel: '02',
    title: '02 — Blade Templating',
    focusLabel: 'Server-Rendered UI',
    description:
      "Exploring Laravel's Blade Templating Engine to develop dynamic, reusable, and maintainable server-rendered interfaces.",
    imageSrc: '/src/assets/images/proj_blade_templating_1796761926507.jpg',
    imageAlt: 'Modular Blade template components and layout blocks illustration',
    iconBoxClass: 'border-[#38BDF8]/25 bg-[#122232]',
    iconColorClass: 'text-[#38BDF8]',
    Icon: LayoutTemplate,
  },
  {
    id: 'css-styling-ui',
    indexLabel: '03',
    title: '03 — CSS Styling and UI Design',
    focusLabel: 'Responsive Styling',
    description:
      'Improving front-end development skills through modern CSS techniques, responsive layouts, animations, and user interface styling.',
    imageSrc: '/src/assets/images/proj_css_ui_design_1796761926071.jpg',
    imageAlt: 'Responsive CSS layout grids and glassmorphism UI design illustration',
    iconBoxClass: 'border-[#2B6CEE]/25 bg-[#151D2F]',
    iconColorClass: 'text-[#60A5FA]',
    Icon: Palette,
  },
  {
    id: 'python-programming',
    indexLabel: '04',
    title: '04 — Python Programming',
    focusLabel: 'Core Logic & Scripts',
    description:
      'Developing programming knowledge through Python fundamentals, logical problem-solving, and practical coding exercises.',
    imageSrc: '/src/assets/images/proj_python_programming_1796761926900.jpg',
    imageAlt: 'Python algorithmic logic flowcharts and coding structure illustration',
    iconBoxClass: 'border-[#38BDF8]/25 bg-[#122232]',
    iconColorClass: 'text-[#7FD3D8]',
    Icon: Terminal,
  },
  {
    id: 'capstone-project-system',
    indexLabel: '05',
    title: '05 — Capstone Project System',
    focusLabel: 'Full-Stack System',
    description:
      'Currently working on a Capstone Project System, focusing on system planning, development, integration, and implementation.',
    imageSrc: '/src/assets/images/proj_capstone_system_1796761926163.jpg',
    imageAlt: 'Capstone project system database and application architecture illustration',
    iconBoxClass: 'border-[#2B6CEE]/25 bg-[#151D2F]',
    iconColorClass: 'text-[#60A5FA]',
    Icon: Database,
    fullWidth: true,
  },
];

export function ProjectsSection({ onNavigate }: ProjectsSectionProps) {
  const [lightboxItem, setLightboxItem] = useState<DevelopmentAreaItem | null>(
    null,
  );
  const [imageErrorIds, setImageErrorIds] = useState<Record<string, boolean>>(
    {},
  );

  useEffect(() => {
    if (!lightboxItem) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxItem(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxItem]);

  return (
    <section
      id="project"
      aria-label="Project"
      className="relative min-h-[calc(100vh-88px)] w-full overflow-hidden bg-[#090B10]"
    >
      {/* Ambient radial lighting complementing the dark canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_48%_at_22%_18%,rgba(43,108,238,0.18)_0%,rgba(15,31,78,0.08)_46%,rgba(9,11,16,0)_74%),radial-gradient(ellipse_44%_48%_at_80%_66%,rgba(56,189,248,0.12)_0%,rgba(15,31,78,0.05)_48%,rgba(9,11,16,0)_76%)]"
      />

      <div className="relative mx-auto max-w-[1160px] px-6 pt-10 pb-20 sm:px-10 lg:px-12 lg:pt-14">
        {/* Main Status Announcement Card */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.11] bg-white/[0.035] p-6 shadow-[0_24px_64px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.09)] backdrop-blur-xl sm:p-8 lg:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-[68ch]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/25 bg-[#122232] text-[#38BDF8]">
                  <Clock className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
                </div>
                <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#60A5FA]">
                  Project Showcase Status · Active Development
                </span>
              </div>

              <h1 className="mt-5 font-sans text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-white sm:text-[32px] lg:text-[36px] [text-wrap:balance]">
                Projects Are Currently Unavailable — Development Is In Progress.
              </h1>

              <p className="mt-4 font-sans text-[15.5px] font-normal leading-[1.68] text-[#B8C1D0] sm:text-[16.5px]">
                I am currently developing my technical skills and working on various
                projects involving modern web technologies, programming, and system
                development. Project showcases will become available as development
                progresses.
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-lg border border-white/15 bg-[#0E121B] px-6 py-3.5 font-sans text-[13px] font-semibold uppercase tracking-[0.08em] text-[#F3F4F6] whitespace-nowrap transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#60A5FA]/50 hover:bg-[#141D30] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090B10]"
              >
                <span>Inquire About Progress</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Subtle Horizontal Section Divider */}
        <div
          role="separator"
          aria-orientation="horizontal"
          className="my-12 h-px w-full bg-gradient-to-r from-transparent via-white/[0.14] to-transparent sm:my-14"
        />

        {/* Current Learning & Development Activities Header */}
        <div className="mb-8 sm:mb-10">
          <h2 className="font-sans text-[22px] font-bold tracking-[-0.015em] text-white sm:text-[26px]">
            Current Learning and Development Activities
          </h2>
          <p className="mt-2 max-w-[60ch] font-sans text-[15px] font-normal leading-[1.6] text-[#9CA3AF]">
            Ongoing technical tracks and foundational systems currently being built
            ahead of public project releases.
          </p>
        </div>

        {/* Five Learning & Development Cards Grid */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8">
          {DEVELOPMENT_AREAS.map((item) => {
            const hasImageError = Boolean(imageErrorIds[item.id]);
            const { Icon } = item;

            if (item.fullWidth) {
              return (
                <article
                  key={item.id}
                  className="group relative grid grid-cols-1 overflow-hidden rounded-2xl border border-white/[0.11] bg-white/[0.03] p-4 shadow-[0_24px_64px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[#60A5FA]/35 hover:bg-white/[0.055] hover:shadow-[0_32px_76px_rgba(0,0,0,0.65),0_0_44px_rgba(43,108,238,0.14),inset_0_1px_0_rgba(255,255,255,0.14)] sm:p-5 md:col-span-2 md:grid-cols-12 md:items-stretch md:gap-8 lg:p-6"
                >
                  <div className="flex items-center md:col-span-5">
                    <button
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      aria-label={`Preview illustration for ${item.title}`}
                      className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-xl border border-white/[0.08] bg-[#0D111A] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
                    >
                      {!hasImageError ? (
                        <>
                          <img
                            src={item.imageSrc}
                            alt={item.imageAlt}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setImageErrorIds((prev) => ({
                                ...prev,
                                [item.id]: true,
                              }))
                            }
                            className="h-full w-full object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B10]/45 via-transparent to-white/[0.04]"
                          />
                        </>
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#131D31] to-[#0B0E15] px-4 text-center font-sans text-sm font-medium text-[#9CA3AF]">
                          {item.title}
                        </div>
                      )}
                    </button>
                  </div>

                  <div className="mt-5 flex flex-col justify-between px-1 py-2 md:col-span-7 md:mt-0 md:py-4 md:pr-2">
                    <div>
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${item.iconBoxClass} ${item.iconColorClass}`}
                        >
                          <Icon className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
                        </div>
                        <span className="font-sans text-[12.5px] font-medium tracking-[0.06em] text-[#7FD3D8]">
                          {item.focusLabel} · In Development
                        </span>
                      </div>

                      <h3 className="mt-5 font-sans text-[21px] font-semibold leading-[1.3] tracking-[-0.01em] text-white sm:text-[24px]">
                        {item.title}
                      </h3>

                      <p className="mt-3.5 max-w-[58ch] font-sans text-[15.5px] font-normal leading-[1.68] text-[#D1D8E4] sm:text-[16.5px]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/[0.08] pt-4">
                      <span className="font-sans text-[13px] font-medium text-[#9CA3AF]">
                        Active Build · Showcase Pending
                      </span>

                      <button
                        type="button"
                        onClick={() => setLightboxItem(item)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2 font-sans text-[12.5px] font-medium text-[#D1D5DB] whitespace-nowrap shrink-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#60A5FA]/50 hover:bg-[#2B6CEE]/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
                      >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Inspect Visual</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={item.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.11] bg-white/[0.03] p-4 shadow-[0_24px_64px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[#60A5FA]/35 hover:bg-white/[0.055] hover:shadow-[0_32px_76px_rgba(0,0,0,0.65),0_0_44px_rgba(43,108,238,0.14),inset_0_1px_0_rgba(255,255,255,0.14)] sm:p-5"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    aria-label={`Preview illustration for ${item.title}`}
                    className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-xl border border-white/[0.08] bg-[#0D111A] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
                  >
                    {!hasImageError ? (
                      <>
                        <img
                          src={item.imageSrc}
                          alt={item.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setImageErrorIds((prev) => ({
                              ...prev,
                              [item.id]: true,
                            }))
                          }
                          className="h-full w-full object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B10]/45 via-transparent to-white/[0.04]"
                        />
                      </>
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#131D31] to-[#0B0E15] px-4 text-center font-sans text-sm font-medium text-[#9CA3AF]">
                        {item.title}
                      </div>
                    )}
                  </button>

                  <div className="mt-5 px-1">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${item.iconBoxClass} ${item.iconColorClass}`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
                      </div>
                      <span className="font-sans text-[12.5px] font-medium tracking-[0.04em] text-[#7FD3D8]">
                        {item.focusLabel} · In Development
                      </span>
                    </div>

                    <h3 className="mt-4 font-sans text-[19px] font-semibold leading-[1.3] tracking-[-0.01em] text-white sm:text-[20.5px]">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 font-sans text-[15px] font-normal leading-[1.64] text-[#D1D8E4]">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/[0.08] px-1 pt-4">
                  <span className="font-sans text-[12.5px] font-medium text-[#9CA3AF]">
                    Track {item.indexLabel} · Showcase Pending
                  </span>

                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    aria-label={`Inspect visual for ${item.title}`}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-sans text-[12px] font-medium text-[#D1D5DB] whitespace-nowrap shrink-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#60A5FA]/50 hover:bg-[#2B6CEE]/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Preview</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal for Technical Illustration Inspection */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#05070B]/85 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-[920px] overflow-hidden rounded-2xl border border-white/15 bg-[#0D1119]/95 p-3 shadow-[0_32px_90px_rgba(0,0,0,0.8)] sm:p-4"
          >
            <div className="mb-3 flex items-center justify-between gap-4 px-1">
              <div className="min-w-0">
                <p className="truncate font-sans text-[14px] font-semibold text-white">
                  {lightboxItem.title}
                </p>
                <p className="truncate font-sans text-[12.5px] font-normal text-[#9CA3AF]">
                  {lightboxItem.focusLabel} · Development In Progress
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close visual preview"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-[#E5E7EB] transition-colors duration-150 hover:border-white/30 hover:bg-white/[0.1] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src={lightboxItem.imageSrc}
              alt={lightboxItem.imageAlt}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-full rounded-xl object-contain bg-[#07090E]"
            />
          </div>
        </div>
      )}
    </section>
  );
}
