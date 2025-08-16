import { Routes } from '@angular/router';
import { User } from './user/user';
import { DataBinding } from './data-binding/data-binding';
import { ControlFlow } from './control-flow/control-flow';
import { DynamicCssClass } from './dynamic-css-class/dynamic-css-class';
import { Employee } from './employee/employee';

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
    },
    {
        path: 'contorl-flow',
        component: ControlFlow
    },
    {
        path: 'dynamic-css-class',
        component: DynamicCssClass
    },
    {
        path: 'employee-page',
        component: Employee
    }
];
