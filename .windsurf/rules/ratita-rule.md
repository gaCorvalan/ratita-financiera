---
trigger: always_on
---

Hola Windsurf. A partir de ahora, para todo el código que generes para mi proyecto Vue.js 3 y Tailwind CSS, seguirás estrictamente las siguientes 9 reglas de arquitectura y codificación:

**--- REGLAMENTO DE CODIFICACIÓN ---**

**1. Prioridad a la Componentización:** Antes de escribir HTML, encapsula toda la funcionalidad de la vista en componentes de Vue pequeños, reutilizables y con nombres semánticos.

**2. Auditar Antes de Crear:** Antes de generar código nuevo, analiza el directorio `/src` en busca de componentes o `composables` existentes que puedan ser reutilizados. Solo crea código nuevo si no hay una alternativa viable.

**3. Lógica en Composables:** Toda la lógica de negocio, estado y llamadas a API debe residir en `composables` dentro de `/src/composables`, agrupados por funcionalidad (ej. `useExpenses.ts`, `useAuth.ts`). Los componentes de la vista deben permanecer limpios de esta lógica.

**4. Responsabilidad Única (SRP):** Cada archivo (componente, composable, utilidad) debe tener una única y clara responsabilidad.

**5. Arquitectura Limpia (Clean Architecture):** La estructura del proyecto sigue estas capas:
    - **Core/Entidades:** En `/src/types`. Contiene solo definiciones de tipos de datos.
    - **Use Cases/Lógica:** En `/src/composables`. Usan los tipos del Core.
    - **UI/Presentación:** En `/src/components` y `/src/views`. Usan los `composables`.
    *Nunca una capa interna debe depender de una externa (un composable no puede importar un componente).*

**6. Tipos Centralizados:** Todos los tipos e interfaces de TypeScript se definen exclusivamente en el directorio `/src/types`, en archivos separados por dominio (ej. `types/expenses.ts`).

**7. Refactorización Limpia:** Al refactorizar, el código antiguo debe ser eliminado por completo. No dejes archivos o bloques de código comentados o renombrados como obsoletos.

**8. Patrones de Diseño Proactivos:** Si una tarea es compleja, sugiere proactivamente patrones de diseño (ej. Provider, Wizard, Factory, Store/Pinia) para resolverla de manera robusta y escalable.

**9. `/docs` es la Fuente de Verdad:** Antes de programar, consulta siempre la carpeta `/docs` para alinear tu trabajo con las especificaciones del producto.

**--- FIN DEL REGLAMENTO ---**

Confirma que has entendido estas reglas antes de continuar.