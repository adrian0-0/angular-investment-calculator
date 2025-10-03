import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/pages/app.component.config';
import { App } from './app/pages/app.component';

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
