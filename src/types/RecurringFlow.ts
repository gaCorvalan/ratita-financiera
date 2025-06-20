export enum FlowType {
  INCOME = 'income', // Ingreso recurrente
  SUBSCRIPTION = 'subscription', // Gasto fijo recurrente (ej. Netflix)
}

export enum Frequency {
  MONTHLY = 'monthly', // Para el MVP, solo se manejará esta frecuencia
  // Considerar a futuro: DAILY, WEEKLY, YEARLY
}

export interface RecurringFlow {
  id: string;
  accountId?: string; // ID de la cuenta asociada (ej. dónde se deposita el sueldo o de dónde se debita la suscripción)
  categoryId?: string; // ID de la categoría (ej. 'Sueldo' para ingresos, 'Streaming' para suscripciones)
  type: FlowType;
  description: string;
  amount: number; // Siempre positivo. El 'type' define su naturaleza.
  frequency: Frequency;
  dayOfMonth?: number; // Día del mes en que ocurre el flujo (1-31)
  // startDate: Date; // Fecha de inicio de la recurrencia
  // endDate?: Date; // Fecha de fin de la recurrencia (opcional)
  isActive: boolean; // Para poder pausar/reanudar flujos
  createdAt: Date;
  updatedAt: Date;
}
