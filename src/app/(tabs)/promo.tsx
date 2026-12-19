import { useMemo, useState } from 'react';
import { Pressable, ScrollView, useWindowDimensions, View } from 'react-native';
import { useRouter } from 'expo-router';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Screen } from '@/components/ui/screen';
import { Sheet } from '@/components/ui/sheet';
import { PromoCard } from '@/components/wallet/promo-carousel';
import { PROMOS, PROMO_CATEGORIES, type Promo, type PromoCategory } from '@/data/catalog';
import { cx } from '@/lib/cx';
import { hapticSelect } from '@/lib/haptics';
import { useTabBarSpace } from '@/lib/layout';

export default function PromoScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const tabSpace = useTabBarSpace();
  const [filter, setFilter] = useState<'all' | PromoCategory>('all');
  const [selected, setSelected] = useState<Promo | null>(null);

  const promos = useMemo(
    () => (filter === 'all' ? PROMOS : PROMOS.filter((promo) => promo.category === filter)),
    [filter],
  );
  const cardWidth = Math.min(width, 560) - 40;

  return (
    <Screen className="bg-canvas">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: tabSpace }}
        showsVerticalScrollIndicator={false}>
        <View className="px-5 pt-4">
          <AppText weight="extrabold" className="text-[22px] text-ink">
            Promo
          </AppText>
          <AppText className="mt-1 text-[13px] text-ink-muted">
            Hemat lebih banyak di setiap transaksi.
          </AppText>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8, paddingHorizontal: 20, paddingVertical: 14 }}>
          {PROMO_CATEGORIES.map((category) => {
            const active = filter === category.key;
            return (
              <Pressable
                key={category.key}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                onPress={() => {
                  hapticSelect();
                  setFilter(category.key);
                }}
                className={cx(
                  'h-9 items-center justify-center rounded-full px-4',
                  active ? 'bg-brand-500' : 'border border-line bg-white',
                )}>
                <AppText weight="semibold" className={cx('text-[12px]', active ? 'text-white' : 'text-ink-soft')}>
                  {category.label}
                </AppText>
              </Pressable>
            );
          })}
        </ScrollView>

        <View className="gap-4 px-5">
          {promos.map((promo) => (
            <View key={promo.id}>
              <PromoCard promo={promo} width={cardWidth} onPress={() => setSelected(promo)} />
              <AppText className="mt-2 px-1 text-[11px] text-ink-muted">Berlaku {promo.period}</AppText>
            </View>
          ))}
        </View>
      </ScrollView>

      <Sheet visible={selected !== null} onClose={() => setSelected(null)}>
        {selected ? (
          <View>
            <View className="self-start rounded-full bg-brand-50 px-3 py-1">
              <AppText weight="bold" className="text-[11px] text-brand-700">
                {selected.badge}
              </AppText>
            </View>
            <AppText weight="extrabold" className="mt-2 text-[19px] leading-7 text-ink">
              {selected.title}
            </AppText>
            <AppText className="mt-1.5 text-[13px] leading-5 text-ink-soft">{selected.subtitle}</AppText>
            <AppText className="mt-2 text-[11px] text-ink-muted">Periode: {selected.period}</AppText>

            <AppText weight="bold" className="mt-4 text-[13px] text-ink">
              Syarat & ketentuan
            </AppText>
            <View className="mt-2 gap-2">
              {selected.terms.map((term) => (
                <View key={term} className="flex-row gap-2">
                  <View className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-500" />
                  <AppText className="flex-1 text-[12px] leading-5 text-ink-soft">{term}</AppText>
                </View>
              ))}
            </View>

            <Button
              label="Pakai Sekarang"
              size="lg"
              className="mt-5"
              onPress={() => {
                setSelected(null);
                router.push('/scan');
              }}
            />
          </View>
        ) : null}
      </Sheet>
    </Screen>
  );
}
