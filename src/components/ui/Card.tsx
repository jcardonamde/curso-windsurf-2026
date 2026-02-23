interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'project' | 'post' | 'talk';
  hover?: boolean;
  className?: string;
}

export default function Card({ children, variant = 'default', hover = true, className = '' }: CardProps) {
  const baseClasses = 'rounded-lg shadow-lg';
  
  const variantClasses = {
    default: 'bg-white',
    project: 'bg-white overflow-hidden',
    post: 'bg-white overflow-hidden',
    talk: 'bg-gray-50 overflow-hidden'
  };
  
  const hoverClasses = hover ? 'hover:shadow-xl transition-shadow' : '';
  
  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${hoverClasses} ${className}`}>
      {children}
    </div>
  );
}
