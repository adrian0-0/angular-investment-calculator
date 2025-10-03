import { Component, signal } from '@angular/core';
import { LayoutComponent } from '../layout/component/app.layout';
import { InvestmentCalculator } from './investment-calculator/investment-calculator';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LayoutComponent, InvestmentCalculator],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class App {
  protected readonly title = signal('angular-investment-calculator');
}
