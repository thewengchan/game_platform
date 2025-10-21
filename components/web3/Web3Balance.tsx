import React from 'react';
import classNames from 'classnames';
import { useNativeBalance } from '@/hooks/useNativeBalance';

type Web3BalanceProps = {
  className?: string;
  showSymbol?: boolean;
  decimals?: number;
};

/**
 * Display native token balance
 */
export default function Web3Balance({ className, showSymbol = true, decimals = 4 }: Web3BalanceProps) {
  const { balance, isLoading, isRefetching, symbol } = useNativeBalance();

  const formatBalance = (value?: string) => {
    if (!value) return '0.0000';
    const num = parseFloat(value);
    return num.toFixed(decimals);
  };

  if (isLoading) {
    return <div className={classNames('animate-pulse text-gray', className)}>Loading...</div>;
  }

  return (
    <div className={classNames('flex items-center gap-1.5', className)}>
      <span className={classNames('font-ddin', isRefetching && 'opacity-50')}>{formatBalance(balance?.formatted)}</span>
      {showSymbol && <span className="text-sm text-gray">{symbol}</span>}
    </div>
  );
}
