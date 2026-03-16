import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Transaction } from '../../../core/models/transaction.model';

@Component({
    selector: 'app-transaction-list',
    imports: [CommonModule, CurrencyPipe, DatePipe],
    templateUrl: './transaction-list.component.html',
    styleUrl: './transaction-list.component.css'
})
export class TransactionListComponent {
  @Input({ required: true }) transactions: Transaction[] = [];
}
