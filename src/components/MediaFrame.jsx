import { useState } from 'react';

export default function MediaFrame({
  src,
  alt,
  fallbackTitle,
  fallbackSub,
  aspectRatio = '1 / 1',
  rounded = '14px',
  style = {},
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio,
        borderRadius: rounded,
        overflow: 'hidden',
        background: '#252828',
        ...style,
      }}
    >
      <svg
        viewBox="0 0 600 600"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden={Boolean(src && !failed && loaded)}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      >
        <defs>
          <linearGradient id="cfGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e2121" />
            <stop offset="100%" stopColor="#323737" />
          </linearGradient>
        </defs>
        <rect width="600" height="600" fill="url(#cfGrad)" />
        <rect x="28" y="28" width="544" height="544" rx="12" fill="none" stroke="#F3EFE5" strokeOpacity="0.14" strokeWidth="1.5" />
        <line x1="60" y1="450" x2="140" y2="450" stroke="#E4002B" strokeWidth="4" />
        <text
          x="60"
          y="492"
          fill="#F3EFE5"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="30"
          fontWeight="800"
        >
          {fallbackTitle || alt}
        </text>
        {fallbackSub && (
          <text
            x="60"
            y="526"
            fill="#D8D2C2"
            fontFamily="Inter, sans-serif"
            fontSize="16"
          >
            {fallbackSub}
          </text>
        )}
      </svg>

      {src && !failed && (
        <img
          src={src}
          alt={alt}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: loaded ? 1 : 0,
            transition: 'opacity 0.35s ease',
          }}
        />
      )}
    </div>
  );
}
