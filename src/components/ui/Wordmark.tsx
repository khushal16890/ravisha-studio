import { Link } from 'react-router-dom';

interface WordmarkProps {
  className?: string;
  asLink?: boolean;
  onClick?: () => void;
}

export function Wordmark({ className = '', asLink = true, onClick }: WordmarkProps) {
  const content = (
    <span className={`inline-flex flex-col leading-none select-none ${className}`}>
      <span className="font-heading text-lg sm:text-xl font-semibold tracking-[0.14em] text-[#F5F1E8] uppercase">
        RIVISHA
      </span>
      <span className="mt-1 flex items-center gap-1.5">
        <span className="h-px w-3 bg-[#D4AF65]" aria-hidden="true" />
        <span className="text-[10px] font-medium tracking-[0.34em] text-[#D4AF65] uppercase">
          STUDIO
        </span>
      </span>
    </span>
  );

  if (!asLink) {
    return content;
  }

  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="Rivisha Studio — Home"
      className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF65] rounded-sm"
    >
      {content}
    </Link>
  );
}
