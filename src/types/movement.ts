export interface Movement {
  id: string;
  title: string;
  date: string;
  paymentMethod: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  icon: string;
  iconColor: string;
  iconBgColor: string;
}
