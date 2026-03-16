import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, finalize, tap } from 'rxjs';
import { Transaction } from '../models/transaction.model';
import { MockApiService } from './mock-api.service';

@Injectable({ providedIn: 'root' })
export class TransactionService {
  private readonly transactionsSubject = new BehaviorSubject<Transaction[]>([]);
  private readonly loadingSubject = new BehaviorSubject<boolean>(false);

  readonly transactions$ = this.transactionsSubject.asObservable();
  readonly loading$ = this.loadingSubject.asObservable();

  constructor(private readonly mockApiService: MockApiService) {}

  loadTransactions(): void {
    this.loadingSubject.next(true);
    this.mockApiService
      .getTransactions()
      .pipe(finalize(() => this.loadingSubject.next(false)))
      .subscribe((transactions) => this.transactionsSubject.next(transactions));
  }

  registerSubscription(transaction: Transaction): Observable<Transaction> {
    this.loadingSubject.next(true);
    return this.mockApiService.saveSubscription(transaction).pipe(
      tap((savedTransaction) => this.transactionsSubject.next([savedTransaction, ...this.transactionsSubject.value])),
      finalize(() => this.loadingSubject.next(false))
    );
  }

  registerCancellation(transaction: Transaction): Observable<Transaction> {
    this.loadingSubject.next(true);
    return this.mockApiService.saveCancellation(transaction).pipe(
      tap((savedTransaction) => this.transactionsSubject.next([savedTransaction, ...this.transactionsSubject.value])),
      finalize(() => this.loadingSubject.next(false))
    );
  }
}
