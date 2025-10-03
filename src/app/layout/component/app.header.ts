import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `<header class="flex flex-col justify-center items-center">
    <h1>Calculadora de Investimento</h1>
    <img src="/investment-calculator-logo.png" alt="Saco de dinheiro" width="auto" />
  </header>`,
})
export class HeaderComponent {}
