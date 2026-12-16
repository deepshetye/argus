import { View } from 'react-native';
import useConnectionStatus from '../hooks/useConnectionStatus';
import type { ConnectionStatus } from '../services/types';

const STATUS_COLORS: Record<ConnectionStatus, string> = {
  connected: '#16a34a',
  connecting: '#f59e0b',
  disconnected: '#dc2626',
};

export default function ConnectionDot({ size = 10 }: { size?: number }) {
  const status = useConnectionStatus();
  return (
    <View
      accessibilityLabel={`Connection: ${status}`}
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: STATUS_COLORS[status],
      }}
    />
  );
}
