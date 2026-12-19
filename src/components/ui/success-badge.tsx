import { useEffect, useState } from 'react';
import { Animated, View } from 'react-native';
import { Check } from 'lucide-react-native';

import { palette } from '@/constants/theme';
import { USE_NATIVE_DRIVER } from '@/lib/animation';

export function SuccessBadge() {
  const [scale] = useState(() => new Animated.Value(0.4));
  const [opacity] = useState(() => new Animated.Value(0));

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        friction: 5,
        tension: 90,
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 180,
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
    ]).start();
  }, [scale, opacity]);

  return (
    <Animated.View style={{ transform: [{ scale }], opacity }}>
      <View
        style={{ backgroundColor: 'rgba(14, 159, 110, 0.12)' }}
        className="h-24 w-24 items-center justify-center rounded-full">
        <View
          style={{ backgroundColor: palette.positive }}
          className="h-16 w-16 items-center justify-center rounded-full">
          <Check color="#FFFFFF" size={34} strokeWidth={3} />
        </View>
      </View>
    </Animated.View>
  );
}
