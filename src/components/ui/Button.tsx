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
    'bg-[#D4AF65] text-[#101B3D] hover:bg-[#e0be78] border border-[#D4AF65] font-semibold',
  secondary:
    'bg-[#172957] text-[#F5F1E8] hover:bg-[#1f3670] border border-[#D4AF65]/35 font-medium',
  outline:
    'bg-transparent text-[#F5F1E8] hover:border-[#D4AF65] hover:text-[#D4AF65] border border-[#F5F1E8]/25 font-medium',
  ghost:
    'bg-transparent text-[#D4AF65] hover:text-[#e0be78] border border-transparent font-medium px-0',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm rounded-[0.5rem]',
  md: 'px-6 py-3 text-sm sm:text-[15px] rounded-[0.625rem]',
  lg: 'px-7 py-3.5 text-[15px] sm:text-base rounded-[0.625rem]',
};

const baseClasses =
  'inline-flex items-center justify-center gap-2 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF65] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101B3D] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer';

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
