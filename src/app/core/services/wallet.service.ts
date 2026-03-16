import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class WalletService {
  private readonly balanceSubject = new BehaviorSubject<number>(500000);
  readonly balance$ = this.balanceSubject.asObservable();

  get balance(): number {
    return this.balanceSubject.value;
  }

  debit(amount: number): void {
    this.balanceSubject.next(this.balance - amount);
  }

  credit(amount: number): void {
    this.balanceSubject.next(this.balance + amount);
  }
}
