import { Routes } from '@angular/router';
import { User } from './user/user';
import { DataBinding } from './data-binding/data-binding';

export const routes: Routes = [
    //default route
    {
        path: '',
        redirectTo: 'user-page',
        pathMatch: 'full'
    },
    {
        path: 'user-page',
        component: User
    },
    {
        path: 'data-binding-page',
        component: DataBinding
    }
];
