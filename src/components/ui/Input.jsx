import './Input.css';

export const Input = ({ label, error, icon, ...props }) => (
  <div className="input-group">
    {label && <label className="input-label">{label}</label>}
    <div className={`input-wrapper ${error ? 'error' : ''}`}>
      {icon && <span className="input-icon">{icon}</span>}
      <input className="input-field" {...props} />
    </div>
    {error && <span className="input-error">{error}</span>}
  </div>
);
