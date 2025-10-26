
import React, { useState } from 'react';
import type { UserProfile } from '../types';
import { SparklesIcon } from '../components/Icons';

interface OnboardingViewProps {
  onComplete: (profile: UserProfile) => void;
}

const OnboardingView: React.FC<OnboardingViewProps> = ({ onComplete }) => {
  const [name, setName] = useState('');
  const [interests, setInterests] = useState('');
  const [background, setBackground] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');
  const [goals, setGoals] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert("Please enter your name.");
      return;
    }
    const profile: UserProfile = {
      name,
      interests: interests.split(',').map(i => i.trim()).filter(Boolean),
      background,
      goals: goals.split(',').map(g => g.trim()).filter(Boolean),
    };
    onComplete(profile);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-bg">
      <div className="w-full max-w-lg p-8 space-y-8 bg-brand-surface rounded-xl shadow-lg">
        <div className="text-center">
            <SparklesIcon className="w-16 h-16 mx-auto text-brand-accent"/>
          <h1 className="text-4xl font-bold text-brand-text-primary mt-4">Welcome to Project Spark AI</h1>
          <p className="mt-2 text-brand-text-secondary">Let's set up your profile to generate personalized project ideas.</p>
        </div>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-brand-text-secondary">What's your name?</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-md shadow-sm placeholder-slate-500 focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary"
              placeholder="e.g., Alex Doe"
              required
            />
          </div>
          <div>
            <label htmlFor="interests" className="block text-sm font-medium text-brand-text-secondary">What are your interests? (comma-separated)</label>
            <input
              id="interests"
              type="text"
              value={interests}
              onChange={(e) => setInterests(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-md shadow-sm placeholder-slate-500 focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary"
              placeholder="e.g., AI, Web Development, Gaming"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-text-secondary">What is your technical background?</label>
            <div className="mt-2 flex space-x-4">
              {['beginner', 'intermediate', 'advanced'].map(level => (
                <label key={level} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="background"
                    value={level}
                    checked={background === level}
                    onChange={() => setBackground(level as 'beginner' | 'intermediate' | 'advanced')}
                    className="form-radio h-4 w-4 text-brand-secondary bg-slate-700 border-slate-600 focus:ring-brand-secondary"
                  />
                  <span className="capitalize">{level}</span>
                </label>
              ))}
            </div>
          </div>
           <div>
            <label htmlFor="goals" className="block text-sm font-medium text-brand-text-secondary">What are your learning goals? (comma-separated)</label>
            <textarea
              id="goals"
              rows={3}
              value={goals}
              onChange={(e) => setGoals(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-md shadow-sm placeholder-slate-500 focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary"
              placeholder="e.g., Learn React, Build a portfolio piece, Understand databases"
            />
          </div>
          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-primary hover:bg-brand-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-bg focus:ring-brand-accent transition-colors"
          >
            Start Sparking Ideas
          </button>
        </form>
      </div>
    </div>
  );
};

export default OnboardingView;
