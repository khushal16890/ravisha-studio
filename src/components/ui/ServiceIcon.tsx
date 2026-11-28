import { Camera, TrendingUp, Compass, Share2, Globe } from 'lucide-react';
import type { ServiceItem } from '../../data/services';

interface ServiceIconProps {
  name: ServiceItem['iconName'];
  className?: string;
}

export function ServiceIcon({ name, className = 'h-5 w-5 text-[#D4AF65]' }: ServiceIconProps) {
  switch (name) {
    case 'Camera':
      return <Camera className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'TrendingUp':
      return <TrendingUp className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'Compass':
      return <Compass className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'Share2':
      return <Share2 className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'Globe':
      return <Globe className={className} strokeWidth={1.75} aria-hidden="true" />;
  }
}
