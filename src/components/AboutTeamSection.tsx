import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GITHUB_REPO_URL, TEAM_MEMBERS } from '../data/demoData';
import { GitHubIcon } from './BrandMark';

function DataDucksMotif() {
  return (
    <svg
      width="320"
      height="320"
      viewBox="0 0 320 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="pointer-events-none select-none absolute -right-12 -top-12 opacity-[0.09]"
    >
      {/* Subtle geometric rice grain / byte circuit pattern */}
      <circle cx="160" cy="160" r="118" stroke="#FFF9EF" strokeWidth="1.5" strokeDasharray="6 8" />
      <circle cx="160" cy="160" r="82" stroke="#F4A261" strokeWidth="1.5" />
      <ellipse cx="160" cy="160" rx="18" ry="44" transform="rotate(-35 160 160)" stroke="#FFF9EF" strokeWidth="1.5" />
      <ellipse cx="160" cy="160" rx="18" ry="44" transform="rotate(25 160 160)" stroke="#FFF9EF" strokeWidth="1.5" />
      <rect x="64" y="64" width="14" height="14" rx="2" fill="#F4A261" />
      <rect x="242" y="88" width="10" height="10" rx="2" fill="#2E8B57" />
      <rect x="86" y="236" width="12" height="12" rx="2" fill="#2E8B57" />
      <rect x="224" y="224" width="14" height="14" rx="2" fill="#FFF9EF" />
      <path d="M71 78V118H112" stroke="#FFF9EF" strokeWidth="1.25" />
      <path d="M247 98V140H214" stroke="#F4A261" strokeWidth="1.25" />
      <path d="M92 236V200H126" stroke="#2E8B57" strokeWidth="1.25" />
    </svg>
  );
}

export function AboutTeamSection() {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 lg:py-24 scroll-mt-20 border-t border-[#E4DDD0]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#12372A] px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16 text-[#FFF9EF]">
          <DataDucksMotif />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-wider text-[#F4A261]">
                07 / ABOUT THE TEAM
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#FFF9EF]">
                Built by DataDucks.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#FFF9EF]/80">
                SmartServe is a SANKALP 2.0 hackathon project created at MVGR
                College of Engineering (A) for the Data Engineering track. We
                combine culinary empathy with clean, explainable data pipelines.
              </p>
            </div>

            <div className="shrink-0 font-mono text-xs text-[#FFF9EF]/85 space-y-2 lg:text-right flex flex-col lg:items-end items-start">
              <p className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 inline-block">
                SANKALP 2.0 · SK-DE-03
              </p>
              <p className="text-[#FFF9EF]/75 text-[11px]">
                MVGR College of Engineering (A)
              </p>
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF9EF] px-3.5 py-1.5 text-[11px] font-semibold text-[#12372A] hover:bg-[#F4A261] hover:text-[#12372A] transition-colors"
              >
                <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
                <span>View Source on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="relative z-10 mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 transition-colors hover:bg-white/[0.1]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF9EF] font-mono text-sm font-bold text-[#12372A] shrink-0">
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="font-mono text-base font-semibold tracking-wide text-[#FFF9EF]">
                      {member.name}
                    </h3>
                    <p className="text-xs text-[#F4A261] font-medium">
                      {member.focus}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#FFF9EF]/80">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
