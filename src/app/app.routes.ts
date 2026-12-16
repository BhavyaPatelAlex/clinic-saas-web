import { Routes } from '@angular/router';
import { Status } from './status';

export const routes: Routes = [
  { path: '', component: Status, title: 'Service status | Clinic SaaS' },
  { path: '**', redirectTo: '' },
];
