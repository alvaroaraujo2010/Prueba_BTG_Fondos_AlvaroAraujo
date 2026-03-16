import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
    selector: 'app-balance-card',
    imports: [CommonModule, CurrencyPipe],
    templateUrl: './balance-card.component.html',
    styleUrl: './balance-card.component.css'
})
export class BalanceCardComponent {
  @Input({ required: true }) balance = 0;
  @Input({ required: true }) invested = 0;
}
