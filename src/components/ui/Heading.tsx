interface HeadingProps {
  level: 1 | 2 | 3 | 4;
  children: React.ReactNode;
  centered?: boolean;
  className?: string;
}

export default function Heading({ level, children, centered = false, className = '' }: HeadingProps) {
  const baseClasses = 'font-bold text-gray-900';
  
  const sizeClasses = {
    1: 'text-4xl',
    2: 'text-3xl',
    3: 'text-2xl',
    4: 'text-xl'
  };
  
  const marginClasses = {
    1: 'mb-6',
    2: 'mb-12',
    3: 'mb-4',
    4: 'mb-3'
  };
  
  const centeredClass = centered ? 'text-center' : '';
  
  const combinedClasses = `${baseClasses} ${sizeClasses[level]} ${marginClasses[level]} ${centeredClass} ${className}`;
  
  switch (level) {
    case 1:
      return <h1 className={combinedClasses}>{children}</h1>;
    case 2:
      return <h2 className={combinedClasses}>{children}</h2>;
    case 3:
      return <h3 className={combinedClasses}>{children}</h3>;
    case 4:
      return <h4 className={combinedClasses}>{children}</h4>;
    default:
      return <h2 className={combinedClasses}>{children}</h2>;
  }
}
