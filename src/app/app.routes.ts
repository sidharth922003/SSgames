import { Routes } from '@angular/router';
import { Home } from '../app/home/home'

export const routes: Routes = [
    {
        path: '/home',
        component: Home,
        // data: {preload : false}
    }
];
