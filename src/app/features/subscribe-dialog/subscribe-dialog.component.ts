import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Fund } from '../../core/models/fund.model';
import { NotificationMethod } from '../../core/models/transaction.model';

@Component({
    selector: 'app-subscribe-dialog',
    imports: [CommonModule, ReactiveFormsModule, CurrencyPipe],
    templateUrl: './subscribe-dialog.component.html',
    styleUrl: './subscribe-dialog.component.css'
})
export class SubscribeDialogComponent implements OnChanges {
  @Input() fund: Fund | null = null;
  @Input() visible = false;
  @Input() loading = false;
  @Output() close = new EventEmitter<void>();
  @Output() confirm = new EventEmitter<{ amount: number; notificationMethod: NotificationMethod }>();

  readonly form = this.formBuilder.group({
    amount: [0, [Validators.required, Validators.min(1)]],
    notificationMethod: ['email' as NotificationMethod, [Validators.required]]
  });

  constructor(private readonly formBuilder: FormBuilder) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['fund'] && this.fund) {
      this.form.patchValue({ amount: this.fund.minimumAmount, notificationMethod: 'email' });
      this.form.get('amount')?.setValidators([Validators.required, Validators.min(this.fund.minimumAmount)]);
      this.form.get('amount')?.updateValueAndValidity();
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.confirm.emit({
      amount: this.form.getRawValue().amount ?? 0,
      notificationMethod: this.form.getRawValue().notificationMethod ?? 'email'
    });
  }
}
