import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Fund } from '../../../core/models/fund.model';
import { PortfolioPosition } from '../../../core/models/portfolio.model';

@Component({
    selector: 'app-fund-card',
    imports: [CommonModule, CurrencyPipe],
    templateUrl: './fund-card.component.html',
    styleUrl: './fund-card.component.css'
})
export class FundCardComponent {
  @Input({ required: true }) fund!: Fund;
  @Input() position?: PortfolioPosition;
  @Output() subscribe = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();
}
