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

export function GitHubIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}
