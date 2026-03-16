import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, finalize, tap } from 'rxjs';
import { PortfolioPosition } from '../models/portfolio.model';
import { MockApiService } from './mock-api.service';

@Injectable({ providedIn: 'root' })
export class PortfolioService {
  private readonly positionsSubject = new BehaviorSubject<PortfolioPosition[]>([]);
  private readonly loadingSubject = new BehaviorSubject<boolean>(false);

  readonly positions$ = this.positionsSubject.asObservable();
  readonly loading$ = this.loadingSubject.asObservable();

  constructor(private readonly mockApiService: MockApiService) {}

  loadPortfolio(): void {
    this.loadingSubject.next(true);
    this.mockApiService
      .getPortfolio()
      .pipe(finalize(() => this.loadingSubject.next(false)))
      .subscribe((positions) => this.positionsSubject.next(positions));
  }

  refreshFromApi(): void {
    this.loadPortfolio();
  }

  syncSubscription(position: PortfolioPosition): void {
    const current = this.positionsSubject.value;
    const existing = current.find((item) => item.fundId === position.fundId);

    if (existing) {
      this.positionsSubject.next(
        current.map((item) => (item.fundId === position.fundId ? { ...item, amount: item.amount + position.amount } : item))
      );
      return;
    }

    this.positionsSubject.next([position, ...current]);
  }

  syncCancellation(fundId: number, amount: number): void {
    const updated = this.positionsSubject.value
      .map((item) => (item.fundId === fundId ? { ...item, amount: item.amount - amount } : item))
      .filter((item) => item.amount > 0);

    this.positionsSubject.next(updated);
  }
}
