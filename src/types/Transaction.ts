import type { InstallmentDetails } from './InstallmentDetails';

export enum TransactionType {
  INCOME = 'income',
  EXPENSE = 'expense',
}

export interface Transaction {
  id: string;
  accountId: string; // ID de la cuenta asociada
  categoryId: string; // ID de la categoría asociada
  amount: number; // Siempre positivo. El 'type' define si es ingreso o gasto.
  type: TransactionType;
  description: string;
  date: Date; // Fecha en que se realizó la transacción o en que impacta
  isInstallment: boolean;
  installmentDetails?: InstallmentDetails;
  // notes?: string;
  createdAt: Date;
  updatedAt: Date;
}
