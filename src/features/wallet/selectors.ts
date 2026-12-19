import { dayKey, dateGroupLabel, isSameMonth } from '@/lib/format';

import type { Transaction } from './types';

export type TransactionGroup = {
  key: string;
  label: string;
  items: Transaction[];
};

export function groupTransactionsByDay(transactions: Transaction[]): TransactionGroup[] {
  const groups: TransactionGroup[] = [];
  for (const transaction of transactions) {
    const key = dayKey(transaction.createdAt);
    const last = groups[groups.length - 1];
    if (last && last.key === key) {
      last.items.push(transaction);
    } else {
      groups.push({ key, label: dateGroupLabel(transaction.createdAt), items: [transaction] });
    }
  }
  return groups;
}

export type MonthlySummary = {
  income: number;
  expense: number;
};

export function getMonthlySummary(transactions: Transaction[], reference: Date = new Date()): MonthlySummary {
  return transactions.reduce<MonthlySummary>(
    (summary, transaction) => {
      if (!isSameMonth(transaction.createdAt, reference)) return summary;
      const total = transaction.amount + transaction.fee;
      if (transaction.direction === 'in') return { ...summary, income: summary.income + total };
      return { ...summary, expense: summary.expense + total };
    },
    { income: 0, expense: 0 },
  );
}

export function findTransaction(transactions: Transaction[], id: string | undefined): Transaction | undefined {
  if (!id) return undefined;
  return transactions.find((transaction) => transaction.id === id);
}
