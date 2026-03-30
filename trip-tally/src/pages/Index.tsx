import { useState } from 'react';
import { Session } from '@/types/expense';
import { loadSession } from '@/utils/storage';
import Landing from '@/pages/Landing';
import SessionPage from '@/pages/SessionPage';

const Index = () => {
  const [session, setSession] = useState<Session | null>(() => {
    // Auto-load existing session if present
    return loadSession();
  });

  if (session) {
    return <SessionPage session={session} onExit={() => setSession(null)} />;
  }

  return <Landing onSessionStart={setSession} />;
};

export default Index;
