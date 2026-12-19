import { useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Search } from 'lucide-react-native';

import { AppText } from '@/components/ui/app-text';
import { EmptyState } from '@/components/ui/empty-state';
import { FlowHeader } from '@/components/ui/flow-header';
import { Screen } from '@/components/ui/screen';
import { SearchInput } from '@/components/ui/search-input';
import { ServiceTile } from '@/components/ui/service-tile';
import { SERVICES } from '@/data/catalog';

export default function LayananIndexScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const services = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return SERVICES;
    return SERVICES.filter((service) =>
      [service.name, service.description, ...service.keywords].join(' ').toLowerCase().includes(keyword),
    );
  }, [query]);

  return (
    <Screen className="bg-canvas">
      <FlowHeader title="Semua Layanan" />
      <View className="px-5 pb-3">
        <SearchInput
          value={query}
          onChangeText={setQuery}
          placeholder="Cari layanan, mis. listrik"
        />
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 32 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        {services.length === 0 ? (
          <EmptyState
            icon={Search}
            title="Layanan tidak ditemukan"
            description="Coba kata kunci lain, misalnya pulsa, listrik, atau tagihan."
            actionLabel="Hapus pencarian"
            onAction={() => setQuery('')}
          />
        ) : (
          <View className="mx-5 flex-row flex-wrap rounded-3xl bg-white px-1 pb-1 pt-4">
            {services.map((service) => (
              <View key={service.slug} className="mb-3 w-1/4 items-center">
                <ServiceTile
                  name={service.tileName}
                  icon={service.icon}
                  tone={service.tone}
                  onPress={() =>
                    router.push({ pathname: '/layanan/[slug]', params: { slug: service.slug } })
                  }
                />
              </View>
            ))}
          </View>
        )}

        <AppText className="mt-2 px-8 text-center text-[11px] leading-4 text-ink-faint">
          Semua pembayaran di aplikasi ini hanya simulasi lokal.
        </AppText>
      </ScrollView>
    </Screen>
  );
}
