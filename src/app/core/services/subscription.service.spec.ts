import { registerLocaleData } from '@angular/common';
import localeEsCo from '@angular/common/locales/es-CO';
import { TestBed } from '@angular/core/testing';
import { of, firstValueFrom } from 'rxjs';
import { Fund } from '../models/fund.model';
import { PortfolioService } from './portfolio.service';
import { SubscriptionService } from './subscription.service';
import { TransactionService } from './transaction.service';
import { WalletService } from './wallet.service';

beforeAll(() => registerLocaleData(localeEsCo));

describe('SubscriptionService', () => {
  let service: SubscriptionService;
  let walletService: WalletService;
  let transactionService: jasmine.SpyObj<TransactionService>;
  let portfolioService: jasmine.SpyObj<PortfolioService>;

  const fund: Fund = {
    id: 1,
    name: 'FPV_BTG_PACTUAL_RECAUDADORA',
    minimumAmount: 75000,
    category: 'FPV'
  };

  beforeEach(() => {
    transactionService = jasmine.createSpyObj<TransactionService>('TransactionService', ['registerSubscription', 'registerCancellation']);
    portfolioService = jasmine.createSpyObj<PortfolioService>('PortfolioService', ['syncSubscription', 'syncCancellation']);

    TestBed.configureTestingModule({
      providers: [
        SubscriptionService,
        WalletService,
        { provide: TransactionService, useValue: transactionService },
        { provide: PortfolioService, useValue: portfolioService }
      ]
    });

    service = TestBed.inject(SubscriptionService);
    walletService = TestBed.inject(WalletService);
  });

  it('debe registrar una suscripción si el saldo es suficiente', async () => {
    transactionService.registerSubscription.and.returnValue(of({
      id: 1,
      fundId: fund.id,
      fundName: fund.name,
      type: 'SUBSCRIPTION',
      amount: 75000,
      date: new Date().toISOString(),
      notificationMethod: 'email'
    }));

    const response = await firstValueFrom(service.subscribeToFund(fund, 75000, 'email'));

    expect(response).toContain('Suscripción exitosa');
    expect(walletService.balance).toBe(425000);
    expect(portfolioService.syncSubscription).toHaveBeenCalledWith({ fundId: fund.id, fundName: fund.name, amount: 75000 });
  });

  it('debe fallar si el monto es inferior al mínimo', async () => {
    await expectAsync(firstValueFrom(service.subscribeToFund(fund, 10000, 'email'))).toBeRejectedWithError(
      /igual o superior/
    );
  });

  it('debe fallar si no hay saldo disponible', async () => {
    walletService.debit(450000);

    await expectAsync(firstValueFrom(service.subscribeToFund(fund, 100000, 'sms'))).toBeRejectedWithError(
      /No hay saldo disponible/
    );
  });
});
