### **Documento de Definición de Producto (PDD): Ratita Financiera**

* **Versión:** 0.2 (MVP Enfocado en Desarrollo)
* **Producto:** Ratita Financiera
* **Visión del MVP:** Lanzar una primera versión funcional que resuelva el problema principal del usuario ("la bola de nieve de las cuotas"), valide nuestra propuesta de valor única y nos permita empezar a construir una comunidad de usuarios pioneros.

---

### Arquitectura y Stack Tecnológico (Confirmado)

* **Backend:** API RESTful con Python y **FastAPI**.
* **Frontend:** Aplicación web *mobile-first* con **Vue 3**, **Tailwind CSS** y **Pinia**.
* **Base de Datos:** PostgreSQL (Sugerencia por su robustez).
* **Estilos:** Color principal: #5C4033 (Ratita). Color secundario: #F2E8DD (Beige).

### Diseño y Experiencia de Usuario (UX/UI) - Flujo Principal del MVP

Construiremos una **Single Page Application (SPA)** con una navegación principal fija en el footer, diseñada para ser intuitiva en móviles.

**1. Navegación Principal (Footer tipo Mobile)**

Será una barra con 5 puntos de acceso. El botón central es el más prominente para la acción principal: agregar un gasto.

| Icono | Etiqueta | Descripción |
| :--- | :--- | :--- |
| 🏠 | **Inicio** | El dashboard principal. Muestra el balance del mes y últimos movimientos. |
| 💳 | **Tarjetas** | Vista dedicada a la gestión y visualización de tarjetas de crédito. |
| **[+]** | **(Agregar)** | Botón central, grande y destacado. Abre el modal para ingresar un nuevo gasto. |
| 📈 | **Futuro** | La funcionalidad estrella. Muestra la proyección de saldos futuros. |
| ⚙️ | **Ajustes** | Configuración de ingresos, suscripciones, cuentas y perfil. |

**2. Pantalla Principal / Dashboard (`Inicio`)**

Es lo primero que ve el usuario. Debe darle un pantallazo claro de su situación actual.

* **Navbar Superior:** Logo de la ratita y nombre "Ratita Financiera". Simple y limpio.
* **Widget Principal de Balance:**
    * **Título:** "Balance de Junio 2025" (el mes actual).
    * **Monto Principal:** `$XXX.XXX` (Ingresos del mes - Gastos del mes hasta hoy).
    * **Sub-métrica Clave:** "Proyectado a fin de mes: $YYY.YYY" (Saldo actual + Ingresos restantes - Gastos y cuotas restantes del mes).
* **Lista de "Movimientos Recientes":**
    * Una lista scrolleable de las últimas 10-15 transacciones.
    * Cada item debe mostrar: Ícono de categoría, Nombre del gasto/comercio, Monto, y la tarjeta/cuenta usada.

### Definiciones Detalladas de Funcionalidades (MVP)

Aquí desglosamos cada sección solicitada en definiciones más concretas.

#### 1. Formulario para Ingresar Gasto (Modal del botón `[+]`)

Debe ser extremadamente rápido y de baja fricción. Se abre como un modal sobre la pantalla actual.

