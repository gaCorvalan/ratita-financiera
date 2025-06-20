export enum AccountType {
  CASH = 'cash',
  BANK = 'bank',
  CREDIT_CARD = 'credit_card',
}

export interface Account {
  id: string;
  name: string;
  type: AccountType;
  balance: number; // Saldo actual para cash/bank. Para credit_card, puede ser el saldo consumido o disponible.
  creditLimit?: number; // Límite de crédito para tarjetas
  closingDay?: number; // Día de cierre (1-31) para tarjetas de crédito
  dueDate?: number; // Día de vencimiento (1-31) para tarjetas de crédito
  // color?: string; // Opcional para la UI
  // icon?: string; // Opcional para la UI
  createdAt: Date;
  updatedAt: Date;
}
