import { Component, inject } from '@angular/core';
import { InvestmentCalculatorService } from '../../layout/service/investment-calculator.service';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-investment-calculator',
  standalone: true,
  imports: [ButtonModule],
  templateUrl: './investment-calculator.html',
  styleUrl: './investment-calculator.css',
})
export class InvestmentCalculator {
  private investmentCalculatorService = inject(InvestmentCalculatorService);
  onSubmit() {
    this.investmentCalculatorService.onSubmit();
  }
}
