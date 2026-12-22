import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, GITHUB_REPO_URL } from '../data/demoData';
import { GitHubIcon } from './BrandMark';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="faq"
      className="py-16 sm:py-20 lg:py-24 scroll-mt-16 border-t border-[#E4DDD0] bg-[#F5ECDC]/45"
    >
      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="font-mono text-xs font-medium tracking-wider text-[#2E8B57]">
            COMMON QUESTIONS
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#12372A]">
            Straightforward Answers for Kitchen Teams &amp; Judges.
          </h2>
        </div>

        <div className="mt-10 divide-y divide-[#E4DDD0] rounded-2xl border border-[#E4DDD0] bg-white overflow-hidden">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  id={`faq-btn-${item.id}`}
                  className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left hover:bg-[#FFF9EF]/70 transition-colors"
                >
                  <span className="text-base font-semibold text-[#12372A]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#556157] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#12372A]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-btn-${item.id}`}
                    className="px-5 sm:px-6 pb-5 text-sm sm:text-[15px] leading-relaxed text-[#556157]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs sm:text-sm text-[#556157]">
          Looking for architecture details or setup instructions?{' '}
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[#12372A] hover:text-[#2E8B57] underline underline-offset-4 decoration-[#CEC4B2] hover:decoration-[#2E8B57] transition-colors"
          >
            <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
            <span>Browse source &amp; README on GitHub</span>
            <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
          </a>
        </p>
      </div>
    </section>
  );
}
