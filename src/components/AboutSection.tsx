import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { EducationalBackgroundSection } from './EducationalBackgroundSection';

interface StatementCardItem {
  id: string;
  heading: string;
  statement: string;
  attribution: string;
  imageSrc: string;
  imageAlt: string;
}

interface LearningCardItem extends StatementCardItem {
  indexLabel: string;
  focusLabel: string;
  fullWidth?: boolean;
}

const STUDENT_ATHLETE_CARDS: StatementCardItem[] = [
  {
    id: 'student-athlete-sayings',
    heading: 'Student-Athlete Sayings',
    statement:
      '“We believe in sportsmanship, inclusivity, and progress. These values shape our programs and define the future of our student-athletes.”',
    attribution: 'DSSC Student-Athletes · SCUAA Delegation',
    imageSrc: '/assets/aistudio/Scuaa_222c2e20.jpg',
    imageAlt: 'DSSC Student-Athletes representing the delegation at SCUAA',
  },
];

const TECHNICAL_LEARNING_CARDS: LearningCardItem[] = [
  {
    id: 'css-modern-ui',
    indexLabel: '01',
    heading: 'CSS Styling and Modern UI Design',
    statement:
      'Learning advanced CSS techniques, responsive layouts, animations, and modern styling principles.',
    attribution: 'Front-End Craft · Responsive Systems',
    focusLabel: 'Visual Architecture',
    imageSrc: '/assets/aistudio/Glassmorphic_Dashboard_476561c3.png',
    imageAlt: 'Glassmorphic Dashboard UI design showcase',
  },
  {
    id: 'blade-templating',
    indexLabel: '02',
    heading: 'Blade Templating Engine',
    statement:
      'Developing dynamic and reusable interfaces using Laravel Blade templates.',
    attribution: 'Server-Rendered Views · Component Layouts',
    focusLabel: 'Template Engineering',
    imageSrc: '/assets/aistudio/blade_34b763b7.jpg',
    imageAlt: 'Laravel Blade template structure in code editor',
  },
  {
    id: 'laravel-react-integration',
    indexLabel: '03',
    heading: 'Laravel and React Integration',
    statement:
      'Exploring full-stack web development, component-based architecture, and seamless front-end and back-end integration.',
    attribution: 'Full-Stack Workflow · API & UI Bridge',
    focusLabel: 'System Integration',
    imageSrc: '/assets/aistudio/laravel_integration_ff8de96b.jpg',
    imageAlt: 'Laravel MVC application architecture and routing diagram',
  },
  {
    id: 'cloud-database-hosting',
    indexLabel: '04',
    heading: 'Cloud Database Hosting',
    statement:
      'Understanding cloud-based database deployment, hosting environments, data management, and connectivity.',
    attribution: 'Cloud Infrastructure · Data Persistence',
    focusLabel: 'Cloud & Storage',
    imageSrc: '/assets/aistudio/Cloud_hosting_e04c3087.png',
    imageAlt: 'Cloud hosting orchestration and database deployment architecture',
  },
  {
    id: 'modern-web-development',
    indexLabel: '05',
    heading: 'Modern Web Development',
    statement:
      'Continuously enhancing technical proficiency through hands-on development, system integration, and the exploration of emerging web technologies.',
    attribution: 'Continuous Growth · Engineering Practice',
    focusLabel: 'Applied Engineering',
    imageSrc: '/assets/aistudio/coding_63417071.jpg',
    imageAlt: 'Developer working on modern web development system',
    fullWidth: true,
  },
];

