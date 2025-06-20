<script setup>
import { ref } from 'vue';
import {
  X, ShoppingCart, UtensilsCrossed, Fuel, Shirt, Popcorn, Home, ChevronDown, Calendar
} from 'lucide-vue-next';

// Lógica para cerrar el modal (se puede conectar a Vue Router o a un emit)
const emit = defineEmits(['close']);

// Estado reactivo del formulario
const amount = ref('');
const description = ref('');
const selectedAccount = ref('visa-santander');
const date = ref(new Date().toISOString().slice(0, 10)); // Default a hoy
const isInstallments = ref(false);
const selectedInstallments = ref(null);

// Datos para el formulario
const categories = ref([
  { id: 'supermercado', name: 'Supermercado', icon: ShoppingCart },
  { id: 'restaurante', name: 'Restaurante', icon: UtensilsCrossed },
  { id: 'transporte', name: 'Transporte', icon: Fuel },
  { id: 'ropa', name: 'Ropa', icon: Shirt },
  { id: 'ocio', name: 'Ocio', icon: Popcorn },
  { id: 'hogar', name: 'Hogar', icon: Home },
]);
const selectedCategory = ref(categories.value[0].id);

const accounts = ref([
  { id: 'visa-santander', name: 'Visa Santander' },
  { id: 'caja-ahorro', name: 'Caja de Ahorro' },
  { id: 'efectivo', name: 'Efectivo' },
  { id: 'mastercard-bbva', name: 'Mastercard BBVA' },
]);

const installmentOptions = [3, 6, 9, 12, 18];

// Funciones
function selectCategory(categoryId) {
  selectedCategory.value = categoryId;
}

function selectInstallment(option) {
  selectedInstallments.value = option;
}

function handleSubmit() {
  const expenseData = {
    amount: parseFloat(amount.value.replace(',', '.')) || 0,
    description: description.value,
    categoryId: selectedCategory.value,
    accountId: selectedAccount.value,
    date: date.value,
    isInstallments: isInstallments.value,
    installments: selectedInstallments.value,
  };
  console.log('Gasto a guardar:', expenseData);
  // Aquí se llamaría al composable para guardar el gasto
  // Por ahora, cerramos el modal
  emit('close');
}
</script>

