import { useState } from 'react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { SkillTag } from '../ui/SkillTag';

export const SkillsForm = ({ skills, onAdd, onRemove }) => {
  const [skillInput, setSkillInput] = useState('');

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (skillInput.trim()) {
      onAdd(skillInput);
      setSkillInput('');
    }
  };

  return (
    <div className="skills-form">
      <form onSubmit={handleSubmit} className="skill-input-row flex gap-4">
        <Input
          value={skillInput}
          onChange={(e) => setSkillInput(e.target.value)}
          placeholder="Type a skill & press Enter..."
          className="flex-1"
        />
        <Button type="submit" variant="primary" size="md">
          Add
        </Button>
      </form>

      <div className="skills-grid mt-4 flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <SkillTag 
            key={index} 
            skill={skill} 
            onRemove={() => onRemove(index)} 
          />
        ))}
        {skills.length === 0 && (
          <p className="text-muted text-center py-8 w-full">
            No skills added yet. Start typing above! ✨
          </p>
        )}
      </div>
    </div>
  );
};
