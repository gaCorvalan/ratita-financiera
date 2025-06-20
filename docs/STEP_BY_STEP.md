# Plan de Desarrollo MVP: Ratita Financiera - Paso a Paso

**Versión:** 1.1 (MVP sin autenticación, con Radix-Vue)
**Fecha:** 2025-06-20

Este documento detalla las fases y pasos para el desarrollo del Producto Mínimo Viable (MVP) de Ratita Financiera, basado en el [PRODUCT_DEFINITIONS.md](cci:7://file:///Users/gachi/development/ratita-financiera/docs/PRODUCT_DEFINITIONS.md:0:0-0:0), [MARKET_ANALYSIS.md](cci:7://file:///Users/gachi/development/ratita-financiera/docs/MARKET_ANALYSIS.md:0:0-0:0) y las reglas de arquitectura establecidas.

---

## Principios Guía:

*   **Reglas de Codificación:** Se seguirán estrictamente las 9 reglas definidas (componentización, composables, tipos centralizados, Clean Architecture, etc.).
*   **MVP Enfocado:** Priorizar las funcionalidades clave que resuelven el problema principal del usuario ("la bola de nieve de las cuotas") y validan la propuesta de valor: claridad financiera a futuro.
*   **Iterativo y Modular:** Cada fase construye sobre la anterior, permitiendo entregas incrementales y pruebas continuas.
*   **Simplicidad del MVP:** Se omite la gestión de usuarios y autenticación para esta primera versión.

---

## Fases de Desarrollo del MVP:

### Fase 0: Configuración Inicial y Cimientos del Proyecto

**Objetivo:** Establecer la estructura base del proyecto, herramientas y tipos de datos fundamentales.

1.  **Estructura del Proyecto (Frontend Vue.js):**
    *   Crear directorios: `/src/components` (componentes UI reutilizables y wrappers de Radix), `/src/composables` (lógica de negocio), `/src/views` (pantallas principales), `/src/types` (definiciones TypeScript), `/src/router` (configuración de Vue Router), `/src/store` (módulos de Pinia), `/src/assets` (imágenes, fuentes, etc.), `/src/layouts` (plantillas de página, ej. `DefaultLayout.vue` con footer de navegación).
2.  **Configuración de Herramientas (Frontend):**
    *   (Nota: Todas las instalaciones de paquetes se realizarán utilizando `pnpm` como gestor de paquetes).
    *   Instalar y configurar Vue Router para la navegación.
    *   Configurar Pinia para el manejo de estado global.
    *   Instalar y configurar `radix-vue` como librería de componentes UI base.
    *   Configurar los colores definidos (YA ESTA INSTALADO) (#5C4033 Ratita, #F2E8DD Beige) para estilizar los componentes de `radix-vue` y otros elementos. Ej: 
        ```
        // en style.css
        @theme {
        --color-primary: #5C4033;
        --color-secondary: #F2E8DD;
        }
        ```
3.  **Definición de Tipos Centralizados (Core - `/src/types`):**
    *   Basado en el "Modelo de Datos Simplificado" del PDD:
        *   `Account.ts` (incluyendo `AccountType` enum: 'cash', 'bank', 'credit_card')
        *   `Transaction.ts` (incluyendo `InstallmentDetails.ts` si es necesario)
        *   `Category.ts`
        *   `RecurringFlow.ts` (incluyendo `FlowType` enum: 'income', 'subscription'; `Frequency` enum: 'monthly')
    *   (Nota: `User.ts` se omite para este MVP sin autenticación).
4.  **Componentes UI Reutilizables (Sobre Radix-Vue - `/src/components/ui`):**
    *   Identificar los primitivos de `radix-vue` que se usarán (ej. Dialog para modales, Select, Input, Button).
    *   Crear componentes wrapper estilizados con Tailwind CSS si es necesario para encapsular estilos comunes y asegurar consistencia (ej. `AppButton.vue`, `AppModal.vue`, `AppInput.vue`).
    *   Componentes de layout: `Navbar.vue` (para el header simple con logo), `FooterNavigation.vue` (para la barra de navegación principal con 5 iconos).
5.  **Estructura del Proyecto (Backend FastAPI):**
    *   Definir estructura de directorios (ej. `/app/api`, `/app/core`, `/app/models`, `/app/schemas`, `/app/crud`).
    *   Configurar conexión a base de datos PostgreSQL.
    *   Definir modelos Pydantic (schemas) basados en los tipos TypeScript (sin `user_id`).
    *   Definir modelos SQLAlchemy (si se usa) para las tablas: `Account`, `Transaction`, `Category`, `RecurringFlow` (sin referencias a `User`).

### Fase 1: Gestión de Cuentas y Tarjetas (Sección "Ajustes")

**Objetivo:** Permitir al usuario agregar, editar y visualizar sus cuentas bancarias, efectivo y tarjetas de crédito.

1.  **Backend (FastAPI):**
    *   Endpoints para `Account` (sin `user_id` en MVP):
        *   `POST /accounts`
        *   `GET /accounts`
        *   `GET /accounts/{account_id}`
        *   `PUT /accounts/{account_id}`
        *   `DELETE /accounts/{account_id}`
    *   Validaciones para `closing_day` y `due_day` para tarjetas.
2.  **Frontend (Vue.js):**
    *   **Vistas (`/src/views/settings`):**
        *   `SettingsAccountsView.vue` (para listar y gestionar cuentas)
    *   **Composables (`/src/composables`):**
        *   `useAccounts.ts`:
            *   Estado reactivo para la lista de cuentas.
            *   Funciones CRUD: `fetchAccounts()`, `addAccount()`, `updateAccount()`, `deleteAccount()`.
            *   Integración con Pinia (`accountsStore.ts`) si se necesita acceso global frecuente.
    *   **Componentes (`/src/components/accounts`):**
        *   `AccountForm.vue` (para crear/editar cuentas, usando componentes de `radix-vue` estilizados).
        *   `AccountListItem.vue`.
        *   `AccountList.vue`.
    *   **Integración:** En la vista `AjustesView.vue` (que será una de las vistas principales accesibles desde el footer), enlazar a `SettingsAccountsView.vue`.

### Fase 2: Gestión de Ingresos y Suscripciones (Sección "Ajustes")

**Objetivo:** Permitir al usuario configurar sus ingresos recurrentes y gastos fijos (suscripciones).

1.  **Backend (FastAPI):**
    *   Endpoints para `RecurringFlow` (sin `user_id` en MVP):
        *   `POST /recurring-flows`
        *   `GET /recurring-flows` (con filtro opcional por `type='income'` o `type='subscription'`)
        *   `GET /recurring-flows/{flow_id}`
        *   `PUT /recurring-flows/{flow_id}`
        *   `DELETE /recurring-flows/{flow_id}`
2.  **Frontend (Vue.js):**
    *   **Vistas (`/src/views/settings`):**
        *   `SettingsIncomeView.vue`
        *   `SettingsSubscriptionsView.vue`
    *   **Composables (`/src/composables`):**
        *   `useRecurringFlows.ts`:
            *   Estado reactivo para ingresos y suscripciones.
            *   Funciones CRUD: `fetchRecurringFlows(type)`, `addRecurringFlow()`, etc.
    *   **Componentes (`/src/components/recurring`):**
        *   `RecurringFlowForm.vue` (usando componentes `radix-vue` estilizados).
        *   `RecurringFlowListItem.vue`.
        *   `RecurringFlowList.vue`.
    *   **Integración:** En `AjustesView.vue`, enlazar a estas nuevas vistas.

### Fase 3: Funcionalidad Principal - Ingreso de Gastos (Modal `[+]`)

**Objetivo:** Implementar el formulario rápido para agregar nuevos gastos, incluyendo la lógica de cuotas.

1.  **Backend (FastAPI):**
    *   Endpoints para `Transaction` (sin `user_id` en MVP):
        *   `POST /transactions` (crear nueva transacción).
        *   Lógica para manejar cuotas: si `is_installment` es true, dividir `amount` por `installments_count` y crear N transacciones hijas con fechas futuras, vinculadas a una `parent_transaction_id`.
    *   Endpoints para `Category` (si se pre-cargan o gestionan por admin, o CRUD simple si el usuario las gestiona):
        *   `GET /categories`
2.  **Frontend (Vue.js):**
    *   **Componente Global/Modal (`/src/components/transactions`):**
        *   `AddExpenseModal.vue` (usando `Dialog` de `radix-vue`):
            *   Campos: `Monto`, `Descripción`, `Selector de Categoría`, `Selector de Cuenta/Tarjeta`, `Fecha`.
            *   Toggle `¿Es en cuotas?` que muestra `Cantidad de cuotas`.
            *   (MVP: Asumir cuotas sin interés).
    *   **Composables (`/src/composables`):**
        *   `useTransactions.ts`:
            *   Función `addTransaction(transactionData)` que llama a la API.
        *   `useCategories.ts`:
            *   Función `fetchCategories()` y estado para la lista de categorías.
    *   **Componentes (`/src/components/transactions`, `/src/components/categories`):**
        *   `CategoryPicker.vue` (grilla de iconos visuales para categorías).
    *   **Integración:** El botón `[+]` en `FooterNavigation.vue` debe abrir `AddExpenseModal.vue`.

### Fase 4: Dashboard / Inicio (`🏠`)

**Objetivo:** Mostrar la pantalla principal con el balance del mes, proyección a fin de mes y movimientos recientes.

1.  **Backend (FastAPI):**
    *   Endpoints para el Dashboard:
        *   `GET /dashboard/summary`:
            *   Retorna: `current_month_balance`, `projected_end_of_month_balance`.
        *   `GET /transactions?limit=15&sort=date_desc` (para "Movimientos Recientes").
    *   Lógica de cálculo en el backend para estas métricas.
2.  **Frontend (Vue.js):**
    *   **Vista (`/src/views`):**
        *   `HomeView.vue` (Dashboard).
    *   **Composables (`/src/composables`):**
        *   `useDashboard.ts`:
            *   Funciones `fetchDashboardSummary()`, `fetchRecentTransactions()`.
            *   Estado reactivo para los datos del dashboard.
    *   **Componentes (`/src/components/dashboard`):**
        *   `BalanceWidget.vue`.
        *   `RecentMovementsList.vue`.
        *   `MovementListItem.vue`.
    *   **Integración:** `HomeView.vue` será la ruta por defecto (`/`).

### Fase 5: Sección "Tarjetas" (`💳`)

**Objetivo:** Centralizar la información de las tarjetas de crédito del usuario.

1.  **Backend (FastAPI):**
    *   Endpoints para Tarjetas:
        *   `GET /cards/summary`: Lista tarjetas con nombre, próximo cierre/vencimiento, monto a pagar.
        *   `GET /cards/{card_id}/details`: Info del resumen actual, lista de cuotas futuras.
    *   Lógica de cálculo para fechas y montos.
2.  **Frontend (Vue.js):**
    *   **Vistas (`/src/views`):**
        *   `CardsView.vue`.
        *   `CardDetailView.vue`.
    *   **Composables (`/src/composables`):**
        *   `useCards.ts`:
            *   Funciones `fetchCardsSummary()`, `fetchCardDetails(cardId)`.
    *   **Componentes (`/src/components/cards`):**
        *   `CardListItem.vue`.
        *   `CardDetailSummary.vue`.
        *   `FutureInstallmentsList.vue`.
    *   **Enrutamiento:** Rutas para `/tarjetas` y `/tarjetas/{id}`.

### Fase 6: Sección "Futuro" (`📈`) - Funcionalidad Estrella

**Objetivo:** Implementar la proyección de saldos futuros y el desglose mensual, clave para la "claridad financiera".

1.  **Backend (FastAPI):**
    *   Endpoints para Proyecciones:
        *   `GET /projections/monthly-balance`: Datos para gráfico de 6 meses (`saldo_final_proyectado`). Lógica de "arrastre de saldo".
        *   `GET /projections/monthly-breakdown?month=YYYY-MM`: Desglose mensual (`ingresos_esperados`, `gastos_fijos_suscripciones`, `total_cuotas_del_mes`).
    *   Lógica de cálculo compleja.
2.  **Frontend (Vue.js):**
    *   **Vista (`/src/views`):**
        *   `FutureView.vue`.
    *   **Composables (`/src/composables`):**
        *   `useProjections.ts`:
            *   Funciones `fetchMonthlyBalanceProjection()`, `fetchMonthlyBreakdown(month)`.
    *   **Componentes (`/src/components/future`):**
        *   `ProjectionChart.vue` (usar librería de gráficos).
        *   `MonthlyBreakdownDetails.vue`.
    *   **Enrutamiento:** Ruta para `/futuro`.

### Fase 7: Onboarding Inicial Simplificado

**Objetivo:** Guiar al usuario para configurar lo mínimo indispensable y ver valor rápidamente.

1.  **Frontend (Vue.js):**
    *   **Vista/Modal (`/src/views` o `/src/components/onboarding`):**
        *   `OnboardingWizard.vue` (usando primitivos de `radix-vue`).
    *   **Pasos del Wizard:**
        1.  Configurar ingreso principal.
        2.  Agregar tarjeta de crédito principal.
        3.  Mensaje de "¡Listo!".
    *   **Composables (`/src/composables`):**
        *   `useOnboarding.ts`:
            *   Manejo del estado del wizard, guardado de datos usando `useRecurringFlows.ts` y `useAccounts.ts`.
            *   Lógica para mostrar onboarding (ej. flag en `localStorage`).
    *   **Componentes (`/src/components/onboarding`):**
        *   `OnboardingStepIncome.vue`, `OnboardingStepCard.vue`, `OnboardingStepFinal.vue`.
    *   **Integración:** Al iniciar la app, verificar si el onboarding es necesario.

### Fase 8: Refinamientos, Pruebas y Preparación para Despliegue

**Objetivo:** Asegurar la calidad, usabilidad y estabilidad del MVP.

1.  **Pruebas Exhaustivas:** Unitarias, componentes, E2E para flujos clave.
2.  **Ajustes de UI/UX:** Revisión en móviles, feedback.
3.  **Optimización:** Rendimiento frontend y backend.
4.  **Documentación:** Comentarios, `README.md`.
5.  **Preparación para Despliegue:** Variables de entorno, scripts de build, elección de plataformas.

---

Este plan servirá como nuestra hoja de ruta. ¡Sigamos adelante!