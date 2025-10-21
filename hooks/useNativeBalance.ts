import { useBalance, useAccount, useNetwork } from 'wagmi';

export function useNativeBalance() {
  const { address } = useAccount();
  const { chain } = useNetwork();

  const {
    data: balance,
    isLoading,
    refetch,
    isRefetching,
  } = useBalance({
    address,
    enabled: !!address,
    watch: true,
  });

  return {
    balance,
    isLoading,
    isRefetching,
    refetch,
    symbol: balance?.symbol ?? chain?.nativeCurrency?.symbol ?? 'ETH',
    formatted: balance?.formatted,
    value: balance?.value,
  };
}
