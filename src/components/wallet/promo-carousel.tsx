import { useState } from 'react';
import { Pressable, ScrollView, useWindowDimensions, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { AppText } from '@/components/ui/app-text';
import { ICONS } from '@/components/ui/icon';
import { PROMOS, type Promo } from '@/data/catalog';
import { cx } from '@/lib/cx';

const GAP = 12;

type PromoCardProps = {
  promo: Promo;
  width: number;
  onPress?: () => void;
};

export function PromoCard({ promo, width, onPress }: PromoCardProps) {
  const Icon = ICONS[promo.icon];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${promo.badge}: ${promo.title}`}
      onPress={onPress}
      style={({ pressed }) => [{ width, height: 148 }, pressed ? { opacity: 0.9 } : undefined]}>
      <LinearGradient
        colors={promo.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ flex: 1, borderRadius: 24, padding: 18, overflow: 'hidden' }}>
        <View
          style={{ backgroundColor: 'rgba(255,255,255,0.12)' }}
          className="absolute -right-8 -top-10 h-40 w-40 rounded-full"
        />
        <View className="absolute bottom-4 right-5 opacity-90">
          <Icon color="#FFFFFF" size={56} strokeWidth={1.5} />
        </View>
        <View
          style={{ backgroundColor: 'rgba(255,255,255,0.22)' }}
          className="self-start rounded-full px-2.5 py-1">
          <AppText weight="bold" className="text-[10px] text-white">
            {promo.badge}
          </AppText>
        </View>
        <AppText weight="extrabold" className="mt-2 max-w-[76%] text-[18px] leading-6 text-white">
          {promo.title}
        </AppText>
        <AppText className="mt-1 max-w-[78%] text-[12px] leading-4 text-white/85" numberOfLines={2}>
          {promo.subtitle}
        </AppText>
      </LinearGradient>
    </Pressable>
  );
}

type PromoCarouselProps = {
  onPressPromo?: (promo: Promo) => void;
};

export function PromoCarousel({ onPressPromo }: PromoCarouselProps) {
  const { width } = useWindowDimensions();
  const [active, setActive] = useState(0);
  const cardWidth = Math.min(width, 560) - 40;
  const interval = cardWidth + GAP;

  return (
    <View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={interval}
        decelerationRate="fast"
        contentContainerStyle={{ gap: GAP, paddingHorizontal: 20 }}
        onMomentumScrollEnd={(event) => {
          const next = Math.round(event.nativeEvent.contentOffset.x / interval);
          setActive(Math.min(Math.max(next, 0), PROMOS.length - 1));
        }}>
        {PROMOS.map((promo) => (
          <PromoCard
            key={promo.id}
            promo={promo}
            width={cardWidth}
            onPress={onPressPromo ? () => onPressPromo(promo) : undefined}
          />
        ))}
      </ScrollView>
      <View className="mt-3 flex-row justify-center gap-1.5">
        {PROMOS.map((promo, index) => (
          <View
            key={promo.id}
            className={cx('h-1.5 rounded-full', index === active ? 'w-5 bg-brand-500' : 'w-1.5 bg-line')}
          />
        ))}
      </View>
    </View>
  );
}
