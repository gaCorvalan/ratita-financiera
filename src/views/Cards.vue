<script setup>
import { ref } from 'vue';
import { 
    CalendarClock, 
    CalendarX, 
    ShoppingCart, 
    Fuel, 
    UtensilsCrossed, 
    Cross, 
    Clapperboard 
} from 'lucide-vue-next';

const activeCard = ref('visa-santander');

const cards = ref([
  {
    id: 'visa-santander',
    bank: 'Banco Santander',
    brand: 'Visa',
    last4: '4589',
    style: 'visa',
  },
  {
    id: 'master-bbva',
    bank: 'Banco BBVA',
    brand: 'Mastercard',
    last4: '7823',
    style: 'mastercard',
  },
  {
    id: 'amex-plat',
    bank: 'American Express',
    brand: 'Platinum',
    last4: '1009',
    style: 'amex',
  },
]);

const transactions = ref([
    {
        id: 1, 
        icon: Clapperboard, 
        category: 'Netflix', 
        date: '18 jun', 
        card: 'Visa Santander ****4589', 
        amount: -3500.00, 
        iconBg: 'bg-red-50', 
        iconColor: 'text-red-600'
    },
    {
        id: 2, 
        icon: ShoppingCart, 
        category: 'Supermercado Disco', 
        date: '17 jun', 
        card: 'Visa Santander ****4589', 
        amount: -24750.00, 
        iconBg: 'bg-blue-50', 
        iconColor: 'text-blue-600'
    },
    {
        id: 3, 
        icon: Fuel, 
        category: 'Shell Estación', 
        date: '15 jun', 
        card: 'Visa Santander ****4589', 
        amount: -15200.00, 
        iconBg: 'bg-green-50', 
        iconColor: 'text-green-600'
    },
    {
        id: 4, 
        icon: UtensilsCrossed, 
        category: 'Parrilla Don Carlos', 
        date: '14 jun', 
        card: 'Visa Santander ****4589', 
        amount: -8900.00, 
        iconBg: 'bg-amber-50', 
        iconColor: 'text-amber-600'
    },
    {
        id: 5, 
        icon: Cross, 
        category: 'Farmacity', 
        date: '12 jun', 
        card: 'Visa Santander ****4589', 
        amount: -2450.00, 
        iconBg: 'bg-purple-50', 
        iconColor: 'text-purple-600'
    },
]);

const formatCurrency = (value) => {
  return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(value);
};

</script>

