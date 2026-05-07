import './Card.css';

export const Card = ({ children, header, footer, className = '' }) => (
  <div className={`card ${className}`}>
    {header && <div className="card-header">{header}</div>}
    <div className="card-body">{children}</div>
    {footer && <div className="card-footer">{footer}</div>}
  </div>
);
