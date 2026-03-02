import { Routes } from '@angular/router';
// import { SearchComponent } from './features/search/search.component/search.component';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/search/search.component/search.component')
        .then(m => m.SearchComponent)
  },
  {
    path: 'results',
    loadComponent: () =>
      import('./features/results/results.component/results.component')
        .then(m => m.ResultsComponent)
  }
];