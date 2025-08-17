import { ref, computed } from 'vue';
import type { Movement } from '@/types/movement';

export function useMovements() {
  const movements = ref<Movement[]>([
    {
      id: '1',
      title: 'Supermercado COTO',
      date: 'Hoy',
      paymentMethod: 'Visa Santander',
      amount: -18450.20,
      type: 'expense',
      category: 'Supermercado',
      icon: 'ShoppingCart',
      iconColor: 'text-blue-600',
      iconBgColor: 'bg-blue-50'
    },
    {
      id: '2',
      title: 'Netflix',
      date: 'Ayer',
      paymentMethod: 'Débito automático',
      amount: -3500.00,
      type: 'expense',
      category: 'Entretenimiento',
      icon: 'Clapperboard',
      iconColor: 'text-red-600',
      iconBgColor: 'bg-red-50'
    },
    {
      id: '3',
      title: 'Café en Le Pain Quotidien',
      date: '2 jun',
      paymentMethod: 'Mastercard',
      amount: -1800.00,
      type: 'expense',
      category: 'Café',
      icon: 'Coffee',
      iconColor: 'text-amber-600',
      iconBgColor: 'bg-amber-50'
    },
    {
      id: '4',
      title: 'Sueldo',
      date: '1 jun',
      paymentMethod: 'Transferencia',
      amount: 150000.00,
      type: 'income',
      category: 'Trabajo',
      icon: 'Landmark',
      iconColor: 'text-green-600',
      iconBgColor: 'bg-green-50'
    },
    {
      id: '5',
      title: 'Zapatillas',
      date: '31 may',
      paymentMethod: 'Visa Santander',
      amount: -45000.00,
      type: 'expense',
      category: 'Ropa',
      icon: 'ShoppingBag',
      iconColor: 'text-purple-600',
      iconBgColor: 'bg-purple-50'
    }
  ]);

  const formatAmount = (amount: number): string => {
    const sign = amount >= 0 ? '+' : '';
    return `${sign}$${amount.toLocaleString('es-AR', { 
      minimumFractionDigits: 2, 
      maximumFractionDigits: 2 
    })}`;
  };

  const getAmountClass = (movement: Movement): string => {
    return movement.type === 'income' ? 'text-ratita-income' : 'text-ratita-expense';
  };

  const recentMovements = computed(() => movements.value);

  return {
    movements,
    recentMovements,
    formatAmount,
    getAmountClass
  };
}
