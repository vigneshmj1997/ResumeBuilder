import './Button.css';

export const Button = ({ 
  variant = 'primary', 
  size = 'md', 
  icon, 
  children, 
  ...props 
}) => (
  <button 
    className={`btn btn-${variant} btn-${size} ${props.className || ''}`}
    {...props}
  >
    {icon && <span className="btn-icon">{icon}</span>}
    {children}
  </button>
);
