export interface InstallmentDetails {
  currentInstallment: number;
  totalInstallments: number;
  parentTransactionId?: string; // ID de la transacción original si esta es una cuota hija
}
