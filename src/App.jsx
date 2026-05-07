import { useState } from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { useResumeData } from './hooks/useResumeData';
import { TabNavigation } from './components/layout/TabNavigation';
import { PersonalInfoForm } from './components/forms/PersonalInfoForm';
import { EducationForm } from './components/forms/EducationForm';
import { ExperienceForm } from './components/forms/ExperienceForm';
import { SkillsForm } from './components/forms/SkillsForm';
import { Button } from './components/ui/Button';
import ResumeDocument from './components/pdf/ResumeDocument';
import './styles/global.css';
import './App.css';

const TABS = [
  { label: 'Personal', icon: '👤' },
  { label: 'Education', icon: '🎓' },
  { label: 'Experience', icon: '💼' },
  { label: 'Skills', icon: '⚡' },
];

function App() {
  const [activeTab, setActiveTab] = useState(0);
  const {
    resumeData,
    updateField,
    updateArrayItem,
    addItem,
    removeItem,
    addSkill,
    removeSkill,
    loadDemoData
  } = useResumeData();

  const isFormValid = resumeData.name?.trim() && resumeData.skills?.length > 0;

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1>✨ Resume Builder</h1>
          <p className="header-subtitle">Craft your professional story</p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Button variant="secondary" onClick={loadDemoData} size="md">
            🧪 Fill Test Data
          </Button>

          <PDFDownloadLink
            document={<ResumeDocument data={resumeData} />}
            fileName={`${resumeData.name || 'resume'}-structured.pdf`}
            className="download-link"
          >
            {({ loading }) => (
              <Button
                variant="primary"
                size="lg"
                disabled={loading || !isFormValid}
                icon={loading ? '⏳' : '📄'}
              >
                {loading ? 'Generating...' : 'Download PDF'}
              </Button>
            )}
          </PDFDownloadLink>
        </div>
      </header>

      <main className="app-main">
        <div className="form-card">
          <TabNavigation
            tabs={TABS}
            activeTab={activeTab}
            onChange={setActiveTab}
          />

          <div className="tab-content" role="tabpanel" id={`tab-panel-${activeTab}`}>
            {activeTab === 0 && (
              <PersonalInfoForm
                data={resumeData}
                onChange={updateField}
              />
            )}

            {activeTab === 1 && (
              <EducationForm
                items={resumeData.education}
                onChange={(idx, field, val) => updateArrayItem('education', idx, field, val)}
                onAdd={() => addItem('education')}
                onRemove={(idx) => removeItem('education', idx)}
              />
            )}

            {activeTab === 2 && (
              <ExperienceForm
                items={resumeData.experience}
                onChange={(idx, field, val) => updateArrayItem('experience', idx, field, val)}
                onAdd={() => addItem('experience')}
                onRemove={(idx) => removeItem('experience', idx)}
              />
            )}

            {activeTab === 3 && (
              <SkillsForm
                skills={resumeData.skills}
                onAdd={addSkill}
                onRemove={removeSkill}
              />
            )}
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>I vibe coded this </p>
      </footer>
    </div>
  );
}

export default App;
