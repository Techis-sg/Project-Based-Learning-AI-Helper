
import React, { useState } from 'react';
import type { UserProfile, Project, Connection } from './types';
import { View } from './types';
import { Header } from './components/Header';
import OnboardingView from './views/OnboardingView';
import ProjectView from './views/ProjectView';
import HistoryView from './views/HistoryView';
import SettingsView from './views/SettingsView';

const App: React.FC = () => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [projectHistory, setProjectHistory] = useState<Project[]>([]);
  const [view, setView] = useState<View>(View.Onboarding);
  const [connections, setConnections] = useState<Connection[]>([
    { name: 'Linear', connected: false },
    { name: 'Jira', connected: false },
    { name: 'GitHub', connected: false },
  ]);

  const handleOnboardingComplete = (profile: UserProfile) => {
    setUserProfile(profile);
    setView(View.Project);
  };

  const handleNewProject = (project: Project) => {
    setCurrentProject(project);
    setProjectHistory(prev => [project, ...prev]);
  };
  
  const handleViewProject = (project: Project) => {
    setCurrentProject(project);
    setView(View.Project);
  };

  const renderView = () => {
    if (!userProfile) {
      return <OnboardingView onComplete={handleOnboardingComplete} />;
    }

    switch (view) {
      case View.Project:
        return <ProjectView 
                  userProfile={userProfile} 
                  currentProject={currentProject} 
                  projectHistory={projectHistory}
                  onNewProject={handleNewProject} 
                />;
      case View.History:
        return <HistoryView 
                  projectHistory={projectHistory} 
                  onViewProject={handleViewProject} 
                />;
      case View.Settings:
        return <SettingsView 
                  userProfile={userProfile}
                  setUserProfile={setUserProfile}
                  connections={connections}
                  setConnections={setConnections}
                />;
      default:
        return <OnboardingView onComplete={handleOnboardingComplete} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {userProfile && <Header currentView={view} setView={setView} />}
      <main className="flex-grow container mx-auto p-4 md:p-8">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
