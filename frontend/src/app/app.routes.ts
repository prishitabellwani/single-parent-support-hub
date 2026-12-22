import { Routes } from '@angular/router';
export const routes: Routes = [
 { path: '', loadComponent: () => import('./pages/home').then(m => m.HomePage) },
 { path: 'resources', loadComponent: () => import('./pages/resources').then(m => m.ResourcesPage) },
 { path: 'community', loadComponent: () => import('./pages/community').then(m => m.CommunityPage) },
 { path: 'jobs', loadComponent: () => import('./pages/jobs').then(m => m.JobsPage) },
 { path: 'childcare', loadComponent: () => import('./pages/childcare').then(m => m.ChildcarePage) },
 { path: 'login', loadComponent: () => import('./pages/auth').then(m => m.AuthPage) },
 { path: 'dashboard', loadComponent: () => import('./pages/dashboard').then(m => m.DashboardPage) },
 { path: 'admin', loadComponent: () => import('./pages/admin').then(m => m.AdminPage) },
 { path: '**', redirectTo: '' }
];
