export interface Person {
  id: string;
  name: string;
}

export interface ExpenseSplit {
  personId: string;
  amount: number;
}

export interface ExpensePayer {
  personId: string;
  amount: number;
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: string;
  note: string;
  payers: ExpensePayer[];
  splits: ExpenseSplit[];
  splitType: 'equal' | 'custom';
  date: string;
}

export interface Settlement {
  from: string;
  to: string;
  amount: number;
}

export interface Session {
  id: string;
  name: string;
  code: string;
  people: Person[];
  expenses: Expense[];
  createdAt: string;
}
