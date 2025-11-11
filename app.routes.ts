import { Routes } from '@angular/router';

export const routes: Routes = [

  { path: '', pathMatch: 'full', redirectTo: 'home' },
  
  {
    path: 'home',
    loadComponent: () => import('./page/home/home.page').then( m => m.HomePage)
  },
  {
    path: 'camera',
    loadComponent: () => import('./page/camera/camera.page').then( m => m.CameraPage)
  },
  {
    path: 'lanterna',
    loadComponent: () => import('./page/lanterna/lanterna.page').then( m => m.LanternaPage)
  },
];
