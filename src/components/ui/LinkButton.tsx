import Link from 'next/link';

interface LinkButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  icon?: 'arrow' | 'none';
  className?: string;
}

export default function LinkButton({ href, children, variant = 'secondary', icon = 'arrow', className = '' }: LinkButtonProps) {
  const baseClasses = 'inline-flex items-center font-medium transition-colors';
  
  const variantClasses = {
    primary: 'px-6 py-3 border border-transparent text-base rounded-md text-white bg-blue-600 hover:bg-blue-700',
    secondary: 'text-blue-600 hover:text-blue-700'
  };
  
  const iconElement = icon === 'arrow' ? (
    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  ) : null;
  
  return (
    <Link href={href} className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
      {iconElement}
    </Link>
  );
}
