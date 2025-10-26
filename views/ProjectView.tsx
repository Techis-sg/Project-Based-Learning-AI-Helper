
import React, { useState } from 'react';
import type { UserProfile, Project } from '../types';
import { generateProjectIdea } from '../services/geminiService';
import { exportAsJson, exportAsMarkdown } from '../utils/exportUtils';
import { SparklesIcon, DownloadIcon } from '../components/Icons';

interface ProjectViewProps {
  userProfile: UserProfile;
  currentProject: Project | null;
  projectHistory: Project[];
  onNewProject: (project: Project) => void;
}

const ProjectView: React.FC<ProjectViewProps> = ({ userProfile, currentProject, projectHistory, onNewProject }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('Overview');

  const handleGenerateClick = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const newProject = await generateProjectIdea(userProfile, projectHistory);
      onNewProject(newProject);
      setActiveTab('Overview');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const tabs = currentProject ? ['Overview', 'PRD', 'Plan', 'Design', 'Implementation', 'Outcomes'] : [];
  
  const renderTabContent = () => {
    if (!currentProject) return null;

    switch (activeTab) {
      case 'Overview':
        return (
          <div>
            <h2 className="text-2xl font-bold text-brand-text-primary mb-2">{currentProject.projectName}</h2>
            <p className="text-lg italic text-brand-accent mb-4">{currentProject.tagline}</p>
            <p className="text-brand-text-secondary">{currentProject.overview}</p>
          </div>
        );
      case 'PRD':
        return (
          <div>
            <h3 className="text-xl font-semibold mb-2">Introduction</h3>
            <p className="text-brand-text-secondary mb-4">{currentProject.prd.introduction}</p>
            <h3 className="text-xl font-semibold mb-2">User Personas</h3>
            <ul className="list-disc list-inside text-brand-text-secondary mb-4">{currentProject.prd.userPersonas.map((p, i) => <li key={i}>{p}</li>)}</ul>
            <h3 className="text-xl font-semibold mb-2">Features</h3>
            <ul className="space-y-2 text-brand-text-secondary">{currentProject.prd.features.map((f, i) => <li key={i}><strong className="text-brand-text-primary">{f.feature}:</strong> {f.description}</li>)}</ul>
          </div>
        );
      case 'Plan':
         return (
          <div>
            <h3 className="text-xl font-semibold mb-2">Mission</h3>
            <p className="text-brand-text-secondary mb-4">{currentProject.projectPlan.mission}</p>
            <h3 className="text-xl font-semibold mb-2">Context</h3>
            <p className="text-brand-text-secondary mb-4">{currentProject.projectPlan.context}</p>
            <h3 className="text-xl font-semibold mb-2">Plan Phases</h3>
            <div className="space-y-4">{currentProject.projectPlan.plan.map((p, i) => (
              <div key={i}>
                <h4 className="font-bold text-brand-accent">{p.phase}</h4>
                <ul className="list-disc list-inside text-brand-text-secondary">{p.tasks.map((t, ti) => <li key={ti}>{t}</li>)}</ul>
              </div>
            ))}</div>
          </div>
        );
      case 'Design':
        return (
          <div>
            <h3 className="text-xl font-semibold mb-2">Color Palette</h3>
            <div className="flex flex-wrap gap-4 mb-4">
              {currentProject.designGuide.colorPalette.map((c, i) => (
                <div key={i} className="text-center">
                  <div className="w-16 h-16 rounded-full border-2 border-slate-600" style={{ backgroundColor: c.hex }}></div>
                  <p className="text-sm mt-1">{c.name}</p>
                  <p className="text-xs text-brand-text-secondary">{c.hex}</p>
                </div>
              ))}
            </div>
            <h3 className="text-xl font-semibold mb-2">Typography</h3>
            <p className="text-brand-text-secondary mb-4">Header: {currentProject.designGuide.typography.headerFont}, Body: {currentProject.designGuide.typography.bodyFont}</p>
             <h3 className="text-xl font-semibold mb-2">UI/UX Principles</h3>
            <ul className="list-disc list-inside text-brand-text-secondary mb-4">{currentProject.designGuide.uiUxPrinciples.map((p, i) => <li key={i}>{p}</li>)}</ul>
          </div>
        );
      case 'Implementation':
        return (
           <div>
            <h3 className="text-xl font-semibold mb-2">Features To Build</h3>
            <ul className="space-y-2 text-brand-text-secondary mb-4">{currentProject.implementationDetails.featuresToBuild.map((f, i) => <li key={i}><strong className="text-brand-text-primary">{f.feature}:</strong> {f.details}</li>)}</ul>
            <h3 className="text-xl font-semibold mb-2">Suggested Libraries</h3>
            <ul className="space-y-2 text-brand-text-secondary">{currentProject.implementationDetails.suggestedLibraries.map((l, i) => <li key={i}><strong className="text-brand-text-primary">{l.name}:</strong> {l.reason}</li>)}</ul>
          </div>
        );
      case 'Outcomes':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-2">Technical Skills</h3>
              <ul className="list-disc list-inside text-brand-text-secondary">{currentProject.learningOutcomes.technicalSkills.map((s, i) => <li key={i}>{s}</li>)}</ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Soft Skills</h3>
              <ul className="list-disc list-inside text-brand-text-secondary">{currentProject.learningOutcomes.softSkills.map((s, i) => <li key={i}>{s}</li>)}</ul>
            </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-brand-surface p-6 rounded-lg shadow-lg flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">Welcome back, {userProfile.name}!</h2>
          <p className="text-brand-text-secondary">Ready to start your next learning adventure?</p>
        </div>
        <button
          onClick={handleGenerateClick}
          disabled={isLoading}
          className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3 font-semibold text-white bg-brand-primary rounded-lg shadow-md hover:bg-brand-secondary transition-transform transform hover:scale-105 disabled:bg-slate-600 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating...
            </>
          ) : (
            <>
              <SparklesIcon className="w-5 h-5" />
              Give me a new Project
            </>
          )}
        </button>
      </div>

      {error && <div className="bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded-lg" role="alert">{error}</div>}

      {currentProject ? (
        <div className="bg-brand-surface p-6 rounded-lg shadow-lg">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-3xl font-bold text-brand-text-primary">{currentProject.projectName}</h2>
             <div className="flex space-x-2">
              <button onClick={() => exportAsJson(currentProject)} className="flex items-center gap-1 text-sm text-brand-text-secondary hover:text-brand-text-primary p-2 rounded-md bg-slate-700 hover:bg-slate-600 transition"><DownloadIcon className="w-4 h-4" /> JSON</button>
              <button onClick={() => exportAsMarkdown(currentProject)} className="flex items-center gap-1 text-sm text-brand-text-secondary hover:text-brand-text-primary p-2 rounded-md bg-slate-700 hover:bg-slate-600 transition"><DownloadIcon className="w-4 h-4" /> MD</button>
            </div>
          </div>
          <div className="border-b border-slate-700 mb-4">
            <nav className="-mb-px flex space-x-6">
              {tabs.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab
                      ? 'border-brand-secondary text-brand-accent'
                      : 'border-transparent text-brand-text-secondary hover:text-brand-text-primary hover:border-slate-500'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>
          <div className="mt-6">{renderTabContent()}</div>
        </div>
      ) : (
        !isLoading && <div className="text-center py-16 bg-brand-surface rounded-lg">
          <SparklesIcon className="w-16 h-16 mx-auto text-slate-600" />
          <h3 className="mt-4 text-xl font-semibold text-brand-text-primary">Your next project awaits</h3>
          <p className="mt-1 text-brand-text-secondary">Click the "Give me a new Project" button to get started.</p>
        </div>
      )}
    </div>
  );
};

export default ProjectView;
