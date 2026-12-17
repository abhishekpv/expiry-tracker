import { useRouter } from 'expo-router';
import { Text, View } from 'react-native';

import { Button } from '../src/components/Button';
import { ScreenLayout } from '../src/components/ScreenLayout';
import { useHealthCheck } from '../src/hooks/useHealthCheck';
import { useAppStore } from '../src/store/useAppStore';
import { env } from '../src/utils/env';

export default function HomeScreen() {
  const router = useRouter();
  const isReady = useAppStore((state) => state.isReady);
  const { data, error, isPending, isError, mutate, reset } = useHealthCheck();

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
          Backend Health Test
        </Text>
        <Text className="text-xs font-mono text-slate-500">
          GET {env.apiUrl}/api/v1/health
        </Text>

        {isError ? (
          <View className="rounded-xl bg-rose-50 border border-rose-200 p-3 gap-1">
            <Text className="text-xs font-semibold uppercase text-rose-700">
              Request Failed
            </Text>
            <Text className="text-sm text-rose-600">
              {error?.message ?? 'Connection failed'}
            </Text>
          </View>
        ) : data ? (
          <View className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 gap-1">
            <Text className="text-xs font-semibold uppercase text-emerald-700">
              200 OK · {data.durationMs} ms · {data.checkedAt}
            </Text>
            <Text className="text-sm font-mono text-emerald-900">
              {JSON.stringify(data.response, null, 2)}
            </Text>
          </View>
        ) : (
          <Text className="text-sm text-slate-600">
            Tap the button below to send a health check request to the backend.
          </Text>
        )}

        <Button
          label="Send Health Request"
          onPress={() => {
            reset();
            mutate();
          }}
          loading={isPending}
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