* **Campo `Monto` (Prioridad #1):** Grande, centrado, abre el teclado numérico por defecto.
* **Campo `Descripción`:** Texto libre (ej: "Zapatillas", "Café en Starbucks").
* **Selector de `Categoría`:** Una grilla de íconos visuales. Mucho más rápido que un dropdown.
* **Selector de `Cuenta/Tarjeta`:** De dónde salió el dinero (ej: "Visa Santander", "Caja de Ahorro").
* **Campo `Fecha`:** Por defecto, la fecha de hoy. Se puede cambiar si se carga un gasto viejo.
* **LA MAGIA: Toggle `¿Es en cuotas?`**
    * Por defecto está en "No".
    * Si el usuario lo activa, aparecen dos campos nuevos:
        * **`Cantidad de cuotas`:** (ej: 3, 6, 12).
        * **`¿Incluye interés?` (Opcional en MVP):** Por ahora, asumimos cuotas sin interés para simplificar. El backend dividirá el monto total por la cantidad de cuotas.
* **Botón `Guardar Gasto`:** Cierra el modal y actualiza el dashboard en tiempo real.

#### 2. Sección "Futuro" (`📈`) - La Funcionalidad Estrella

Esta pantalla justifica la existencia de la app.

* **Visualización Principal:** Un gráfico de barras.
    * **Eje X:** Los próximos 6 meses (Jul, Ago, Sep, Oct, Nov, Dic).
    * **Eje Y:** Monto en pesos ($).
    * **Cada barra representa:** El **saldo final proyectado** de tu cuenta principal (ej: caja de ahorro) para ese mes. Se calcula como: `Saldo inicial del mes + Ingresos programados - Gastos fijos/suscripciones - Total de cuotas que vencen ese mes`.
* **Interactividad:** Al tocar una de las barras (ej: "Agosto"), debajo del gráfico aparece un resumen detallado para ese mes:
    * **Ingresos Esperados:** `$XXX.XXX`
    * **Gastos Fijos / Suscripciones:** `-$YYY.YYY`
    * **Total de Cuotas del Mes:** `-$ZZZ.ZZZ`

#### 3. Sección "Tarjetas" (`💳`)

Un lugar centralizado para entender el monstruo de las tarjetas.

* **Vista de Lista:** Muestra todas las tarjetas de crédito que el usuario ha agregado.
* **Cada item de la lista debe mostrar:**
    * Nombre de la Tarjeta (ej: "Visa Signature Galicia").
    * Fecha de próximo cierre.
    * Fecha de próximo vencimiento.
    * **Monto a pagar en el próximo resumen:** `$XXX.XXX`.
* **Vista de Detalle:** Al tocar una tarjeta, se accede a una pantalla con:
    * Información del resumen actual (gastos realizados después del último cierre).
    * Lista de todas las cuotas futuras pendientes asociadas a esa tarjeta.

#### 4. Sección "Ajustes" (`⚙️`)

Aquí se configura la "maquinaria" para que las proyecciones funcionen.

* **`Mis Cuentas`:**
    * Permite agregar, editar o eliminar cuentas.
    * **Para Cuentas Bancarias/Efectivo:** Nombre y saldo inicial.
    * **Para Tarjetas de Crédito:** Nombre del banco, tipo (Visa/Amex/Mastercard), y los dos datos cruciales: **día del mes que cierra el resumen** (ej: 25) y **día del mes que vence** (ej: 4).
* **`Mis Ingresos`:**
    * Permite configurar ingresos recurrentes.
    * Formulario: `Descripción` (ej: "Sueldo"), `Monto`, `Frecuencia` (solo "Mensual" para el MVP) y `Día del mes que se acredita`.
* **`Mis Suscripciones`:**
    * Similar a Ingresos, pero para gastos fijos.
    * Formulario: `Descripción` (ej: "Netflix", "Gimnasio"), `Monto`, `Frecuencia` ("Mensual") y `Medio de pago` (asociado a una tarjeta o cuenta).
* **`Mi Perfil`:** Email, cambiar contraseña, etc.

#### 5. ¿Qué más se te ocurre para el MVP? (Mi aporte)

1.  **Onboarding Inicial Simplificado:** La primera vez que un usuario entra, en lugar de una pantalla vacía, un wizard rápido de 3 pasos lo guía para configurar lo mínimo indispensable:
    1.  "Primero, contanos cuál es tu principal ingreso mensual".
    2.  "Ahora, agregá la tarjeta de crédito que más usás (¡no te olvides de las fechas de cierre y vencimiento!)".
    3.  "¡Listo! Ya podés agregar tu primer gasto".
    Esto asegura que el usuario vea valor desde el primer minuto.

2.  **Lógica de "Arrastre de Saldo":** El saldo final proyectado de un mes debe ser el saldo inicial del mes siguiente. Esto es clave para que la proyección sea realista y el gráfico de "Futuro" tenga sentido a lo largo del tiempo. La API debe manejar esta lógica de cálculo en cadena.

### Modelo de Datos Simplificado (Para el Backend FastAPI)

Para bajar esto a tablas, podríamos pensar en algo así:

* `User(id, email, password)`
* `Account(id, user_id, name, type=['cash', 'bank', 'credit_card'], balance, closing_day=None, due_day=None)`
* `Transaction(id, user_id, account_id, description, amount, category_id, transaction_date, parent_transaction_id=None, installment_details=None)`
    * Para las cuotas, una `Transaction` de `$9000` en 3 cuotas generaría 3 transacciones hijas de `$3000` cada una, con fechas futuras y vinculadas a la `parent_transaction_id`.
* `Category(id, name, icon_name)`
* `RecurringFlow(id, user_id, type=['income', 'subscription'], description, amount, frequency=['monthly'], day_of_month, account_id=None)`

Con esta estructura, tenemos todo lo necesario para construir un MVP robusto y que cumpla la promesa central de "Ratita Financiera". El siguiente paso natural sería empezar a diseñar los wireframes de cada pantalla y escribir las User Stories para el backlog de desarrollo.

**¿Cómo ves este desglose? ¿Ajustamos o profundizamos en alguna de estas definiciones?**