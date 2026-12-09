import { useState } from 'react';
import { Award, BookOpen, GraduationCap, School } from 'lucide-react';

interface EducationEntry {
  id: string;
  indexLabel: string;
  level: string;
  institution: string;
  statusNote: string;
  iconBoxClass: string;
  iconColorClass: string;
  Icon: typeof GraduationCap;
}

const EDUCATION_ENTRIES: EducationEntry[] = [
  {
    id: 'college',
    indexLabel: '01',
    level: 'College',
    institution: 'Currently Enrolled at Davao del Sur State College',
    statusNote: 'Tertiary Education · Present',
    iconBoxClass: 'border-[#2B6CEE]/25 bg-[#151D2F]',
    iconColorClass: 'text-[#60A5FA]',
    Icon: GraduationCap,
  },
  {
    id: 'senior-high-school',
    indexLabel: '02',
    level: 'Senior High School',
    institution: 'Sulop National High School – Senior High School',
    statusNote: 'Upper Secondary · Track Completion',
    iconBoxClass: 'border-[#38BDF8]/25 bg-[#122232]',
    iconColorClass: 'text-[#38BDF8]',
    Icon: BookOpen,
  },
  {
    id: 'high-school',
    indexLabel: '03',
    level: 'High School',
    institution: 'Sulop National High School',
    statusNote: 'Junior Secondary Education',
    iconBoxClass: 'border-[#2B6CEE]/25 bg-[#151D2F]',
    iconColorClass: 'text-[#60A5FA]',
    Icon: Award,
  },
  {
    id: 'elementary',
    indexLabel: '04',
    level: 'Elementary',
    institution: 'Palili Elementary School, Sulop, Davao del Sur',
    statusNote: 'Primary Education · Foundation',
    iconBoxClass: 'border-[#38BDF8]/25 bg-[#122232]',
    iconColorClass: 'text-[#7FD3D8]',
    Icon: School,
  },
];

export function EducationalBackgroundSection() {
  const [selectedId, setSelectedId] = useState<string>('college');

  return (
    <div aria-labelledby="educational-background-heading" className="w-full">
      {/* Madison Cursive Section Header */}
      <div className="mb-8 flex flex-col items-start sm:mb-10">
        <p className="font-sans text-[12px] font-medium uppercase tracking-[0.14em] text-[#60A5FA]">
          Academic Journey
        </p>
        <h2
          id="educational-background-heading"
          className="mt-2 font-script text-[42px] font-normal leading-[1.15] tracking-[0.01em] text-white sm:text-[50px] lg:text-[56px]"
        >
          Educational Background
        </h2>
        <div
          aria-hidden="true"
          className="mt-3 h-[2px] w-24 rounded-full bg-gradient-to-r from-[#2B6CEE] via-[#38BDF8] to-transparent"
        />
      </div>

      {/* Floating Glassmorphism 2x2 Educational Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
        {EDUCATION_ENTRIES.map(
          ({
            id,
            indexLabel,
            level,
            institution,
            statusNote,
            iconBoxClass,
            iconColorClass,
            Icon,
          }) => {
            const isSelected = selectedId === id;

            return (
              <button
                key={id}
                type="button"
                onClick={() => setSelectedId(id)}
                aria-pressed={isSelected}
                className={`group relative flex w-full cursor-pointer flex-col justify-between rounded-2xl border p-6 text-left backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090B10] sm:p-7 ${
                  isSelected
                    ? 'border-[#60A5FA]/35 bg-white/[0.055] shadow-[0_28px_68px_rgba(0,0,0,0.62),0_0_40px_rgba(43,108,238,0.16),inset_0_1px_0_rgba(255,255,255,0.14)]'
                    : 'border-white/[0.10] bg-white/[0.03] shadow-[0_20px_54px_rgba(0,0,0,0.52),inset_0_1px_0_rgba(255,255,255,0.08)] hover:border-white/[0.2] hover:bg-white/[0.05] hover:shadow-[0_28px_68px_rgba(0,0,0,0.6),0_0_32px_rgba(43,108,238,0.12),inset_0_1px_0_rgba(255,255,255,0.12)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 ${iconBoxClass} ${iconColorClass}`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
                    </div>

                    <span className="font-sans text-[12px] font-medium tracking-[0.14em] tabular-nums text-[#7FD3D8]">
                      {indexLabel}
                    </span>
                  </div>

                  <h3 className="mt-5 font-sans text-[19px] font-medium leading-[1.3] tracking-[-0.01em] text-white sm:text-[21px]">
                    {level}
                  </h3>

                  <p className="mt-2.5 font-sans text-[15px] font-normal leading-[1.6] text-[#D1D8E4] sm:text-[16px]">
                    {institution}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/[0.08] pt-4">
                  <span className="font-sans text-[12.5px] font-medium text-[#9CA3AF]">
                    {statusNote}
                  </span>
                </div>
              </button>
            );
          },
        )}
      </div>
    </div>
  );
}
