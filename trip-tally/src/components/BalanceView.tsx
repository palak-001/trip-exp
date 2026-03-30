import { motion } from 'framer-motion';
import { Person, Expense } from '@/types/expense';
import { calculateBalances } from '@/utils/settlement';

interface BalanceViewProps {
  people: Person[];
  expenses: Expense[];
}

const BalanceView = ({ people, expenses }: BalanceViewProps) => {
  const balances = calculateBalances(people, expenses);

  const sortedPeople = [...people].sort((a, b) => {
    return (balances.get(b.id) || 0) - (balances.get(a.id) || 0);
  });

  const maxAbs = Math.max(...Array.from(balances.values()).map(Math.abs), 1);

  return (
    <div className="neo-card p-5">
      <h3 className="text-xl font-bold uppercase mb-4 font-display">💰 Balances</h3>
      <div className="space-y-3">
        {sortedPeople.map((person, i) => {
          const balance = Math.round((balances.get(person.id) || 0) * 100) / 100;
          const isPositive = balance > 0;
          const barWidth = Math.abs(balance) / maxAbs * 100;

          return (
            <motion.div
              key={person.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="flex justify-between items-center mb-1">
                <span className="font-bold text-sm">{person.name}</span>
                <span className={`font-bold font-mono-neo text-sm ${isPositive ? 'text-primary' : balance < 0 ? 'text-accent' : 'text-muted-foreground'}`}>
                  {isPositive ? '+' : ''}₹{balance.toFixed(0)}
                </span>
              </div>
              <div className="h-4 bg-muted border-[2px] border-foreground relative overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${barWidth}%` }}
                  transition={{ delay: i * 0.08 + 0.2, duration: 0.5, ease: 'easeOut' }}
                  className={`h-full ${isPositive ? 'bg-primary' : 'bg-accent'}`}
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default BalanceView;
