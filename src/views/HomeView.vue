<script setup>
import { ref } from 'vue';
import { Home, CreditCard, Plus, BarChart, Settings, TrendingUp, ShoppingCart, Clapperboard, Coffee, Landmark, ShoppingBag } from 'lucide-vue-next';
import { ChevronRight } from 'lucide-vue-next';
</script>

<template>
  <div class="min-h-full flex flex-col">
        <!-- Header -->
        <header class="bg-white shadow-sm border-b border-ratita-primary/10">
            <div class="px-4 py-4">
                <div class="flex items-center justify-center space-x-3">
                    <!-- Logo Ratita -->
                    <div class="w-8 h-8 bg-ratita-primary rounded-full flex items-center justify-center transform hover:scale-105 transition-transform duration-200">
                        <svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1L13.5 2.5L16.17 5.17C15.24 5.06 14.32 5 13.4 5C10.2 5 7.13 5.64 4.5 6.83C4.19 6.96 4 7.27 4 7.61V9H6V19C6 20.1 6.9 21 8 21H16C17.1 21 18 20.1 18 19V9H21ZM8 19V11H16V19H8Z"/>
                        </svg>
                    </div>
                    <h1 class="text-xl font-semibold text-ratita-primary tracking-tight">
                        Ratita Financiera
                    </h1>
                </div>
            </div>
        </header>

        <!-- Main Content -->
        <main class="flex-1 px-4 py-6 pb-24">
            <!-- Balance Widget -->
            <section class="mb-8" role="region" aria-labelledby="balance-title">
                <div class="bg-white rounded-2xl shadow-lg border border-ratita-primary/5 p-6 transform hover:shadow-xl transition-all duration-300">
                    <h2 id="balance-title" class="text-ratita-text-light text-sm font-medium mb-2">
                        Balance de Junio
                    </h2>
                    <div class="mb-4">
                        <span class="text-4xl font-bold text-ratita-primary tracking-tight">
                            $45.120,50
                        </span>
                    </div>
                    <div class="flex items-center space-x-2">
                        <TrendingUp class="w-4 h-4 text-ratita-income" />
                        <span class="text-ratita-text text-sm">
                            Proyectado a fin de mes: 
                            <span class="font-semibold text-ratita-text">$38.450,00</span>
                        </span>
                    </div>
                </div>
            </section>

            <!-- Movimientos Recientes -->
            <section role="region" aria-labelledby="movements-title">
                <h2 id="movements-title" class="text-lg font-semibold text-ratita-primary mb-4">
                    Movimientos Recientes
                </h2>
                
                <ul class="space-y-3" role="list">
                    <!-- Supermercado COTO -->
                    <li class="bg-white rounded-xl p-4 shadow-sm border border-ratita-primary/5 hover:shadow-md transition-all duration-200">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center space-x-3">
                                <div class="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                                    <ShoppingCart class="w-5 h-5 text-blue-600" />
                                </div>
                                <div>
                                    <p class="font-medium text-ratita-text">Supermercado COTO</p>
                                    <p class="text-sm text-ratita-text-light">Hoy · Visa Santander</p>
                                </div>
                            </div>
                            <span class="font-semibold text-ratita-expense">-$18.450,20</span>
                        </div>
                    </li>

                    <!-- Netflix -->
                    <li class="bg-white rounded-xl p-4 shadow-sm border border-ratita-primary/5 hover:shadow-md transition-all duration-200">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center space-x-3">
                                <div class="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center">
                                    <Clapperboard class="w-5 h-5 text-red-600" />
                                </div>
                                <div>
                                    <p class="font-medium text-ratita-text">Netflix</p>
                                    <p class="text-sm text-ratita-text-light">Ayer · Débito automático</p>
                                </div>
                            </div>
                            <span class="font-semibold text-ratita-expense">-$3.500,00</span>
                        </div>
                    </li>

                    <!-- Café -->
                    <li class="bg-white rounded-xl p-4 shadow-sm border border-ratita-primary/5 hover:shadow-md transition-all duration-200">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center space-x-3">
                                <div class="w-10 h-10 bg-amber-50 rounded-full flex items-center justify-center">
                                    <Coffee class="w-5 h-5 text-amber-600" />
                                </div>
                                <div>
                                    <p class="font-medium text-ratita-text">Café en Le Pain Quotidien</p>
                                    <p class="text-sm text-ratita-text-light">2 jun · Mastercard</p>
                                </div>
                            </div>
                            <span class="font-semibold text-ratita-expense">-$1.800,00</span>
                        </div>
                    </li>

                    <!-- Sueldo -->
                    <li class="bg-white rounded-xl p-4 shadow-sm border border-ratita-primary/5 hover:shadow-md transition-all duration-200">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center space-x-3">
                                <div class="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center">
                                    <Landmark class="w-5 h-5 text-green-600" />
                                </div>
                                <div>
                                    <p class="font-medium text-ratita-text">Sueldo</p>
                                    <p class="text-sm text-ratita-text-light">1 jun · Transferencia</p>
                                </div>
                            </div>
                            <span class="font-semibold text-ratita-income">+$150.000,00</span>
                        </div>
                    </li>

                    <!-- Zapatillas -->
                    <li class="bg-white rounded-xl p-4 shadow-sm border border-ratita-primary/5 hover:shadow-md transition-all duration-200">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center space-x-3">
                                <div class="w-10 h-10 bg-purple-50 rounded-full flex items-center justify-center">
                                    <ShoppingBag class="w-5 h-5 text-purple-600" />
                                </div>
                                <div>
                                    <p class="font-medium text-ratita-text">Zapatillas</p>
                                    <p class="text-sm text-ratita-text-light">31 may · Visa Santander</p>
                                </div>
                            </div>
                            <span class="font-semibold text-ratita-expense">-$45.000,00</span>
                        </div>
                    </li>
                </ul>
            </section>
        </main>
    </div>
</template>
