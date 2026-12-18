import { Routes } from "@angular/router";
import { UserManagement } from "./user-management/user-management";
import { UserForm } from "./user-form/user-form";

export const USERS_ROUTES: Routes = [
    { path: '', component: UserManagement },
    { path: 'new', component: UserForm },
    { path: 'edit/:id', component: UserForm }
];