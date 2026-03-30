import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Session, Expense } from '@/types/expense';
import { saveSession } from '@/utils/storage';
import ExpenseForm from '@/components/ExpenseForm';
import ExpenseCard from '@/components/ExpenseCard';
import BalanceView from '@/components/BalanceView';
import SettlementView from '@/components/SettlementView';

type Tab = 'expenses' | 'settle';

interface SessionPageProps {
  session: Session;
  onExit: () => void;
}

const SessionPage = ({ session: initialSession, onExit }: SessionPageProps) => {
  const [session, setSession] = useState<Session>(initialSession);
  const [activeTab, setActiveTab] = useState<Tab>('expenses');
  const [showForm, setShowForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    saveSession(session);
  }, [session]);

  const updateExpenses = useCallback((expenses: Expense[]) => {
    setSession((prev) => ({ ...prev, expenses }));
  }, []);

  const handleAddExpense = (expense: Expense) => {
    if (editingExpense) {
      updateExpenses(session.expenses.map((e) => (e.id === expense.id ? expense : e)));
    } else {
      updateExpenses([...session.expenses, expense]);
    }
    setShowForm(false);
    setEditingExpense(null);
  };

  const handleDelete = (id: string) => {
    updateExpenses(session.expenses.filter((e) => e.id !== id));
  };

  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense);
    setShowForm(true);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(session.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const totalSpent = session.expenses.reduce((s, e) => s + e.amount, 0);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b-[3px] border-foreground bg-primary text-primary-foreground">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button onClick={onExit} className="font-bold text-sm hover:underline font-mono-neo">
              ← EXIT
            </button>
            <button
              onClick={handleCopyCode}
              className="font-mono-neo text-sm border-[2px] border-primary-foreground px-3 py-1 hover:bg-primary-foreground hover:text-primary transition-colors"
            >
              {copied ? '✓ COPIED!' : `CODE: ${session.code}`}
            </button>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold font-display mt-2">{session.name}</h1>
          <div className="flex items-center gap-4 mt-2 font-mono-neo text-sm opacity-80">
            <span>{session.people.length} people</span>
            <span>·</span>
            <span>{session.expenses.length} expenses</span>
            <span>·</span>
            <span>₹{totalSpent.toLocaleString()} total</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b-[3px] border-foreground">
        <div className="max-w-2xl mx-auto flex">
          <button
            onClick={() => setActiveTab('expenses')}
            className={`flex-1 py-3 font-bold uppercase text-sm font-display border-r-[3px] border-foreground transition-colors ${
              activeTab === 'expenses' ? 'bg-secondary text-secondary-foreground' : 'bg-background'
            }`}
          >
            📝 Expenses
          </button>
          <button
            onClick={() => setActiveTab('settle')}
            className={`flex-1 py-3 font-bold uppercase text-sm font-display transition-colors ${
              activeTab === 'settle' ? 'bg-secondary text-secondary-foreground' : 'bg-background'
            }`}
          >
            ✂️ Settle Up
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          {activeTab === 'expenses' && (
            <motion.div
              key="expenses"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              {/* Balance Overview */}
              <BalanceView people={session.people} expenses={session.expenses} />

              {/* Add Expense Button / Form */}
              <AnimatePresence>
                {showForm ? (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <ExpenseForm
                      people={session.people}
                      onAdd={handleAddExpense}
                      onCancel={() => { setShowForm(false); setEditingExpense(null); }}
                      editingExpense={editingExpense}
                    />
                  </motion.div>
                ) : (
                  <button
                    onClick={() => setShowForm(true)}
                    className="neo-btn bg-accent text-accent-foreground w-full text-lg"
                  >
                    ➕ ADD EXPENSE
                  </button>
                )}
              </AnimatePresence>

              {/* Expense List */}
              <div className="space-y-3">
                {session.expenses.length === 0 ? (
                  <div className="neo-card p-8 text-center">
                    <p className="text-2xl mb-2">🧾</p>
                    <p className="font-bold text-lg">No expenses yet</p>
                    <p className="text-muted-foreground text-sm font-mono-neo">Add your first expense above</p>
                  </div>
                ) : (
                  [...session.expenses].reverse().map((expense, i) => (
                    <ExpenseCard
                      key={expense.id}
                      expense={expense}
                      people={session.people}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                      index={i}
                    />
                  ))
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'settle' && (
            <motion.div
              key="settle"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <SettlementView
                people={session.people}
                expenses={session.expenses}
                sessionName={session.name}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SessionPage;
