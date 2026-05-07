import { Button } from './Button';
import './SkillTag.css';

export const SkillTag = ({ skill, onRemove }) => (
  <div className="skill-tag">
    <span className="skill-name">{skill}</span>
    <Button 
      variant="danger" 
      size="sm" 
      className="skill-remove"
      onClick={onRemove}
      aria-label={`Remove ${skill}`}
    >
      ×
    </Button>
  </div>
);
