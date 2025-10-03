import { Component } from '@angular/core';
import { HeaderComponent } from './app.header';

@Component({
  selector: 'app-layout',
  standalone: true,
  template: `<app-header />`,
  imports: [HeaderComponent],
})
export class LayoutComponent {}
