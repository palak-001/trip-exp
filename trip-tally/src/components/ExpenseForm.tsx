import { useState } from 'react';
import { Expense, Person, ExpensePayer, ExpenseSplit } from '@/types/expense';
import { generateId } from '@/utils/storage';

const CATEGORIES = [
  '✈️ Travel', '🍽️ Food', '🛵 Transport', '🏨 Stay',
  '🍻 Drinks', '🏄 Activities', '🛍️ Shopping', '🎵 Entertainment', '📦 Other',
];

interface ExpenseFormProps {
  people: Person[];
  onAdd: (expense: Expense) => void;
  onCancel: () => void;
  editingExpense?: Expense | null;
}

const ExpenseForm = ({ people, onAdd, onCancel, editingExpense }: ExpenseFormProps) => {
  const [description, setDescription] = useState(editingExpense?.description || '');
  const [amount, setAmount] = useState(editingExpense?.amount?.toString() || '');
  const [category, setCategory] = useState(editingExpense?.category || CATEGORIES[0]);
  const [note, setNote] = useState(editingExpense?.note || '');
  const [splitType, setSplitType] = useState<'equal' | 'custom'>(editingExpense?.splitType || 'equal');
  const [payerAmounts, setPayerAmounts] = useState<Record<string, string>>(() => {
    if (editingExpense) {
      const map: Record<string, string> = {};
      editingExpense.payers.forEach((p) => { map[p.personId] = p.amount.toString(); });
      return map;
    }
    return { [people[0]?.id]: '' };
  });
  const [customSplits, setCustomSplits] = useState<Record<string, string>>(() => {
    if (editingExpense?.splitType === 'custom') {
      const map: Record<string, string> = {};
      editingExpense.splits.forEach((s) => { map[s.personId] = s.amount.toString(); });
      return map;
    }
    return {};
  });
  const [error, setError] = useState('');

  const handleSubmit = () => {
    const totalAmount = parseFloat(amount);
    if (!description.trim() || isNaN(totalAmount) || totalAmount <= 0) {
      setError('Fill in description and a valid amount');
      return;
    }

    // Build payers
    const payers: ExpensePayer[] = Object.entries(payerAmounts)
      .filter(([, v]) => parseFloat(v) > 0)
      .map(([id, v]) => ({ personId: id, amount: parseFloat(v) }));

    const payerTotal = payers.reduce((s, p) => s + p.amount, 0);
    if (Math.abs(payerTotal - totalAmount) > 0.01) {
      setError(`Payer amounts (₹${payerTotal}) must equal total (₹${totalAmount})`);
      return;
    }

    // Build splits
    let splits: ExpenseSplit[];
    if (splitType === 'equal') {
      const perPerson = Math.round((totalAmount / people.length) * 100) / 100;
      splits = people.map((p) => ({ personId: p.id, amount: perPerson }));
    } else {
      splits = Object.entries(customSplits)
        .filter(([, v]) => parseFloat(v) > 0)
        .map(([id, v]) => ({ personId: id, amount: parseFloat(v) }));
      const splitTotal = splits.reduce((s, sp) => s + sp.amount, 0);
      if (Math.abs(splitTotal - totalAmount) > 0.01) {
        setError(`Split amounts (₹${splitTotal}) must equal total (₹${totalAmount})`);
        return;
      }
    }

    onAdd({
      id: editingExpense?.id || generateId(),
      description,
      amount: totalAmount,
      category,
      note,
      payers,
      splits,
      splitType,
      date: editingExpense?.date || new Date().toISOString().split('T')[0],
    });
  };

  const updatePayerAmount = (id: string, val: string) => {
    setPayerAmounts((prev) => ({ ...prev, [id]: val }));
    setError('');
  };

  const addPayer = (id: string) => {
    setPayerAmounts((prev) => ({ ...prev, [id]: '' }));
  };

  const removePayer = (id: string) => {
    setPayerAmounts((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  const activePayerIds = Object.keys(payerAmounts);
  const availablePayers = people.filter((p) => !activePayerIds.includes(p.id));

  return (
    <div className="neo-card p-5">
      <h3 className="text-xl font-bold uppercase mb-4 font-display">
        {editingExpense ? '✏️ Edit Expense' : '➕ New Expense'}
      </h3>

      <div className="grid gap-3">
        <div>
          <label className="block text-xs font-bold uppercase mb-1 font-mono-neo">Description</label>
          <input className="neo-input w-full" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What was this for?" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase mb-1 font-mono-neo">Amount (₹)</label>
            <input className="neo-input w-full" type="number" value={amount} onChange={(e) => { setAmount(e.target.value); setError(''); }} placeholder="0" />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase mb-1 font-mono-neo">Category</label>
            <select className="neo-input w-full" value={category} onChange={(e) => setCategory(e.target.value)}>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase mb-1 font-mono-neo">Note (optional)</label>
          <input className="neo-input w-full" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add a note..." />
        </div>

        {/* Payers */}
        <div>
          <label className="block text-xs font-bold uppercase mb-2 font-mono-neo">Who Paid?</label>
          {activePayerIds.map((id) => {
            const person = people.find((p) => p.id === id);
            return (
              <div key={id} className="flex items-center gap-2 mb-2">
                <span className="font-bold text-sm w-20 truncate">{person?.name}</span>
                <input
                  className="neo-input flex-1"
                  type="number"
                  value={payerAmounts[id]}
                  onChange={(e) => updatePayerAmount(id, e.target.value)}
                  placeholder="₹ amount"
                />
                {activePayerIds.length > 1 && (
                  <button onClick={() => removePayer(id)} className="neo-btn bg-accent text-accent-foreground px-3 py-1 text-xs">✕</button>
                )}
              </div>
            );
          })}
          {availablePayers.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-1">
              {availablePayers.map((p) => (
                <button key={p.id} onClick={() => addPayer(p.id)} className="text-xs neo-btn bg-muted text-foreground px-2 py-1">
                  + {p.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Split Type */}
        <div>
          <label className="block text-xs font-bold uppercase mb-2 font-mono-neo">Split How?</label>
          <div className="flex gap-2">
            <button
              onClick={() => setSplitType('equal')}
              className={`neo-btn flex-1 text-xs ${splitType === 'equal' ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground'}`}
            >
              Equal Split
            </button>
            <button
              onClick={() => setSplitType('custom')}
              className={`neo-btn flex-1 text-xs ${splitType === 'custom' ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground'}`}
            >
              Custom Split
            </button>
          </div>
        </div>

        {splitType === 'custom' && (
          <div className="border-[2px] border-foreground p-3 bg-muted">
            {people.map((p) => (
              <div key={p.id} className="flex items-center gap-2 mb-2">
                <span className="font-bold text-sm w-20 truncate">{p.name}</span>
                <input
                  className="neo-input flex-1"
                  type="number"
                  value={customSplits[p.id] || ''}
                  onChange={(e) => setCustomSplits((prev) => ({ ...prev, [p.id]: e.target.value }))}
                  placeholder="₹ 0"
                />
              </div>
            ))}
          </div>
        )}

        {error && <p className="text-accent font-bold text-sm font-mono-neo">⚠ {error}</p>}

        <div className="flex gap-2 mt-2">
          <button onClick={handleSubmit} className="neo-btn bg-primary text-primary-foreground flex-1">
            {editingExpense ? 'Update' : 'Add Expense'}
          </button>
          <button onClick={onCancel} className="neo-btn bg-muted text-foreground flex-1">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExpenseForm;
