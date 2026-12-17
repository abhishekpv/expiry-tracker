import { cssInterop } from 'nativewind';
import type { ReactNode } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

cssInterop(SafeAreaView, { className: 'style' });

interface ScreenLayoutProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function ScreenLayout({ title, subtitle, children }: ScreenLayoutProps) {
  return (
    <SafeAreaView
      className="flex-1 bg-slate-50"
      style={{ flex: 1 }}
      edges={['top', 'bottom']}
    >
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 py-6 gap-5"
        showsVerticalScrollIndicator={false}
      >
        <View className="gap-1">
          <Text className="text-2xl font-bold text-slate-900">{title}</Text>
          {subtitle ? (
            <Text className="text-sm text-slate-600">{subtitle}</Text>
          ) : null}
        </View>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}
