import { Card } from '../ui/Card';
import { Input } from '../ui/Input';
import { TextArea } from '../ui/TextArea';
import { Button } from '../ui/Button';

export const ExperienceForm = ({ items, onChange, onAdd, onRemove }) => (
  <div className="form-section">
    {items.map((exp, index) => (
      <Card 
        key={index} 
        header={
          <>
            <span>💼 Experience #{index + 1}</span>
            <Button variant="danger" size="sm" onClick={() => onRemove(index)}>Remove</Button>
          </>
        }
      >
        <div className="form-grid">
          <Input
            label="Role / Title"
            value={exp.role}
            onChange={(e) => onChange(index, 'role', e.target.value)}
            placeholder="Senior Developer"
          />
          <Input
            label="Company"
            value={exp.placeOfWork}
            onChange={(e) => onChange(index, 'placeOfWork', e.target.value)}
            placeholder="Tech Corp Inc."
          />
          <Input
            label="Location"
            value={exp.location}
            onChange={(e) => onChange(index, 'location', e.target.value)}
            placeholder="Remote / City, Country"
          />
          <Input
            label="Start Date"
            value={exp.startDate}
            onChange={(e) => onChange(index, 'startDate', e.target.value)}
            placeholder="Jan 2020"
          />
          <Input
            label="End Date"
            value={exp.endDate}
            onChange={(e) => onChange(index, 'endDate', e.target.value)}
            placeholder="Present"
          />
        </div>
        <TextArea
          label="Key Responsibilities & Achievements"
          value={exp.summary}
          onChange={(e) => onChange(index, 'summary', e.target.value)}
          placeholder="• Led development of...\n• Improved performance by...\n• Collaborated with..."
          rows={4}
          className="mt-4"
        />
      </Card>
    ))}
    <Button variant="secondary" onClick={onAdd} icon="➕" className="mt-4">
      Add Experience
    </Button>
  </div>
);
