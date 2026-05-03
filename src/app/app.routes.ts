import { Routes } from '@angular/router';
import { Dashboard } from './components/pages/dashboard/dashboard';
import { Responsaveis } from './components/pages/responsaveis/responsaveis';
import { Layout } from './components/layout/layout';
import { SetorDetail } from './components/pages/setor-detail/setor-detail';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      {
        path: '',
        component: Dashboard,
      },
      {
        path: 'responsaveis',
        component: Responsaveis,
      },
      {
        path: 'setores/:id',
        component: SetorDetail,
      },
    ],
  },
];
