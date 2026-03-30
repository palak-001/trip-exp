import { motion } from 'framer-motion';
import { Expense, Person } from '@/types/expense';

interface ExpenseCardProps {
  expense: Expense;
  people: Person[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
  index: number;
}

const ExpenseCard = ({ expense, people, onEdit, onDelete, index }: ExpenseCardProps) => {
  const nameMap = new Map(people.map((p) => [p.id, p.name]));
  const payerNames = expense.payers.map((p) => nameMap.get(p.personId)).join(' + ');

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="neo-card p-4 cursor-pointer"
      onClick={() => onEdit(expense)}
    >
      <div className="flex justify-between items-start">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm bg-secondary text-secondary-foreground border-[2px] border-foreground px-2 py-0.5 font-mono-neo font-bold">
              {expense.category}
            </span>
            <span className="text-xs text-muted-foreground font-mono-neo">{expense.date}</span>
          </div>
          <h4 className="font-bold text-lg truncate">{expense.description}</h4>
          <p className="text-sm text-muted-foreground font-mono-neo">
            Paid by <span className="font-bold text-foreground">{payerNames}</span>
            {expense.splitType === 'equal' ? ' · Equal split' : ' · Custom split'}
          </p>
          {expense.note && (
            <p className="text-xs text-muted-foreground mt-1 italic">"{expense.note}"</p>
          )}
        </div>
        <div className="text-right ml-3 flex-shrink-0">
          <p className="text-2xl font-bold font-mono-neo">₹{expense.amount.toLocaleString()}</p>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(expense.id); }}
            className="text-xs text-accent font-bold mt-1 hover:underline"
          >
            DELETE
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ExpenseCard;
