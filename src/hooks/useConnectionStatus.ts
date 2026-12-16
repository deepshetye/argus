import { useEffect, useState } from 'react';
import { socketService } from '../services/socketService';

export function useConnectionStatus() {
  const [status, setStatus] = useState(socketService.getStatus());
  useEffect(() => socketService.onStatusChange(setStatus), []);
  return status;
}

export default useConnectionStatus;
