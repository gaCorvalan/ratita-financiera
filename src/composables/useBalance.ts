import { ref, computed } from 'vue';
import type { Balance } from '../types/balance';

export function useBalance() {
  const balance = ref<Balance>({
    month: 'Junio',
    currentBalance: 45120.50,
    projectedBalance: 38450.00,
    currency: '$'
  });

  const formattedCurrentBalance = computed(() => {
    return `${balance.value.currency}${balance.value.currentBalance.toLocaleString('es-AR', { 
      minimumFractionDigits: 2, 
      maximumFractionDigits: 2 
    })}`;
  });

  const formattedProjectedBalance = computed(() => {
    return `${balance.value.currency}${balance.value.projectedBalance.toLocaleString('es-AR', { 
      minimumFractionDigits: 2, 
      maximumFractionDigits: 2 
    })}`;
  });

  const balanceTitle = computed(() => {
    return `Balance de ${balance.value.month}`;
  });

  return {
    balance,
    formattedCurrentBalance,
    formattedProjectedBalance,
    balanceTitle
  };
}
