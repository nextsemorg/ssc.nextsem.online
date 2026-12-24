import React from "react";

interface IconProps {
  className?: string;
}

/**
 * Custom NextSem Academy Duotone SVG Icons
 * Consistent geometric squircle framing + subtle accent fill so all NextSem portals share one distinct brand feel.
 */

export function NextSemLogoIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="8" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="2" />
      <path d="M9 21V11L15 21V11" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M23 12.5C23 11.4 21.8 11 20.5 11C19 11 18 11.8 18 13C18 15.5 23 15 23 18.2C23 19.8 21.8 21 20.2 21C18.8 21 17.8 20.3 17.5 19.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function NextSemQuantsIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="2.5" width="18" height="19" rx="5" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.9" />
      <path d="M7.5 7.5H16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="8.5" cy="12" r="1.2" fill="currentColor" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" />
      <circle cx="15.5" cy="12" r="1.2" fill="currentColor" />
      <path d="M8 16.5H12.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="15.5" cy="16.5" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function NextSemExamIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 2.5L20 6.5V12C20 16.8 16.6 20.3 12 21.5C7.4 20.3 4 16.8 4 12V6.5L12 2.5Z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M8.5 12.2L10.8 14.5L15.8 9.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function NextSemNotesIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="3" width="16" height="18" rx="4" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.9" />
      <path d="M8 8H16M8 12H16M8 16H13" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M15 3V8L16.8 6.6L18.5 8V3" fill="currentColor" />
    </svg>
  );
}

export function NextSemLayersIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 3L21 7.5L12 12L3 7.5L12 3Z" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M3 12L12 16.5L21 12" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 16.5L12 21L21 16.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function NextSemCodeIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="2.5" y="3.5" width="19" height="17" rx="4.5" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.9" />
      <path d="M8 9.5L11 12L8 14.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 14.5H16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
