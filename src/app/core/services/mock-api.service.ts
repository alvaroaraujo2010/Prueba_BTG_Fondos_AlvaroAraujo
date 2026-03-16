import { Injectable } from '@angular/core';
import { Observable, delay, of, throwError } from 'rxjs';
import { Fund } from '../models/fund.model';
import { Transaction } from '../models/transaction.model';
import { PortfolioPosition } from '../models/portfolio.model';

@Injectable({ providedIn: 'root' })
export class MockApiService {
  private readonly funds: Fund[] = [
    { id: 1, name: 'FPV_BTG_PACTUAL_RECAUDADORA', minimumAmount: 75000, category: 'FPV' },
    { id: 2, name: 'FPV_BTG_PACTUAL_ECOPETROL', minimumAmount: 125000, category: 'FPV' },
    { id: 3, name: 'DEUDAPRIVADA', minimumAmount: 50000, category: 'FIC' },
    { id: 4, name: 'FDO-ACCIONES', minimumAmount: 250000, category: 'FIC' },
    { id: 5, name: 'FPV_BTG_PACTUAL_DINAMICA', minimumAmount: 100000, category: 'FPV' }
  ];

  private transactions: Transaction[] = [];
  private positions: PortfolioPosition[] = [];
  private readonly responseDelay = 300;

  getFunds(): Observable<Fund[]> {
    return of(this.funds).pipe(delay(this.responseDelay));
  }

  getTransactions(): Observable<Transaction[]> {
    return of(this.transactions).pipe(delay(this.responseDelay));
  }

  getPortfolio(): Observable<PortfolioPosition[]> {
    return of(this.positions).pipe(delay(this.responseDelay));
  }

  saveSubscription(transaction: Transaction): Observable<Transaction> {
    this.transactions = [transaction, ...this.transactions];
    const existingPosition = this.positions.find((position) => position.fundId === transaction.fundId);

    if (existingPosition) {
      existingPosition.amount += transaction.amount;
    } else {
      this.positions = [
        { fundId: transaction.fundId, fundName: transaction.fundName, amount: transaction.amount },
        ...this.positions
      ];
    }

    return of(transaction).pipe(delay(this.responseDelay));
  }

  saveCancellation(transaction: Transaction): Observable<Transaction> {
    const position = this.positions.find((item) => item.fundId === transaction.fundId);

    if (!position || position.amount < transaction.amount) {
      return throwError(() => new Error('No existe una participación suficiente para cancelar ese valor.'));
    }

    position.amount -= transaction.amount;
    this.positions = this.positions.filter((item) => item.amount > 0);
    this.transactions = [transaction, ...this.transactions];

    return of(transaction).pipe(delay(this.responseDelay));
  }
}
