import { Card } from '../ui/Card';
import { Input } from '../ui/Input';
import { TextArea } from '../ui/TextArea';
import { Button } from '../ui/Button';

export const EducationForm = ({ items, onChange, onAdd, onRemove }) => (
  <div className="form-section">
    {items.map((edu, index) => (
      <Card 
        key={index} 
        header={
          <>
            <span>🎓 Education #{index + 1}</span>
            <Button variant="danger" size="sm" onClick={() => onRemove(index)}>Remove</Button>
          </>
        }
      >
        <div className="form-grid">
          <Input
            label="Degree / Diploma"
            value={edu.degree}
            onChange={(e) => onChange(index, 'degree', e.target.value)}
            placeholder="B.Sc. Computer Science"
          />
          <Input
            label="Year"
            value={edu.year}
            onChange={(e) => onChange(index, 'year', e.target.value)}
            placeholder="2018 - 2022"
          />
          <Input
            label="Location"
            value={edu.location}
            onChange={(e) => onChange(index, 'location', e.target.value)}
            placeholder="University Name, City"
          />
        </div>
        <TextArea
          label="Summary / Achievements"
          value={edu.summary}
          onChange={(e) => onChange(index, 'summary', e.target.value)}
          placeholder="Key achievements, coursework, honors..."
          rows={3}
          className="mt-4"
        />
      </Card>
    ))}
    <Button variant="secondary" onClick={onAdd} icon="➕" className="mt-4">
      Add Education
    </Button>
  </div>
);
