import { useState } from 'react';
import { motion } from 'framer-motion';
import { generateCode, generateId, saveSession, loadSession } from '@/utils/storage';
import { DEMO_SESSION } from '@/utils/demoData';
import { Session } from '@/types/expense';

interface LandingProps {
  onSessionStart: (session: Session) => void;
}

const Landing = ({ onSessionStart }: LandingProps) => {
  const [tripName, setTripName] = useState('');
  const [peopleInput, setPeopleInput] = useState('');
  const [error, setError] = useState('');

  const handleCreate = () => {
    if (!tripName.trim()) {
      setError('Give your trip a name!');
      return;
    }
    const names = peopleInput.split(',').map((n) => n.trim()).filter(Boolean);
    if (names.length < 2) {
      setError('Add at least 2 people (comma-separated)');
      return;
    }

    const session: Session = {
      id: generateId(),
      name: tripName,
      code: generateCode(),
      people: names.map((name) => ({ id: generateId(), name })),
      expenses: [],
      createdAt: new Date().toISOString(),
    };
    saveSession(session);
    onSessionStart(session);
  };

  const handleLoadDemo = () => {
    saveSession(DEMO_SESSION);
    onSessionStart(DEMO_SESSION);
  };

  const handleResume = () => {
    const existing = loadSession();
    if (existing) onSessionStart(existing);
  };

  const existing = loadSession();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-lg"
      >
        {/* Logo / Title */}
        <div className="mb-10 text-center">
          <motion.h1
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="text-6xl md:text-7xl font-bold font-display tracking-tight"
          >
            SPLIT
            <span className="bg-secondary text-secondary-foreground px-2 mx-1 border-[3px] border-foreground inline-block -rotate-2"
              style={{ boxShadow: '4px 4px 0px 0px hsl(0 0% 0%)' }}
            >
              KARO
            </span>
          </motion.h1>
          <p className="mt-4 text-lg font-mono-neo text-muted-foreground">
            Split expenses. Not friendships.
          </p>
        </div>

        {/* Create Session Form */}
        <div className="neo-card p-6 mb-4">
          <h2 className="text-2xl font-bold mb-4 font-display uppercase">New Session</h2>

          <label className="block text-sm font-bold uppercase mb-1 font-mono-neo">Trip Name</label>
          <input
            className="neo-input w-full mb-4"
            placeholder="e.g. Goa Trip 🏖️"
            value={tripName}
            onChange={(e) => { setTripName(e.target.value); setError(''); }}
          />

          <label className="block text-sm font-bold uppercase mb-1 font-mono-neo">People (comma-separated)</label>
          <input
            className="neo-input w-full mb-4"
            placeholder="e.g. Rahul, Priya, Amit"
            value={peopleInput}
            onChange={(e) => { setPeopleInput(e.target.value); setError(''); }}
          />

          {error && (
            <p className="text-accent font-bold text-sm mb-3 font-mono-neo">⚠ {error}</p>
          )}

          <button
            onClick={handleCreate}
            className="neo-btn bg-primary text-primary-foreground w-full text-lg"
          >
            Create Session →
          </button>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-3">
          <button
            onClick={handleLoadDemo}
            className="neo-btn bg-secondary text-secondary-foreground flex-1 text-xs"
          >
            🎬 Load Demo
          </button>
          {existing && (
            <button
              onClick={handleResume}
              className="neo-btn bg-accent text-accent-foreground flex-1 text-xs"
            >
              ▶ Resume "{existing.name}"
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default Landing;