<template>
  <!-- Modal Overlay -->
  <div class="fixed inset-0 bg-black bg-opacity-50 z-40"></div>
  
  <!-- Modal Container -->
  <div class="fixed inset-0 z-50 flex items-end">
      <div class="w-full bg-white rounded-t-3xl shadow-2xl animate-slide-up max-h-[95vh] overflow-y-auto">
          
          <!-- Header -->
          <header class="sticky top-0 bg-white border-b border-ratita-border z-10">
              <div class="flex items-center justify-between px-4 py-4">
                  <button @click="emit('close')" class="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200" aria-label="Cancelar">
                      <X class="w-6 h-6 text-ratita-text" />
                  </button>
                  <h1 class="text-lg font-semibold text-ratita-primary">Añadir Gasto</h1>
                  <div class="w-10"></div> <!-- Spacer for centering -->
              </div>
          </header>

          <!-- Form Content -->
          <form @submit.prevent="handleSubmit" class="px-4 py-6 pb-32 space-y-8">
              
              <!-- Amount Input (Protagonista) -->
              <section class="text-center animate-fade-in">
                  <label for="amount" class="block text-sm font-medium text-ratita-text-light mb-4">
                      ¿Cuánto gastaste?
                  </label>
                  <div class="relative">
                      <span class="absolute left-0 top-0 text-6xl font-light text-ratita-text-light">$</span>
                      <input 
                          v-model="amount"
                          type="text" 
                          id="amount"
                          class="amount-input w-full text-6xl font-light text-ratita-primary bg-transparent border-0 border-b-2 border-ratita-border text-center pl-12 pb-2 focus:border-ratita-primary transition-colors duration-200"
                          placeholder="0,00"
                          inputmode="decimal"
                          autocomplete="off"
                      >
                  </div>
              </section>

              <!-- Description Input -->
              <section class="animate-fade-in" style="animation-delay: 0.1s;">
                  <label for="description" class="block text-sm font-medium text-ratita-text mb-3">
                      ¿En qué gastaste?
                  </label>
                  <input 
                      v-model="description"
                      type="text" 
                      id="description"
                      class="w-full px-4 py-3 bg-gray-50 border border-ratita-border rounded-xl text-ratita-text placeholder-ratita-text-light focus:outline-none focus:ring-2 focus:ring-ratita-primary focus:border-transparent transition-all duration-200"
                      placeholder="Ej: Almuerzo, Supermercado, Nafta..."
                  >
              </section>

              <!-- Category Selector -->
              <section class="animate-fade-in" style="animation-delay: 0.2s;">
                  <label class="block text-sm font-medium text-ratita-text mb-4">
                      Categoría
                  </label>
                  <div class="grid grid-cols-4 gap-3">
                      <button 
                          v-for="category in categories" 
                          :key="category.id"
                          @click="selectCategory(category.id)"
                          type="button" 
                          class="category-chip flex flex-col items-center p-2 bg-gray-50 rounded-xl border transition-all duration-200"
                          :class="selectedCategory === category.id ? 'selected border-ratita-primary' : 'border-ratita-border'"
                      >
                          <component :is="category.icon" class="w-4 h-4 mb-2" />
                          <span class="text-xs font-medium">{{ category.name }}</span>
                      </button>
                  </div>
              </section>

              <!-- Separator -->
              <div class="border-t border-ratita-border animate-fade-in" style="animation-delay: 0.3s;"></div>

              <!-- More Details Section -->
              <section class="space-y-6 animate-fade-in" style="animation-delay: 0.4s;">
                  <h3 class="text-sm font-medium text-ratita-text-light">Más detalles</h3>
                  
                  <!-- Account/Card Selector -->
                  <div>
                      <label for="account" class="block text-sm font-medium text-ratita-text mb-3">
                          Cuenta/Tarjeta
                      </label>
                      <div class="relative">
                          <select 
                              v-model="selectedAccount"
                              id="account"
                              class="w-full px-4 py-3 bg-gray-50 border border-ratita-border rounded-xl text-ratita-text appearance-none focus:outline-none focus:ring-2 focus:ring-ratita-primary focus:border-transparent transition-all duration-200"
                          >
                              <option v-for="account in accounts" :key="account.id" :value="account.id">{{ account.name }}</option>
                          </select>
                          <ChevronDown class="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-ratita-text-light pointer-events-none" />
                      </div>
                  </div>

                  <!-- Date Selector -->
                  <div>
                      <label for="date" class="block text-sm font-medium text-ratita-text mb-3">
                          Fecha
                      </label>
                      <div class="relative">
                          <input 
                              v-model="date"
                              type="date" 
                              id="date"
                              class="w-full px-4 py-3 bg-gray-50 border border-ratita-border rounded-xl text-ratita-text focus:outline-none focus:ring-2 focus:ring-ratita-primary focus:border-transparent transition-all duration-200"
                          >
                          <Calendar class="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-ratita-text-light pointer-events-none" />
                      </div>
                  </div>
              </section>

              <!-- Installments Section -->
              <section class="animate-fade-in" style="animation-delay: 0.5s;">
                  <div class="flex items-center justify-between mb-4">
                      <label for="installments-toggle" class="text-sm font-medium text-ratita-text">
                          ¿Es en cuotas?
                      </label>
                      <div class="relative">
                          <input v-model="isInstallments" type="checkbox" id="installments-toggle" class="sr-only" />
                          <label 
                              for="installments-toggle" 
                              class="block w-12 h-6 rounded-full cursor-pointer transition-colors duration-200 relative"
                              :class="isInstallments ? 'bg-ratita-primary' : 'bg-gray-300'"
                          >
                              <span class="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 transform" :class="{ 'translate-x-6': isInstallments }"></span>
                          </label>
                      </div>
                  </div>
                  
                  <!-- Installments Options (conditionally rendered) -->
                  <div v-if="isInstallments" class="installments-section opacity-100 max-h-[200px]">
                      <label class="block text-sm font-medium text-ratita-text mb-3">
                          Cantidad de cuotas
                      </label>
                      <div class="grid grid-cols-5 gap-2">
                          <button 
                              v-for="option in installmentOptions" 
                              :key="option"
                              @click="selectInstallment(option)"
                              type="button" 
                              class="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                              :class="selectedInstallments === option ? 'bg-ratita-primary border-ratita-primary text-white' : 'bg-gray-50 border border-ratita-border text-ratita-text hover:bg-ratita-primary hover:text-white'"
                          >
                              {{ option }}
                          </button>
                      </div>
                  </div>
              </section>
          </form>

          <!-- Fixed Save Button -->
          <div class="fixed bottom-0 left-0 right-0 bg-white border-t border-ratita-border p-4">
              <button 
                  @click="handleSubmit"
                  type="submit"
                  class="floating-button w-full bg-ratita-primary text-white py-4 rounded-2xl font-semibold text-lg transition-all duration-200 hover:bg-ratita-accent"
              >
                  Guardar Gasto
              </button>
          </div>
      </div>
  </div>
</template>