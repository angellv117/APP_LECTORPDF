import { Routes } from '@angular/router';
import LectorPDFPage from './pages/lectorPDF-page/lectorPDF-page';
import DashboardPageComponent from './dashboard-layout/pages/dashboard-page/dashboard-page.component';
import LaboratoriosEMAPage from './pages/laboratoriosEMA-page/laboratoriosEMA-page';

export const routes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () => DashboardPageComponent,
    //se ocupa children por que el componente padre tiene un router-outlet
    children: [
      {
        path: 'lectorPDF',
        loadComponent: () => LectorPDFPage,
      },
            {
        path: 'laboratoriosEMA',
        loadComponent: () => LaboratoriosEMAPage,
      },
      {
        path: '**',
        redirectTo: 'lectorPDF',
      },
    ],
    
  },
  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
