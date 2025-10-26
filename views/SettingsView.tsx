
import React, { useState } from 'react';
import type { UserProfile, Connection, ConnectionType } from '../types';
import { SettingsTab } from '../types';
import { UserIcon, LinkIcon, CheckCircleIcon, XCircleIcon } from '../components/Icons';

interface SettingsViewProps {
  userProfile: UserProfile;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile | null>>;
  connections: Connection[];
  setConnections: React.Dispatch<React.SetStateAction<Connection[]>>;
}

const ProfileSettings: React.FC<Omit<SettingsViewProps, 'connections' | 'setConnections'>> = ({ userProfile, setUserProfile }) => {
  const [name, setName] = useState(userProfile.name);
  const [interests, setInterests] = useState(userProfile.interests.join(', '));
  const [background, setBackground] = useState(userProfile.background);
  const [goals, setGoals] = useState(userProfile.goals.join(', '));
  
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setUserProfile({
      name,
      interests: interests.split(',').map(i => i.trim()).filter(Boolean),
      background,
      goals: goals.split(',').map(g => g.trim()).filter(Boolean),
    });
    alert('Profile updated!');
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-brand-text-secondary">Name</label>
        <input id="name" type="text" value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-md shadow-sm" required />
      </div>
      <div>
        <label htmlFor="interests" className="block text-sm font-medium text-brand-text-secondary">Interests (comma-separated)</label>
        <input id="interests" type="text" value={interests} onChange={e => setInterests(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-md shadow-sm" />
      </div>
      <div>
        <label className="block text-sm font-medium text-brand-text-secondary">Background</label>
        <div className="mt-2 flex space-x-4">
          {['beginner', 'intermediate', 'advanced'].map(level => (
            <label key={level} className="flex items-center space-x-2 cursor-pointer">
              <input type="radio" name="background" value={level} checked={background === level} onChange={() => setBackground(level as 'beginner' | 'intermediate' | 'advanced')} className="form-radio h-4 w-4 text-brand-secondary bg-slate-700 border-slate-600" />
              <span className="capitalize">{level}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <label htmlFor="goals" className="block text-sm font-medium text-brand-text-secondary">Goals (comma-separated)</label>
        <textarea id="goals" rows={3} value={goals} onChange={e => setGoals(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-md shadow-sm" />
      </div>
      <div className="flex justify-end">
        <button type="submit" className="px-6 py-2 font-semibold text-white bg-brand-primary rounded-lg hover:bg-brand-secondary transition-colors">Save Changes</button>
      </div>
    </form>
  );
};

const ConnectionSettings: React.FC<Omit<SettingsViewProps, 'userProfile' | 'setUserProfile'>> = ({ connections, setConnections }) => {
  const toggleConnection = (name: ConnectionType) => {
    setConnections(prev => prev.map(c => c.name === name ? { ...c, connected: !c.connected } : c));
  };
  
  return (
    <div className="space-y-4">
      {connections.map(conn => (
        <div key={conn.name} className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg border border-slate-700">
          <div className="flex items-center space-x-3">
            <LinkIcon className="w-5 h-5 text-brand-text-secondary"/>
            <span className="font-medium">{conn.name}</span>
          </div>
          <div className="flex items-center space-x-4">
            {conn.connected ? (
              <div className="flex items-center space-x-2 text-green-400">
                <CheckCircleIcon className="w-5 h-5" />
                <span>Connected</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2 text-brand-text-secondary">
                 <XCircleIcon className="w-5 h-5" />
                <span>Not Connected</span>
              </div>
            )}
            <button onClick={() => toggleConnection(conn.name)} className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${conn.connected ? 'bg-red-800 hover:bg-red-700 text-white' : 'bg-green-700 hover:bg-green-600 text-white'}`}>
              {conn.connected ? 'Disconnect' : 'Connect'}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

const SettingsView: React.FC<SettingsViewProps> = (props) => {
  const [activeTab, setActiveTab] = useState<SettingsTab>(SettingsTab.Profile);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
       <div className="flex items-center space-x-3">
        <h1 className="text-3xl font-bold">Settings</h1>
      </div>
      <div className="bg-brand-surface rounded-lg shadow-lg">
        <div className="border-b border-slate-700">
          <nav className="-mb-px flex space-x-6 px-6">
            <button onClick={() => setActiveTab(SettingsTab.Profile)} className={`flex items-center gap-2 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === SettingsTab.Profile ? 'border-brand-secondary text-brand-accent' : 'border-transparent text-brand-text-secondary hover:text-brand-text-primary'}`}>
              <UserIcon className="w-5 h-5" /> Profile
            </button>
            <button onClick={() => setActiveTab(SettingsTab.Connections)} className={`flex items-center gap-2 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === SettingsTab.Connections ? 'border-brand-secondary text-brand-accent' : 'border-transparent text-brand-text-secondary hover:text-brand-text-primary'}`}>
              <LinkIcon className="w-5 h-5" /> Connections
            </button>
          </nav>
        </div>
        <div className="p-6">
          {activeTab === SettingsTab.Profile && <ProfileSettings {...props} />}
          {activeTab === SettingsTab.Connections && <ConnectionSettings {...props} />}
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
