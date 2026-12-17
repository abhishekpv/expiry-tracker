import { useRouter } from 'expo-router';
import { Text, View } from 'react-native';

import { Button } from '../src/components/Button';
import { ScreenLayout } from '../src/components/ScreenLayout';
import { useHealthCheck } from '../src/hooks/useHealthCheck';
import { useAppStore } from '../src/store/useAppStore';

export default function HomeScreen() {
  const router = useRouter();
  const isReady = useAppStore((state) => state.isReady);
  const { data, error, isFetching, refetch } = useHealthCheck(false);

  return (
    <ScreenLayout
      title="Application Foundation"
      subtitle="Expo Router, NativeWind, TanStack Query, and Zustand initialized."
    >
      <View className="rounded-2xl border border-slate-200 bg-white p-4 gap-2">
        <Text className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Client State
        </Text>
        <Text className="text-base font-medium text-slate-900">
          Store status: {isReady ? 'Ready' : 'Initializing'}
        </Text>
      </View>

      <View className="rounded-2xl border border-slate-200 bg-white p-4 gap-3">
        <Text className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Backend Connectivity
        </Text>
        {data ? (
          <Text className="text-sm font-medium text-emerald-700">
            {data.status.toUpperCase()}: {data.message}
          </Text>
        ) : error ? (
          <Text className="text-sm text-rose-600">
            {error instanceof Error ? error.message : 'Connection failed'}
          </Text>
        ) : (
          <Text className="text-sm text-slate-600">
            Tap below to test GET /api/v1/health.
          </Text>
        )}

        <Button
          label="Check Backend Health"
          onPress={() => {
            void refetch();
          }}
          loading={isFetching}
        />
      </View>

      <Button
        label="Open Settings"
        variant="secondary"
        onPress={() => router.push('/settings')}
      />
    </ScreenLayout>
  );
}
