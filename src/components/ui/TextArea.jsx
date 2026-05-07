import './Input.css'; // Reusing input styles for consistency

export const TextArea = ({ label, error, className = '', ...props }) => (
  <div className={`input-group ${className}`}>
    {label && <label className="input-label">{label}</label>}
    <div className={`input-wrapper ${error ? 'error' : ''}`}>
      <textarea className="input-field" style={{ resize: 'vertical', minHeight: '80px' }} {...props} />
    </div>
    {error && <span className="input-error">{error}</span>}
  </div>
);
