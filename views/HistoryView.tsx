
import React from 'react';
import type { Project } from '../types';
import { HistoryIcon } from '../components/Icons';

interface HistoryViewProps {
  projectHistory: Project[];
  onViewProject: (project: Project) => void;
}

const HistoryView: React.FC<HistoryViewProps> = ({ projectHistory, onViewProject }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <HistoryIcon className="w-8 h-8 text-brand-accent"/>
        <h1 className="text-3xl font-bold">Project History</h1>
      </div>

      {projectHistory.length === 0 ? (
        <div className="text-center py-16 bg-brand-surface rounded-lg">
          <HistoryIcon className="w-16 h-16 mx-auto text-slate-600" />
          <h3 className="mt-4 text-xl font-semibold text-brand-text-primary">No projects generated yet</h3>
          <p className="mt-1 text-brand-text-secondary">Your generated projects will appear here.</p>
        </div>
      ) : (
        <div className="bg-brand-surface rounded-lg shadow-lg overflow-hidden">
          <ul role="list" className="divide-y divide-slate-700">
            {projectHistory.map((project, index) => (
              <li key={index} className="px-6 py-4 hover:bg-slate-700/50 transition-colors duration-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-lg font-semibold text-brand-text-primary">{project.projectName}</p>
                    <p className="text-sm text-brand-text-secondary">{project.tagline}</p>
                  </div>
                  <button
                    onClick={() => onViewProject(project)}
                    className="px-4 py-2 text-sm font-medium text-white bg-brand-primary rounded-md hover:bg-brand-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-surface focus:ring-brand-accent transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default HistoryView;
