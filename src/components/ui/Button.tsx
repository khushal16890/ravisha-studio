import type { ReactNode, ButtonHTMLAttributes } from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

interface ActionButtonProps
  extends BaseProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> {
  to?: undefined;
  href?: undefined;
}

interface RouterLinkButtonProps extends BaseProps {
  to: string;
  href?: undefined;
  onClick?: () => void;
}

interface ExternalLinkButtonProps extends BaseProps {
  href: string;
  to?: undefined;
  target?: string;
  rel?: string;
  onClick?: () => void;
}

export type ButtonProps = ActionButtonProps | RouterLinkButtonProps | ExternalLinkButtonProps;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-[#D8C4A5] text-[#2A1B17] hover:bg-[#E6D7BF] border border-[#D8C4A5] font-semibold',
  secondary:
    'bg-[#49372E] text-[#F7F1E8] hover:bg-[#5A473C] border border-[#D8C4A5]/35 font-medium',
  outline:
    'bg-transparent text-[#F7F1E8] hover:border-[#D8C4A5] hover:text-[#D8C4A5] border border-[#F7F1E8]/25 font-medium',
  ghost:
    'bg-transparent text-[#D8C4A5] hover:text-[#E6D7BF] border border-transparent font-medium px-0',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm rounded-[0.5rem]',
  md: 'px-6 py-3 text-sm sm:text-[15px] rounded-[0.625rem]',
  lg: 'px-7 py-3.5 text-[15px] sm:text-base rounded-[0.625rem]',
};

const baseClasses =
  'group inline-flex items-center justify-center gap-2 transition-[color,background-color,border-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:shadow-[0_10px_24px_-16px_rgba(0,0,0,0.65)] active:translate-y-0 active:shadow-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8C4A5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2A1B17] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none cursor-pointer [&_svg]:transition-transform [&_svg]:duration-300 [&_svg]:ease-[cubic-bezier(0.22,1,0.36,1)] hover:[&_svg]:translate-x-0.5';

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', className = '', children } = props;
  const classes = `${baseClasses} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} onClick={props.onClick} className={classes}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    return (
      <a
        href={props.href}
        target={props.target}
        rel={props.rel}
        onClick={props.onClick}
        className={classes}
      >
        {children}
      </a>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, ...buttonRest } = props;
  return (
    <button type={buttonRest.type ?? 'button'} className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
