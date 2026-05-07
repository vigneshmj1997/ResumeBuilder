import { useState, useCallback } from 'react';

const INITIAL_DATA = {
  name: '', phone: '', linkedin: '', github: '', portfolio: '', aboutUs: '',
  education: [], experience: [], skills: []
};

const DEMO_DATA = {
  name: 'Jane Smith',
  phone: '+1 (555) 123-4567',
  linkedin: 'linkedin.com/in/janesmith',
  github: 'github.com/janesmith',
  portfolio: 'janesmith.dev',
  aboutUs: 'Passionate Senior Software Engineer with over 8 years of experience in building scalable web applications and leading cross-functional teams. Proven expertise in full-stack development, cloud architecture, and modern JavaScript frameworks. Adept at turning complex problems into elegant, robust, and performant solutions.',
  education: [
    {
      degree: 'Master of Science in Computer Science',
      year: '2019 - 2021',
      location: 'Stanford University, Stanford, CA',
      summary: '- Graduated with Honors (GPA: 3.9/4.0)\n- Specialization in Artificial Intelligence and Machine Learning\n- Teaching Assistant for "Advanced Algorithms"'
    },
    {
      degree: 'Bachelor of Science in Software Engineering',
      year: '2015 - 2019',
      location: 'University of California, Berkeley, CA',
      summary: '- President of the Computer Science Club\n- Senior capstone project: Developed a widely-used campus navigation app'
    }
  ],
  experience: [
    {
      placeOfWork: 'TechNova Solutions',
      role: 'Staff Software Engineer',
      startDate: 'Jan 2022',
      endDate: 'Present',
      location: 'San Francisco, CA',
      summary: '- Architected and successfully migrated the monolithic core application to a resilient microservices architecture, reducing latency by 40%.\n- Mentored 12+ junior and mid-level engineers, establishing best practices for code reviews and agile methodologies.\n- Led the implementation of an automated CI/CD pipeline, accelerating release cycles from bi-weekly to daily.'
    },
    {
      placeOfWork: 'InnovateX Corp',
      role: 'Frontend Developer',
      startDate: 'Jun 2019',
      endDate: 'Dec 2021',
      location: 'Remote',
      summary: '- Designed and built highly responsive user interfaces using React and Redux, improving user retention by 25%.\n- Collaborated tightly with UX/UI designers to establish a robust internal design system.\n- Refactored legacy JavaScript codebase into TypeScript, reducing bug reports by 30%.'
    }
  ],
  skills: [
    'JavaScript (ES6+)', 'TypeScript', 'React.js', 'Node.js', 'GraphQL', 'Docker', 'AWS', 'Python', 'Tailwind CSS', 'SQL/NoSQL'
  ]
};

const TEMPLATES = {
  education: { degree: '', year: '', location: '', summary: '' },
  experience: { placeOfWork: '', role: '', startDate: '', endDate: '', location: '', summary: '' }
};

export const useResumeData = () => {
  const [resumeData, setResumeData] = useState(INITIAL_DATA);

  const updateField = useCallback((field, value) => {
    setResumeData(prev => ({ ...prev, [field]: value }));
  }, []);

  const updateArrayItem = useCallback((section, index, field, value) => {
    setResumeData(prev => {
      const updated = [...prev[section]];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, [section]: updated };
    });
  }, []);

  const addItem = useCallback((section) => {
    setResumeData(prev => ({
      ...prev,
      [section]: [...prev[section], { ...TEMPLATES[section] }]
    }));
  }, []);

  const removeItem = useCallback((section, index) => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index)
    }));
  }, []);

  const addSkill = useCallback((skill) => {
    if (skill?.trim()) {
      setResumeData(prev => ({
        ...prev,
        skills: [...prev.skills, skill.trim()]
      }));
    }
  }, []);

  const removeSkill = useCallback((index) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  }, []);

  const loadDemoData = useCallback(() => setResumeData(DEMO_DATA), []);

  const reset = useCallback(() => setResumeData(INITIAL_DATA), []);

  return {
    resumeData,
    updateField,
    updateArrayItem,
    addItem,
    removeItem,
    addSkill,
    removeSkill,
    loadDemoData,
    reset
  };
};
