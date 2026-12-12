import { useState } from 'react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function ArchitecturalImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'ATELIER NÓRDI',
  loading = 'lazy',
}: ArchitecturalImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#23211E] via-[#181715] to-[#111111] text-[#F5F0E8] ${className}`}
      >
        <svg
          viewBox="0 0 200 120"
          className="h-24 w-40 opacity-30"
          fill="none"
          aria-hidden="true"
        >
          <rect x="20" y="25" width="160" height="70" stroke="#B9A58B" strokeWidth="1" />
          <line x1="20" y1="60" x2="180" y2="60" stroke="#B9A58B" strokeWidth="0.75" />
          <line x1="90" y1="25" x2="90" y2="95" stroke="#B9A58B" strokeWidth="0.75" />
        </svg>
        <span className="absolute bottom-4 left-4 text-xs tracking-[0.2em] uppercase text-[#B9A58B]">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
