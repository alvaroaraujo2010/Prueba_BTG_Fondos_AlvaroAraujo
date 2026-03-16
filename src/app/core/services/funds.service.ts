import { Injectable } from '@angular/core';
import { BehaviorSubject, finalize } from 'rxjs';
import { Fund } from '../models/fund.model';
import { MockApiService } from './mock-api.service';

@Injectable({ providedIn: 'root' })
export class FundsService {
  private readonly fundsSubject = new BehaviorSubject<Fund[]>([]);
  private readonly loadingSubject = new BehaviorSubject<boolean>(false);
  private readonly errorSubject = new BehaviorSubject<string | null>(null);

  readonly funds$ = this.fundsSubject.asObservable();
  readonly loading$ = this.loadingSubject.asObservable();
  readonly error$ = this.errorSubject.asObservable();

  constructor(private readonly mockApiService: MockApiService) {}

  loadFunds(): void {
    this.loadingSubject.next(true);
    this.errorSubject.next(null);

    this.mockApiService
      .getFunds()
      .pipe(finalize(() => this.loadingSubject.next(false)))
      .subscribe({
        next: (funds) => this.fundsSubject.next(funds),
        error: () => this.errorSubject.next('No fue posible cargar los fondos.')
      });
  }
}
