<script setup>
import { ShoppingCart, Clapperboard, Coffee, Landmark, ShoppingBag } from 'lucide-vue-next';
import { useMovements } from '../../composables/useMovements';

const { recentMovements, formatAmount, getAmountClass } = useMovements();

// Mapeo de íconos string a componentes
const iconComponents = {
  ShoppingCart,
  Clapperboard,
  Coffee,
  Landmark,
  ShoppingBag
};

const getIconComponent = (iconName) => {
  return iconComponents[iconName] || ShoppingCart;
};
</script>

<template>
  <section role="region" aria-labelledby="movements-title">
    <h2 id="movements-title" class="text-lg font-semibold text-ratita-primary mb-4">
      Movimientos Recientes
    </h2>
    
    <ul class="space-y-3" role="list">
      <li 
        v-for="movement in recentMovements" 
        :key="movement.id"
        class="bg-white rounded-xl p-4 shadow-sm border border-ratita-primary/5 hover:shadow-md transition-all duration-200"
      >
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-3">
            <div :class="['w-10 h-10 rounded-full flex items-center justify-center', movement.iconBgColor]">
              <component 
                :is="getIconComponent(movement.icon)" 
                :class="['w-5 h-5', movement.iconColor]" 
              />
            </div>
            <div>
              <p class="font-medium text-ratita-text">{{ movement.title }}</p>
              <p class="text-sm text-ratita-text-light">{{ movement.date }} · {{ movement.paymentMethod }}</p>
            </div>
          </div>
          <span :class="['font-semibold', getAmountClass(movement)]">
            {{ formatAmount(movement.amount) }}
          </span>
        </div>
      </li>
    </ul>
  </section>
</template>
