export function StarMotif({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M32 4 L36 24 L56 20 L40 32 L56 44 L36 40 L32 60 L28 40 L8 44 L24 32 L8 20 L28 24 Z"
        stroke="currentColor"
        strokeWidth="1.1"
        fill="none"
      />
      <circle cx="32" cy="32" r="4" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function Divider() {
  return (
    <div className="ornament-divider" aria-hidden="true">
      <span className="ornament-line" />
      <StarMotif className="h-5 w-5 text-gold" />
      <span className="ornament-line" />
    </div>
  );
}

export function CrescentFlourish({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 28"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 14 H42"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.7"
      />
      <path
        d="M50 8 C62 8 70 20 60 22 C72 10 58 4 50 8 Z"
        stroke="currentColor"
        strokeWidth="0.9"
        fill="none"
      />
      <circle cx="72" cy="10" r="1.2" fill="currentColor" />
      <path
        d="M78 14 H112"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.7"
      />
    </svg>
  );
}

export function CornerFrame() {
  return (
    <div className="corner-frame" aria-hidden="true">
      <svg viewBox="0 0 80 80" className="corner corner-tl">
        <path
          d="M78 8 H22 C12 8 8 12 8 22 V78"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M78 16 H28 C18 16 16 18 16 28 V78"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
          opacity="0.6"
        />
        <circle cx="16" cy="16" r="1.5" fill="currentColor" />
      </svg>
      <svg viewBox="0 0 80 80" className="corner corner-tr">
        <path
          d="M2 8 H58 C68 8 72 12 72 22 V78"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M2 16 H52 C62 16 64 18 64 28 V78"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
          opacity="0.6"
        />
        <circle cx="64" cy="16" r="1.5" fill="currentColor" />
      </svg>
      <svg viewBox="0 0 80 80" className="corner corner-bl">
        <path
          d="M78 72 H22 C12 72 8 68 8 58 V2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M78 64 H28 C18 64 16 62 16 52 V2"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
          opacity="0.6"
        />
        <circle cx="16" cy="64" r="1.5" fill="currentColor" />
      </svg>
      <svg viewBox="0 0 80 80" className="corner corner-br">
        <path
          d="M2 72 H58 C68 72 72 68 72 58 V2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M2 64 H52 C62 64 64 62 64 52 V2"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
          opacity="0.6"
        />
        <circle cx="64" cy="64" r="1.5" fill="currentColor" />
      </svg>
    </div>
  );
}

export function ArabesqueMark() {
  return (
    <svg
      className="mx-auto h-16 w-28 text-gold"
      viewBox="0 0 140 80"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M70 8 C78 22 92 28 70 42 C48 28 62 22 70 8 Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M70 20 C74 28 82 32 70 40 C58 32 66 28 70 20 Z"
        stroke="currentColor"
        strokeWidth="0.7"
      />
      <path
        d="M20 52 C40 40 50 58 70 48 C90 58 100 40 120 52"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M32 62 C50 54 58 68 70 60 C82 68 90 54 108 62"
        stroke="currentColor"
        strokeWidth="0.6"
        opacity="0.7"
      />
      <circle cx="70" cy="72" r="1.4" fill="currentColor" />
    </svg>
  );
}
