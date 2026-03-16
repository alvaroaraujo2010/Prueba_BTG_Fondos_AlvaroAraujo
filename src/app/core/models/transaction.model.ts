export type TransactionType = 'SUBSCRIPTION' | 'CANCELLATION';
export type NotificationMethod = 'email' | 'sms';

export interface Transaction {
  id: number;
  fundId: number;
  fundName: string;
  type: TransactionType;
  amount: number;
  date: string;
  notificationMethod?: NotificationMethod;
}
