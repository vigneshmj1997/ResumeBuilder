import { Input } from '../ui/Input';
import { TextArea } from '../ui/TextArea';

export const PersonalInfoForm = ({ data, onChange }) => {
  const fields = [
    { name: 'name', label: 'Full Name*', placeholder: 'Vignesh', required: true },
    { name: 'phone', label: 'Phone*', placeholder: '9876543210' },
    { name: 'linkedin', label: 'LinkedIn', placeholder: 'https://linkedin.com/in/...', type: 'url' },
    { name: 'github', label: 'GitHub', placeholder: 'https://github.com/...', type: 'url' },
    { name: 'portfolio', label: 'Portfolio', placeholder: 'https://yourportfolio.com', type: 'url' },
  ];

  return (
    <div className="form-grid">
      {fields.map(field => (
        <Input
          key={field.name}
          label={field.label}
          value={data[field.name]}
          onChange={(e) => onChange(field.name, e.target.value)}
          placeholder={field.placeholder}
          type={field.type || 'text'}
          required={field.required}
        />
      ))}
      <div className="form-full">
        <TextArea
          label="About Me"
          value={data.aboutUs}
          onChange={(e) => onChange('aboutUs', e.target.value)}
          placeholder="Brief professional summary..."
          rows={5}
        />
      </div>
    </div>
  );
};
