interface SectionProps {
  children: React.ReactNode;
  variant?: 'white' | 'gray';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function Section({ children, variant = 'white', size = 'md', className = '' }: SectionProps) {
  const variantClasses = {
    white: 'bg-white',
    gray: 'bg-gray-50'
  };
  
  const sizeClasses = {
    sm: 'py-8',
    md: 'py-16',
    lg: 'py-20'
  };
  
  return (
    <section className={`${variantClasses[variant]} ${sizeClasses[size]} ${className}`}>
      {children}
    </section>
  );
}