export function AboutSection() {
  const [lightboxItem, setLightboxItem] = useState<StatementCardItem | null>(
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
      id="about-me"
      aria-label="About Me"
      className="relative min-h-[calc(100vh-88px)] w-full overflow-hidden bg-[#090B10]"
    >
      {/* Ambient lighting behind the glassmorphism cards to create depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_52%_at_24%_32%,rgba(43,108,238,0.18)_0%,rgba(15,31,78,0.08)_46%,rgba(9,11,16,0)_74%),radial-gradient(ellipse_42%_46%_at_78%_58%,rgba(56,189,248,0.12)_0%,rgba(15,31,78,0.05)_48%,rgba(9,11,16,0)_76%)]"
      />

      <div className="relative mx-auto max-w-[1160px] px-6 pt-10 pb-16 sm:px-10 lg:px-12 lg:pt-14 lg:pb-20">
        {/* Glassmorphism Column Grid */}
        <div className="grid grid-cols-1 gap-8">
          {STUDENT_ATHLETE_CARDS.map((card) => {
            const hasImageError = Boolean(imageErrorIds[card.id]);

            return (
              <article
                key={card.id}
                className="group relative grid grid-cols-1 overflow-hidden rounded-2xl border border-white/[0.11] bg-white/[0.035] p-4 shadow-[0_24px_64px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.09)] backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-white/[0.2] hover:bg-white/[0.055] hover:shadow-[0_32px_76px_rgba(0,0,0,0.65),0_0_48px_rgba(43,108,238,0.15),inset_0_1px_0_rgba(255,255,255,0.14)] sm:p-5 lg:grid-cols-12 lg:items-stretch lg:gap-8 lg:p-6"
              >
                {/* Left Side: Statement Content (Plus Jakarta Sans 400 & 500) */}
                <div className="flex flex-col justify-between px-2 py-4 sm:px-4 sm:py-6 lg:col-span-7 lg:py-8 lg:pr-4">
                  <div>
                    <h2 className="font-sans text-[14px] font-medium uppercase tracking-[0.12em] text-[#60A5FA] sm:text-[15px]">
                      {card.heading}
                    </h2>

                    <blockquote className="mt-5 font-sans text-[21px] font-normal leading-[1.58] tracking-[-0.01em] text-[#F3F4F6] sm:mt-6 sm:text-[24px] lg:text-[27px] [text-wrap:balance]">
                      {card.statement}
                    </blockquote>
                  </div>

                  <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                    <p className="font-sans text-[13.5px] font-medium tracking-[0.01em] text-[#9CA3AF] sm:text-[14px]">
                      {card.attribution}
                    </p>

                    <button
                      type="button"
                      onClick={() => setLightboxItem(card)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2 font-sans text-[12.5px] font-medium text-[#D1D5DB] whitespace-nowrap shrink-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#60A5FA]/50 hover:bg-[#2B6CEE]/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Photo</span>
                    </button>
                  </div>
                </div>

                {/* Right Side: Scuaa Image */}
                <div className="mt-4 lg:col-span-5 lg:mt-0">
                  <button
                    type="button"
                    onClick={() => setLightboxItem(card)}
                    aria-label={`Open full view of ${card.imageAlt}`}
                    className="relative block h-full min-h-[260px] w-full cursor-pointer overflow-hidden rounded-xl border border-white/[0.08] bg-[#0D111A] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] sm:min-h-[320px] lg:min-h-[360px]"
                  >
                    {!hasImageError ? (
                      <>
                        <img
                          src={card.imageSrc}
                          alt={card.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setImageErrorIds((prev) => ({
                              ...prev,
                              [card.id]: true,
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
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#131D31] to-[#0B0E15] px-6 text-center font-sans text-sm font-medium text-[#9CA3AF]">
                        {card.heading}
                      </div>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Subtle Horizontal Section Divider */}
        <div
          role="separator"
          aria-orientation="horizontal"
          className="my-12 h-px w-full bg-gradient-to-r from-transparent via-white/[0.14] to-transparent sm:my-16"
        />

        {/* Advanced Glassmorphism Technical Learning Grid (Left: Designated Asset, Right: Statement) */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2 lg:gap-8">
          {TECHNICAL_LEARNING_CARDS.map((card) => {
            const hasImageError = Boolean(imageErrorIds[card.id]);

            return (
              <article
                key={card.id}
                className={`group relative grid grid-cols-1 overflow-hidden rounded-2xl border border-white/[0.11] bg-white/[0.03] p-4 shadow-[0_24px_64px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[#60A5FA]/30 hover:bg-white/[0.055] hover:shadow-[0_32px_76px_rgba(0,0,0,0.65),0_0_44px_rgba(43,108,238,0.14),inset_0_1px_0_rgba(255,255,255,0.14)] sm:grid-cols-12 sm:items-stretch sm:gap-6 sm:p-5 ${
                  card.fullWidth
                    ? 'min-h-[300px] lg:col-span-2 lg:gap-8 lg:p-6'
                    : 'min-h-[290px] sm:min-h-[310px]'
                }`}
              >
                {/* Left Side: Card Visual (4:3 Aspect Ratio) */}
                <div
                  className={`flex items-center ${
                    card.fullWidth
                      ? 'sm:col-span-5 lg:col-span-5'
                      : 'sm:col-span-5'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxItem(card)}
                    aria-label={`Open full view of ${card.heading}`}
                    className={`relative block w-full cursor-pointer overflow-hidden rounded-xl border border-white/[0.08] bg-[#0D111A] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] ${
                      card.fullWidth
                        ? 'aspect-[4/3] sm:aspect-[16/10] lg:h-full lg:aspect-[4/3]'
                        : 'aspect-[4/3]'
                    }`}
                  >
                    {!hasImageError ? (
                      <>
                        <img
                          src={card.imageSrc}
                          alt={card.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setImageErrorIds((prev) => ({
                              ...prev,
                              [card.id]: true,
                            }))
                          }
                          className="h-full w-full object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B10]/50 via-transparent to-white/[0.04]"
                        />
                      </>
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#131D31] to-[#0B0E15] px-4 text-center font-sans text-sm font-medium text-[#9CA3AF]">
                        {card.heading}
                      </div>
                    )}
                  </button>
                </div>

                {/* Right Side: Learning Statement & Technical Information (Plus Jakarta Sans 400 & 500) */}
                <div
                  className={`mt-4 flex flex-col justify-between px-1 py-2 sm:mt-0 sm:py-3 sm:pr-2 ${
                    card.fullWidth
                      ? 'sm:col-span-7 lg:col-span-7 lg:py-5 lg:pl-2'
                      : 'sm:col-span-7'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2.5 font-sans text-[12px] font-medium tracking-[0.12em] uppercase text-[#60A5FA]">
                      <span className="tabular-nums">{card.indexLabel}</span>
                      <span aria-hidden="true" className="text-white/25">
                        /
                      </span>
                      <span className="text-[#7FD3D8]">{card.focusLabel}</span>
                    </div>

                    <h3
                      className={`mt-3 font-sans font-medium leading-[1.3] tracking-[-0.01em] text-white ${
                        card.fullWidth
                          ? 'text-[20px] sm:text-[23px] lg:text-[25px]'
                          : 'text-[18px] sm:text-[20px]'
                      }`}
                    >
                      {card.heading}
                    </h3>

                    <p
                      className={`mt-3.5 font-sans font-normal leading-[1.65] text-[#D1D8E4] ${
                        card.fullWidth
                          ? 'max-w-[56ch] text-[16px] sm:text-[18px]'
                          : 'text-[15px] sm:text-[15.5px]'
                      }`}
                    >
                      {card.statement}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                    <span className="font-sans text-[12.5px] font-medium text-[#9CA3AF] truncate">
                      {card.attribution}
                    </span>

                    <button
                      type="button"
                      onClick={() => setLightboxItem(card)}
                      aria-label={`Inspect photo for ${card.heading}`}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-sans text-[12px] font-medium text-[#D1D5DB] whitespace-nowrap shrink-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#60A5FA]/50 hover:bg-[#2B6CEE]/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Preview</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Subtle Horizontal Section Divider */}
        <div
          role="separator"
          aria-orientation="horizontal"
          className="my-12 h-px w-full bg-gradient-to-r from-transparent via-white/[0.14] to-transparent sm:my-16"
        />

        {/* Educational Background Section */}
        <EducationalBackgroundSection />
      </div>

      {/* Lightbox Modal for Photo Inspection */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.heading}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#05070B]/85 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-[920px] overflow-hidden rounded-2xl border border-white/15 bg-[#0D1119]/95 p-3 shadow-[0_32px_90px_rgba(0,0,0,0.8)] sm:p-4"
          >
            <div className="mb-3 flex items-center justify-between gap-4 px-1">
              <div className="min-w-0">
                <p className="truncate font-sans text-[14px] font-medium text-white">
                  {lightboxItem.heading}
                </p>
                <p className="truncate font-sans text-[12.5px] font-normal text-[#9CA3AF]">
                  {lightboxItem.attribution}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close photo preview"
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
