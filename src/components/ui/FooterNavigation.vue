<script setup>
import { Home, CreditCard, Plus, AreaChart, Settings } from 'lucide-vue-next';

const emit = defineEmits(['openAddExpense']);

const handleAddClick = () => {
  emit('openAddExpense');
};
</script>

<template>
  <nav class="fixed bottom-0 left-0 right-0 bg-white border-t border-ratita-primary/10 shadow-lg z-40" role="navigation" aria-label="Navegación principal">
    <div class="flex items-center justify-around max-w-screen-sm mx-auto">
      <!-- Inicio -->
      <router-link to="/" class="flex flex-col items-center justify-center w-full h-16 text-ratita-text-light hover:bg-ratita-primary/5 transition-colors duration-200">
        <Home class="w-6 h-6 mb-1" />
        <span class="text-xs font-medium">Inicio</span>
      </router-link>

      <!-- Tarjetas -->
      <router-link to="/cards" class="flex flex-col items-center justify-center w-full h-16 text-ratita-text-light hover:bg-ratita-primary/5 transition-colors duration-200">
        <CreditCard class="w-6 h-6 mb-1" />
        <span class="text-xs">Tarjetas</span>
      </router-link>

      <!-- Agregar (Destacado) -->
      <div class="w-full flex justify-center">
        <button @click="handleAddClick" class="flex items-center justify-center w-16 h-16 bg-ratita-primary rounded-full shadow-lg transform hover:scale-110 hover:shadow-xl transition-all duration-200 -mt-6">
          <Plus class="w-8 h-8 text-white" />
        </button>
      </div>

      <!-- Análisis -->
      <router-link to="/analysis" class="flex flex-col items-center justify-center w-full h-16 text-ratita-text-light hover:bg-ratita-primary/5 transition-colors duration-200">
        <AreaChart class="w-6 h-6 mb-1" />
        <span class="text-xs text-ratita-text-light">Futuro</span>
      </router-link>

      <!-- Ajustes -->
      <router-link to="/settings" class="flex flex-col items-center justify-center w-full h-16 text-ratita-text-light hover:bg-ratita-primary/5 transition-colors duration-200">
        <Settings class="w-6 h-6 mb-1" />
        <span class="text-xs">Ajustes</span>
      </router-link>
    </div>
  </nav>
</template>

<style scoped>
.router-link-exact-active {
  color: hsl(var(--ratita-primary));
}

.router-link-exact-active:not(.no-bg) {
    background-color: hsl(var(--ratita-primary) / 0.05);
}
</style>