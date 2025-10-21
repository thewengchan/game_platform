import { useWaitForTransaction } from 'wagmi';
import { useNativeBalance } from './useNativeBalance';

type UseTransactionMonitorParams = {
  hash?: `0x${string}`;
  chainId?: number;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
  enabled?: boolean;
};

/**
 * Enhanced transaction monitoring hook that automatically refetches balance
 * after transaction confirmation
 */
export function useTransactionMonitor({ hash, chainId, onSuccess, onError, enabled = true }: UseTransactionMonitorParams) {
  const { refetch: refetchBalance } = useNativeBalance();

  const { isLoading, isSuccess, isError } = useWaitForTransaction({
    hash,
    chainId,
    enabled: enabled && !!hash,
    onSuccess: async () => {
      await refetchBalance();
      onSuccess?.();
    },
    onError: (error) => {
      onError?.(error);
    },
  });

  return {
    isLoading,
    isSuccess,
    isError,
  };
}
