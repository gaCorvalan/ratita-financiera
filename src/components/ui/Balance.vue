<script setup>
import { TrendingUp } from 'lucide-vue-next';
import { useBalance } from '../../composables/useBalance';

const { formattedCurrentBalance, formattedProjectedBalance, balanceTitle } = useBalance();
</script>

<template>
  <section class="mb-8" role="region" aria-labelledby="balance-title">
    <div class="bg-white rounded-2xl shadow-lg border border-ratita-primary/5 p-6 transform hover:shadow-xl transition-all duration-300">
      <h2 id="balance-title" class="text-ratita-text-light text-sm font-medium mb-2">
        {{ balanceTitle }}
      </h2>
      <div class="mb-4">
        <span class="text-4xl font-bold text-ratita-primary tracking-tight">
          {{ formattedCurrentBalance }}
        </span>
      </div>
      <div class="flex items-center space-x-2">
        <TrendingUp class="w-4 h-4 text-ratita-income" />
        <span class="text-ratita-text text-sm">
          Proyectado a fin de mes: 
          <span class="font-semibold text-ratita-text">{{ formattedProjectedBalance }}</span>
        </span>
      </div>
    </div>
  </section>
</template>
