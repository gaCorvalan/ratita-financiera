<script setup>
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import AppHeader from './components/layout/AppHeader.vue';
import FooterNavigation from './components/ui/FooterNavigation.vue';
import AddExpense from './views/AddExpense.vue';

const isAddExpenseModalOpen = ref(false);
const showFooter = ref(true);
const route = useRoute();

const openAddExpenseModal = () => {
  isAddExpenseModalOpen.value = true;
};

const closeAddExpenseModal = () => {
  isAddExpenseModalOpen.value = false;
};

// Ocultar el footer en vistas específicas si es necesario en el futuro
watch(() => route.path, (newPath) => {
  // Por ahora, el footer se muestra en todas las rutas principales.
  // Ejemplo para ocultarlo: showFooter.value = !['/login', '/register'].includes(newPath);
}, { immediate: true });

</script>

<template>
  <div class="font-sans bg-ratita-light-bg text-ratita-text-primary min-h-screen">
    <AppHeader />
    
    <main class="pb-24 max-w-screen-sm mx-auto">
      <router-view />
    </main>

    <AddExpense v-if="isAddExpenseModalOpen" @close="closeAddExpenseModal" />

    <FooterNavigation v-if="showFooter && !isAddExpenseModalOpen" @openAddExpense="openAddExpenseModal" />
  </div>
</template>
