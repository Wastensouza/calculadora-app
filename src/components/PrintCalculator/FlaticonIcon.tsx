import type { CSSProperties } from 'react';

type IconName =
  | 'calculator' | 'layers' | 'grid' | 'history' | 'landscape'
  | 'portrait' | 'square' | 'circle' | 'eraser' | 'download'
  | 'printer' | 'money' | 'plus' | 'trash' | 'restore' | 'rotate' | 'check';

interface FlaticonIconProps {
  name: IconName;
  className?: string;
}

export const FlaticonIcon = ({ name, className = 'w-5 h-5' }: FlaticonIconProps) => {
  const iconUrl = `${import.meta.env.BASE_URL}flaticon/${name}.png`;
  const style: CSSProperties = {
    maskImage: `url(${iconUrl})`,
    WebkitMaskImage: `url(${iconUrl})`,
    maskSize: 'contain',
    WebkitMaskSize: 'contain',
    maskPosition: 'center',
    WebkitMaskPosition: 'center',
    maskRepeat: 'no-repeat',
    WebkitMaskRepeat: 'no-repeat',
  };

  return <span aria-hidden="true" className={`inline-block shrink-0 bg-current ${className}`} style={style} />;
};
