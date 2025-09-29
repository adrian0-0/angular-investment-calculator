import { Component } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { CalculatorFormComponent } from './calculator-form/calculator-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  imports: [HeaderComponent, CalculatorFormComponent],
})
export class AppComponent {}
