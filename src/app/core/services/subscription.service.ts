import { Injectable } from '@angular/core';
import { Observable, catchError, map, throwError } from 'rxjs';
import { Fund } from '../models/fund.model';
import { NotificationMethod, Transaction } from '../models/transaction.model';
import { PortfolioService } from './portfolio.service';
import { TransactionService } from './transaction.service';
import { WalletService } from './wallet.service';

@Injectable({ providedIn: 'root' })
export class SubscriptionService {
  constructor(
    private readonly walletService: WalletService,
    private readonly transactionService: TransactionService,
    private readonly portfolioService: PortfolioService
  ) {}

  subscribeToFund(fund: Fund, amount: number, notificationMethod: NotificationMethod): Observable<string> {
    if (amount < fund.minimumAmount) {
      return throwError(() => new Error(`El monto debe ser igual o superior a ${this.formatCurrency(fund.minimumAmount)}.`));
    }

    if (this.walletService.balance < amount) {
      return throwError(() => new Error('No hay saldo disponible para vincularse al fondo.'));
    }

    const transaction: Transaction = {
      id: Date.now(),
      fundId: fund.id,
      fundName: fund.name,
      type: 'SUBSCRIPTION',
      amount,
      date: new Date().toISOString(),
      notificationMethod
    };

    this.walletService.debit(amount);

    return this.transactionService.registerSubscription(transaction).pipe(
      map(() => {
        this.portfolioService.syncSubscription({ fundId: fund.id, fundName: fund.name, amount });
        return `Suscripción exitosa. Se notificó por ${notificationMethod === 'email' ? 'email' : 'SMS'}.`;
      }),
      catchError((error) => {
        this.walletService.credit(amount);
        return throwError(() => error);
      })
    );
  }

  cancelFund(fundId: number, fundName: string, amount: number): Observable<string> {
    const transaction: Transaction = {
      id: Date.now(),
      fundId,
      fundName,
      type: 'CANCELLATION',
      amount,
      date: new Date().toISOString()
    };

    return this.transactionService.registerCancellation(transaction).pipe(
      map(() => {
        this.walletService.credit(amount);
        this.portfolioService.syncCancellation(fundId, amount);
        return 'Cancelación exitosa. El saldo fue reintegrado al disponible.';
      })
    );
  }

  private formatCurrency(value: number): string {
    return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(value);
  }
}
