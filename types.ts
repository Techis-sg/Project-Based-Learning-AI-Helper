
export interface UserProfile {
  name: string;
  interests: string[];
  background: 'beginner' | 'intermediate' | 'advanced';
  goals: string[];
}

export interface Project {
  projectName: string;
  tagline: string;
  overview: string;
  prd: {
    introduction: string;
    userPersonas: string[];
    features: { feature: string; description: string }[];
    technicalRequirements: string;
  };
  projectPlan: {
    mission: string;
    context: string;
    plan: { phase: string; tasks: string[] }[];
  };
  designGuide: {
    colorPalette: { name: string; hex: string }[];
    typography: { headerFont: string; bodyFont: string };
    uiUxPrinciples: string[];
    copywritingTone: string;
  };
  implementationDetails: {
    featuresToBuild: { feature: string; details: string }[];
    suggestedLibraries: { name: string; reason: string }[];
  };
  learningOutcomes: {
    technicalSkills: string[];
    softSkills: string[];
  };
}

export enum View {
  Onboarding = 'ONBOARDING',
  Project = 'PROJECT',
  History = 'HISTORY',
  Settings = 'SETTINGS',
}

export enum SettingsTab {
  Profile = 'PROFILE',
  Connections = 'CONNECTIONS',
}

export type ConnectionType = 'Linear' | 'Jira' | 'GitHub';

export interface Connection {
  name: ConnectionType;
  connected: boolean;
}
