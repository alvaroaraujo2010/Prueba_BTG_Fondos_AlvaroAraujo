import { registerLocaleData } from '@angular/common';
import localeEsCo from '@angular/common/locales/es-CO';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { DashboardComponent } from './dashboard.component';
import { FundsService } from '../../core/services/funds.service';
import { PortfolioService } from '../../core/services/portfolio.service';
import { TransactionService } from '../../core/services/transaction.service';
import { WalletService } from '../../core/services/wallet.service';
import { SubscriptionService } from '../../core/services/subscription.service';

beforeAll(() => registerLocaleData(localeEsCo));

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let fundsService: jasmine.SpyObj<FundsService>;
  let portfolioService: jasmine.SpyObj<PortfolioService>;
  let transactionService: jasmine.SpyObj<TransactionService>;
  let subscriptionService: jasmine.SpyObj<SubscriptionService>;

  beforeEach(async () => {
    fundsService = jasmine.createSpyObj<FundsService>('FundsService', ['loadFunds'], {
      funds$: of([
        { id: 1, name: 'FPV_BTG_PACTUAL_RECAUDADORA', minimumAmount: 75000, category: 'FPV' }
      ]),
      loading$: of(false),
      error$: of(null)
    });

    portfolioService = jasmine.createSpyObj<PortfolioService>('PortfolioService', ['loadPortfolio'], {
      positions$: of([])
    });

    transactionService = jasmine.createSpyObj<TransactionService>('TransactionService', ['loadTransactions'], {
      transactions$: of([]),
      loading$: of(false)
    });

    subscriptionService = jasmine.createSpyObj<SubscriptionService>('SubscriptionService', ['subscribeToFund', 'cancelFund']);

    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
      providers: [
        WalletService,
        { provide: FundsService, useValue: fundsService },
        { provide: PortfolioService, useValue: portfolioService },
        { provide: TransactionService, useValue: transactionService },
        { provide: SubscriptionService, useValue: subscriptionService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debe cargar los datos iniciales al iniciar', () => {
    expect(fundsService.loadFunds).toHaveBeenCalled();
    expect(portfolioService.loadPortfolio).toHaveBeenCalled();
    expect(transactionService.loadTransactions).toHaveBeenCalled();
  });

  it('debe abrir el modal de suscripción', () => {
    component.openSubscription({ id: 1, name: 'FPV_BTG_PACTUAL_RECAUDADORA', minimumAmount: 75000, category: 'FPV' });

    expect(component.showSubscriptionDialog).toBeTrue();
    expect(component.selectedFund?.id).toBe(1);
  });
});
