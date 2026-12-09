import { useState } from 'react';
import { Code2 } from 'lucide-react';
import { SectionId } from '../types/navigation';

interface HomeSectionProps {
  onNavigate: (section: SectionId) => void;
}

const CAPABILITIES = [
  {
    title: 'Web Development',
    description:
      'Crafting sleek, high-performance web applications with modern technologies.',
    iconBoxClass: 'border-[#2B6CEE]/20 bg-[#151D2F]',
    iconType: 'code' as const,
    iconSrc: '',
  },
  {
    title: 'Personal Interests',
    description:
      'Fast-paced table tennis, great cinema, and immersive video games.',
    iconBoxClass: 'border-[#38BDF8]/20 bg-[#122232]',
    iconType: 'image' as const,
    iconSrc: '/assets/icon-table-tennis.png',
  },
  {
    title: 'Technical Skills',
    description:
      'Dynamic React interfaces, clean CSS styling, and Blade templating.',
    iconBoxClass: 'border-[#60A5FA]/20 bg-[#142036]',
    iconType: 'image' as const,
    iconSrc: '/assets/icon-learnings.png',
  },
] as const;

const TECHNOLOGIES = ['React', 'Next.js', 'Node.js', 'Tailwind CSS'] as const;

export function HomeSection({ onNavigate }: HomeSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="home"
      aria-label="Home"
      className="relative overflow-hidden"
    >
      {/* Ambient radial lighting matching the reference backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_46%_58%_at_71%_34%,rgba(28,66,160,0.28)_0%,rgba(15,31,78,0.14)_44%,rgba(9,11,16,0)_74%)]"
      />

      <div className="relative mx-auto max-w-[1160px] px-6 pt-6 pb-14 sm:px-10 lg:px-12 lg:pt-8 lg:pb-16">
        {/* Hero Split */}
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">
          {/* Left Typography & CTAs */}
          <div className="pb-2 lg:pb-14">
            <h1 className="text-[40px] font-extrabold leading-[1.08] tracking-[-0.025em] text-white sm:text-[50px] lg:text-[54px] [text-wrap:balance]">
              DEVTECH
            </h1>

            <p className="mt-3 text-[15px] font-bold tracking-[0.04em] text-[#58A6FF] sm:text-[16.5px]">
              A Future Driven Web
            </p>

            <p className="mt-6 max-w-[48ch] text-[15.5px] leading-[1.68] text-[#B8C1D0] sm:text-[16px]">
              A BSIT student at DSSC, driven by the goal of
              <br className="hidden sm:inline" /> sharing knowledge and experiences in the field
              <br className="hidden sm:inline" /> of web development and coding.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="cursor-pointer rounded-lg bg-gradient-to-r from-[#2B6CEE] to-[#3B82F6] px-7 py-3.5 text-[13px] font-bold uppercase tracking-[0.09em] text-white whitespace-nowrap shrink-0 shadow-[0_8px_24px_rgba(43,108,238,0.28)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:from-[#3B7BF6] hover:to-[#60A5FA] hover:shadow-[0_12px_28px_rgba(59,130,246,0.42)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090B10]"
              >
                LET&apos;S TALK
              </button>

              <button
                type="button"
                onClick={() => onNavigate('project')}
                className="cursor-pointer rounded-lg border border-white/15 bg-[#0E121B] px-7 py-3.5 text-[13px] font-bold uppercase tracking-[0.09em] text-[#E5E7EB] whitespace-nowrap shrink-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#58A6FF]/60 hover:bg-[#141D30] hover:text-white hover:shadow-[0_8px_24px_rgba(43,108,238,0.16)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B7BF6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090B10]"
              >
                PORTFOLIO
              </button>
            </div>
          </div>

          {/* Right Portrait */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="group relative w-full max-w-[380px] sm:max-w-[410px] lg:max-w-[430px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(43,108,238,0.28)_0%,rgba(28,66,160,0.12)_45%,transparent_72%)] opacity-55 blur-xl transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100"
              />
              {!imageFailed ? (
                <img
                  src="/src/assets/images/orlan_tuxedo_advisor_1796758900164.jpg"
                  alt="Orlan Albarracin — DEVTECH Professional IT Advisor"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="portrait-edge-mask relative block h-auto w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.025] select-none"
                />
              ) : (
                <div className="flex aspect-square w-full items-center justify-center rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#131C31] to-[#0B0E15] text-sm font-medium text-[#9CA3AF]">
                  Orlan Albarracin
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Capability & Tech Card */}
        <div className="relative z-10 rounded-2xl border border-white/[0.08] bg-[#101319]/95 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
          <div className="grid grid-cols-1 divide-y divide-white/[0.07] md:grid-cols-3 md:divide-x md:divide-y-0">
            {CAPABILITIES.map(({ title, description, iconBoxClass, iconType, iconSrc }) => (
              <div key={title} className="flex items-start gap-4 px-6 py-6 sm:px-7 sm:py-7">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${iconBoxClass}`}
                >
                  {iconType === 'code' ? (
                    <Code2
                      className="h-5 w-5 text-[#3B7DF6]"
                      strokeWidth={1.85}
                      aria-hidden="true"
                    />
                  ) : (
                    <img
                      src={iconSrc}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="h-6 w-6 object-contain select-none"
                    />
                  )}
                </div>
                <div className="min-w-0">
                  <h2 className="text-[15.5px] font-bold tracking-[-0.01em] text-white">
                    {title}
                  </h2>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#95A0B0]">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/[0.07] px-6 py-4 sm:px-7">
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#3B7DF6]">
              TECHNOLOGIES INCORPORATING:
            </span>
            <div className="flex flex-wrap items-center gap-x-2.5 text-[13px] text-[#C2C9D6]">
              {TECHNOLOGIES.map((tech, index) => (
                <span key={tech} className="inline-flex items-center gap-2.5">
                  {index > 0 && (
                    <span aria-hidden="true" className="text-[#4B5563]">
                      ·
                    </span>
                  )}
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
