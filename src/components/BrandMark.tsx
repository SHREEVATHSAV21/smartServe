import React, { useState } from 'react';
import { Utensils } from 'lucide-react';

export function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        width="32"
        height="32"
        rx="9"
        fill={light ? '#FFF9EF' : '#12372A'}
      />
      <path
        d="M9.5 22.5C9.5 15.5 14 10 22.5 9.5C22.2 17.8 17.2 22.5 9.5 22.5Z"
        stroke={light ? '#12372A' : '#FFF9EF'}
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M11 21L19.5 12.5"
        stroke={light ? '#2E8B57' : '#F4A261'}
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <rect
        x="15"
        y="17.5"
        width="2.1"
        height="5"
        rx="0.8"
        fill={light ? '#12372A' : '#2E8B57'}
      />
      <rect
        x="18.6"
        y="15"
        width="2.1"
        height="7.5"
        rx="0.8"
        fill={light ? '#2E8B57' : '#2E8B57'}
      />
      <rect
        x="22.2"
        y="12.5"
        width="2.1"
        height="10"
        rx="0.8"
        fill={light ? '#F4A261' : '#F4A261'}
      />
    </svg>
  );
}

interface DishPhotoProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
}

export function DishPhoto({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
}: DishPhotoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-[#F5ECDC] text-[#12372A] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Utensils className="h-5 w-5 opacity-60" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ objectPosition }}
      className={`object-cover ${className}`}
      loading="lazy"
    />
  );
}
