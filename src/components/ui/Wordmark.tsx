import { Link } from 'react-router-dom';

interface WordmarkProps {
  className?: string;
  asLink?: boolean;
  onClick?: () => void;
}

export function Wordmark({ className = '', asLink = true, onClick }: WordmarkProps) {
  const content = (
    <span className={`inline-flex flex-col leading-none select-none ${className}`}>
      <span className="font-heading text-lg sm:text-xl font-semibold tracking-[0.14em] text-[#F7F1E8] uppercase transition-colors duration-300 group-hover:text-[#E6D7BF]">
        RAVISHA
      </span>
      <span className="mt-1 flex items-center gap-1.5">
        <span className="h-px w-3 bg-[#D8C4A5] transition-[width] duration-300 group-hover:w-5" aria-hidden="true" />
        <span className="text-[10px] font-medium tracking-[0.34em] text-[#D8C4A5] uppercase">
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
      aria-label="Ravisha Studios — Home"
      className="group inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8C4A5] rounded-sm"
    >
      {content}
    </Link>
  );
}
