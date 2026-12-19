import { View } from 'react-native';

import { DetailRow } from '@/components/ui/detail-row';
import { cx } from '@/lib/cx';

type SummaryRow = {
  label: string;
  value: string;
};

type AmountSummaryProps = {
  rows: SummaryRow[];
  totalLabel?: string;
  totalValue: string;
  className?: string;
};

export function AmountSummary({ rows, totalLabel = 'Total', totalValue, className }: AmountSummaryProps) {
  return (
    <View className={cx('rounded-3xl bg-canvas p-4', className)}>
      {rows.map((row) => (
        <DetailRow key={row.label} label={row.label} value={row.value} />
      ))}
      <View className="my-2 h-px bg-line" />
      <DetailRow label={totalLabel} value={totalValue} emphasize />
    </View>
  );
}
