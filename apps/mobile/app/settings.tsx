import { useRouter } from 'expo-router';
import { Text, View } from 'react-native';

import { Button } from '../src/components/Button';
import { ScreenLayout } from '../src/components/ScreenLayout';
import { env } from '../src/utils/env';

export default function SettingsScreen() {
  const router = useRouter();

  return (
    <ScreenLayout
      title="Settings"
      subtitle="Environment and application configuration overview."
    >
      <View className="rounded-2xl border border-slate-200 bg-white p-4 gap-2">
        <Text className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          API Endpoint
        </Text>
        <Text className="text-sm font-mono text-slate-800">{env.apiUrl}</Text>
      </View>

      <View className="rounded-2xl border border-slate-200 bg-white p-4 gap-2">
        <Text className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Secure Storage
        </Text>
        <Text className="text-sm text-slate-600">
          Expo SecureStore is configured for encrypted device-local values.
        </Text>
      </View>

      <Button
        label="Back to Home"
        variant="secondary"
        onPress={() => router.back()}
      />
    </ScreenLayout>
  );
}
