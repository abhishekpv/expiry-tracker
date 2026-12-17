import { Column, Text } from '@expo/ui/jetpack-compose';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';

export interface StatusWidgetProps {
  title: string;
  subtitle: string;
}

const StatusWidgetLayout = (
  props: StatusWidgetProps,
  _environment: WidgetEnvironment
) => {
  'widget';

  return (
    <Column verticalArrangement="center" horizontalAlignment="start">
      <Text style={{ fontSize: 16, fontWeight: 'bold' }}>{props.title}</Text>
      <Text style={{ fontSize: 12 }}>{props.subtitle}</Text>
    </Column>
  );
};

export const StatusWidget = createWidget<StatusWidgetProps>(
  'StatusWidget',
  StatusWidgetLayout,
  {
    title: 'Foundation Ready',
    subtitle: 'Android widget starter',
  }
);
