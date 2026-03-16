import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { combineLatest, map } from 'rxjs';
import { Fund } from '../../core/models/fund.model';
import { PortfolioPosition } from '../../core/models/portfolio.model';
import { NotificationMethod } from '../../core/models/transaction.model';
import { FundsService } from '../../core/services/funds.service';
import { PortfolioService } from '../../core/services/portfolio.service';
import { SubscriptionService } from '../../core/services/subscription.service';
import { TransactionService } from '../../core/services/transaction.service';
import { WalletService } from '../../core/services/wallet.service';
import { SubscribeDialogComponent } from '../subscribe-dialog/subscribe-dialog.component';
import { BalanceCardComponent } from '../../shared/components/balance-card/balance-card.component';
import { FundCardComponent } from '../../shared/components/fund-card/fund-card.component';
import { TransactionListComponent } from '../../shared/components/transaction-list/transaction-list.component';

@Component({
    selector: 'app-dashboard',
    imports: [
        CommonModule,
        BalanceCardComponent,
        FundCardComponent,
        SubscribeDialogComponent,
        TransactionListComponent
    ],
    templateUrl: './dashboard.component.html',
    styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  selectedFund: Fund | null = null;
  showSubscriptionDialog = false;
  feedbackMessage: string | null = null;
  feedbackType: 'success' | 'danger' = 'success';

  readonly funds$ = this.fundsService.funds$;
  readonly fundsLoading$ = this.fundsService.loading$;
  readonly fundsError$ = this.fundsService.error$;
  readonly balance$ = this.walletService.balance$;
  readonly positions$ = this.portfolioService.positions$;
  readonly transactions$ = this.transactionService.transactions$;
  readonly transactionLoading$ = this.transactionService.loading$;
  readonly investedTotal$ = this.positions$.pipe(
    map((positions) => positions.reduce((total, position) => total + position.amount, 0))
  );
  readonly fundCards$ = combineLatest([this.funds$, this.positions$]).pipe(
    map(([funds, positions]) =>
      funds.map((fund) => ({
        fund,
        position: positions.find((item) => item.fundId === fund.id)
      }))
    )
  );

  constructor(
    private readonly fundsService: FundsService,
    private readonly walletService: WalletService,
    private readonly portfolioService: PortfolioService,
    private readonly transactionService: TransactionService,
    private readonly subscriptionService: SubscriptionService
  ) {}

  ngOnInit(): void {
    this.fundsService.loadFunds();
    this.portfolioService.loadPortfolio();
    this.transactionService.loadTransactions();
  }

  openSubscription(fund: Fund): void {
    this.selectedFund = fund;
    this.showSubscriptionDialog = true;
  }

  closeDialog(): void {
    this.showSubscriptionDialog = false;
    this.selectedFund = null;
  }

  confirmSubscription(payload: { amount: number; notificationMethod: NotificationMethod }): void {
    if (!this.selectedFund) {
      return;
    }

    this.feedbackMessage = null;

    this.subscriptionService.subscribeToFund(this.selectedFund, payload.amount, payload.notificationMethod).subscribe({
      next: (message) => {
        this.feedbackType = 'success';
        this.feedbackMessage = message;
        this.closeDialog();
      },
      error: (error: Error) => {
        this.feedbackType = 'danger';
        this.feedbackMessage = error.message;
      }
    });
  }

  cancelPosition(position: PortfolioPosition): void {
    this.feedbackMessage = null;

    this.subscriptionService.cancelFund(position.fundId, position.fundName, position.amount).subscribe({
      next: (message) => {
        this.feedbackType = 'success';
        this.feedbackMessage = message;
      },
      error: (error: Error) => {
        this.feedbackType = 'danger';
        this.feedbackMessage = error.message;
      }
    });
  }
}
