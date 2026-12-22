import React from 'react';

const HISTOGRAM_BARS = [
  { x: 4.2, height: 10, highlight: false },
  { x: 8.9, height: 16, highlight: false },
  { x: 13.6, height: 12, highlight: false },
  { x: 18.3, height: 22, highlight: false },
  { x: 23.0, height: 18, highlight: false },
  { x: 27.7, height: 28, highlight: true },
  { x: 32.4, height: 20, highlight: false },
];

/**
 * SmartServe "S²" logo mark with a 7-bar sales history histogram backdrop.
 *
 * @param {{ size?: number; showText?: boolean; theme?: 'light' | 'dark' }} props
 */
export default function Logo({
  size = 40,
  showText = true,
  theme = 'light',
}) {
  const isDarkSurface = theme === 'dark';
  const sFontSize = Math.round(size * 0.58 * 100) / 100;
  const supFontSize = Math.round(size * 0.3 * 100) / 100;

  return (
    <span
      role="img"
      aria-label="SmartServe logo"
      className="smartserve-logo inline-flex items-center gap-2.5 shrink-0 select-none"
    >
      {/* Rounded-square forest green tile */}
      <span
        style={{ width: size, height: size }}
        className="relative inline-flex shrink-0 items-center justify-center rounded-xl bg-[#12372A] overflow-hidden"
      >
        {/* Subtle 7-bar sales history histogram backdrop */}
        <svg
          viewBox="0 0 40 40"
          width={size}
          height={size}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
        >
          {HISTOGRAM_BARS.map((bar, index) => {
            const y = 35 - bar.height;
            return (
              <g
                key={bar.x}
                className="smartserve-logo-bar-group"
                style={{ transitionDelay: `${index * 20}ms` }}
              >
                <rect
                  x={bar.x}
                  y={y}
                  width="3.4"
                  height={bar.height}
                  rx="1.2"
                  fill={bar.highlight ? '#F4A261' : '#2E8B57'}
                  fillOpacity={bar.highlight ? 0.55 : 0.45}
                  className="smartserve-logo-bar"
                  style={{ animationDelay: `${index * 60}ms` }}
                />
              </g>
            );
          })}
          <line
            x1="3.5"
            y1="35"
            x2="36.5"
            y2="35"
            stroke="#FFF9EF"
            strokeOpacity="0.25"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </svg>

        {/* Foreground S² lettering */}
        <span
          aria-hidden="true"
          className="relative z-10 inline-flex items-start leading-none"
        >
          <span
            style={{
              fontSize: `${sFontSize}px`,
              lineHeight: 1,
            }}
            className="font-sans font-extrabold tracking-tight text-[#FFF9EF]"
          >
            S
          </span>
          <span
            style={{
              fontSize: `${supFontSize}px`,
              lineHeight: 1,
              marginLeft: `${Math.max(0.5, size * 0.015)}px`,
              marginTop: `${-size * 0.03}px`,
            }}
            className="font-mono font-bold text-[#F4A261]"
          >
            2
          </span>
        </span>
      </span>

      {/* Optional wordmark + subtitle */}
      {showText && (
        <span className="flex flex-col leading-none text-left">
          <span
            className={`text-[17px] font-bold tracking-tight ${
              isDarkSurface ? 'text-[#FFF9EF]' : 'text-[#12372A]'
            }`}
          >
            SmartServe
          </span>
          <span
            className={`mt-0.5 text-[10px] font-medium tracking-tight ${
              isDarkSurface ? 'text-[#FFF9EF]/70' : 'text-[#202820]/70'
            }`}
          >
            Intelligent Canteen Management
          </span>
        </span>
      )}
    </span>
  );
}