<template>
  <main class="flex-1 px-4 py-6 pb-24 bg-ratita-bg">
    <!-- Summary Widget -->
    <section class="mb-8 animate-fade-in" role="region" aria-labelledby="summary-title">
        <div class="bg-white rounded-2xl shadow-lg border border-ratita-primary/5 p-6 hover:shadow-xl transition-all duration-300">
            <h2 id="summary-title" class="text-ratita-text-light text-sm font-medium mb-2">
                Gasto Total del Mes
            </h2>
            <div class="mb-4">
                <span class="text-4xl font-bold text-ratita-primary tracking-tight">
                    $124.850,00
                </span>
            </div>
            <div class="flex items-center space-x-2">
                <CalendarClock class="w-4 h-4 text-ratita-expense" />
                <span class="text-ratita-text text-sm">
                    Total a Pagar en Próximos Vencimientos: 
                    <span class="font-semibold text-ratita-expense">$89.320,50</span>
                </span>
            </div>
        </div>
    </section>

    <!-- Cards Carousel -->
    <section class="mb-8 animate-slide-in" role="region" aria-labelledby="cards-title">
      <h2 id="cards-title" class="text-lg font-semibold text-ratita-primary mb-4">Tus Tarjetas</h2>
      <div class="card-carousel flex space-x-4 overflow-x-auto pb-4">
        <div v-for="card in cards" :key="card.id" class="card-item" @click="activeCard = card.id">
          <div 
            class="credit-card w-80 h-48 rounded-2xl p-6 text-white relative transition-all duration-300 cursor-pointer"
            :class="[card.style, { 'active': activeCard === card.id }]"
          >
            <div class="flex justify-between items-start mb-8">
              <div>
                <p class="text-white/80 text-sm font-medium">{{ card.bank }}</p>
                <p class="text-white text-lg font-semibold">{{ card.brand }}</p>
              </div>
              <div v-if="card.brand === 'Visa'" class="w-12 h-8 bg-white/20 rounded flex items-center justify-center">
                <span class="text-xs font-bold">VISA</span>
              </div>
              <div v-if="card.brand === 'Mastercard'" class="flex space-x-1">
                <div class="w-4 h-4 bg-red-500 rounded-full"></div>
                <div class="w-4 h-4 bg-yellow-400 rounded-full -ml-2"></div>
              </div>
              <div v-if="card.brand === 'Platinum'" class="w-12 h-8 bg-white/20 rounded flex items-center justify-center">
                <span class="text-xs font-bold">AMEX</span>
              </div>
            </div>
            <div class="absolute bottom-6 left-6 right-6">
              <p class="text-white/80 text-sm mb-1">Número de tarjeta</p>
              <p class="text-white text-xl font-mono tracking-wider">**** **** **** {{ card.last4 }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contextual Content for Selected Card -->
    <section class="animate-fade-in" style="animation-delay: 0.2s;" role="region" aria-labelledby="card-details-title">
        <!-- Key Dates Panel -->
        <div class="flex space-x-3 mb-6">
            <div class="flex-1 bg-blue-50 border border-blue-200 rounded-xl p-4">
                <div class="flex items-center space-x-2 mb-1">
                    <CalendarX class="w-4 h-4 text-blue-600" />
                    <span class="text-blue-800 text-xs font-medium uppercase tracking-wide">Próximo Cierre</span>
                </div>
                <p class="text-blue-900 font-semibold">25 jun</p>
            </div>
            <div class="flex-1 bg-red-50 border border-red-200 rounded-xl p-4">
                <div class="flex items-center space-x-2 mb-1">
                    <CalendarClock class="w-4 h-4 text-red-600" />
                    <span class="text-red-800 text-xs font-medium uppercase tracking-wide">Próximo Vencimiento</span>
                </div>
                <p class="text-red-900 font-semibold">04 jul</p>
            </div>
        </div>

        <!-- Card Transactions -->
        <div>
            <h3 id="card-details-title" class="text-lg font-semibold text-ratita-primary mb-4 flex items-center space-x-2">
                <span>Consumos de la {{ cards.find(c => c.id === activeCard)?.brand }}</span>
                <div class="w-2 h-2 bg-blue-600 rounded-full animate-pulse-gentle"></div>
            </h3>
            <ul class="space-y-3" role="list">
                <li v-for="tx in transactions" :key="tx.id" class="transaction-item bg-white rounded-xl p-4 shadow-sm border border-ratita-primary/5 transition-all duration-200">
                    <div class="flex items-center justify-between">
                        <div class="flex items-center space-x-3">
                            <div class="w-10 h-10 rounded-full flex items-center justify-center" :class="tx.iconBg">
                                <component :is="tx.icon" class="w-5 h-5" :class="tx.iconColor" />
                            </div>
                            <div>
                                <p class="font-medium text-ratita-text">{{ tx.category }}</p>
                                <p class="text-sm text-ratita-text-light">{{ tx.date }} · {{ tx.card }}</p>
                            </div>
                        </div>
                        <span class="font-semibold text-ratita-expense">{{ formatCurrency(tx.amount) }}</span>
                    </div>
                </li>
            </ul>
        </div>
    </section>
  </main>
</template>

<style scoped>
.card-carousel {
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    -ms-overflow-style: none;
}
.card-carousel::-webkit-scrollbar {
    display: none;
}
.card-item {
    scroll-snap-align: center;
    flex-shrink: 0;
}
.credit-card {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    position: relative;
    overflow: hidden;
}
.credit-card::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -50%;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
    transform: rotate(45deg);
}
.credit-card.visa {
    background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
}
.credit-card.mastercard {
    background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
}
.credit-card.amex {
    background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
}
.credit-card.active {
    transform: scale(1.05);
    box-shadow: 0 20px 40px rgba(92, 64, 51, 0.3);
    border: 2px solid var(--color-ratita-accent);
}
.transaction-item:hover {
    transform: translateX(4px);
    background-color: #f9fafb;
}
</style>